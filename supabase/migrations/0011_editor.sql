-- Web editor: save a whole chapter (meta + ordered sections) or a whole question bank in one transaction,
-- so reordering and deleting never leaves a half-written chapter. Editors only.

create or replace function public.save_lesson(p_slug text, p_meta jsonb, p_sections jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_editor() then raise exception 'not an editor'; end if;
  if not exists (select 1 from lessons where slug = p_slug) then raise exception 'unknown lesson %', p_slug; end if;
  if jsonb_array_length(p_sections) = 0 then raise exception 'a lesson needs at least one section'; end if;
  update lessons set title = p_meta->>'title', emoji = p_meta->>'emoji', hook = p_meta->>'hook' where slug = p_slug;
  delete from lesson_sections where lesson_slug = p_slug;
  insert into lesson_sections (lesson_slug, position, title, text, ce, kind)
  select p_slug, (t.ord - 1)::int, t.s->>'title',
         array(select jsonb_array_elements_text(t.s->'text')),
         array(select jsonb_array_elements_text(coalesce(t.s->'ce', '[]'::jsonb))),
         coalesce(t.s->>'kind', 'konsep')
  from jsonb_array_elements(p_sections) with ordinality as t(s, ord);
end $$;

create or replace function public.save_quiz(p_slug text, p_questions jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_editor() then raise exception 'not an editor'; end if;
  if not exists (select 1 from lessons where slug = p_slug) then raise exception 'unknown lesson %', p_slug; end if;
  delete from quiz_questions where lesson_slug = p_slug;
  insert into quiz_questions (lesson_slug, position, q, options, answer, why)
  select p_slug, (t.ord - 1)::int, t.x->>'q',
         array(select jsonb_array_elements_text(t.x->'options')),
         (t.x->>'answer')::int, t.x->>'why'
  from jsonb_array_elements(p_questions) with ordinality as t(x, ord);
end $$;

revoke execute on function public.save_lesson(text, jsonb, jsonb) from anon;
revoke execute on function public.save_quiz(text, jsonb) from anon;
