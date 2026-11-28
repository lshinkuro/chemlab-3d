-- Quizzes now draw 5 random questions per attempt from a larger bank, so a perfect score is 5 (or the bank size if smaller).
create or replace function public.submit_quiz(lesson text, correct int) returns int
language plpgsql security definer set search_path = public as $$
declare
  total int;
  prev int;
  gained int;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select least(5, count(*)) into total from quiz_questions where lesson_slug = lesson; -- keep in sync with QUIZ_SIZE in src/lib/quiz.ts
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
