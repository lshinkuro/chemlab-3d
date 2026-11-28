import { reactions } from '../engine/reactionEngine'
import { lessons } from '../data/lessons'

const ISSUES = 'https://github.com/lshinkuro/chemlab-3d/issues/new'

export function AboutPage() {
  const reviewed = lessons.filter((l) => l.reviewedBy).length
  return (
    <article className="page prose">
      <h1>Tentang & Metodologi</h1>
      <p>
        ChemLab 3D adalah laboratorium kimia virtual untuk siswa SMA/MA. Di sini siswa bisa bereksperimen dengan aman, melihat
        kenapa sebuah reaksi terjadi, dan belajar sesuai kurikulum.
      </p>

      <h2>Status review materi</h2>
      <p>
        <b>{reviewed} dari {lessons.length} bab</b> sudah direview guru kimia. Bab yang belum direview diberi label
        "⏳ Belum direview guru" di halamannya. Gunakan materi tersebut sebagai pelengkap, bukan satu-satunya sumber.
      </p>

      <h2>Dari mana datanya?</h2>
      <ul>
        <li><b>Data unsur</b> (massa atom, keelektronegatifan, titik leleh/didih, massa jenis, energi ionisasi): PubChem Periodic Table, National Library of Medicine (AS).</li>
        <li><b>Perubahan entalpi (ΔH)</b>: dihitung dari entalpi pembentukan standar (tabel NBS / CRC Handbook of Chemistry and Physics). Sumber tiap reaksi ditampilkan di panel reaksi.</li>
        <li><b>Konfigurasi elektron</b>: dihitung dengan asas Aufbau, termasuk pengecualian yang diketahui (Cr, Cu, Mo, Ag, Au, dan lain-lain).</li>
        <li><b>Pemetaan kurikulum</b>: Kurikulum Merdeka (Fase E/F), Cambridge IGCSE Chemistry 0620, dan NGSS HS-PS1.</li>
      </ul>

      <h2>Batasan simulasi</h2>
      <ul>
        <li>Larutan dianggap ideal: kalor jenis = air, dan pH asam/basa lemah memakai rumus √(Ka·M).</li>
        <li>Reaksi berlangsung sampai pereaksi pembatas habis. Kesetimbangan hanya digambarkan secara kualitatif.</li>
        <li>Reaksi berlabel <i>disederhanakan</i> menghilangkan detail tertentu agar mudah dipahami. Ada {reactions.filter((r) => r.simplified).length} reaksi seperti itu.</li>
        <li>Beberapa reaksi (natrium + air, asam sulfat pekat) <b>berbahaya di dunia nyata</b>. Jangan dicoba tanpa guru dan alat pelindung.</li>
      </ul>

      <h2>Menemukan kesalahan?</h2>
      <p>
        Laporkan lewat <a href={ISSUES} target="_blank" rel="noreferrer">GitHub Issues</a>. Sebutkan bab atau reaksinya, apa
        yang salah, dan sumber yang benar. Setiap laporan akan diperiksa.
      </p>

      <h2>Kode sumber</h2>
      <p>
        Proyek ini terbuka di <a href="https://github.com/lshinkuro/chemlab-3d" target="_blank" rel="noreferrer">github.com/lshinkuro/chemlab-3d</a>.
      </p>
    </article>
  )
}

// shortcut: draft policy text for an educational project; have it checked by a lawyer before commercial use.
export function PrivacyPage() {
  return (
    <article className="page prose">
      <h1>Kebijakan Privasi</h1>
      <p><i>Berlaku sejak 28 November 2026.</i> Kebijakan ini disusun dengan mengacu pada UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).</p>

      <h2>Data yang kami kumpulkan</h2>
      <ul>
        <li><b>Tanpa akun:</b> progres (XP, badge, skor kuis, reaksi yang ditemukan) hanya disimpan di browser perangkatmu (localStorage) dan tidak dikirim ke server.</li>
        <li><b>Dengan akun:</b> alamat email, nama tampilan, progres belajar, skor pre-test dan kuis, laporan praktikum, dan keanggotaan kelas (jika bergabung dengan kelas guru).</li>
        <li><b>Data teknis:</b> statistik kunjungan anonim tanpa cookie (Vercel Web Analytics), ukuran kecepatan halaman, dan catatan error (pesan error, halaman, jenis browser) tanpa data pribadi.</li>
      </ul>

      <h2>Untuk apa datanya dipakai</h2>
      <ul>
        <li>Menyimpan dan menyinkronkan progres belajarmu di semua perangkat.</li>
        <li>Menampilkan rekap belajar kepada guru <b>hanya</b> untuk kelas yang kamu ikuti sendiri.</li>
        <li>Memperbaiki error dan meningkatkan materi. Kami <b>tidak</b> menjual data dan <b>tidak</b> menampilkan iklan.</li>
      </ul>

      <h2>Siswa di bawah 18 tahun</h2>
      <p>
        Jika kamu berusia di bawah 18 tahun, buat akun dengan sepengetahuan orang tua/wali atau gurumu. Bermain tanpa akun selalu
        bisa, dan tidak ada data yang dikirim ke server.
      </p>

      <h2>Penyimpanan & keamanan</h2>
      <p>
        Data akun disimpan di Supabase (PostgreSQL) dengan Row Level Security: setiap siswa hanya bisa membaca datanya sendiri.
        Koneksi selalu terenkripsi (HTTPS).
      </p>

      <h2>Hak kamu</h2>
      <ul>
        <li><b>Melihat & mengunduh</b> semua datamu: Profil → "Unduh data saya".</li>
        <li><b>Menghapus akun</b> beserta seluruh datanya secara permanen: Profil → "Hapus akun".</li>
        <li><b>Memperbaiki</b> nama tampilan, dan menarik persetujuan kapan saja dengan menghapus akun.</li>
      </ul>

      <h2>Kontak</h2>
      <p>
        Pertanyaan tentang privasi bisa dikirim lewat <a href={ISSUES} target="_blank" rel="noreferrer">GitHub Issues</a>{' '}
        (jangan menulis data pribadi di sana).
      </p>
    </article>
  )
}

export function TermsPage() {
  return (
    <article className="page prose">
      <h1>Syarat Layanan</h1>
      <p><i>Berlaku sejak 28 November 2026.</i></p>
      <ol>
        <li><b>Untuk pembelajaran.</b> ChemLab 3D adalah simulasi edukatif. Hasil simulasi adalah model yang disederhanakan, bukan pengganti praktikum di laboratorium sungguhan.</li>
        <li><b>Keselamatan.</b> Jangan mencoba reaksi berbahaya di rumah. Percobaan nyata harus dilakukan dengan pengawasan guru dan alat pelindung diri.</li>
        <li><b>Akun.</b> Kamu bertanggung jawab menjaga akses ke email yang dipakai untuk masuk. Satu akun untuk satu orang.</li>
        <li><b>Perilaku.</b> Dilarang menyalahgunakan layanan, misalnya mengakali XP, mengganggu server, atau mengakses data orang lain.</li>
        <li><b>Konten.</b> Materi disusun sebaik mungkin, tetapi bisa mengandung kesalahan. Lihat status review di setiap bab dan laporkan kesalahan yang kamu temukan.</li>
        <li><b>Perubahan.</b> Syarat ini dapat diperbarui. Perubahan penting akan diumumkan di halaman ini.</li>
      </ol>
      <p>Lihat juga <a href="/privasi">Kebijakan Privasi</a>.</p>
    </article>
  )
}
