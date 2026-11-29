-- Second university course: kelas 14 = Kuliah · Kimia Organik.
alter table lessons drop constraint if exists lessons_kelas_check;
alter table lessons add constraint lessons_kelas_check check (kelas in (10, 11, 12, 13, 14));
