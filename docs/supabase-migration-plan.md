# Plan Migrasi ChemLab 3D ke Supabase

## 1. Tujuan

Saat ini semua materi (bab, reaksi, bahan kimia, unsur, tokoh, praktikum) ditulis langsung di kode (`src/data/*`). Menambah satu reaksi atau satu soal kuis berarti mengubah kode lalu deploy ulang. Progres siswa hanya ada di `localStorage`, jadi hilang kalau ganti perangkat.

Setelah migrasi:

1. **Materi di database.** Guru atau admin bisa menambah dan memperbaiki materi tanpa menyentuh kode. Inilah yang membuat materi bisa terus bertambah.
2. **Akun siswa.** Progres (XP, badge, Buku Reaksi, skor kuis, laporan praktikum) tersinkron di semua perangkat.
3. **Fondasi fase lanjut:** Mode Guru (kelas, tugas, nilai) dan leaderboard.

> Catatan jujur: Supabase sendiri **tidak** membuat materi lebih lengkap. Supabase menyediakan tempat agar materi bisa ditambah dengan mudah. Penambahan kontennya ada di **Fase 5** di bawah.

## 2. Inventaris data sekarang

| Data | Lokasi | Jumlah | Catatan migrasi |
|---|---|---|---|
| Bab materi + subbab + kuis | `src/data/lessons.ts` | 26 bab, ±90 subbab, ±80 soal | Dipecah ke 3 tabel |
| Bahan kimia | `src/data/chemicals.json` | 57 | Langsung 1 tabel |
| Reaksi | `src/data/reactions.json` | 27 | Kolom `jsonb` untuk reaktan, produk, kondisi, efek |
| Unsur | `src/data/periodic.ts` + `pubchem-elements.json` | 118 | Posisi dan konfigurasi tetap dihitung di kode, data mentah ke tabel |
| Unsur untuk Atom Builder | `src/data/elements.json` | 20 (isotop stabil) | Digabung ke tabel `elements` (kolom `stable_neutrons`) |
| Tokoh ilmuwan | `src/data/scientists.ts` | 22 | Kolom `look` berupa `jsonb` |
| Praktikum | `src/data/guides.ts` | 6 | ⚠️ Langkahnya berisi **fungsi** TS, perlu diubah dulu menjadi data deklaratif (lihat §4) |
| Resep Meja Campur | `src/data/guides.ts` | 29 (otomatis dari reaksi) | Tidak dipindah: tetap dibuat otomatis dari tabel `reactions` |
| Molekul preset & alotrop | `src/engine/molecules.ts` | 9 + 4 | Tetap di kode (geometri, bukan materi) |
| Progres siswa | `localStorage` (`chemlab-progress`) | per perangkat | Pindah ke tabel progres per user |

**Yang tetap di kode:** mesin reaksi, perhitungan pH/suhu/stoikiometri, geometri molekul, semua 3D. Database hanya menyimpan **data**, bukan logika.

## 3. Skema database

```sql
-- ========== KONTEN (semua orang boleh baca, hanya editor boleh tulis) ==========
create table chemicals (
  id text primary key,                 -- 'HCl', 'CuSO45H2O'
  name text not null,
  formula text not null,               -- format mhchem
  state text not null check (state in ('aq','l','s','g')),
  shelf text,                          -- seksi rak; null = hanya produk
  color text, acid real, base real, ka real, kb real,
  indicator jsonb,                     -- [[pH, warna], ...]
  pour_ml real, pour_mol real,
  hazards text[] default '{}',
  sort int default 0
);

create table reactions (
  id text primary key,
  name text not null,
  reactants jsonb not null,            -- {"HCl":1,"NaOH":1}
  products jsonb not null,
  conditions jsonb,                    -- {"minTemp":110,"catalyst":"KI","needsWater":true}
  equation text not null,
  type text not null,
  delta_h real,                        -- kJ, null = tidak diketahui
  effects jsonb not null default '[]',
  explanation text not null,
  simplified boolean default false,
  no_balance boolean default false,
  rarity text not null default 'common',
  priority int not null default 0,     -- urutan prioritas (sekarang = urutan array)
  lesson_slug text references lessons(slug),
  source text                          -- referensi (buku / PubChem)
);

create table elements (
  z int primary key,
  symbol text not null, name text not null, latin_name text,
  mass real, en real, mp real, bp real, density real, radius real, ie real,
  state text, ox text, year text, cpk text,
  fact text, uses text[], in_human_body text,
  stable_neutrons int[]                -- untuk Atom Builder
);

create table scientists (
  id text primary key, name text not null, years text, fact text,
  look jsonb not null                  -- {hair, hairColor, skin, beard, ...}
);

create table lessons (
  slug text primary key, no int unique not null, kelas int not null,
  title text not null, emoji text, hook text,
  scientists text[] default '{}', try_in text,
  published boolean default true
);
create table lesson_sections (
  id bigint generated always as identity primary key,
  lesson_slug text references lessons(slug) on delete cascade,
  position int not null, title text not null,
  text text[] not null, ce text[] default '{}'
);
create table quiz_questions (
  id bigint generated always as identity primary key,
  lesson_slug text references lessons(slug) on delete cascade,
  position int not null, q text not null,
  options text[] not null, answer int not null, why text,
  check (answer >= 0 and answer < array_length(options, 1))
);

create table practicums (
  id text primary key, title text not null, icon text, kelas int,
  tujuan text, teori text, kesimpulan text,
  alat text[], bahan text[], allowed text[],
  steps jsonb not null,                -- langkah deklaratif, lihat §4
  report jsonb not null,               -- baris laporan deklaratif
  questions jsonb not null
);

-- ========== PENGGUNA & PROGRES (hanya pemilik yang boleh baca/tulis) ==========
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text, school text,
  role text not null default 'student' check (role in ('student','teacher','editor')),
  xp int not null default 0,
  created_at timestamptz default now()
);
create table discoveries (user_id uuid references profiles on delete cascade, reaction_id text references reactions, found_at timestamptz default now(), primary key (user_id, reaction_id));
create table quiz_results (user_id uuid references profiles on delete cascade, lesson_slug text references lessons, best int not null, updated_at timestamptz default now(), primary key (user_id, lesson_slug));
create table badges (user_id uuid references profiles on delete cascade, badge_id text, earned_at timestamptz default now(), primary key (user_id, badge_id));
create table achievements (user_id uuid references profiles on delete cascade, kind text, item text, primary key (user_id, kind, item)); -- flames, stations, molecules, atomChallenges
create table practicum_results (
  id bigint generated always as identity primary key,
  user_id uuid references profiles on delete cascade, practicum_id text references practicums,
  score int, report jsonb, finished_at timestamptz default now()
);
```

**Row Level Security (wajib, karena aplikasi memakai anon key langsung dari browser):**

- Tabel konten: `select` untuk semua orang (`anon` dan `authenticated`). `insert/update/delete` hanya jika `profiles.role = 'editor'`.
- Tabel progres: semua operasi hanya jika `user_id = auth.uid()`.
- `profiles.role` dan `profiles.xp` tidak boleh diubah langsung oleh siswa. XP ditambah lewat fungsi RPC `award_xp(kind, item)` (security definer) yang memvalidasi jumlahnya, supaya XP tidak bisa diakali dari console browser.

## 4. Perubahan kode yang dibutuhkan

### 4.1 Langkah praktikum jadi data
Sekarang `check` berupa fungsi, padahal database hanya bisa menyimpan data. Fungsi diganti dengan bentuk deklaratif yang ditafsirkan oleh satu fungsi `evaluate()` di kode:

```json
{ "text": "Tuang HCl dua kali (20 mL)", "target": "HCl", "check": { "totalMl": ["HCl", 20] } }
{ "text": "Teteskan NaOH sampai merah muda", "target": "NaOH", "check": { "color": "#ff4fa3" } }
{ "text": "Pakai kacamata", "manual": true }
```
Jenis check yang dibutuhkan (cukup untuk 6 praktikum yang ada): `poured`, `totalMl`, `reacted`, `empty`, `color`, `pHBetween` + `has`, `tempAtLeast`, `manual`. Baris laporan juga dibuat deklaratif: `totalMl`, `tempAfter`, `highestTemp`, `lowestTemp`, `ratio`, `text`.

### 4.2 Content store
- `src/lib/supabase.ts`: satu klien `@supabase/supabase-js`.
- `src/stores/contentStore.ts`: memuat semua tabel konten sekali saat aplikasi dibuka (ukurannya < 500 KB).
- **Fallback offline:** isi JSON sekarang tetap dibundel sebagai cadangan. Kalau Supabase tidak terjangkau (misalnya Wi-Fi sekolah lemah), aplikasi tetap jalan dengan data bawaan.
- Mesin reaksi tidak lagi `import` JSON saat modul dimuat. Datanya diberikan lewat `setContent({chemicals, reactions})`, dan test tetap memakai data lokal.

### 4.3 Auth & progres
- Login: magic link email + Google (Supabase Auth). Tanpa login tetap bisa main (progres lokal seperti sekarang).
- Saat pertama login, progres di `localStorage` **digabung** ke akun (ambil nilai terbaik), jadi tidak ada yang hilang.
- `progressStore` menulis ke Supabase (optimistic) dan tetap menyimpan salinan lokal.

### 4.4 Env vars (Vite)
Browser memakai `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY` (atau `VITE_SUPABASE_ANON_KEY`). Skrip migrasi/seed memakai `SUPABASE_DB_URL` (connection string Postgres, **tanpa** awalan `VITE_` supaya tidak pernah masuk bundle browser). Untuk deploy di Vercel, kedua variabel `VITE_` juga harus ditambahkan di Project Settings → Environment Variables.

## 5. Tahapan

### Fase 1: Persiapan (tanpa mengubah perilaku aplikasi)
- [x] `git init` dan commit kondisi sekarang (titik rollback `2b7300c`). Migrasi dikerjakan di branch `supabase-migration`.
- [x] Ubah langkah & laporan praktikum menjadi deklaratif (§4.1): sekarang di `src/data/practicums.json`, ditafsirkan oleh `evaluate()` / `fillTemplate()` di `src/data/guides.ts`. Test `guides.test.ts` tetap hijau.

### Fase 2: Provisioning
- [x] `vercel link` (project `lshinkuros-projects/chemlab-3d`)
- [x] ~~`vercel integration add supabase`~~ → diganti project Supabase milik sendiri. Env `VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY` di `.env` (di-ignore git). Koneksi teruji.
- [x] Buat tabel: `npm run db:migrate` (butuh `SUPABASE_DB_URL`) **atau** tempel `supabase/migrations/0001_init.sql` di SQL Editor. Sudah diuji di Postgres lokal (PGlite), dan file ini aman dijalankan ulang. Skema + RLS siap di `supabase/migrations/0001_init.sql` (dijalankan lewat `scripts/db.ts`, tanpa perlu Supabase CLI)

### Fase 3: Seed konten
- [x] Isi data: `npm run db:seed` **atau** tempel `supabase/seed.sql` (hasil `npm run db:sql`) di SQL Editor. Sudah diuji, dan aman dijalankan ulang. Ia membaca data TS/JSON sekarang lalu `upsert` lewat koneksi Postgres langsung (hanya di lokal).
- [x] Test round trip `src/lib/content.test.ts`: data → baris DB → dibaca aplikasi = persis sama dengan data bawaan
- [x] Bandingkan jumlah baris DB dengan data lokal (26 / 57 / 27 / 118 / 22 / 6): semua cocok. RLS teruji: anon tidak bisa menulis konten, membaca profil, atau memanggil `award()`.

### Fase 4: Aplikasi membaca dari Supabase
- [x] `src/lib/content.ts`: memuat 8 tabel dari Supabase, mengganti data bawaan, dan menghitung ulang resep Meja Campur. Reaksi yang merujuk bahan tak dikenal dilewati.
- [x] Fallback: data bawaan, lalu salinan terakhir di `localStorage` kalau Supabase tidak terjangkau
- [x] Login magic link + sinkron progres (`src/lib/sync.ts`, `AccountBox`): progres lokal dikirim saat login, total XP diambil dari server, progres lokal dihapus saat keluar (laptop bersama)
- [x] Laporan praktikum tersimpan di `practicum_results` (jika login)
- [ ] Supabase → Authentication → URL Configuration: tambahkan `http://localhost:5173` dan domain Vercel ke Redirect URLs
- [ ] Deploy preview ke Vercel, uji di HP dan laptop

### Fase 5: Materi lebih lengkap (setelah DB jalan)
- [ ] Halaman **Editor Konten** (khusus role `editor`): tambah/ubah bab, subbab, soal, reaksi, fakta unsur, dengan validasi yang sama seperti test (reaksi setara, persamaan valid)
- [ ] Target konten:
  - Reaksi: 28 → **100+** (uji kation/anion, redoks lanjut, organik: esterifikasi, saponifikasi, uji Fehling/Tollens/biuret)
  - Kuis: 3 → **10 soal per bab**, plus tipe isian
  - Fakta seru, kegunaan, dan "di tubuh" untuk **118 unsur** (sekarang ±35)
  - Praktikum: 6 → **15** sesuai daftar di plan awal (sel volta, laju reaksi pualam, Ksp, Tyndall, kesetimbangan Fe–SCN, dan lain-lain)
- [ ] Kolom `source` diisi untuk setiap reaksi, lalu di-review guru kimia sebelum `published = true`

## 6. Risiko & mitigasi

| Risiko | Mitigasi |
|---|---|
| Internet sekolah lambat atau mati | Fallback data bundel, dan konten di-cache di `localStorage` setelah pemuatan pertama |
| XP/badge diakali lewat console | RLS + RPC `award_xp` di server, bukan update langsung |
| Editor memasukkan reaksi salah (tidak setara) | Validasi di form editor + constraint DB + review sebelum publish |
| Data dari DB berbeda dengan test | Skrip seed dari satu sumber; test validasi dijalankan juga terhadap ekspor DB |
| Kuota paket gratis Supabase | Konten dibaca sekali per sesi; batas paket gratis jauh di atas kebutuhan satu sekolah |

## 7. Yang dibutuhkan dari pemilik proyek
1. Persetujuan untuk membuat project Vercel dan resource Supabase (paket gratis) di akun Vercel yang sedang login, **atau** URL + anon key project Supabase yang sudah ada.
2. Untuk login Google: Client ID OAuth dari Google Cloud (bisa menyusul, magic link email jalan duluan).
