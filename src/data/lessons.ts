// kind: 'contoh' = worked example (text[0] is the problem, the rest are solution steps, hidden until opened),
// 'rangkuman' = summary bullets, 'glosarium' = "Term: definition" lines. Default is a concept section.
export type SectionKind = 'contoh' | 'rangkuman' | 'glosarium'
export type Section = { title: string; text: string[]; ce?: string[]; kind?: SectionKind }
export type Question = { q: string; options: string[]; answer: number; why: string }
export type Lesson = {
  slug: string
  no: number
  kelas: 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 // 13 and up = university courses, see COURSES
  title: string
  emoji: string
  hook: string
  sections: Section[]
  scientists?: string[]
  tryIn?: 'lab' | 'atom'
  quiz: Question[]
  reviewedBy?: string // set in Supabase once a chemistry teacher has checked the chapter
  reviewedAt?: string
}

import { DEPTH, NEW_CHAPTERS } from './lessons-depth'
import { EXTRA } from './lessons-extra'

const base: Lesson[] = [
  {
    slug: 'hakikat-kimia', no: 1, kelas: 10, emoji: '🥽',
    title: 'Hakikat Ilmu Kimia & Keselamatan Lab',
    hook: 'Kenapa ilmuwan selalu memakai kacamata, bahkan saat hanya mencampur air?',
    scientists: ['lavoisier'], tryIn: 'lab',
    sections: [
      { title: 'Kimia itu apa?', text: [
        'Kimia mempelajari susunan, struktur, sifat, dan perubahan materi, serta energi yang menyertai perubahan itu.',
        'Kimia ada di mana-mana: memasak, mencuci dengan sabun, baterai HP, obat, sampai pupuk.',
      ] },
      { title: 'Metode ilmiah', text: [
        'Urutannya: merumuskan masalah, menyusun hipotesis, melakukan eksperimen, menganalisis data, lalu menarik kesimpulan.',
        'Hipotesis boleh salah. Eksperimen yang membuktikan hipotesis salah tetap merupakan sains yang baik.',
      ] },
      { title: 'Aturan keselamatan', text: [
        'Selalu pakai kacamata pelindung dan jas lab. Ikat rambut panjang.',
        'Jangan mencium zat langsung. Kibaskan uapnya ke arah hidung dengan tangan.',
        'Saat mengencerkan asam pekat, tuang asam ke air sedikit demi sedikit, jangan sebaliknya. Panas yang dilepas bisa membuat air mendidih dan memercik.',
        'Zat yang menghasilkan gas beracun dikerjakan di lemari asam.',
      ] },
      { title: 'Simbol bahaya (GHS)', text: [
        'Nyala api berarti mudah terbakar. Tangan dan logam yang terkikis berarti korosif. Tengkorak berarti beracun akut.',
        'Lingkaran dengan api berarti oksidator. Pohon dan ikan mati berarti berbahaya bagi lingkungan. Tanda seru berarti berbahaya atau iritan.',
      ] },
    ],
    quiz: [
      { q: 'Cara yang benar mengencerkan asam sulfat pekat adalah…', options: ['Menuang air ke dalam asam', 'Menuang asam ke dalam air sedikit demi sedikit', 'Memanaskan asam lalu menambah air', 'Mencampur keduanya sekaligus'], answer: 1, why: 'Pengenceran asam pekat sangat eksoterm. Air yang banyak menyerap panas sehingga tidak memercik.' },
      { q: 'Cara aman mengenali bau suatu zat adalah…', options: ['Menghirup langsung dari mulut botol', 'Mengibaskan uapnya ke arah hidung', 'Mencicipinya sedikit', 'Memanaskannya dulu'], answer: 1, why: 'Mengibaskan uap membuat yang terhirup hanya sedikit.' },
      { q: 'Simbol GHS bergambar nyala api berarti…', options: ['Beracun', 'Korosif', 'Mudah terbakar', 'Radioaktif'], answer: 2, why: 'Piktogram nyala api menandakan bahan mudah terbakar.' },
    ],
  },
  {
    slug: 'materi', no: 2, kelas: 10, emoji: '🧊',
    title: 'Materi & Perubahannya',
    hook: 'Kapur barus di lemari lama-lama habis tanpa meninggalkan cairan. Ke mana perginya?',
    sections: [
      { title: 'Wujud zat', text: [
        'Padat: partikel rapat dan hanya bergetar di tempatnya, sehingga bentuk dan volumenya tetap.',
        'Cair: partikel agak renggang dan bisa bergeser. Volumenya tetap, tetapi bentuknya mengikuti wadah.',
        'Gas: partikel sangat renggang dan bergerak bebas. Bentuk dan volumenya mengikuti wadah.',
      ] },
      { title: 'Perubahan wujud', text: [
        'Mencair (padat → cair), membeku (cair → padat), menguap (cair → gas), mengembun (gas → cair).',
        'Menyublim (padat → gas, contohnya kapur barus dan es kering) dan mengkristal atau deposisi (gas → padat).',
      ] },
      { title: 'Perubahan fisika vs kimia', text: [
        'Perubahan fisika tidak menghasilkan zat baru, misalnya es mencair atau kertas digunting.',
        'Perubahan kimia menghasilkan zat baru. Cirinya: perubahan warna, muncul gas, terbentuk endapan, atau perubahan suhu. Contohnya besi berkarat dan kayu terbakar.',
      ] },
      { title: 'Unsur, senyawa, campuran', text: [
        'Unsur dan senyawa adalah zat tunggal. Campuran tersusun dari beberapa zat dengan perbandingan sembarang.',
        'Campuran homogen serba sama (air gula, udara). Campuran heterogen bisa dibedakan komponennya (pasir dalam air).',
      ] },
      { title: 'Memisahkan campuran', text: [
        'Filtrasi (penyaringan), distilasi (beda titik didih), kristalisasi (garam dari air laut), kromatografi (tinta), sublimasi, dan ekstraksi.',
      ] },
    ],
    quiz: [
      { q: 'Kapur barus yang lama-lama habis mengalami…', options: ['Menguap', 'Menyublim', 'Mencair', 'Mengembun'], answer: 1, why: 'Kapur barus berubah langsung dari padat menjadi gas.' },
      { q: 'Contoh perubahan kimia adalah…', options: ['Es mencair', 'Gula larut dalam teh', 'Besi berkarat', 'Kayu dipotong'], answer: 2, why: 'Karat (Fe₂O₃·xH₂O) adalah zat baru.' },
      { q: 'Garam dapur diperoleh dari air laut dengan cara…', options: ['Filtrasi', 'Kristalisasi', 'Kromatografi', 'Sublimasi'], answer: 1, why: 'Air diuapkan sampai garam mengkristal.' },
    ],
  },
  {
    slug: 'atom-unsur', no: 3, kelas: 10, emoji: '⚛️',
    title: 'Pengenalan Atom & Unsur',
    hook: 'Jika atom sebesar stadion sepak bola, intinya hanya sebesar kelereng di tengah lapangan. Sisanya hampir kosong!',
    scientists: ['democritus', 'dalton', 'thomson', 'rutherford', 'bohr', 'schrodinger'], tryIn: 'atom',
    sections: [
      { title: 'Apa itu materi?', text: [
        'Materi adalah segala sesuatu yang memiliki massa dan menempati ruang.',
        'Unsur tidak bisa diuraikan lagi secara kimia (O₂, Fe). Senyawa terdiri dari dua unsur atau lebih yang terikat dengan perbandingan tetap (H₂O, NaCl). Campuran memiliki perbandingan sembarang (udara, air gula).',
      ] },
      { title: 'Apa itu atom?', text: [
        'Atom adalah partikel terkecil suatu unsur yang masih memiliki sifat unsur tersebut.',
        'Diameter atom sekitar 0,1 nm (10⁻¹⁰ m), sedangkan inti atom sekitar 1 fm (10⁻¹⁵ m), kira-kira 100.000 kali lebih kecil. Hampir seluruh massa atom terkumpul di intinya.',
      ] },
      { title: 'Sejarah model atom', text: [
        'Dalton (1803): atom berupa bola pejal yang tidak dapat dibagi.',
        'Thomson (1897): menemukan elektron. Atom berupa bola positif dengan elektron tersebar di dalamnya, seperti roti kismis.',
        'Rutherford (1911): sebagian besar partikel alfa menembus lempeng emas, tetapi ada yang terpantul. Kesimpulannya, atom memiliki inti kecil bermuatan positif dan sebagian besar atom adalah ruang kosong.',
        'Bohr (1913): elektron mengelilingi inti pada kulit dengan energi tertentu. Elektron menyerap atau memancarkan energi saat berpindah kulit.',
        'Mekanika kuantum (Schrödinger, 1926): posisi elektron tidak pasti. Yang ada adalah orbital, yaitu daerah dengan peluang terbesar menemukan elektron.',
      ] },
      { title: 'Partikel penyusun atom', text: [
        'Proton: muatan +1, massa ≈ 1 sma, berada di inti. Diidentifikasi Rutherford (1919) setelah Goldstein menemukan sinar kanal (1886).',
        'Neutron: tidak bermuatan, massa ≈ 1 sma, berada di inti. Ditemukan Chadwick (1932).',
        'Elektron: muatan −1, massa ≈ 1/1836 sma, berada di kulit atom. Ditemukan Thomson (1897).',
      ] },
      { title: 'Nomor atom & nomor massa', text: [
        'Notasi ᴬ_Z X: Z = nomor atom = jumlah proton, A = nomor massa = proton + neutron.',
        'Pada atom netral, jumlah elektron sama dengan jumlah proton. Jumlah neutron = A − Z.',
        'Contoh ²³₁₁Na: 11 proton, 11 elektron, dan 23 − 11 = 12 neutron.',
      ], ce: ['^{23}_{11}Na'] },
      { title: 'Isotop, isobar, isoton', text: [
        'Isotop: nomor atom sama, nomor massa beda. Contohnya ¹²C, ¹³C, ¹⁴C, juga hidrogen: protium ¹H, deuterium ²H, tritium ³H.',
        'Isobar: nomor massa sama, nomor atom beda (¹⁴C dan ¹⁴N). Isoton: jumlah neutron sama (¹³C dan ¹⁴N, sama-sama 7 neutron).',
        'C-14 bersifat radioaktif dengan waktu paruh ±5730 tahun, sehingga dipakai untuk menentukan umur fosil.',
      ] },
      { title: 'Ion: kation & anion', text: [
        'Kation terbentuk saat atom melepas elektron, sehingga muatannya positif. Anion terbentuk saat atom menerima elektron, sehingga muatannya negatif.',
        'Ion S²⁻ memiliki 16 + 2 = 18 elektron.',
      ], ce: ['Na -> Na+ + e-', 'Cl + e- -> Cl-'] },
      { title: 'Mengenal unsur', text: [
        'Saat ini dikenal 118 unsur, sekitar 90-an di antaranya terdapat di alam.',
        'Aturan simbol: huruf pertama kapital, huruf kedua kecil. Co adalah kobalt, sedangkan CO adalah karbon monoksida!',
        'Beberapa simbol berasal dari nama Latin: Na (Natrium), K (Kalium), Fe (Ferrum), Cu (Cuprum), Ag (Argentum), Au (Aurum), Pb (Plumbum), Hg (Hydrargyrum), Sn (Stannum).',
      ] },
      { title: 'Logam, nonlogam, metaloid', text: [
        'Logam: mengilap, menghantar listrik dan panas, dapat ditempa, dan padat pada suhu kamar, kecuali raksa (Hg) yang cair.',
        'Nonlogam: tidak mengilap dan umumnya isolator (grafit adalah pengecualian). Banyak yang berupa gas, sedangkan bromin cair.',
        'Metaloid (B, Si, Ge, As, Sb, Te) bersifat di antara keduanya. Silikon adalah bahan chip komputer.',
      ] },
      { title: 'Unsur di sekitar kita', text: [
        'Tubuh manusia (persen massa): O ±65%, C ±18%, H ±10%, N ±3%, Ca ±1,5%, P ±1%.',
        'Udara kering: N₂ 78%, O₂ 21%, Ar 0,93%, CO₂ ±0,04%.',
        'Di dalam HP ada Si (chip), Li dan Co (baterai), Cu (kabel), Au (konektor), dan In (lapisan layar sentuh).',
      ] },
      { title: 'Pengantar tabel periodik', text: [
        'Kolom disebut golongan (ada 18) dan baris disebut periode (ada 7). Unsur juga dikelompokkan ke blok s, p, d, f.',
        'Mendeleev (1869) menyusun unsur berdasarkan massa atom. Tabel modern disusun berdasarkan nomor atom (Moseley).',
      ] },
    ],
    quiz: [
      { q: 'Atom netral ²⁷₁₃Al memiliki jumlah neutron sebanyak…', options: ['13', '14', '27', '40'], answer: 1, why: 'n = A − Z = 27 − 13 = 14.' },
      { q: 'Partikel yang menentukan jenis unsur adalah…', options: ['Elektron', 'Neutron', 'Proton', 'Foton'], answer: 2, why: 'Jumlah proton (nomor atom) adalah identitas unsur.' },
      { q: 'Ion S²⁻ (Z = 16) memiliki elektron sebanyak…', options: ['14', '16', '18', '32'], answer: 2, why: 'Muatan 2− berarti menerima 2 elektron: 16 + 2 = 18.' },
      { q: '¹²C dan ¹⁴C disebut…', options: ['Isobar', 'Isoton', 'Isotop', 'Isomer'], answer: 2, why: 'Nomor atomnya sama (6), nomor massanya berbeda.' },
      { q: 'Simbol unsur Kalium adalah…', options: ['Ka', 'K', 'Ca', 'Kl'], answer: 1, why: 'K berasal dari nama Latin Kalium.' },
      { q: 'Model atom yang pertama kali menyatakan adanya inti atom adalah…', options: ['Dalton', 'Thomson', 'Rutherford', 'Bohr'], answer: 2, why: 'Eksperimen hamburan alfa Rutherford (1911) membuktikan adanya inti.' },
      { q: 'Kelompok yang semuanya logam adalah…', options: ['Fe dan Cu', 'O dan N', 'Si dan B', 'Fe dan Si'], answer: 0, why: 'Fe dan Cu logam, O dan N nonlogam, Si dan B metaloid.' },
    ],
  },
  {
    slug: 'konfigurasi-elektron', no: 4, kelas: 10, emoji: '🌀',
    title: 'Konfigurasi Elektron & Bilangan Kuantum',
    hook: 'Kenapa elektron tidak berkumpul semua di kulit terdekat dengan inti?',
    scientists: ['schrodinger', 'bohr'], tryIn: 'atom',
    sections: [
      { title: 'Empat bilangan kuantum', text: [
        'n (utama): kulit, 1, 2, 3, …',
        'l (azimut): subkulit, 0 sampai n−1. Nilai 0 = s, 1 = p, 2 = d, 3 = f.',
        'm (magnetik): orbital, −l sampai +l. s punya 1 orbital, p punya 3, d punya 5, f punya 7.',
        's (spin): +½ atau −½.',
      ] },
      { title: 'Tiga aturan pengisian', text: [
        'Aufbau: elektron mengisi dari energi terendah: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p.',
        'Pauli: tidak ada dua elektron dengan keempat bilangan kuantum sama, sehingga satu orbital berisi maksimal 2 elektron berlawanan spin.',
        'Hund: orbital setingkat diisi satu per satu dulu (spin searah), baru dipasangkan.',
      ] },
      { title: 'Contoh', text: [
        '₂₆Fe: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶, disingkat [Ar] 3d⁶ 4s².',
        'Pengecualian: Cr = [Ar] 3d⁵ 4s¹ dan Cu = [Ar] 3d¹⁰ 4s¹, karena subkulit d setengah penuh atau penuh lebih stabil.',
        'Kapasitas subkulit: s = 2, p = 6, d = 10, f = 14 elektron.',
      ] },
    ],
    quiz: [
      { q: 'Konfigurasi elektron ₁₇Cl adalah…', options: ['[Ne] 3s² 3p⁵', '[Ne] 3s² 3p⁶', '[Ar] 3p⁵', '[Ne] 3s¹ 3p⁶'], answer: 0, why: '17 = 10 (Ne) + 2 + 5.' },
      { q: 'Jumlah elektron maksimum subkulit d adalah…', options: ['2', '6', '10', '14'], answer: 2, why: 'd memiliki 5 orbital × 2 elektron.' },
      { q: 'Atom O (2p⁴) memiliki berapa elektron tidak berpasangan?', options: ['0', '1', '2', '4'], answer: 2, why: 'Menurut aturan Hund: ↑↓ ↑ ↑, jadi ada 2 elektron tidak berpasangan.' },
    ],
  },
  {
    slug: 'sistem-periodik', no: 5, kelas: 10, emoji: '🗂️',
    title: 'Sistem Periodik Unsur',
    hook: 'Mendeleev berani mengosongkan kotak di tabelnya, dan ramalannya tentang unsur yang belum ditemukan ternyata tepat!',
    scientists: ['mendeleev'],
    sections: [
      { title: 'Sejarah singkat', text: [
        'Triade Döbereiner, Oktaf Newlands, lalu Mendeleev (berdasarkan massa atom). Tabel modern dari Moseley disusun berdasarkan nomor atom.',
      ] },
      { title: 'Golongan & periode', text: [
        'Golongan utama (A): IA alkali, IIA alkali tanah, IIIA boron, IVA karbon, VA nitrogen, VIA kalkogen, VIIA halogen, VIIIA gas mulia. Golongan B adalah unsur transisi.',
        'Periode sama dengan jumlah kulit. Golongan A sama dengan jumlah elektron valensi. Contoh: konfigurasi 2, 8, 1 berarti periode 3, golongan IA (Na).',
      ] },
      { title: 'Sifat keperiodikan', text: [
        'Jari-jari atom makin besar dari atas ke bawah dan makin kecil dari kiri ke kanan.',
        'Energi ionisasi dan keelektronegatifan memiliki tren kebalikannya: makin besar ke kanan dan makin kecil ke bawah.',
        'Fluorin adalah unsur paling elektronegatif (3,98).',
      ] },
    ],
    quiz: [
      { q: 'Unsur dengan konfigurasi 2, 8, 1 terletak pada…', options: ['Golongan IA periode 3', 'Golongan IIIA periode 1', 'Golongan IA periode 2', 'Golongan VIIIA periode 3'], answer: 0, why: '3 kulit berarti periode 3, 1 elektron valensi berarti golongan IA.' },
      { q: 'Dalam satu golongan dari atas ke bawah, jari-jari atom…', options: ['Makin kecil', 'Makin besar', 'Tetap', 'Tidak beraturan'], answer: 1, why: 'Jumlah kulit bertambah.' },
      { q: 'Unsur paling elektronegatif adalah…', options: ['O', 'Cl', 'F', 'Na'], answer: 2, why: 'F terletak paling kanan atas (gas mulia tidak dihitung).' },
    ],
  },
  {
    slug: 'ikatan-kimia', no: 6, kelas: 10, emoji: '🤝',
    title: 'Ikatan Kimia',
    hook: 'Natrium meledak jika kena air, klorin gas beracun. Tapi gabungan keduanya kamu taburkan di makanan!',
    scientists: ['lewis'],
    sections: [
      { title: 'Aturan oktet', text: [
        'Atom cenderung mencapai konfigurasi gas mulia: 8 elektron di kulit terluar (oktet), atau 2 untuk H dan He (duplet).',
      ] },
      { title: 'Ikatan ion', text: [
        'Terjadi antara logam dan nonlogam melalui serah terima elektron. Na memberi 1 elektron ke Cl, membentuk Na⁺ dan Cl⁻ yang saling tarik.',
        'Ciri senyawa ion: titik leleh tinggi, dan lelehan atau larutannya menghantar listrik.',
      ], ce: ['Na+ + Cl- -> NaCl'] },
      { title: 'Ikatan kovalen', text: [
        'Terjadi antara sesama nonlogam dengan berbagi pasangan elektron. Ada ikatan tunggal (H₂), rangkap dua (O₂), dan rangkap tiga (N₂).',
        'Kovalen polar terjadi jika elektron lebih tertarik ke satu atom (HCl, H₂O). Kovalen nonpolar terjadi jika tarikannya seimbang (H₂, CH₄).',
        'Kovalen koordinasi terjadi jika pasangan elektron hanya berasal dari satu atom, misalnya N pada NH₄⁺.',
      ] },
      { title: 'Ikatan logam', text: [
        'Ion-ion logam berada dalam "lautan elektron" yang bebas bergerak. Itu sebabnya logam menghantar listrik dan bisa ditempa.',
      ] },
    ],
    quiz: [
      { q: 'Ikatan dalam MgCl₂ adalah…', options: ['Kovalen', 'Ion', 'Logam', 'Hidrogen'], answer: 1, why: 'Mg (logam) menyerahkan 2 elektron kepada 2 atom Cl.' },
      { q: 'Molekul N₂ memiliki ikatan…', options: ['Tunggal', 'Rangkap dua', 'Rangkap tiga', 'Ion'], answer: 2, why: 'Tiap N butuh 3 elektron, jadi keduanya berbagi 3 pasang.' },
      { q: 'Logam menghantar listrik karena…', options: ['Memiliki proton bebas', 'Elektronnya bebas bergerak', 'Ikatannya ion', 'Bermuatan positif'], answer: 1, why: 'Model lautan elektron.' },
    ],
  },
  {
    slug: 'bentuk-molekul', no: 7, kelas: 10, emoji: '🔺',
    title: 'Bentuk Molekul (VSEPR)',
    hook: 'Air berbentuk bengkok, bukan lurus. Seandainya lurus, air tidak akan bisa melarutkan garam!',
    scientists: ['lewis'],
    sections: [
      { title: 'Teori VSEPR', text: [
        'Pasangan elektron di sekitar atom pusat saling tolak sejauh mungkin.',
        'Ada pasangan elektron ikatan (PEI) dan pasangan elektron bebas (PEB). Tolakan PEB lebih kuat, sehingga sudut ikatan menyempit.',
      ] },
      { title: 'Bentuk-bentuk penting', text: [
        'AX₂ linear 180° (CO₂, BeCl₂). AX₃ trigonal planar 120° (BF₃). AX₄ tetrahedral 109,5° (CH₄).',
        'AX₃E trigonal piramida ±107° (NH₃). AX₂E₂ bengkok ±104,5° (H₂O).',
        'AX₅ trigonal bipiramida (PCl₅). AX₆ oktahedral (SF₆).',
      ] },
    ],
    quiz: [
      { q: 'Bentuk molekul H₂O adalah…', options: ['Linear', 'Bengkok (V)', 'Tetrahedral', 'Trigonal planar'], answer: 1, why: '2 PEI + 2 PEB (AX₂E₂).' },
      { q: 'Sudut ikatan dalam CH₄ adalah…', options: ['90°', '107°', '109,5°', '120°'], answer: 2, why: 'Tetrahedral sempurna.' },
      { q: 'Bentuk molekul NH₃ adalah…', options: ['Trigonal planar', 'Trigonal piramida', 'Tetrahedral', 'Bengkok'], answer: 1, why: '3 PEI + 1 PEB (AX₃E).' },
    ],
  },
  {
    slug: 'gaya-antarmolekul', no: 8, kelas: 10, emoji: '🧲',
    title: 'Gaya Antarmolekul',
    hook: 'Kenapa es batu mengapung, padahal hampir semua zat padat tenggelam dalam cairannya sendiri?',
    sections: [
      { title: 'Tiga gaya utama', text: [
        'Gaya London (dispersi) ada pada semua molekul. Makin besar massa molekulnya, makin kuat gayanya.',
        'Gaya dipol-dipol bekerja antar molekul polar, misalnya HCl.',
        'Ikatan hidrogen terjadi jika H terikat langsung pada F, O, atau N (HF, H₂O, NH₃). Ini gaya antarmolekul terkuat.',
      ] },
      { title: 'Akibatnya', text: [
        'Titik didih H₂O (100 °C) jauh lebih tinggi daripada H₂S (±−60 °C), karena air membentuk ikatan hidrogen.',
        'Es membentuk kisi ikatan hidrogen yang renggang, sehingga lebih ringan daripada air cair dan mengapung.',
      ] },
    ],
    quiz: [
      { q: 'Titik didih H₂O lebih tinggi daripada H₂S karena…', options: ['Mr H₂O lebih besar', 'Ada ikatan hidrogen', 'Ada ikatan ion', 'Gaya London lebih kuat'], answer: 1, why: 'O sangat elektronegatif sehingga H₂O membentuk ikatan hidrogen.' },
      { q: 'Gaya antarmolekul pada CH₄ adalah…', options: ['Ikatan hidrogen', 'Dipol-dipol', 'Gaya London', 'Ikatan ion'], answer: 2, why: 'CH₄ nonpolar, jadi hanya ada gaya London.' },
      { q: 'Es mengapung di air karena…', options: ['Es lebih padat', 'Struktur ikatan hidrogen es renggang', 'Es berisi udara', 'Es bermuatan'], answer: 1, why: 'Kisi heksagonal es memiliki banyak ruang kosong.' },
    ],
  },
  {
    slug: 'tata-nama', no: 9, kelas: 10, emoji: '🏷️',
    title: 'Tata Nama Senyawa & Persamaan Reaksi',
    hook: 'CO bisa mematikan, CO₂ kamu hembuskan setiap detik. Satu atom O membuat perbedaan besar!',
    sections: [
      { title: 'Senyawa ion', text: [
        'Sebutkan nama kation, lalu anion berakhiran "-ida": NaCl natrium klorida, MgO magnesium oksida.',
        'Logam dengan beberapa muatan diberi angka Romawi: FeCl₂ besi(II) klorida, FeCl₃ besi(III) klorida.',
        'Ion poliatom: SO₄²⁻ sulfat, NO₃⁻ nitrat, CO₃²⁻ karbonat, PO₄³⁻ fosfat, OH⁻ hidroksida, NH₄⁺ amonium.',
      ] },
      { title: 'Senyawa kovalen biner', text: [
        'Pakai awalan mono-, di-, tri-, tetra-, penta-: CO karbon monoksida, CO₂ karbon dioksida, N₂O₅ dinitrogen pentaoksida.',
      ] },
      { title: 'Menyetarakan reaksi', text: [
        'Tulis reaktan → produk beserta wujudnya: (s) padat, (l) cair, (g) gas, (aq) larutan.',
        'Atur koefisien sampai jumlah tiap atom di kiri sama dengan di kanan.',
      ], ce: ['CH4 + 2O2 -> CO2 + 2H2O', 'N2 + 3H2 -> 2NH3'] },
    ],
    quiz: [
      { q: 'Nama senyawa CuSO₄ adalah…', options: ['Tembaga sulfida', 'Tembaga(II) sulfat', 'Kuprum sulfit', 'Tembaga(I) sulfat'], answer: 1, why: 'Cu²⁺ ditulis tembaga(II), SO₄²⁻ adalah sulfat.' },
      { q: 'Pada reaksi N₂ + a H₂ → 2NH₃, nilai a adalah…', options: ['1', '2', '3', '6'], answer: 2, why: 'Di kanan ada 6 atom H, jadi dibutuhkan 3H₂.' },
      { q: 'Nama P₂O₅ adalah…', options: ['Fosfor oksida', 'Difosforus pentaoksida', 'Fosfat', 'Pentafosfor dioksida'], answer: 1, why: 'Senyawa kovalen biner memakai awalan jumlah atom.' },
    ],
  },
  {
    slug: 'hukum-dasar', no: 10, kelas: 10, emoji: '⚖️',
    title: 'Hukum Dasar Kimia',
    hook: 'Kayu yang dibakar jadi abu yang jauh lebih ringan. Apakah massanya hilang?',
    scientists: ['lavoisier', 'dalton', 'avogadro'],
    sections: [
      { title: 'Lavoisier: kekekalan massa', text: [
        'Dalam sistem tertutup, massa zat sebelum dan sesudah reaksi selalu sama. Massa kayu "hilang" karena terbawa menjadi gas CO₂ dan uap air.',
      ] },
      { title: 'Proust: perbandingan tetap', text: [
        'Perbandingan massa unsur dalam suatu senyawa selalu tetap. Pada air, massa H : O = 1 : 8.',
      ] },
      { title: 'Dalton: perbandingan berganda', text: [
        'Jika dua unsur membentuk lebih dari satu senyawa, perbandingan massa salah satu unsurnya berupa bilangan bulat sederhana. Contohnya O per C dalam CO dan CO₂ = 1 : 2.',
      ] },
      { title: 'Gay-Lussac & Avogadro', text: [
        'Pada suhu dan tekanan sama, perbandingan volume gas sama dengan perbandingan koefisien reaksi.',
        'Avogadro: gas bervolume sama (pada suhu dan tekanan sama) mengandung jumlah molekul yang sama.',
      ], ce: ['2H2(g) + O2(g) -> 2H2O(g)'] },
    ],
    quiz: [
      { q: '12 g karbon dibakar sempurna dengan 32 g oksigen menghasilkan CO₂ sebanyak…', options: ['20 g', '32 g', '44 g', '12 g'], answer: 2, why: 'Kekekalan massa: 12 + 32 = 44 g.' },
      { q: 'Massa H dalam 9 g air (H : O = 1 : 8) adalah…', options: ['1 g', '2 g', '8 g', '9 g'], answer: 0, why: '9 × 1/9 = 1 g.' },
      { q: 'N₂ + 3H₂ → 2NH₃. Jika N₂ = 2 L, NH₃ yang terbentuk…', options: ['2 L', '3 L', '4 L', '6 L'], answer: 2, why: 'Volume NH₃ = 2/1 × 2 L = 4 L.' },
    ],
  },
  {
    slug: 'stoikiometri', no: 11, kelas: 10, emoji: '🧮',
    title: 'Stoikiometri',
    hook: 'Satu sendok air berisi lebih banyak molekul daripada jumlah sendok air di seluruh lautan Bumi!',
    scientists: ['avogadro'], tryIn: 'lab',
    sections: [
      { title: 'Konsep mol', text: [
        '1 mol = 6,02 × 10²³ partikel (bilangan Avogadro).',
        'mol = massa / Mr. Untuk gas pada STP (0 °C, 1 atm), 1 mol = 22,4 L.',
        'Molaritas: M = mol / volume larutan (L).',
      ] },
      { title: 'Pereaksi pembatas', text: [
        'Pereaksi yang habis lebih dulu menentukan jumlah produk. Sisa pereaksi lain tetap ada di wadah.',
        'Coba di Lab: tuang HCl dua kali lalu NaOH sekali. Sebagian HCl tersisa dan pH tetap asam.',
      ], ce: ['HCl + NaOH -> NaCl + H2O'] },
      { title: 'Rumus empiris & molekul', text: [
        'Rumus empiris adalah perbandingan atom paling sederhana (CH₂O). Rumus molekul adalah jumlah atom sebenarnya (C₆H₁₂O₆ = 6 × CH₂O).',
      ] },
    ],
    quiz: [
      { q: 'Jumlah mol dalam 36 g air (Mr = 18) adalah…', options: ['0,5', '1', '2', '18'], answer: 2, why: '36 / 18 = 2 mol.' },
      { q: 'Volume 0,5 mol gas pada STP adalah…', options: ['5,6 L', '11,2 L', '22,4 L', '44,8 L'], answer: 1, why: '0,5 × 22,4 = 11,2 L.' },
      { q: '0,2 mol NaOH dalam 500 mL larutan memiliki molaritas…', options: ['0,1 M', '0,2 M', '0,4 M', '1 M'], answer: 2, why: '0,2 / 0,5 = 0,4 M.' },
    ],
  },
  {
    slug: 'elektrolit', no: 12, kelas: 10, emoji: '💡',
    title: 'Larutan Elektrolit & Non-elektrolit',
    hook: 'Air murni hampir tidak menghantar listrik. Lalu kenapa berbahaya memegang alat listrik dengan tangan basah?',
    scientists: ['arrhenius', 'faraday'],
    sections: [
      { title: 'Kenapa bisa menghantar?', text: [
        'Larutan elektrolit mengandung ion yang bergerak bebas dan membawa arus. Keringat dan air keran mengandung ion.',
      ] },
      { title: 'Tiga jenis larutan', text: [
        'Elektrolit kuat terion sempurna (NaCl, HCl, NaOH): lampu menyala terang dan gelembungnya banyak.',
        'Elektrolit lemah terion sebagian (CH₃COOH, NH₃): lampu redup atau mati, gelembungnya sedikit.',
        'Non-elektrolit tidak terion (gula, urea, alkohol): lampu mati dan tidak ada gelembung.',
      ], ce: ['NaCl(aq) -> Na+(aq) + Cl-(aq)'] },
    ],
    quiz: [
      { q: 'Larutan gula termasuk…', options: ['Elektrolit kuat', 'Elektrolit lemah', 'Non-elektrolit', 'Koloid'], answer: 2, why: 'Gula larut sebagai molekul, bukan ion.' },
      { q: 'Larutan cuka (CH₃COOH) termasuk…', options: ['Elektrolit kuat', 'Elektrolit lemah', 'Non-elektrolit', 'Basa kuat'], answer: 1, why: 'Asam lemah hanya terion sebagian.' },
      { q: 'Ciri elektrolit kuat pada uji daya hantar adalah…', options: ['Lampu mati, tak ada gelembung', 'Lampu redup, sedikit gelembung', 'Lampu terang, banyak gelembung', 'Larutan berubah warna'], answer: 2, why: 'Banyak ion berarti arus besar.' },
    ],
  },
  {
    slug: 'redoks', no: 13, kelas: 10, emoji: '🔋',
    title: 'Reaksi Redoks',
    hook: 'Apel yang dipotong jadi cokelat, besi berkarat, dan baterai HP bekerja berkat reaksi yang sama: redoks.',
    sections: [
      { title: 'Tiga konsep', text: [
        'Konsep oksigen: oksidasi = mengikat oksigen, reduksi = melepas oksigen.',
        'Konsep elektron: oksidasi = melepas elektron, reduksi = menerima elektron.',
        'Konsep biloks: oksidasi = biloks naik, reduksi = biloks turun.',
      ] },
      { title: 'Aturan bilangan oksidasi', text: [
        'Unsur bebas = 0. O umumnya −2 (peroksida −1). H umumnya +1 (hidrida logam −1).',
        'Golongan IA = +1, IIA = +2. Jumlah biloks senyawa netral = 0, sedangkan pada ion = muatannya.',
        'Contoh: Mn dalam KMnO₄ → +1 + x + 4(−2) = 0, jadi x = +7.',
      ] },
      { title: 'Oksidator & reduktor', text: [
        'Reduktor mengalami oksidasi. Oksidator mengalami reduksi.',
        'Pada reaksi di bawah, Zn (0 → +2) adalah reduktor dan Cu²⁺ (+2 → 0) adalah oksidator.',
      ], ce: ['Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)'] },
    ],
    quiz: [
      { q: 'Biloks S dalam H₂SO₄ adalah…', options: ['+2', '+4', '+6', '−2'], answer: 2, why: '2(+1) + x + 4(−2) = 0, jadi x = +6.' },
      { q: 'Pada Zn + Cu²⁺ → Zn²⁺ + Cu, yang bertindak sebagai reduktor adalah…', options: ['Zn', 'Cu²⁺', 'Zn²⁺', 'Cu'], answer: 0, why: 'Zn melepas elektron (teroksidasi).' },
      { q: 'Biloks Cr dalam K₂Cr₂O₇ adalah…', options: ['+3', '+6', '+7', '+12'], answer: 1, why: '2(+1) + 2x + 7(−2) = 0, jadi x = +6.' },
    ],
  },
  {
    slug: 'termokimia', no: 14, kelas: 11, emoji: '🌡️',
    title: 'Termokimia',
    hook: 'Kompres instan di kotak P3K bisa tiba-tiba sedingin es tanpa kulkas. Bagaimana caranya?',
    scientists: ['hess'], tryIn: 'lab',
    sections: [
      { title: 'Eksoterm & endoterm', text: [
        'Eksoterm (ΔH < 0): sistem melepas kalor sehingga lingkungan menjadi panas. Contohnya pembakaran, netralisasi, dan NaOH dilarutkan.',
        'Endoterm (ΔH > 0): sistem menyerap kalor sehingga lingkungan menjadi dingin. Contohnya NH₄Cl dilarutkan (kompres dingin) dan fotosintesis.',
      ] },
      { title: 'Kalorimeter', text: [
        'q = m · c · ΔT (untuk air, c = 4,18 J/g·°C), lalu ΔH = −q / mol.',
        'Coba di Lab: campur HCl + NaOH dan lihat suhu naik sekitar 7 °C.',
      ] },
      { title: 'Hukum Hess & energi ikatan', text: [
        'ΔH reaksi hanya bergantung pada keadaan awal dan akhir, tidak pada jalannya reaksi.',
        'ΔH = Σ energi ikatan yang diputus − Σ energi ikatan yang dibentuk.',
      ], ce: ['HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l) \\quad ΔH = -57{,}3 kJ'] },
    ],
    quiz: [
      { q: 'Melarutkan NH₄Cl membuat wadah terasa dingin. Reaksi ini…', options: ['Eksoterm', 'Endoterm', 'Netralisasi', 'Redoks'], answer: 1, why: 'Kalor diserap dari lingkungan.' },
      { q: '50 g air naik 5 °C (c = 4,2 J/g·°C). Kalor yang diserap air adalah…', options: ['210 J', '1050 J', '250 J', '10,5 J'], answer: 1, why: '50 × 4,2 × 5 = 1050 J.' },
      { q: 'ΔH bernilai negatif berarti reaksi…', options: ['Endoterm', 'Eksoterm', 'Tidak terjadi', 'Setimbang'], answer: 1, why: 'Entalpi sistem berkurang karena kalor dilepas.' },
    ],
  },
  {
    slug: 'laju-reaksi', no: 15, kelas: 11, emoji: '⏱️',
    title: 'Laju Reaksi',
    hook: 'Kenapa makanan di kulkas lebih awet, dan kenapa serbuk kayu bisa meledak sedangkan balok kayu tidak?',
    scientists: ['vanthoff'],
    sections: [
      { title: 'Teori tumbukan', text: [
        'Reaksi terjadi jika partikel bertumbukan dengan energi minimal sebesar energi aktivasi (Ea) dan arah yang tepat.',
      ] },
      { title: 'Faktor laju', text: [
        'Konsentrasi lebih besar berarti tumbukan lebih sering.',
        'Luas permukaan lebih besar (serbuk) berarti lebih cepat, karena bidang sentuhnya banyak.',
        'Suhu lebih tinggi berarti partikel lebih bertenaga. Umumnya laju naik ±2 kali tiap kenaikan 10 °C.',
        'Katalis menurunkan Ea tanpa ikut habis. Contohnya KI atau MnO₂ pada H₂O₂, dan enzim di tubuh.',
      ] },
      { title: 'Persamaan laju', text: [
        'v = k[A]^m [B]^n, dengan m dan n (orde reaksi) ditentukan dari eksperimen.',
      ], ce: ['2H2O2 ->[KI] 2H2O + O2 ^'] },
    ],
    quiz: [
      { q: 'Serbuk pualam bereaksi lebih cepat dengan HCl daripada bongkahan karena…', options: ['Konsentrasi lebih besar', 'Luas permukaan lebih besar', 'Suhu lebih tinggi', 'Ada katalis'], answer: 1, why: 'Bidang sentuh lebih banyak.' },
      { q: 'Katalis mempercepat reaksi dengan cara…', options: ['Menaikkan suhu', 'Menurunkan energi aktivasi', 'Menambah konsentrasi', 'Menggeser kesetimbangan'], answer: 1, why: 'Katalis menyediakan jalur reaksi alternatif.' },
      { q: 'Laju naik 2 kali tiap 10 °C. Dari 20 °C ke 50 °C, laju menjadi…', options: ['3 kali', '6 kali', '8 kali', '30 kali'], answer: 2, why: 'Naik 3 × 10 °C, jadi 2³ = 8 kali.' },
    ],
  },
  {
    slug: 'kesetimbangan', no: 16, kelas: 11, emoji: '🔁',
    title: 'Kesetimbangan Kimia',
    hook: 'Pupuk yang memberi makan miliaran orang dibuat lewat satu kesetimbangan yang "digeser" dengan cerdik.',
    scientists: ['lechatelier'],
    sections: [
      { title: 'Kesetimbangan dinamis', text: [
        'Pada reaksi bolak-balik, saat setimbang laju reaksi maju sama dengan laju reaksi balik. Reaksi tetap berlangsung, tetapi konsentrasinya tetap.',
        'Kc = [produk]^koef / [reaktan]^koef. Zat padat dan cair murni tidak dimasukkan.',
      ] },
      { title: 'Asas Le Chatelier', text: [
        'Konsentrasi pereaksi ditambah: kesetimbangan bergeser ke kanan.',
        'Suhu dinaikkan: bergeser ke arah reaksi endoterm.',
        'Tekanan dinaikkan (volume diperkecil): bergeser ke jumlah mol gas yang lebih kecil.',
        'Katalis tidak menggeser kesetimbangan, hanya mempercepat tercapainya.',
      ], ce: ['N2(g) + 3H2(g) <=> 2NH3(g) \\quad ΔH = -92 kJ', 'Fe^3+ + SCN- <=> FeSCN^2+'] },
    ],
    quiz: [
      { q: 'Pada proses Haber, jika tekanan dinaikkan kesetimbangan bergeser ke…', options: ['Kiri', 'Kanan', 'Tidak bergeser', 'Bolak-balik'], answer: 1, why: 'Kiri 4 mol gas, kanan 2 mol gas.' },
      { q: 'Suhu dinaikkan pada reaksi eksoterm, kesetimbangan bergeser ke…', options: ['Kanan', 'Kiri', 'Tidak bergeser', 'Produk'], answer: 1, why: 'Bergeser ke arah endoterm (reaksi balik).' },
      { q: 'Penambahan katalis pada sistem setimbang…', options: ['Menggeser ke kanan', 'Menggeser ke kiri', 'Tidak menggeser', 'Mengubah Kc'], answer: 2, why: 'Katalis mempercepat reaksi maju dan balik sama besar.' },
    ],
  },
  {
    slug: 'asam-basa', no: 17, kelas: 11, emoji: '🍋',
    title: 'Asam & Basa',
    hook: 'Kubis ungu bisa jadi alat ukur pH: merah di cuka, hijau di air sabun!',
    scientists: ['arrhenius'], tryIn: 'lab',
    sections: [
      { title: 'Tiga teori', text: [
        'Arrhenius: asam menghasilkan H⁺ di air, basa menghasilkan OH⁻.',
        'Brønsted-Lowry: asam adalah donor proton, basa adalah akseptor proton, dan ada pasangan konjugasi.',
        'Lewis: asam menerima pasangan elektron, basa mendonorkan pasangan elektron.',
      ] },
      { title: 'Menghitung pH', text: [
        'pH = −log[H⁺], pOH = −log[OH⁻], dan pH + pOH = 14 (pada 25 °C).',
        'Asam kuat: HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄. Basa kuat: NaOH, KOH, Ca(OH)₂, Ba(OH)₂.',
        'Asam lemah: [H⁺] = √(Ka · M).',
      ] },
      { title: 'Indikator & titrasi', text: [
        'Lakmus merah dalam asam dan biru dalam basa. Fenolftalein (PP) tak berwarna di asam dan merah muda di pH > 8,2.',
        'Titrasi: basa diteteskan ke asam sampai indikator berubah (titik akhir), mendekati titik ekuivalen.',
        'Coba di Lab: tuang HCl + PP, lalu tambah NaOH sampai larutan berubah merah muda.',
      ] },
    ],
    quiz: [
      { q: 'pH larutan HCl 0,01 M adalah…', options: ['1', '2', '12', '0,01'], answer: 1, why: '[H⁺] = 10⁻², jadi pH = 2.' },
      { q: 'pH larutan NaOH 0,001 M adalah…', options: ['3', '7', '11', '14'], answer: 2, why: 'pOH = 3, jadi pH = 14 − 3 = 11.' },
      { q: 'Fenolftalein dalam larutan basa berwarna…', options: ['Tak berwarna', 'Kuning', 'Merah muda', 'Biru'], answer: 2, why: 'Perubahan warna PP terjadi pada pH sekitar 8,2–10.' },
    ],
  },
  {
    slug: 'penyangga-hidrolisis', no: 18, kelas: 11, emoji: '🛡️',
    title: 'Larutan Penyangga & Hidrolisis',
    hook: 'Darahmu dijaga ketat di pH 7,35–7,45. Sedikit saja melenceng, tubuh bisa kacau.',
    sections: [
      { title: 'Larutan penyangga (buffer)', text: [
        'Buffer adalah campuran asam lemah dengan basa konjugasinya (CH₃COOH/CH₃COO⁻), atau basa lemah dengan asam konjugasinya (NH₃/NH₄⁺).',
        'Buffer mempertahankan pH saat ditambah sedikit asam, sedikit basa, atau diencerkan.',
        'Buffer asam: [H⁺] = Ka × (mol asam / mol basa konjugasi).',
        'Darah dijaga oleh sistem H₂CO₃/HCO₃⁻.',
      ] },
      { title: 'Hidrolisis garam', text: [
        'Garam dari asam kuat + basa lemah (NH₄Cl) bersifat asam.',
        'Garam dari asam lemah + basa kuat (CH₃COONa) bersifat basa.',
        'Garam dari asam kuat + basa kuat (NaCl) bersifat netral.',
      ], ce: ['CH3COO- + H2O <=> CH3COOH + OH-'] },
    ],
    quiz: [
      { q: 'pH darah dijaga oleh pasangan…', options: ['HCl/Cl⁻', 'H₂CO₃/HCO₃⁻', 'NaOH/Na⁺', 'H₂SO₄/SO₄²⁻'], answer: 1, why: 'Buffer karbonat adalah penyangga utama darah.' },
      { q: 'Larutan CH₃COONa bersifat…', options: ['Asam', 'Basa', 'Netral', 'Amfoter'], answer: 1, why: 'Ion CH₃COO⁻ terhidrolisis dan menghasilkan OH⁻.' },
      { q: 'Larutan NaCl dalam air bersifat…', options: ['Asam', 'Basa', 'Netral', 'Buffer'], answer: 2, why: 'Garam dari asam kuat dan basa kuat tidak terhidrolisis.' },
    ],
  },
  {
    slug: 'kelarutan-ksp', no: 19, kelas: 11, emoji: '🌧️',
    title: 'Kelarutan & Ksp',
    hook: 'Campur dua larutan bening, dan tiba-tiba turun "hujan emas" di dalam tabung!',
    tryIn: 'lab',
    sections: [
      { title: 'Kelarutan & Ksp', text: [
        'Kelarutan (s) adalah jumlah maksimum zat yang larut dalam larutan jenuh (mol/L).',
        'Ksp adalah hasil kali konsentrasi ion dipangkatkan koefisiennya. AgCl: Ksp = s². PbI₂: Ksp = s · (2s)² = 4s³.',
      ], ce: ['PbI2(s) <=> Pb^2+(aq) + 2I-(aq)'] },
      { title: 'Kapan mengendap?', text: [
        'Qsp < Ksp: belum jenuh. Qsp = Ksp: tepat jenuh. Qsp > Ksp: terbentuk endapan.',
        'Ion senama memperkecil kelarutan. Contohnya AgCl lebih sukar larut dalam larutan NaCl.',
        'Coba di Lab: Pb(NO₃)₂ + KI menghasilkan endapan kuning PbI₂, dan AgNO₃ + NaCl menghasilkan endapan putih AgCl.',
      ] },
    ],
    quiz: [
      { q: 'Ksp AgCl = 1,8 × 10⁻¹⁰. Kelarutannya sekitar…', options: ['1,3 × 10⁻⁵ M', '1,8 × 10⁻¹⁰ M', '9 × 10⁻⁶ M', '1,3 × 10⁻¹⁰ M'], answer: 0, why: 's = √Ksp ≈ 1,34 × 10⁻⁵ M.' },
      { q: 'Rumus Ksp PbI₂ dalam s adalah…', options: ['s²', '2s²', '4s³', '27s⁴'], answer: 2, why: '[Pb²⁺] = s dan [I⁻] = 2s, jadi s(2s)² = 4s³.' },
      { q: 'Endapan terbentuk jika…', options: ['Qsp < Ksp', 'Qsp = Ksp', 'Qsp > Ksp', 'Ksp = 0'], answer: 2, why: 'Hasil kali ion melebihi batas jenuh.' },
    ],
  },
  {
    slug: 'koloid', no: 20, kelas: 11, emoji: '🔦',
    title: 'Koloid',
    hook: 'Kenapa sorot lampu mobil terlihat jelas saat berkabut, padahal di udara bersih tidak?',
    scientists: ['tyndall'],
    sections: [
      { title: 'Di antara larutan & suspensi', text: [
        'Ukuran partikel koloid 1–1000 nm. Larutan < 1 nm, suspensi > 1000 nm.',
        'Jenis koloid: sol (cat, tinta), emulsi (susu, mayones), buih (busa sabun, krim kocok), gel (agar-agar, jeli), dan aerosol (kabut, asap).',
      ] },
      { title: 'Sifat koloid', text: [
        'Efek Tyndall: partikel koloid menghamburkan cahaya.',
        'Gerak Brown: partikel koloid bergerak zig-zag karena ditumbuk molekul medium.',
        'Adsorpsi: permukaan koloid menyerap zat lain (norit, tawas untuk menjernihkan air).',
        'Koagulasi: partikel koloid menggumpal, misalnya pembuatan tahu dan lateks yang diberi asam format.',
      ] },
    ],
    quiz: [
      { q: 'Susu termasuk koloid jenis…', options: ['Sol', 'Emulsi', 'Buih', 'Aerosol'], answer: 1, why: 'Lemak cair tersebar dalam air.' },
      { q: 'Berkas cahaya yang terlihat dalam koloid disebut…', options: ['Gerak Brown', 'Efek Tyndall', 'Elektroforesis', 'Koagulasi'], answer: 1, why: 'Hamburan cahaya oleh partikel koloid.' },
      { q: 'Tawas menjernihkan air keruh dengan cara…', options: ['Menguapkan air', 'Koagulasi & adsorpsi kotoran', 'Menetralkan pH', 'Membunuh bakteri'], answer: 1, why: 'Al³⁺ menggumpalkan koloid kotoran.' },
    ],
  },
  {
    slug: 'koligatif', no: 21, kelas: 12, emoji: '🧂',
    title: 'Sifat Koligatif Larutan',
    hook: 'Penjual es puter mencampur es batu dengan garam. Kenapa esnya malah jadi lebih dingin?',
    scientists: ['vanthoff'],
    sections: [
      { title: 'Hanya bergantung jumlah partikel', text: [
        'Sifat koligatif tidak bergantung pada jenis zat terlarut, hanya pada jumlah partikelnya.',
        'Untuk elektrolit, faktor van \'t Hoff: i = 1 + (n − 1)α. NaCl memiliki i ≈ 2.',
      ] },
      { title: 'Empat sifat koligatif', text: [
        'Penurunan tekanan uap: ΔP = X_terlarut · P°.',
        'Kenaikan titik didih: ΔTb = Kb · m · i (air: Kb = 0,52 °C/m).',
        'Penurunan titik beku: ΔTf = Kf · m · i (air: Kf = 1,86 °C/m).',
        'Tekanan osmotik: π = M · R · T · i. Cairan infus harus isotonik dengan darah.',
      ] },
    ],
    quiz: [
      { q: 'Titik beku larutan urea 1 molal (Kf air = 1,86) adalah…', options: ['0 °C', '−0,52 °C', '−1,86 °C', '−3,72 °C'], answer: 2, why: 'ΔTf = 1,86 × 1 = 1,86 °C di bawah 0.' },
      { q: 'Dibanding urea 1 m, penurunan titik beku NaCl 1 m sekitar…', options: ['Sama', 'Setengahnya', 'Dua kali', 'Tiga kali'], answer: 2, why: 'NaCl terurai menjadi 2 ion (i ≈ 2).' },
      { q: 'Cairan infus harus bersifat…', options: ['Hipotonik', 'Hipertonik', 'Isotonik', 'Asam'], answer: 2, why: 'Supaya sel darah tidak mengerut atau pecah.' },
    ],
  },
  {
    slug: 'elektrokimia', no: 22, kelas: 12, emoji: '⚡',
    title: 'Elektrokimia (Sel Volta & Elektrolisis)',
    hook: 'Dua lempeng logam dan buah lemon bisa menyalakan lampu LED kecil!',
    scientists: ['volta', 'faraday'],
    sections: [
      { title: 'Sel volta', text: [
        'Sel volta mengubah energi kimia menjadi listrik. Anode (−) tempat oksidasi, katode (+) tempat reduksi.',
        'Notasi Zn | Zn²⁺ || Cu²⁺ | Cu. E°sel = E°katode − E°anode = 0,34 − (−0,76) = 1,10 V.',
        'Deret volta: Li K Ba Ca Na Mg Al Mn Zn Cr Fe Ni Sn Pb (H) Cu Hg Ag Pt Au. Makin ke kiri, makin mudah teroksidasi.',
      ], ce: ['Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)'] },
      { title: 'Elektrolisis', text: [
        'Elektrolisis mengubah energi listrik menjadi kimia. Anode (+) tempat oksidasi, katode (−) tempat reduksi.',
        'Pada elektrolisis air, perbandingan volume H₂ : O₂ = 2 : 1.',
        'Hukum Faraday: w = (e · i · t) / 96500.',
      ], ce: ['2H2O(l) -> 2H2(g) + O2(g)'] },
      { title: 'Korosi', text: [
        'Besi berkarat karena teroksidasi oleh O₂ dan air.',
        'Pencegahannya: dicat, galvanisasi (dilapisi Zn), atau perlindungan katodik (dihubungkan ke Mg).',
      ] },
    ],
    quiz: [
      { q: 'E°sel Zn–Cu (E°Zn = −0,76 V, E°Cu = +0,34 V) adalah…', options: ['0,42 V', '1,10 V', '−1,10 V', '0,34 V'], answer: 1, why: '0,34 − (−0,76) = 1,10 V.' },
      { q: 'Pada sel volta, di anode terjadi…', options: ['Reduksi', 'Oksidasi', 'Netralisasi', 'Pengendapan'], answer: 1, why: 'Ingat: anode = oksidasi (sama-sama berawalan vokal).' },
      { q: 'Perbandingan volume H₂ : O₂ pada elektrolisis air adalah…', options: ['1 : 1', '1 : 2', '2 : 1', '3 : 1'], answer: 2, why: 'Sesuai koefisien 2H₂ : 1O₂.' },
    ],
  },
  {
    slug: 'kimia-unsur', no: 23, kelas: 12, emoji: '🎆',
    title: 'Kimia Unsur',
    hook: 'Warna-warni kembang api berasal dari unsur logam: merah stronsium, hijau barium, kuning natrium.',
    scientists: ['curie'], tryIn: 'lab',
    sections: [
      { title: 'Gas mulia', text: [
        'Gas mulia sangat stabil karena kulit terluarnya penuh. He untuk balon, Ne untuk lampu reklame, Ar untuk gas pelindung saat mengelas.',
      ] },
      { title: 'Halogen', text: [
        'F₂ (gas kuning pucat), Cl₂ (gas hijau kekuningan), Br₂ (cair merah-cokelat), I₂ (padat ungu kehitaman).',
        'Halogen adalah oksidator kuat. Kereaktifannya F > Cl > Br > I.',
      ] },
      { title: 'Alkali & alkali tanah', text: [
        'Logam alkali lunak dan sangat reaktif terhadap air, sehingga disimpan dalam minyak tanah. Kereaktifannya Li < Na < K.',
        'Warna nyala: Li merah, Na kuning, K ungu, Sr merah tua, Ba hijau, Ca jingga.',
        'Coba di Lab: masukkan Na ke air dengan aman di dunia virtual!',
      ], ce: ['2Na(s) + 2H2O(l) -> 2NaOH(aq) + H2(g)'] },
      { title: 'Unsur transisi & industri', text: [
        'Senyawa unsur transisi berwarna, berperan sebagai katalis, dan memiliki biloks beragam.',
        'Proses industri: Hall-Héroult (aluminium), tanur tinggi (besi), Haber-Bosch (amonia), proses kontak (asam sulfat).',
      ] },
    ],
    quiz: [
      { q: 'Uji nyala berwarna kuning menunjukkan adanya…', options: ['Li', 'Na', 'K', 'Ba'], answer: 1, why: 'Na memberi nyala kuning terang.' },
      { q: 'Halogen yang berwujud cair pada suhu kamar adalah…', options: ['F₂', 'Cl₂', 'Br₂', 'I₂'], answer: 2, why: 'Bromin cair berwarna merah-cokelat.' },
      { q: 'Logam natrium disimpan dalam…', options: ['Air', 'Minyak tanah', 'Alkohol', 'Udara terbuka'], answer: 1, why: 'Supaya tidak bereaksi dengan air dan udara.' },
    ],
  },
  {
    slug: 'organik', no: 24, kelas: 12, emoji: '⛓️',
    title: 'Kimia Organik: Hidrokarbon & Turunannya',
    hook: 'Aroma pisang, cuka di dapur, dan bensin di motor semuanya terbuat dari rantai atom karbon.',
    scientists: ['wohler'],
    sections: [
      { title: 'Keistimewaan karbon', text: [
        'Atom C memiliki 4 elektron valensi, bisa membentuk 4 ikatan, dan bisa membentuk rantai panjang maupun cincin.',
      ] },
      { title: 'Hidrokarbon', text: [
        'Alkana CₙH₂ₙ₊₂ berikatan tunggal (metana, etana, propana, butana).',
        'Alkena CₙH₂ₙ memiliki ikatan rangkap dua (etena). Alkuna CₙH₂ₙ₋₂ memiliki ikatan rangkap tiga (etuna untuk las karbit).',
        'Tata nama IUPAC: cari rantai terpanjang, beri nomor cabang sekecil mungkin.',
        'Isomer: n-butana dan 2-metilpropana sama-sama C₄H₁₀, tetapi strukturnya berbeda.',
      ] },
      { title: 'Gugus fungsi', text: [
        'Alkohol R–OH (etanol), eter R–O–R, aldehid R–CHO (formalin), keton R–CO–R (aseton).',
        'Asam karboksilat R–COOH (asam asetat pada cuka), ester R–COO–R (aroma buah).',
        'Minyak bumi dipisahkan dengan distilasi bertingkat. Bilangan oktan menunjukkan mutu bensin.',
      ], ce: ['CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O'] },
    ],
    quiz: [
      { q: 'Rumus alkana dengan 5 atom C adalah…', options: ['C₅H₁₀', 'C₅H₁₂', 'C₅H₈', 'C₅H₁₄'], answer: 1, why: 'CₙH₂ₙ₊₂ dengan n = 5.' },
      { q: 'Gugus –COOH adalah ciri…', options: ['Alkohol', 'Aldehid', 'Asam karboksilat', 'Ester'], answer: 2, why: 'Gugus karboksil.' },
      { q: 'Aroma buah-buahan umumnya berasal dari senyawa…', options: ['Alkana', 'Ester', 'Eter', 'Keton'], answer: 1, why: 'Contohnya isoamil asetat yang beraroma pisang.' },
    ],
  },
  {
    slug: 'makromolekul', no: 25, kelas: 12, emoji: '🧬',
    title: 'Benzena & Makromolekul',
    hook: 'Botol plastik, kain nilon, dan DNA-mu sama-sama rantai raksasa dari unit kecil yang berulang.',
    scientists: ['kekule'],
    sections: [
      { title: 'Benzena', text: [
        'Benzena C₆H₆ adalah cincin 6 atom C dengan elektron terdelokalisasi (struktur Kekulé).',
        'Turunannya antara lain toluena, fenol (antiseptik), anilin (zat warna), dan asam benzoat (pengawet).',
      ] },
      { title: 'Polimer', text: [
        'Polimerisasi adisi: monomer berikatan rangkap bergabung, misalnya etena menjadi polietena (kantong plastik) dan PVC.',
        'Polimerisasi kondensasi: penggabungan monomer yang melepas molekul kecil seperti H₂O. Contohnya nilon dan poliester.',
      ], ce: ['n CH2=CH2 -> (-CH2-CH2-)_n'] },
      { title: 'Makromolekul alami', text: [
        'Karbohidrat: glukosa membentuk amilum dan selulosa. Amilum + iodin menghasilkan warna biru-ungu.',
        'Protein: asam amino yang dihubungkan ikatan peptida. Uji biuret menghasilkan warna ungu.',
        'Lemak: ester dari gliserol dan asam lemak.',
      ] },
    ],
    quiz: [
      { q: 'Amilum ditetesi iodin berwarna…', options: ['Merah bata', 'Biru-ungu', 'Kuning', 'Hijau'], answer: 1, why: 'Iodin terperangkap dalam heliks amilosa.' },
      { q: 'Monomer polietena adalah…', options: ['Etana', 'Etena', 'Etuna', 'Etanol'], answer: 1, why: 'Ikatan rangkap etena terbuka saat polimerisasi adisi.' },
      { q: 'Ikatan antar asam amino dalam protein disebut ikatan…', options: ['Glikosida', 'Peptida', 'Ester', 'Hidrogen'], answer: 1, why: 'Ikatan –CO–NH– terbentuk melalui kondensasi.' },
    ],
  },
  {
    slug: 'kimia-inti', no: 26, kelas: 12, emoji: '☢️',
    title: 'Kimia Inti',
    hook: 'Fosil dinosaurus terlalu tua untuk C-14, tetapi umur mumi Mesir bisa dihitung dari atom karbon di dalamnya.',
    scientists: ['becquerel', 'curie'],
    sections: [
      { title: 'Sinar radioaktif', text: [
        'Inti tidak stabil memancarkan radiasi.',
        'Alfa (α) adalah inti He-4, dengan daya tembus terendah (tertahan kertas). Beta (β) adalah elektron (tertahan aluminium). Gamma (γ) adalah gelombang elektromagnetik (butuh timbal tebal).',
      ], ce: ['^{238}_{92}U -> ^{234}_{90}Th + ^{4}_{2}He'] },
      { title: 'Waktu paruh', text: [
        'Sisa zat: N = N₀ × (½)^(t / T½).',
        'Contoh: 80 g zat dengan T½ = 2 hari, setelah 6 hari (3 kali waktu paruh) tersisa 80 → 40 → 20 → 10 g.',
      ] },
      { title: 'Kegunaan & bahaya', text: [
        'C-14 untuk penanggalan, I-131 untuk terapi tiroid, Co-60 untuk radioterapi dan sterilisasi alat, U-235 untuk PLTN (reaksi fisi).',
        'Radiasi dapat merusak sel, sehingga dibutuhkan perisai, jarak, dan batas waktu paparan.',
      ] },
    ],
    quiz: [
      { q: '80 g zat dengan T½ = 2 hari. Setelah 6 hari tersisa…', options: ['40 g', '20 g', '10 g', '0 g'], answer: 2, why: '3 kali waktu paruh: 80 → 40 → 20 → 10.' },
      { q: 'Sinar radioaktif dengan daya tembus terbesar adalah…', options: ['Alfa', 'Beta', 'Gamma', 'Semua sama'], answer: 2, why: 'Gamma adalah gelombang elektromagnetik berenergi tinggi.' },
      { q: 'Partikel alfa identik dengan…', options: ['Elektron', 'Proton', 'Inti helium', 'Neutron'], answer: 2, why: 'Terdiri dari 2 proton dan 2 neutron.' },
    ],
  },
]

const KIND_ORDER = { undefined: 0, contoh: 1, rangkuman: 2, glosarium: 3 } as Record<string, number>
const byKind = (a: Section, b: Section) => KIND_ORDER[String(a.kind)] - KIND_ORDER[String(b.kind)]

// Chapters plus extra subchapters, worked examples and question bank from lessons-extra.ts and lessons-depth/*.
// Concept sections come first, then worked examples, summary and glossary.
export const lessons: Lesson[] = [...base, ...NEW_CHAPTERS].map((l) => ({
  ...l,
  sections: [...l.sections, ...(EXTRA[l.slug]?.sections ?? []), ...(DEPTH[l.slug]?.sections ?? [])].sort(byKind),
  quiz: [...l.quiz, ...(EXTRA[l.slug]?.quiz ?? []), ...(DEPTH[l.slug]?.quiz ?? [])],
}))

// University courses, one kelas value each above the school grades 10–12.
export const COURSES: Record<number, { code: string; name: string }> = {
  13: { code: 'KD', name: 'Kimia Dasar' },
  14: { code: 'KO', name: 'Kimia Organik' },
  15: { code: 'KA', name: 'Kimia Analitik' },
  16: { code: 'KF', name: 'Kimia Fisik' },
  17: { code: 'KN', name: 'Kimia Anorganik' },
  18: { code: 'BK', name: 'Biokimia' },
}
export const isKuliah = (kelas: number) => kelas in COURSES
const firstNo = (kelas: number) => Math.min(...lessons.filter((l) => l.kelas === kelas).map((l) => l.no))
const FIRST = Object.fromEntries(Object.keys(COURSES).map((k) => [k, firstNo(Number(k))]))
// University chapters are numbered per course (KD 1, KO 1, …) instead of continuing the school chapter numbers.
export const chapterNo = (l: Pick<Lesson, 'no' | 'kelas'>) =>
  isKuliah(l.kelas) ? `${COURSES[l.kelas].code} ${l.no - FIRST[l.kelas] + 1}` : String(l.no)
