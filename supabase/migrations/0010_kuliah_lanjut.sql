-- Remaining core courses: 16 = Kimia Fisik, 17 = Kimia Anorganik, 18 = Biokimia.
alter table lessons drop constraint if exists lessons_kelas_check;
alter table lessons add constraint lessons_kelas_check check (kelas in (10, 11, 12, 13, 14, 15, 16, 17, 18));
