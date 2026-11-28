-- ChemLab 3D: content tables (public read, editor write) + per-user progress (owner only).

-- ========== CONTENT ==========
create table if not exists lessons (
  slug text primary key,
  no int unique not null,
  kelas int not null check (kelas in (10, 11, 12)),
  title text not null,
  emoji text,
  hook text,
  scientists text[] not null default '{}',
  try_in text check (try_in in ('lab', 'atom')),
  published boolean not null default true
);

create table if not exists lesson_sections (
  id bigint generated always as identity primary key,
  lesson_slug text not null references lessons (slug) on delete cascade,
  position int not null,
  title text not null,
  text text[] not null,
  ce text[] not null default '{}',
  unique (lesson_slug, position)
);

create table if not exists quiz_questions (
  id bigint generated always as identity primary key,
  lesson_slug text not null references lessons (slug) on delete cascade,
  position int not null,
  q text not null,
  options text[] not null,
  answer int not null,
  why text,
  unique (lesson_slug, position),
  check (answer >= 0 and answer < array_length(options, 1))
);

create table if not exists chemicals (
  id text primary key,
  name text not null,
  formula text not null,
  state text not null check (state in ('aq', 'l', 's', 'g')),
  shelf text,
  color text,
  acid real,
  base real,
  ka real,
  kb real,
  indicator jsonb,
  pour_ml real,
  pour_mol real,
  hazards text[] not null default '{}',
  sort int not null default 0
);

create table if not exists reactions (
  id text primary key,
  name text not null,
  reactants jsonb not null,
  products jsonb not null,
  conditions jsonb,
  equation text not null,
  type text not null,
  delta_h real,
  effects jsonb not null default '[]',
  explanation text not null,
  simplified boolean not null default false,
  no_balance boolean not null default false,
  rarity text not null default 'common' check (rarity in ('common', 'rare', 'epic')),
  priority int not null default 0,
  lesson_slug text references lessons (slug) on delete set null,
  source text,
  published boolean not null default true
);

create table if not exists elements (
  z int primary key check (z between 1 and 118),
  symbol text not null unique,
  name text not null,
  latin_name text,
  mass real,
  en real, mp real, bp real, density real, radius real, ie real,
  state text, ox text, year text, cpk text,
  fact text,
  uses text[] not null default '{}',
  in_human_body text,
  stable_neutrons int[]
);

create table if not exists scientists (
  id text primary key,
  name text not null,
  years text,
  fact text,
  look jsonb not null
);

create table if not exists practicums (
  id text primary key,
  title text not null,
  icon text,
  kelas int,
  tujuan text not null,
  teori text,
  kesimpulan text,
  alat text[] not null default '{}',
  bahan text[] not null default '{}',
  allowed text[] not null default '{}',
  steps jsonb not null,
  report jsonb not null,
  questions jsonb not null,
  sort int not null default 0,
  published boolean not null default true
);

-- ========== USERS & PROGRESS ==========
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text,
  school text,
  role text not null default 'student' check (role in ('student', 'teacher', 'editor')),
  xp int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists discoveries (
  user_id uuid not null references profiles on delete cascade,
  reaction_id text not null references reactions on delete cascade,
  found_at timestamptz not null default now(),
  primary key (user_id, reaction_id)
);

create table if not exists quiz_results (
  user_id uuid not null references profiles on delete cascade,
  lesson_slug text not null references lessons on delete cascade,
  best int not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_slug)
);

create table if not exists badges (
  user_id uuid not null references profiles on delete cascade,
  badge_id text not null,
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

-- flames, stations, molecules, atom challenges, practicums
create table if not exists achievements (
  user_id uuid not null references profiles on delete cascade,
  kind text not null check (kind in ('flames', 'stations', 'molecules', 'atomChallenges', 'practicums')),
  item text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, kind, item)
);

create table if not exists practicum_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles on delete cascade,
  practicum_id text not null references practicums on delete cascade,
  score int,
  report jsonb,
  finished_at timestamptz not null default now()
);

-- New sign-ups get a profile automatically.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_editor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'editor')
$$;

-- XP is only granted by the server, once per item, so it cannot be inflated from the browser console.
create or replace function public.award(kind text, item text) returns int
language plpgsql security definer set search_path = public as $$
declare
  gained int := 0;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if kind = 'discovery' then
    insert into discoveries (user_id, reaction_id) values (auth.uid(), item) on conflict do nothing;
    if found then gained := 20; end if;
  else
    insert into achievements (user_id, kind, item) values (auth.uid(), kind, item) on conflict do nothing;
    if found then
      gained := case kind when 'flames' then 15 when 'stations' then 50 when 'molecules' then 10
        when 'atomChallenges' then 30 when 'practicums' then 150 else 0 end;
    end if;
  end if;
  update profiles set xp = xp + gained where id = auth.uid();
  return gained;
end $$;

create or replace function public.submit_quiz(lesson text, correct int) returns int
language plpgsql security definer set search_path = public as $$
declare
  total int;
  prev int;
  gained int;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select count(*) into total from quiz_questions where lesson_slug = lesson;
  if correct < 0 or correct > total then raise exception 'invalid score'; end if;
  select best into prev from quiz_results where user_id = auth.uid() and lesson_slug = lesson;
  prev := coalesce(prev, 0);
  if correct <= prev then return 0; end if;
  gained := (correct - prev) * 10 + case when correct = total then 50 else 0 end;
  insert into quiz_results (user_id, lesson_slug, best) values (auth.uid(), lesson, correct)
    on conflict (user_id, lesson_slug) do update set best = excluded.best, updated_at = now();
  update profiles set xp = xp + gained where id = auth.uid();
  return gained;
end $$;

-- ========== ROW LEVEL SECURITY ==========
do $$
declare t text;
begin
  foreach t in array array['lessons', 'lesson_sections', 'quiz_questions', 'chemicals', 'reactions', 'elements', 'scientists', 'practicums'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "read %1$s" on %1$I', t);
    execute format('create policy "read %1$s" on %1$I for select using (true)', t);
    execute format('drop policy if exists "edit %1$s" on %1$I', t);
    execute format('create policy "edit %1$s" on %1$I for all using (public.is_editor()) with check (public.is_editor())', t);
  end loop;
end $$;

alter table profiles enable row level security;
drop policy if exists "own profile" on profiles;
create policy "own profile" on profiles for select using (id = auth.uid());
drop policy if exists "rename self" on profiles;
create policy "rename self" on profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- Students may change their name/school, never their role or XP.
revoke update on profiles from authenticated;
grant update (display_name, school) on profiles to authenticated;

do $$
declare t text;
begin
  foreach t in array array['discoveries', 'quiz_results', 'achievements', 'practicum_results', 'badges'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "own rows" on %I', t);
    execute format('create policy "own rows" on %I for select using (user_id = auth.uid())', t);
  end loop;
end $$;
-- Writes to progress go through award()/submit_quiz(); badges and practicum reports are inserted by the owner.
drop policy if exists "own badges" on badges;
create policy "own badges" on badges for insert with check (user_id = auth.uid());
drop policy if exists "own reports" on practicum_results;
create policy "own reports" on practicum_results for insert with check (user_id = auth.uid());
