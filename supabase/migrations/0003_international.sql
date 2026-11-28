-- Review status & curriculum, error log, account deletion, pre-tests, teacher classes.

-- ========== Content metadata ==========
alter table lessons add column if not exists curriculum jsonb;
alter table lessons add column if not exists reviewed_by text;
alter table lessons add column if not exists reviewed_at date;

-- ========== Client error log (insert-only) ==========
create table if not exists client_errors (
  id bigint generated always as identity primary key,
  message text not null check (char_length(message) <= 500),
  stack text check (char_length(stack) <= 2100),
  path text check (char_length(path) <= 300),
  user_agent text check (char_length(user_agent) <= 300),
  created_at timestamptz not null default now()
);
alter table client_errors enable row level security;
drop policy if exists "anyone can report" on client_errors;
create policy "anyone can report" on client_errors for insert with check (true);
drop policy if exists "editors read errors" on client_errors;
create policy "editors read errors" on client_errors for select using (public.is_editor());

-- ========== Delete my account (UU PDP / GDPR right to erasure) ==========
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from classes where teacher_id = auth.uid(); -- the teacher's classes go too; students keep their own data
  delete from auth.users where id = auth.uid();       -- cascades to profiles and every progress table
end $$;
revoke execute on function public.delete_my_account() from anon;

-- ========== Pre-tests (first attempt only, for learning-gain stats) ==========
create table if not exists pretest_results (
  user_id uuid not null references profiles on delete cascade,
  lesson_slug text not null references lessons on delete cascade,
  score int not null check (score >= 0),
  total int not null check (total > 0 and score <= total),
  created_at timestamptz not null default now(),
  primary key (user_id, lesson_slug)
);
alter table pretest_results enable row level security;
drop policy if exists "own rows" on pretest_results;
create policy "own rows" on pretest_results for select using (user_id = auth.uid());
drop policy if exists "own insert" on pretest_results;
create policy "own insert" on pretest_results for insert with check (user_id = auth.uid());

-- ========== Teacher classes ==========
create table if not exists classes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  code text not null unique,
  teacher_id uuid not null references profiles on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists class_members (
  class_id uuid not null references classes on delete cascade,
  user_id uuid not null references profiles on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, user_id)
);
alter table classes enable row level security;
alter table class_members enable row level security;

drop policy if exists "teacher or member reads class" on classes;
create policy "teacher or member reads class" on classes for select using (
  teacher_id = auth.uid() or exists (select 1 from class_members m where m.class_id = id and m.user_id = auth.uid())
);
drop policy if exists "teacher manages class" on classes;
create policy "teacher manages class" on classes for delete using (teacher_id = auth.uid());
drop policy if exists "own membership" on class_members;
create policy "own membership" on class_members for select using (user_id = auth.uid());
drop policy if exists "leave class" on class_members;
create policy "leave class" on class_members for delete using (user_id = auth.uid());

-- Creating a class picks an unused 6-letter join code (no 0/O/1/I to avoid typos).
create or replace function public.create_class(class_name text) returns classes
language plpgsql security definer set search_path = public as $$
declare
  c classes;
  new_code text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  loop
    new_code := (select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random() * 32)::int, 1), '') from generate_series(1, 6));
    exit when not exists (select 1 from classes where code = new_code);
  end loop;
  insert into classes (name, code, teacher_id) values (trim(class_name), new_code, auth.uid()) returning * into c;
  update profiles set role = 'teacher' where id = auth.uid() and role = 'student';
  return c;
end $$;

create or replace function public.join_class(join_code text) returns classes
language plpgsql security definer set search_path = public as $$
declare
  c classes;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select * into c from classes where code = upper(trim(join_code));
  if c.id is null then raise exception 'kode kelas tidak ditemukan'; end if;
  insert into class_members (class_id, user_id) values (c.id, auth.uid()) on conflict do nothing;
  return c;
end $$;

-- One row per student for the class teacher only: XP, discoveries, quizzes, practicums, pre/post averages.
create or replace function public.class_report(cid uuid) returns table (
  user_id uuid, display_name text, xp int, discoveries int, quizzes int, practicums int,
  pre_pct numeric, post_pct numeric, joined_at timestamptz
)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from classes where id = cid and teacher_id = auth.uid()) then
    raise exception 'bukan kelas Anda';
  end if;
  return query
  select p.id, p.display_name, p.xp,
    (select count(*)::int from discoveries d where d.user_id = p.id),
    (select count(*)::int from quiz_results q where q.user_id = p.id),
    (select count(*)::int from achievements a where a.user_id = p.id and a.kind = 'practicums'),
    (select round(avg(100.0 * t.score / t.total), 1) from pretest_results t where t.user_id = p.id),
    (select round(avg(100.0 * q.best / least(5, (select count(*) from quiz_questions x where x.lesson_slug = q.lesson_slug))), 1)
       from quiz_results q where q.user_id = p.id),
    m.joined_at
  from class_members m join profiles p on p.id = m.user_id
  where m.class_id = cid
  order by p.xp desc;
end $$;

grant execute on function public.create_class(text), public.join_class(text), public.class_report(uuid), public.delete_my_account() to authenticated;
