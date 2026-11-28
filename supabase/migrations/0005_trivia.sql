-- "Serba-serbi" page: chemistry history, odd facts, mixtures, household tricks, small-business ideas.
create table if not exists trivia (
  id text primary key,
  category text not null check (category in ('sejarah', 'fakta', 'campuran', 'trik', 'bisnis')),
  emoji text,
  title text not null,
  text text not null,
  ce text,
  safety text,
  sort int not null default 0,
  published boolean not null default true
);

alter table trivia enable row level security;
drop policy if exists "read trivia" on trivia;
create policy "read trivia" on trivia for select using (true);
drop policy if exists "edit trivia" on trivia;
create policy "edit trivia" on trivia for all using (public.is_editor()) with check (public.is_editor());
