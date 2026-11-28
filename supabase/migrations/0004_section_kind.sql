-- Worked examples, summaries and glossaries are lesson sections with a kind.
alter table lesson_sections add column if not exists kind text not null default 'konsep';
alter table lesson_sections drop constraint if exists lesson_sections_kind_check;
alter table lesson_sections add constraint lesson_sections_kind_check check (kind in ('konsep', 'contoh', 'rangkuman', 'glosarium'));
