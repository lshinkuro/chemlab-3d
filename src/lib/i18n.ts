import { EN } from '../data/en'
import { useSettings, type Lang } from '../stores/settingsStore'

// UI strings are written in Indonesian in the components; this maps them to English.
// Missing keys fall back to Indonesian, so an untranslated string never breaks the page.
const UI: Record<string, string> = {
  // navigation & shell
  Beranda: 'Home', Materi: 'Lessons', 'Lab 3D': '3D Lab', Praktikum: 'Practicals', 'Tabel Periodik': 'Periodic Table', 'Atom Builder': 'Atom Builder',
  Menu: 'Menu', Pengaturan: 'Settings', 'Lewati ke konten': 'Skip to content', 'Memuat…': 'Loading…', 'Mode Guru': 'Teacher Mode',
  'Tentang & metodologi': 'About & methodology', Privasi: 'Privacy', Syarat: 'Terms', 'Laporkan kesalahan': 'Report a mistake',
  '⚠️ Simulasi ini untuk pembelajaran. Jangan mencoba reaksi berbahaya di rumah.': '⚠️ This simulation is for learning. Do not try dangerous reactions at home.',
  'Isi bab ini belum tersedia dalam bahasa Inggris. Terjemahan menyusul setelah materi direview guru.': 'This content is not yet available in English. Translation follows once teachers have reviewed it.',
  // home
  'Kimia SMA yang bisa kamu coba sendiri.': 'High-school chemistry you can try yourself.',
  'Campur bahan di lab virtual, rakit atom, jelajahi 118 unsur, dan pelajari materi dari SMA sampai Kimia Dasar kuliah bareng Prof. Atom. Salah campur? Tenang, di sini tidak ada yang benar-benar meledak.':
    'Mix chemicals in a virtual lab, build atoms, explore 118 elements and learn chemistry from high school to first-year university with Prof. Atom. Wrong mix? Relax, nothing really explodes here.',
  'Mulai eksperimen': 'Start experimenting', 'Belajar dari atom': 'Start with atoms', 'Kenalan dengan para ilmuwan': 'Meet the scientists',
  'Halo! Aku Prof. Atom. Mau bikin "hujan emas" hari ini?': 'Hi! I am Prof. Atom. Shall we make "golden rain" today?',
  // lessons
  'Materi Kimia SMA': 'High-School Chemistry Lessons', 'Kelas': 'Grade', 'Bab': 'Chapter', subbab: 'subchapters', 'bank soal': 'question bank',
  '← Semua bab': '← All chapters', 'Tokoh di bab ini': 'Scientists in this chapter', Kuis: 'Quiz', '🔀 Soal baru': '🔀 New questions',
  'Skor terbaik': 'Best score', Skor: 'Score', '📝 Cek pemahaman awal': '📝 Quick pre-check', 'Lewati pre-test': 'Skip pre-check',
  '⏳ Belum direview guru': '⏳ Not yet teacher-reviewed', '🧪 Coba di Lab 3D': '🧪 Try it in the 3D Lab', '⚛️ Coba di Atom Builder': '⚛️ Try it in Atom Builder',
 
  // lab
  'Lab Kimia 3D': '3D Chemistry Lab', 'Pilih stasiun percobaan. Semua aman, tidak ada yang benar-benar meledak.': 'Pick an experiment station. Everything is safe, nothing really explodes.',
  'Meja Campur': 'Mixing Bench', 'Uji Nyala': 'Flame Test', 'Tanur Baja': 'Steel Furnace', 'Alkimia Koin': 'Coin Alchemy', 'Ikatan Karbon': 'Carbon Bonds', 'Elektrolisis Air': 'Electrolysis of Water',
  'Praktikum Terpandu': 'Guided Practicals', 'Mau bikin apa hari ini?': 'What shall we make today?', 'Mode bebas': 'Free mode',
  'Semua bahan tersedia, tanpa panduan. Temukan reaksi sendiri!': 'All chemicals, no guide. Discover reactions yourself!',
  '← Semua stasiun lab': '← All lab stations', '📷 Lihat foto aslinya': '📷 See the real thing', '📲 Bagikan ke WhatsApp': '📲 Share on WhatsApp', 'Saran & bagikan': 'Feedback & share', '💬 Kirim saran': '💬 Send feedback', 'Terima kasih! Saranmu sudah terkirim.': 'Thank you! Your feedback was sent.', 'Saran, ide, atau kesalahan yang kamu temukan': 'Suggestions, ideas or mistakes you found', 'Gagal terkirim.': 'Could not send.', 'Kirim lewat GitHub': 'Send via GitHub', 'Mengirim…': 'Sending…', 'Kirim': 'Send', '🔍 Tur alat laboratorium': '🔍 Lab apparatus tour', 'Tur Alat Laboratorium': 'Lab Apparatus Tour', '⚠️ Tips aman': '⚠️ Safety tip', 'Selesai, pilih praktikum': 'Done, pick a practical', 'Semua alat': 'All apparatus', 'Lihat foto aslinya': 'See the real photo', '← Pilih percobaan lain': '← Choose another experiment', '← Menu percobaan': '← Experiment menu',
  'Rak bahan': 'Chemical shelf', Tetes: 'Drop', '🔥 Panaskan': '🔥 Heat', '♻️ Reset': '♻️ Reset', 'Gelas kimia': 'Beaker',
  Volume: 'Volume', Suhu: 'Temperature', Warna: 'Colour', Isi: 'Contents', kosong: 'empty', Padatan: 'Solid', langkah: 'steps',
  Asam: 'Acids', Basa: 'Bases', Garam: 'Salts', Logam: 'Metals', Indikator: 'Indicators', 'Pelarut & lainnya': 'Solvents & others', 'Organik & biokimia': 'Organic & biochemistry',
  'Endapan warna-warni': 'Colourful precipitates', 'Gas & busa': 'Gas & foam', 'Logam & redoks': 'Metals & redox', 'Asam & basa': 'Acids & bases',
  'Panas & dingin': 'Hot & cold', 'Warna ajaib': 'Magic colours', 'Organik & uji makanan': 'Organic & food tests',
  'Tidak terjadi reaksi yang terlihat.': 'No visible reaction.', 'Sumber:': 'Source:',
  'Muncul gelembung gas.': 'Gas bubbles appear.', 'Terbentuk endapan atau padatan.': 'A precipitate or solid forms.', 'Busa menyembur keluar!': 'Foam erupts!',
  'Keluar uap/asap.': 'Vapour/smoke is released.', 'Desis keras dan percikan api kecil!': 'Loud fizz and small sparks!',
  'Berhasil! Baca penjelasan reaksinya di bawah, lalu coba percobaan lain.': 'Done! Read the explanation below, then try another experiment.',
  // practicals
  'Mulai praktikum': 'Start practical', '🎯 Tujuan': '🎯 Aim', '📘 Dasar teori': '📘 Theory', '🧰 Alat': '🧰 Apparatus', '🧪 Bahan': '🧪 Materials', '📋 Prosedur': '📋 Procedure',
  '← Daftar praktikum': '← All practicals', '📝 Lanjut ke analisis & laporan': '📝 Continue to analysis & report', 'Pertanyaan analisis': 'Analysis questions',
  Kesimpulan: 'Conclusion', 'Data pengamatan': 'Observations', '🖨️ Cetak / simpan PDF': '🖨️ Print / save PDF', '✅ Sudah dipakai': '✅ Done',
  // periodic table & atom builder
  'Klik unsur untuk melihat kartunya. Warna menunjukkan kelompok unsur.': 'Click an element to see its card. Colours show element groups.',
  'Cari nama, simbol, atau nomor…': 'Search name, symbol or number…', Golongan: 'Group', Periode: 'Period', Blok: 'Block', Konfigurasi: 'Configuration',
  'Kulit (K, L, M…)': 'Shells (K, L, M…)', 'Wujud (25 °C)': 'State (25 °C)', Keelektronegatifan: 'Electronegativity', 'Titik leleh': 'Melting point',
  'Titik didih': 'Boiling point', 'Massa jenis': 'Density', 'Jari-jari atom': 'Atomic radius', 'Energi ionisasi': 'Ionisation energy', 'Biloks umum': 'Common oxidation states',
  Ditemukan: 'Discovered', Partikel: 'Particles', Tantangan: 'Challenges', 'Belum ada unsur': 'No element yet', Muatan: 'Charge', Stabil: 'Stable',
  // profile & settings
  'Profil & Buku Reaksi': 'Profile & Reaction Book', Badge: 'Badges', '📖 Buku Reaksi': '📖 Reaction Book', 'XP total': 'Total XP', 'Reaksi ditemukan': 'Reactions found',
  'Kuis sempurna': 'Perfect quizzes', 'Hapus progres': 'Delete progress', Bahasa: 'Language', 'Kualitas grafis 3D': '3D graphics quality', 'Ukuran teks': 'Text size',
  Rendah: 'Low', Sedang: 'Medium', Tinggi: 'High', Normal: 'Normal', Besar: 'Large', 'Sangat besar': 'Extra large', Selesai: 'Done',
  'Kurangi gerakan (matikan animasi & guncangan kamera)': 'Reduce motion (turn off animations & camera shake)', 'Efek suara': 'Sound effects', 'Suara Prof. Atom (narasi)': 'Prof. Atom voice (narration)', '🔊 Dengarkan penjelasan': '🔊 Listen to the briefing',
  'Tampilkan tutorial lagi': 'Show the tutorial again', 'Pilih "Rendah" jika lab terasa patah-patah di HP atau laptop sekolah.': 'Choose "Low" if the lab stutters on a phone or school laptop.',
  Lewati: 'Skip', Lanjut: 'Next',
  'Lihat pembahasan': 'Show solution', Rangkuman: 'Summary', Glosarium: 'Glossary',
  'Cek pemahaman': 'Quick check', 'Daftar isi': 'Contents', '📇 Mode kartu': '📇 Card mode', '📜 Tampilkan semua': '📜 Show all',
  'Hari ini': 'Today', 'hari beruntun': 'day streak', 'Mulai streak-mu': 'Start your streak', 'Hari ini sudah tercatat. Sampai jumpa besok!': 'Today is logged. See you tomorrow!', 'Lakukan satu kegiatan hari ini agar tidak putus.': 'Do one activity today to keep it going.', 'Lakukan satu kegiatan untuk memulai.': 'Do one activity to start a streak.', 'Tantangan hari ini': "Today's challenge", '· selesai!': '· done!', 'Fakta hari ini': 'Fact of the day', 'Dengarkan': 'Listen', 'Fakta lainnya': 'More facts', 'Lakukan satu reaksi di Meja Campur': 'Do one reaction at the Mixing Bench', 'Selesaikan satu kuis bab': 'Finish one chapter quiz', 'Setarakan 3 persamaan reaksi': 'Balance 3 equations', 'Uji nyala satu garam logam': 'Flame-test one metal salt', 'Lakukan 3 reaksi di Meja Campur': 'Do 3 reactions at the Mixing Bench', 'Rakit satu molekul karbon': 'Build one carbon molecule', 'Setarakan 5 persamaan reaksi': 'Balance 5 equations', 'Selesaikan satu tantangan Atom Builder': 'Finish one Atom Builder challenge', 'Selesaikan dua kuis bab': 'Finish two chapter quizzes', 'Selesaikan satu praktikum terpandu': 'Finish one guided practical', 'Setarakan reaksi': 'Balance equations', 'Setarakan Reaksi': 'Balance Equations', 'Atom tidak bisa muncul atau hilang begitu saja. Atur koefisien sampai jumlah tiap atom di kiri sama dengan di kanan.': 'Atoms cannot appear or vanish. Set the coefficients until every atom count matches on both sides.', 'setara': 'balanced', 'Tingkat kesulitan': 'Difficulty', 'Mudah': 'Easy', 'Sulit': 'Hard', 'Soal': 'Puzzle', 'Hitung atom': 'Atom count', 'Unsur': 'Element', 'Kiri': 'Left', 'Kanan': 'Right', 'Status': 'Status', 'Periksa': 'Check', 'Soal berikutnya': 'Next puzzle',
  'Tangan': 'Hand', 'Seret botol ke atas untuk memiringkan, lepas untuk berhenti.': 'Drag the bottle up to tilt it, let go to stop.', Kemiringan: 'Tilt', 'Gelas penuh!': 'Beaker full!', 'Belum mengalir': 'Not flowing yet', Menetes: 'Dripping', 'Mengalir deras': 'Pouring fast', 'Taruh botol': 'Put bottle down', 'Pilih bahan di rak untuk mengambil botolnya.': 'Pick a chemical on the shelf to take its bottle.', 'Simulasi Partikel': 'Particle Simulation', 'Materi Kimia': 'Chemistry Lessons', 'bab dari kelas 10 sampai 12. Setiap bab berisi pembuka, konsep, contoh soal, rangkuman, glosarium, dan kuis.': 'chapters for grades 10–12, each with a hook, concepts, worked examples, a summary, a glossary and a quiz.', Jenjang: 'Level', SMA: 'High school', Kuliah: 'University', 'Kimia Dasar': 'General Chemistry', 'Kimia Organik': 'Organic Chemistry', 'Mata kuliah': 'Course', 'Kimia Analitik': 'Analytical Chemistry', 'Kimia Fisik': 'Physical Chemistry', 'Kimia Anorganik': 'Inorganic Chemistry', Biokimia: 'Biochemistry', 'bab tingkat kuliah: enam mata kuliah inti kimia murni.': 'university-level chapters across six core chemistry courses.', Editor: 'Editor', 'Kilang Minyak': 'Oil Refinery', 'Penjernihan Air': 'Water Treatment', 'Baterai Buah': 'Fruit Battery', 'Serba-serbi': 'Fun facts', 'Serba-serbi Kimia': 'Chemistry Fun Facts', 'Sejarah, fakta unik, campuran seru, trik sehari-hari, sampai ide usaha dari bahan kimia sederhana.': 'History, odd facts, fun mixtures, everyday tricks, and small-business ideas from simple chemicals.', Kategori: 'Category', Semua: 'All', Sejarah: 'History', 'Fakta unik': 'Odd facts', 'Kalau dicampur…': 'If you mix…', 'Trik sehari-hari': 'Everyday tricks', 'Ide bisnis': 'Business ideas', 'Fakta acak': 'Random fact', 'Sebelum menjual, uji produk dalam jumlah kecil, beri label bahan, dan urus izin (PIRT, BPOM, atau PKRT) sesuai jenis produknya.': 'Before selling, test small batches, label the ingredients, and get the permit your product type needs.',
  'Detektif Kimia': 'Chemistry Detective', 'Pecahkan misteri di sekitar kita dengan uji kimia. Pilih uji dengan cermat, karena jatahnya terbatas!': 'Solve everyday mysteries with chemical tests. Choose carefully: your tests are limited!', '← Semua kasus': '← All cases', 'Mulai menyelidiki': 'Start investigating', 'Ulangi kasus': 'Restart case', 'Buku catatan': 'Notebook', 'Pecahkan satu kasus Detektif Kimia': 'Solve one Chemistry Detective case',
  'Misi lab': 'Lab missions', '🫧 Hasilkan gelembung gas': '🫧 Make gas bubbles', '🧱 Buat endapan': '🧱 Form a precipitate',
  '⚖️ Netralkan asam dengan basa': '⚖️ Neutralise an acid with a base', '🔄 Temukan reaksi redoks': '🔄 Find a redox reaction',
  '🌡️ Temukan reaksi eksoterm': '🌡️ Find an exothermic reaction', '🌫️ Keluarkan asap atau uap': '🌫️ Release smoke or steam',
  '🧽 Bikin busa menyembur': '🧽 Make foam erupt', '💥 Picu ledakan kecil': '💥 Trigger a small explosion',
  Sebelumnya: 'Previous', 'Selesai, lanjut kuis 🎉': 'Done, on to the quiz 🎉',
  Foto: 'Photo', 'Foto sampel': 'Sample of', 'Gambar ilustrasi': 'Illustration',
  'Unsur sintetis: hanya beberapa atom yang pernah dibuat, jadi tidak ada fotonya.': 'Synthetic element: only a few atoms have ever been made, so there is no photo.',
  'Belum ada foto berlisensi bebas untuk unsur ini.': 'No freely licensed photo of this element yet.',
}

export const useLang = () => useSettings((s) => s.lang)

export function translate(lang: Lang, text: string): string {
  return lang === 'en' ? (UI[text] ?? text) : text
}

// Hook: const t = useT(); t('Beranda')
export function useT() {
  const lang = useLang()
  return (text: string) => translate(lang, text)
}

// Names of data-driven content in the current language.
export function useNames() {
  const lang = useLang()
  const pick = <K extends keyof typeof EN>(kind: K, key: string | number, fallback: string) =>
    lang === 'en' ? ((EN[kind] as Record<string | number, string>)[key] ?? fallback) : fallback
  return {
    lang,
    element: (z: number, fallback: string) => pick('elements', z - 1, fallback),
    chemical: (id: string, fallback: string) => pick('chemicals', id, fallback),
    reaction: (id: string, fallback: string) => pick('reactions', id, fallback),
    lesson: (slug: string, fallback: string) => pick('lessons', slug, fallback),
    practicum: (id: string, fallback: string) => pick('practicums', id, fallback),
  }
}
