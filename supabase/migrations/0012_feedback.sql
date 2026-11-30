-- ========== Suggestions from the floating "Saran & bagikan" button (insert-only, like client_errors) ==========
create table if not exists feedback (
  id bigint generated always as identity primary key,
  message text not null check (char_length(message) between 1 and 1000),
  path text check (char_length(path) <= 300),
  user_agent text check (char_length(user_agent) <= 300),
  created_at timestamptz not null default now()
);
alter table feedback enable row level security;
drop policy if exists "anyone can suggest" on feedback;
create policy "anyone can suggest" on feedback for insert with check (true);
drop policy if exists "editors read feedback" on feedback;
create policy "editors read feedback" on feedback for select using (public.is_editor());
