# Roadmap ChemLab 3D → Level Internasional

Tujuan: dari "proyek seru" menjadi platform belajar kimia yang **dipercaya sekolah**, **mudah ditemukan**, **bisa dipakai semua siswa**, dan **terbukti efeknya**.

Legenda: 🤖 dikerjakan Claude di kode · 👤 butuh tindakan pemilik proyek (akun, uang, atau orang).

Semua dikerjakan di branch `international`, satu commit per fase, lalu dibuka satu PR ke `main`.

## Status (28 November 2026)

| Fase | Status |
|---|---|
| A Kredibilitas, privasi, pemantauan | ✅ Kode selesai. 👤 A4 cari guru untuk review, A8 aktifkan Analytics di dashboard Vercel, A9 pasang SMTP |
| B Ditemukan & cepat | ✅ Selesai. 👤 B7 domain sendiri |
| C Aksesibilitas & kualitas | ✅ Selesai: axe WCAG 2.2 AA lolos di 12 halaman × 2 ukuran layar, 40 E2E, CI |
| D Bukti belajar & sekolah | ✅ D1–D3 selesai. 👤 D3 jadikan akun Anda `editor`; D4 Google Classroom ditunda |
| E Konten & pengalaman | ✅ 67 reaksi, 12 praktikum, suara, tutorial |
| F Internasionalisasi | ✅ F1–F3 selesai (antarmuka + semua nama). ⏳ F4 isi bab, soal, petunjuk praktikum, dan stasiun menunggu review guru |

**Belum diukur:** skor Lighthouse. Jalankan `npx lighthouse https://<domain> --view` setelah deploy.

---

## Fase A: Kredibilitas, privasi, pemantauan
| # | Item | Siapa |
|---|---|---|
| A1 | Kolom `source` diisi untuk setiap reaksi (asal persamaan dan ΔH), ditampilkan di panel reaksi | 🤖 |
| A2 | Pemetaan kurikulum per bab: Kurikulum Merdeka (Fase E/F), Cambridge IGCSE Chemistry 0620 (nomor topik), NGSS (HS-PS1-x), ditampilkan di halaman bab | 🤖 |
| A3 | Halaman **Tentang & Metodologi**: sumber data, status review, cara melaporkan kesalahan (GitHub Issues) | 🤖 |
| A4 | Status review per bab (`reviewed_by`, `reviewed_at`), dengan label "Belum direview guru" sampai terisi | 🤖 kolom + label · 👤 cari guru kimia untuk review |
| A5 | **Kebijakan Privasi** & **Syarat Layanan** (UU PDP; catatan GDPR/COPPA), catatan untuk siswa < 18 tahun | 🤖 draf · 👤 cek hukum jika komersial |
| A6 | **Unduh data saya** (JSON) & **Hapus akun** (RPC `delete_my_account`) | 🤖 |
| A7 | Error boundary dengan pesan ramah + pencatatan error ke tabel `client_errors` | 🤖 |
| A8 | Vercel Web Analytics + Speed Insights (tanpa cookie) | 🤖 · 👤 aktifkan di dashboard Vercel |
| A9 | SMTP sendiri untuk email login | 👤 (Resend/Brevo → Supabase Auth → SMTP) |

## Fase B: Mudah ditemukan & cepat
| # | Item | Siapa |
|---|---|---|
| B1 | Routing URL asli (`/materi/atom-unsur`) menggantikan `#/…`, link lama `#/` dialihkan otomatis, plus rewrite SPA di `vercel.json` | 🤖 |
| B2 | Judul & meta description per halaman, Open Graph/Twitter card, gambar OG, `lang`, canonical | 🤖 |
| B3 | `sitemap.xml` + `robots.txt` dibuat otomatis saat build | 🤖 |
| B4 | Code-splitting per halaman, KaTeX dimuat saat dibutuhkan, data materi dipisah dari bundle utama | 🤖 |
| B5 | Pengaturan grafis Rendah/Sedang/Tinggi (bayangan, resolusi) + deteksi perangkat lemah | 🤖 |
| B6 | **PWA**: bisa dipasang di HP dan dipakai offline | 🤖 |
| B7 | Domain sendiri (misalnya `chemlab.id`) | 👤 beli domain → `vercel domains add` |

## Fase C: Aksesibilitas (WCAG 2.2 AA) & kualitas
| # | Item | Siapa |
|---|---|---|
| C1 | Panel **Pengaturan**: mode buta warna (nama warna ditulis di setiap perubahan warna), kurangi gerakan, ukuran teks | 🤖 |
| C2 | Link "Lewati ke konten", fokus pindah ke judul saat ganti halaman, landmark yang benar | 🤖 |
| C3 | Tombol kontrol 3D (putar kiri/kanan, zoom) yang bisa dipakai lewat keyboard | 🤖 |
| C4 | Audit kontras warna token dan perbaikannya | 🤖 |
| C5 | Test E2E **Playwright** (alur utama + screenshot HP/desktop) + pemeriksaan **axe** otomatis | 🤖 |
| C6 | **GitHub Actions**: lint, unit test, build, dan E2E di setiap PR | 🤖 |

## Fase D: Bukti belajar & fitur sekolah
| # | Item | Siapa |
|---|---|---|
| D1 | **Pre-test** 3 soal sebelum membaca bab; profil menampilkan kenaikan skor (pre → post) | 🤖 |
| D2 | **Mode Guru**: buat kelas (kode gabung), siswa bergabung, guru melihat rekap XP, kuis, praktikum, dan kenaikan skor | 🤖 |
| D3 | **Editor Konten** (role `editor`): edit reaksi & soal dengan validasi (reaksi setara, persamaan valid) | 🤖 · 👤 jadikan akun Anda `editor` lewat SQL |
| D4 | Integrasi Google Classroom | 👤 butuh verifikasi OAuth Google. Ditunda, kode gabung kelas jadi pengganti sementara |

## Fase E: Konten & pengalaman
| # | Item | Siapa |
|---|---|---|
| E1 | Reaksi 27 → **60+** (uji kation/anion, redoks, organik: esterifikasi, saponifikasi, Fehling, Tollens, biuret). 100+ setelah review guru | 🤖 |
| E2 | Praktikum 6 → **12** (Fe–SCN, kalorimeter, natrium + air, laju pualam, uji karbohidrat & protein, uji ion sulfat/klorida) | 🤖 |
| E3 | **Efek suara** (disintesis Web Audio, tanpa file) + tombol mute | 🤖 |
| E4 | **Tutorial pertama kali** bersama Prof. Atom | 🤖 |

## Fase F: Internasionalisasi
| # | Item | Siapa |
|---|---|---|
| F1 | Infrastruktur i18n + pemilih bahasa (ID/EN), simpan pilihan | 🤖 |
| F2 | Seluruh teks antarmuka dalam bahasa Inggris | 🤖 |
| F3 | Nama bahan, reaksi, unsur, judul bab, dan praktikum dalam bahasa Inggris | 🤖 |
| F4 | Isi bab & 264 soal dalam bahasa Inggris | 🤖 **setelah** review guru (A4), supaya tidak menerjemahkan isi yang masih bisa berubah |

---

## Database
Satu migrasi baru `0003_international.sql`: kolom review & kurikulum, `client_errors`, `delete_my_account()`, `classes`, `class_members`, `pretest_results`, kebijakan RLS guru, plus `seed.sql` baru. 👤 Jalankan di SQL Editor (atau tambahkan `SUPABASE_DB_URL` ke `.env` supaya saya yang menjalankan).

## Definisi selesai
- Semua test unit + E2E + axe lolos di GitHub Actions.
- Lighthouse (HP): Performance ≥ 80 di halaman non-3D, Accessibility ≥ 95, SEO ≥ 95.
- Setiap item 🤖 di atas sudah ada di PR. Setiap item 👤 punya instruksi langkah demi langkah.
