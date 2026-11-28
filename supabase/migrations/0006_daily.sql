-- Streak days, daily challenges and equation puzzles are achievements too.
alter table achievements drop constraint if exists achievements_kind_check;
alter table achievements add constraint achievements_kind_check
  check (kind in ('flames', 'stations', 'molecules', 'atomChallenges', 'practicums', 'balanced', 'days', 'dailyDone'));

create or replace function public.award(kind text, item text) returns int
language plpgsql security definer set search_path = public as $$
declare
  gained int := 0;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  -- Dates come from the browser's local day, so allow one day either side of the server's UTC date.
  if kind in ('days', 'dailyDone') and (item !~ '^\d{4}-\d{2}-\d{2}$' or abs(item::date - current_date) > 1) then
    raise exception 'invalid date';
  end if;
  if kind = 'discovery' then
    insert into discoveries (user_id, reaction_id) values (auth.uid(), item) on conflict do nothing;
    if found then gained := 20; end if;
  else
    insert into achievements (user_id, kind, item) values (auth.uid(), kind, item) on conflict do nothing;
    if found then
      gained := case kind when 'flames' then 15 when 'stations' then 50 when 'molecules' then 10
        when 'atomChallenges' then 30 when 'practicums' then 150 when 'balanced' then 10 when 'dailyDone' then 25 else 0 end;
    end if;
  end if;
  update profiles set xp = xp + gained where id = auth.uid();
  return gained;
end $$;
