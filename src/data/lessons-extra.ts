import type { Question, Section } from './lessons'

// Extra subchapters and question-bank entries per chapter, appended to lessons.ts.
// New questions list the correct option first (answer: 0); the quiz shuffles options at runtime.
const q = (text: string, options: string[], why: string): Question => ({ q: text, options, answer: 0, why })

export const EXTRA: Record<string, { sections?: Section[]; quiz: Question[] }> = {
  'hakikat-kimia': {
    sections: [
      { title: 'Peran kimia dalam kehidupan', text: [
        'Pangan: pupuk, pestisida, dan pengawet yang aman. Kesehatan: obat, vaksin, dan alat diagnosis.',
        'Energi: baterai, biodiesel, dan sel surya. Lingkungan: pengolahan limbah dan penjernihan air.',
      ] },
      { title: 'Alat-alat laboratorium', text: [
        'Gelas kimia dan erlenmeyer untuk mencampur. Gelas ukur untuk mengukur volume kira-kira, sedangkan pipet volume dan labu ukur untuk volume yang tepat.',
        'Buret untuk titrasi. Kaki tiga, kasa, dan pembakar Bunsen atau spiritus untuk memanaskan. Neraca analitik untuk menimbang dengan teliti.',
      ] },
      { title: 'Limbah laboratorium', text: [
        'Pisahkan limbah asam, basa, pelarut organik, dan logam berat. Jangan dibuang langsung ke wastafel.',
        'Limbah asam dan basa encer dinetralkan dulu sebelum dibuang.',
      ] },
    ],
    quiz: [
      q('Alat untuk mengukur volume larutan secara teliti saat titrasi adalah…', ['Buret', 'Gelas kimia', 'Erlenmeyer', 'Tabung reaksi'], 'Buret memiliki skala halus dan keran untuk meneteskan larutan.'),
      q('Alat untuk membuat larutan dengan volume tepat (misalnya 250 mL) adalah…', ['Labu ukur', 'Gelas kimia', 'Corong', 'Cawan penguap'], 'Labu ukur punya satu garis tanda volume yang sangat teliti.'),
      q('Jika asam terkena kulit, tindakan pertama adalah…', ['Bilas dengan air mengalir yang banyak', 'Oleskan basa kuat', 'Didiamkan saja', 'Tutup dengan kain kering'], 'Air mengencerkan dan membilas asam. Basa kuat justru melukai kulit.'),
      q('Tahap metode ilmiah setelah merumuskan masalah adalah…', ['Menyusun hipotesis', 'Menarik kesimpulan', 'Membuat laporan', 'Mempublikasikan hasil'], 'Hipotesis adalah dugaan sementara yang akan diuji.'),
      q('Pekerjaan yang menghasilkan gas beracun dilakukan di…', ['Lemari asam', 'Meja biasa', 'Dekat jendela', 'Ruang tertutup tanpa ventilasi'], 'Lemari asam menyedot gas keluar ruangan.'),
      q('Contoh peran kimia di bidang pertanian adalah…', ['Pembuatan pupuk dan pestisida', 'Pembuatan kabel listrik', 'Pembuatan kaca film', 'Pembuatan aspal'], 'Pupuk seperti urea dan NPK dibuat lewat reaksi kimia.'),
      q('Simbol GHS bergambar tengkorak dan tulang bersilang berarti…', ['Beracun akut', 'Mudah meledak', 'Korosif', 'Gas bertekanan'], 'Zat dengan simbol ini berbahaya walau dalam jumlah kecil.'),
    ],
  },
  materi: {
    sections: [
      { title: 'Sifat fisika & sifat kimia', text: [
        'Sifat fisika bisa diamati tanpa mengubah zat: warna, wujud, titik leleh, massa jenis, dan kelarutan.',
        'Sifat kimia baru terlihat saat zat bereaksi: mudah terbakar, mudah berkarat, atau bereaksi dengan asam.',
      ] },
      { title: 'Partikel penyusun materi', text: [
        'Atom (Fe, Na), molekul unsur (O₂, N₂), molekul senyawa (H₂O, CO₂), dan ion (Na⁺, Cl⁻).',
        'Saat dipanaskan, partikel bergerak makin cepat. Itulah sebabnya zat memuai dan berubah wujud.',
      ] },
    ],
    quiz: [
      q('Contoh campuran homogen adalah…', ['Air gula', 'Pasir dan air', 'Minyak dan air', 'Bubur kacang hijau'], 'Air gula serba sama di semua bagian.'),
      q('Memisahkan alkohol dari air memanfaatkan perbedaan titik didih, yaitu dengan…', ['Distilasi', 'Filtrasi', 'Dekantasi', 'Sublimasi'], 'Alkohol mendidih ±78 °C, lebih rendah dari air.'),
      q('Contoh sifat kimia adalah…', ['Kayu mudah terbakar', 'Es berwarna putih', 'Massa jenis besi 7,9 g/cm³', 'Garam larut dalam air'], 'Terbakar menghasilkan zat baru.'),
      q('Perubahan wujud dari gas menjadi cair disebut…', ['Mengembun', 'Menguap', 'Menyublim', 'Membeku'], 'Contohnya embun di pagi hari.'),
      q('Memisahkan warna-warna tinta spidol dilakukan dengan…', ['Kromatografi', 'Distilasi', 'Kristalisasi', 'Filtrasi'], 'Tiap zat warna merambat dengan kecepatan berbeda di kertas.'),
      q('Contoh senyawa adalah…', ['Air (H₂O)', 'Oksigen (O₂)', 'Emas (Au)', 'Udara'], 'Air terdiri dari dua jenis unsur yang terikat.'),
      q('Saat zat cair dipanaskan, gerak partikelnya…', ['Makin cepat', 'Makin lambat', 'Berhenti', 'Tidak berubah'], 'Energi panas menjadi energi gerak partikel.'),
    ],
  },
  'atom-unsur': {
    quiz: [
      q('Jumlah elektron ion Mg²⁺ (Z = 12) adalah…', ['10', '12', '14', '2'], 'Muatan 2+ berarti melepas 2 elektron: 12 − 2 = 10.'),
      q('Atom yang isoton dengan ¹³₆C adalah…', ['¹⁴₇N', '¹²₆C', '¹⁴₆C', '¹³₇N'], '¹³C dan ¹⁴N sama-sama punya 7 neutron.'),
      q('Partikel penyusun atom yang bermuatan negatif adalah…', ['Elektron', 'Proton', 'Neutron', 'Inti atom'], 'Elektron bermuatan −1.'),
      q('Model atom yang digambarkan seperti roti kismis dikemukakan oleh…', ['Thomson', 'Dalton', 'Bohr', 'Rutherford'], 'Elektron tersebar seperti kismis dalam bola positif.'),
      q('Nama Latin unsur dengan simbol Fe adalah…', ['Ferrum', 'Fermium', 'Fosfor', 'Fluorum'], 'Ferrum berarti besi.'),
      q('Unsur logam yang berwujud cair pada suhu kamar adalah…', ['Raksa (Hg)', 'Bromin (Br)', 'Besi (Fe)', 'Timah (Sn)'], 'Bromin juga cair, tetapi bromin adalah nonlogam.'),
    ],
  },
  'konfigurasi-elektron': {
    sections: [
      { title: 'Elektron valensi & letak unsur', text: [
        'Elektron valensi adalah elektron di kulit terluar. Elektron inilah yang berperan dalam reaksi kimia.',
        'Unsur blok s dan p termasuk golongan A: nomor golongan = jumlah elektron valensi. Unsur blok d termasuk golongan B (transisi).',
        'Contoh: ₁₇Cl = [Ne] 3s² 3p⁵ memiliki 7 elektron valensi, jadi golongan VIIA periode 3.',
      ] },
    ],
    quiz: [
      q('Konfigurasi elektron ₁₁Na adalah…', ['1s² 2s² 2p⁶ 3s¹', '1s² 2s² 2p⁶ 3p¹', '1s² 2s² 2p⁷', '1s² 2s² 3s² 2p⁵'], 'Setelah 2p penuh, elektron ke-11 masuk 3s.'),
      q('Subkulit p memiliki orbital sebanyak…', ['3', '1', '5', '7'], 'm = −1, 0, +1.'),
      q('Bilangan kuantum azimut l = 2 menunjukkan subkulit…', ['d', 's', 'p', 'f'], 'l = 0 s, 1 p, 2 d, 3 f.'),
      q('Elektron terakhir atom ₈O (2p⁴) memiliki bilangan kuantum…', ['n = 2, l = 1', 'n = 2, l = 0', 'n = 1, l = 0', 'n = 3, l = 1'], 'Subkulit 2p berarti n = 2 dan l = 1.'),
      q('Aturan bahwa orbital setingkat diisi satu per satu dulu adalah…', ['Aturan Hund', 'Asas Aufbau', 'Larangan Pauli', 'Aturan oktet'], 'Elektron menempati orbital kosong dulu dengan spin searah.'),
      q('Konfigurasi elektron ₂₄Cr yang benar adalah…', ['[Ar] 3d⁵ 4s¹', '[Ar] 3d⁴ 4s²', '[Ar] 4s² 4p⁴', '[Ar] 3d⁶'], 'Subkulit d setengah penuh lebih stabil.'),
      q('Satu orbital dapat ditempati elektron paling banyak…', ['2', '1', '6', '8'], 'Larangan Pauli: dua elektron dengan spin berlawanan.'),
    ],
  },
  'sistem-periodik': {
    sections: [
      { title: 'Sifat logam & kereaktifan', text: [
        'Sifat logam makin kuat dari kanan ke kiri dan dari atas ke bawah. Sifat nonlogam kebalikannya.',
        'Logam makin ke bawah makin reaktif (mudah melepas elektron). Nonlogam makin ke atas makin reaktif (mudah menangkap elektron).',
        'Afinitas elektron (energi saat atom menangkap elektron) umumnya makin besar ke kanan dan ke atas.',
      ] },
    ],
    quiz: [
      q('Unsur dengan konfigurasi 2, 8, 7 terletak pada golongan…', ['VIIA', 'VIIB', 'IA', 'VIIIA'], '7 elektron valensi berarti golongan VIIA (halogen).'),
      q('Dalam satu periode dari kiri ke kanan, energi ionisasi umumnya…', ['Makin besar', 'Makin kecil', 'Tetap', 'Nol'], 'Jari-jari mengecil, sehingga elektron makin kuat ditarik inti.'),
      q('Tabel periodik modern disusun berdasarkan…', ['Kenaikan nomor atom', 'Kenaikan massa atom', 'Wujud zat', 'Tahun penemuan'], 'Disusun oleh Moseley.'),
      q('Unsur golongan VIIIA disebut…', ['Gas mulia', 'Halogen', 'Alkali', 'Kalkogen'], 'Kulit terluarnya penuh sehingga stabil.'),
      q('Unsur ₂₀Ca (2, 8, 8, 2) terletak pada periode…', ['4', '2', '3', '20'], 'Ada 4 kulit elektron.'),
      q('Dalam satu golongan dari atas ke bawah, sifat logam…', ['Makin kuat', 'Makin lemah', 'Tetap', 'Hilang'], 'Elektron valensi makin mudah dilepas.'),
      q('Di antara logam alkali berikut, yang paling reaktif adalah…', ['Cs', 'Li', 'Na', 'K'], 'Cs terletak paling bawah di antara pilihan.'),
    ],
  },
  'ikatan-kimia': {
    sections: [
      { title: 'Membandingkan senyawa ion & kovalen', text: [
        'Senyawa ion: titik leleh tinggi, padatannya tidak menghantar listrik, tetapi lelehan dan larutannya menghantar. Umumnya larut dalam air.',
        'Senyawa kovalen: titik leleh relatif rendah dan umumnya tidak menghantar listrik. Banyak yang berupa gas atau cair pada suhu kamar.',
        'Struktur Lewis menggambarkan elektron valensi sebagai titik atau silang di sekitar simbol atom.',
      ] },
    ],
    quiz: [
      q('Pasangan unsur yang membentuk ikatan ion adalah…', ['Na dan Cl', 'H dan Cl', 'C dan O', 'N dan H'], 'Logam (Na) dengan nonlogam (Cl).'),
      q('Jumlah pasangan elektron ikatan dalam molekul CO₂ (O=C=O) adalah…', ['4', '2', '1', '3'], 'Dua ikatan rangkap dua berarti 2 × 2 pasang.'),
      q('Ikatan kovalen koordinasi terdapat pada…', ['NH₄⁺', 'CH₄', 'H₂', 'NaCl'], 'Pasangan elektron bebas N didonorkan ke H⁺.'),
      q('Senyawa berikut yang bersifat kovalen polar adalah…', ['HCl', 'Cl₂', 'CH₄', 'CO₂'], 'Cl lebih elektronegatif daripada H dan molekulnya tidak simetris.'),
      q('Ciri senyawa ion adalah…', ['Lelehannya menghantar listrik', 'Titik lelehnya rendah', 'Berwujud gas pada suhu kamar', 'Sama sekali tidak larut dalam air'], 'Dalam lelehan, ion-ion bebas bergerak.'),
      q('Atom Mg (2, 8, 2) mencapai oktet dengan cara…', ['Melepas 2 elektron', 'Menerima 6 elektron', 'Menerima 2 elektron', 'Berbagi 1 elektron'], 'Mg menjadi ion Mg²⁺ (2, 8).'),
      q('Struktur Lewis menggambarkan…', ['Elektron valensi sebagai titik', 'Susunan inti atom', 'Jumlah neutron', 'Massa atom relatif'], 'Struktur Lewis menunjukkan elektron yang dipakai berikatan.'),
    ],
  },
  'bentuk-molekul': {
    sections: [
      { title: 'Hibridisasi', text: [
        'Orbital-orbital atom pusat bercampur membentuk orbital hibrida: sp (linear), sp² (trigonal planar), sp³ (tetrahedral), sp³d (trigonal bipiramida), dan sp³d² (oktahedral).',
        'Atom C pada CH₄ memiliki hibridisasi sp³. Pada etena sp², dan pada etuna sp.',
      ] },
      { title: 'Bentuk menentukan kepolaran', text: [
        'CO₂ memiliki ikatan polar, tetapi bentuknya linear dan simetris sehingga momen dipolnya saling meniadakan. Jadi CO₂ nonpolar.',
        'H₂O bengkok sehingga dipolnya tidak saling meniadakan. Jadi H₂O polar.',
      ] },
    ],
    quiz: [
      q('Bentuk molekul BF₃ adalah…', ['Trigonal planar', 'Trigonal piramida', 'Tetrahedral', 'Linear'], 'Tiga PEI tanpa PEB.'),
      q('Bentuk molekul CO₂ adalah…', ['Linear', 'Bengkok', 'Trigonal planar', 'Tetrahedral'], 'Dua daerah elektron, sudut 180°.'),
      q('Notasi VSEPR untuk molekul H₂O adalah…', ['AX₂E₂', 'AX₂', 'AX₃E', 'AX₄'], '2 PEI dan 2 PEB.'),
      q('Hibridisasi atom C pada CH₄ adalah…', ['sp³', 'sp', 'sp²', 'sp³d'], 'Empat orbital hibrida membentuk tetrahedral.'),
      q('Bentuk molekul SF₆ adalah…', ['Oktahedral', 'Tetrahedral', 'Trigonal bipiramida', 'Segi empat datar'], '6 PEI di sekitar S.'),
      q('CO₂ bersifat nonpolar padahal ikatan C=O polar karena…', ['Bentuknya linear sehingga dipolnya saling meniadakan', 'Atom C tidak punya elektron', 'O tidak elektronegatif', 'Ikatannya ion'], 'Simetri membuat momen dipol total nol.'),
      q('Sudut ikatan H₂O lebih kecil daripada CH₄ karena…', ['Tolakan pasangan elektron bebas lebih kuat', 'Atom O lebih kecil', 'H₂O berwujud cair', 'Ada ikatan hidrogen'], 'Dua PEB menekan sudut H–O–H menjadi ±104,5°.'),
    ],
  },
  'gaya-antarmolekul': {
    sections: [
      { title: 'Gaya antarmolekul & sifat fisik', text: [
        'Makin kuat gaya antarmolekul, makin tinggi titik didih, kekentalan, dan tegangan permukaannya.',
        'Tegangan permukaan air yang tinggi (ikatan hidrogen) membuat serangga bisa berjalan di atas air.',
        'Prinsip "like dissolves like": zat polar larut dalam pelarut polar dan zat nonpolar larut dalam pelarut nonpolar. Karena itu minyak tidak larut dalam air.',
      ] },
    ],
    quiz: [
      q('Senyawa yang memiliki ikatan hidrogen antarmolekul adalah…', ['HF', 'CH₄', 'HCl', 'H₂S'], 'H terikat langsung pada F.'),
      q('Urutan kekuatan gaya antarmolekul yang benar adalah…', ['Ikatan hidrogen > dipol-dipol > London', 'London > dipol-dipol > ikatan hidrogen', 'Dipol-dipol > ikatan hidrogen > London', 'Semuanya sama kuat'], 'Ikatan hidrogen adalah gaya antarmolekul terkuat.'),
      q('Minyak tidak larut dalam air karena…', ['Minyak nonpolar sedangkan air polar', 'Minyak lebih berat', 'Air terlalu dingin', 'Minyak bermuatan listrik'], 'Like dissolves like.'),
      q('Gaya London makin kuat jika…', ['Massa molekul makin besar', 'Molekul makin kecil', 'Suhu makin tinggi', 'Molekul makin polar'], 'Awan elektron besar lebih mudah terpolarisasi.'),
      q('Serangga bisa berjalan di atas air karena…', ['Tegangan permukaan air yang tinggi akibat ikatan hidrogen', 'Air bersifat asam', 'Serangga bermuatan listrik', 'Gaya gravitasi di air kecil'], 'Molekul air di permukaan saling tarik kuat.'),
      q('Gaya dipol-dipol terjadi pada molekul yang…', ['Polar', 'Nonpolar', 'Bermuatan ion', 'Berupa gas mulia'], 'Kutub positif menarik kutub negatif molekul lain.'),
      q('Titik didih alkana makin tinggi jika rantainya makin panjang karena…', ['Gaya London makin kuat', 'Ikatan hidrogen bertambah', 'Molekul makin polar', 'Terbentuk ikatan ion'], 'Mr dan luas permukaan molekul bertambah.'),
    ],
  },
  'tata-nama': {
    sections: [
      { title: 'Tata nama asam & basa', text: [
        'Asam: HCl asam klorida, HNO₃ asam nitrat, H₂SO₄ asam sulfat, H₃PO₄ asam fosfat, CH₃COOH asam asetat.',
        'Basa: NaOH natrium hidroksida, KOH kalium hidroksida, Ca(OH)₂ kalsium hidroksida, Al(OH)₃ aluminium hidroksida.',
      ] },
      { title: 'Membaca persamaan reaksi', text: [
        'Koefisien (angka di depan rumus) menyatakan perbandingan jumlah partikel. Indeks (angka kecil di bawah) menyatakan jumlah atom dalam satu molekul dan tidak boleh diubah saat menyetarakan.',
      ], ce: ['C3H8 + 5O2 -> 3CO2 + 4H2O'] },
    ],
    quiz: [
      q('Nama senyawa Fe₂O₃ adalah…', ['Besi(III) oksida', 'Besi(II) oksida', 'Dibesi trioksida', 'Ferro oksida'], 'Biloks Fe = +3.'),
      q('Rumus kimia kalsium hidroksida adalah…', ['Ca(OH)₂', 'CaOH', 'CaO', 'CaH₂'], 'Ca²⁺ butuh dua ion OH⁻.'),
      q('Nama senyawa NH₄Cl adalah…', ['Amonium klorida', 'Nitrogen klorida', 'Amonia klorida', 'Amina klorida'], 'NH₄⁺ adalah ion amonium.'),
      q('Rumus kimia asam nitrat adalah…', ['HNO₃', 'HNO₂', 'H₂NO₃', 'NH₃'], 'NO₃⁻ adalah ion nitrat.'),
      q('Pada reaksi C₃H₈ + a O₂ → 3CO₂ + 4H₂O, nilai a adalah…', ['5', '3', '4', '10'], 'Di kanan ada 6 + 4 = 10 atom O, jadi 5 O₂.'),
      q('Nama senyawa SO₃ adalah…', ['Belerang trioksida', 'Sulfat', 'Sulfur oksida', 'Monobelerang dioksida'], 'Senyawa kovalen biner memakai awalan tri-.'),
      q('Lambang (aq) pada persamaan reaksi berarti…', ['Larut dalam air', 'Cairan murni', 'Padatan', 'Gas'], 'aq berasal dari kata aqueous.'),
    ],
  },
  'hukum-dasar': {
    sections: [
      { title: 'Contoh perhitungan hukum Proust', text: [
        'Perbandingan massa C : O dalam CO₂ selalu 3 : 8. Jika ada 6 g C, oksigen yang dibutuhkan 6 × 8/3 = 16 g, dan CO₂ yang terbentuk 22 g.',
        'Jika salah satu pereaksi berlebih, kelebihannya tidak bereaksi dan tersisa.',
      ] },
    ],
    quiz: [
      q('Perbandingan massa C : O dalam CO₂ adalah 3 : 8. Massa O yang bereaksi dengan 6 g C adalah…', ['16 g', '8 g', '3 g', '24 g'], '6 × 8/3 = 16 g.'),
      q('Hukum perbandingan volume dikemukakan oleh…', ['Gay-Lussac', 'Lavoisier', 'Proust', 'Dalton'], 'Untuk gas pada suhu dan tekanan sama.'),
      q('Kertas yang dibakar di tempat terbuka tampak berkurang massanya karena…', ['Hasilnya berupa gas yang lepas ke udara', 'Massanya benar-benar hilang', 'Kertas menyublim', 'Hukum Lavoisier keliru'], 'Dalam sistem tertutup, massa tetap.'),
      q('2H₂ + O₂ → 2H₂O. Untuk 10 L H₂ dibutuhkan O₂ sebanyak…', ['5 L', '10 L', '20 L', '2 L'], 'Perbandingan volume H₂ : O₂ = 2 : 1.'),
      q('Hukum perbandingan tetap dikemukakan oleh…', ['Proust', 'Dalton', 'Avogadro', 'Gay-Lussac'], 'Joseph Proust (1799).'),
      q('Pada suhu dan tekanan sama, 1 L gas N₂ dan 1 L gas O₂ memiliki…', ['Jumlah molekul yang sama', 'Massa yang sama', 'Massa jenis yang sama', 'Warna yang sama'], 'Hipotesis Avogadro.'),
      q('Pasangan senyawa yang menunjukkan hukum perbandingan berganda adalah…', ['CO dan CO₂', 'NaCl dan KCl', 'H₂O dan H₂S', 'CH₄ dan NH₃'], 'Dua unsur yang sama membentuk dua senyawa berbeda.'),
    ],
  },
  stoikiometri: {
    sections: [
      { title: 'Persen massa unsur', text: [
        '% massa unsur = (jumlah atom × Ar) / Mr × 100%.',
        'Contoh: C dalam CO₂ = 12/44 × 100% ≈ 27,3%.',
      ] },
      { title: 'Peta konsep mol', text: [
        'Massa ⇄ mol (÷ Mr / × Mr). Jumlah partikel ⇄ mol (÷ / × 6,02 × 10²³). Volume gas STP ⇄ mol (÷ / × 22,4 L). Konsentrasi: mol = M × V.',
        'Semua perhitungan stoikiometri melewati "jembatan" mol dan perbandingan koefisien reaksi.',
      ] },
    ],
    quiz: [
      q('Jumlah molekul dalam 2 mol H₂O adalah…', ['1,204 × 10²⁴', '6,02 × 10²³', '3,01 × 10²³', '2 × 10²³'], '2 × 6,02 × 10²³.'),
      q('Mr CO₂ (Ar C = 12, O = 16) adalah…', ['44', '28', '32', '40'], '12 + 2 × 16 = 44.'),
      q('Massa 0,5 mol NaOH (Mr = 40) adalah…', ['20 g', '40 g', '80 g', '0,5 g'], '0,5 × 40 = 20 g.'),
      q('Persen massa C dalam CH₄ (Ar C = 12, H = 1) adalah…', ['75%', '25%', '12%', '80%'], '12/16 × 100% = 75%.'),
      q('4 mol H₂ direaksikan dengan 1 mol O₂ (2H₂ + O₂ → 2H₂O). Pereaksi pembatasnya adalah…', ['O₂', 'H₂', 'Keduanya', 'Tidak ada'], '1 mol O₂ hanya butuh 2 mol H₂, jadi H₂ bersisa.'),
      q('Rumus empiris dari C₂H₄ adalah…', ['CH₂', 'C₂H₄', 'CH', 'C₄H₈'], 'Perbandingan paling sederhana 1 : 2.'),
      q('Volume 2 mol gas O₂ pada STP adalah…', ['44,8 L', '22,4 L', '11,2 L', '2 L'], '2 × 22,4 L.'),
    ],
  },
  elektrolit: {
    sections: [
      { title: 'Derajat ionisasi (α)', text: [
        'α = mol zat yang terion / mol zat mula-mula.',
        'Elektrolit kuat α ≈ 1, elektrolit lemah 0 < α < 1, non-elektrolit α = 0.',
      ] },
      { title: 'Senyawa ion & kovalen polar', text: [
        'NaCl padat tidak menghantar listrik karena ionnya terkunci dalam kristal. Lelehan dan larutannya menghantar.',
        'HCl murni (kovalen polar) tidak menghantar. Setelah dilarutkan dalam air, HCl terionisasi menjadi H⁺ dan Cl⁻ sehingga larutannya menghantar.',
      ], ce: ['HCl(aq) -> H+(aq) + Cl-(aq)'] },
    ],
    quiz: [
      q('Derajat ionisasi elektrolit kuat adalah…', ['α ≈ 1', 'α = 0', '0 < α < 1', 'α > 2'], 'Hampir semua zat terion.'),
      q('Kristal NaCl tidak menghantar listrik karena…', ['Ion-ionnya tidak bebas bergerak', 'Tidak memiliki ion', 'Bersifat kovalen', 'Terlalu keras'], 'Ion terkunci dalam kisi kristal.'),
      q('Contoh elektrolit kuat adalah…', ['H₂SO₄', 'C₆H₁₂O₆ (glukosa)', 'CO(NH₂)₂ (urea)', 'C₂H₅OH (etanol)'], 'Asam kuat terion sempurna.'),
      q('Larutan urea termasuk…', ['Non-elektrolit', 'Elektrolit kuat', 'Elektrolit lemah', 'Asam kuat'], 'Urea larut sebagai molekul.'),
      q('Larutan di dalam aki kendaraan adalah…', ['Asam sulfat (elektrolit kuat)', 'Larutan gula', 'Alkohol', 'Minyak'], 'H₂SO₄ menghantar arus di dalam aki.'),
      q('HCl murni tidak menghantar listrik, tetapi larutannya menghantar karena…', ['Di dalam air HCl terionisasi menjadi H⁺ dan Cl⁻', 'Air menghantar listrik sendiri', 'HCl berubah menjadi logam', 'Suhunya naik'], 'Ionisasi terjadi karena interaksi dengan air.'),
      q('Larutan amonia (NH₃) termasuk…', ['Elektrolit lemah', 'Elektrolit kuat', 'Non-elektrolit', 'Koloid'], 'NH₃ hanya sebagian bereaksi dengan air membentuk ion.'),
    ],
  },
  redoks: {
    sections: [
      { title: 'Autoredoks (disproporsionasi)', text: [
        'Dalam reaksi autoredoks, satu zat sekaligus mengalami oksidasi dan reduksi.',
        'Pada reaksi di bawah, Cl₂ (biloks 0) menjadi Cl⁻ (−1) dan ClO⁻ (+1). Inilah reaksi pembuatan pemutih pakaian.',
      ], ce: ['Cl2 + 2NaOH -> NaCl + NaClO + H2O'] },
      { title: 'Redoks dalam kehidupan', text: [
        'Baterai dan aki, perkaratan besi, fotosintesis, respirasi sel, pemutih, dan pengolahan logam dari bijihnya semuanya merupakan reaksi redoks.',
      ] },
    ],
    quiz: [
      q('Biloks O dalam H₂O₂ adalah…', ['−1', '−2', '+1', '0'], 'H₂O₂ adalah peroksida.'),
      q('Biloks N dalam NH₄⁺ adalah…', ['−3', '+3', '+5', '−4'], 'x + 4(+1) = +1, jadi x = −3.'),
      q('Zat yang mengalami reduksi disebut…', ['Oksidator', 'Reduktor', 'Katalis', 'Inhibitor'], 'Oksidator mengoksidasi zat lain sambil dirinya tereduksi.'),
      q('Contoh reaksi disproporsionasi adalah…', ['Cl₂ + 2NaOH → NaCl + NaClO + H₂O', 'HCl + NaOH → NaCl + H₂O', 'AgNO₃ + NaCl → AgCl + NaNO₃', 'CaCO₃ → CaO + CO₂'], 'Cl₂ naik ke +1 dan turun ke −1 sekaligus.'),
      q('Biloks Mn dalam MnO₂ adalah…', ['+4', '+2', '+7', '−4'], 'x + 2(−2) = 0.'),
      q('Pada reaksi 2Mg + O₂ → 2MgO, magnesium mengalami…', ['Oksidasi', 'Reduksi', 'Netralisasi', 'Tidak berubah'], 'Biloks Mg naik dari 0 menjadi +2.'),
      q('Biloks unsur bebas seperti Fe dan O₂ adalah…', ['0', '+1', '−2', 'Sesuai nomor golongan'], 'Unsur bebas belum berikatan dengan unsur lain.'),
      q('Biloks Fe dalam Fe₂O₃ adalah…', ['+3', '+2', '+6', '−3'], '2x + 3(−2) = 0.'),
    ],
  },
  termokimia: {
    sections: [
      { title: 'Entalpi standar', text: [
        'ΔHf° (pembentukan): kalor pada pembentukan 1 mol senyawa dari unsur-unsurnya. ΔHf° unsur bebas = 0.',
        'ΔHc° (pembakaran): kalor pada pembakaran sempurna 1 mol zat. ΔHd° (penguraian) adalah kebalikan dari pembentukan.',
        'ΔH reaksi = Σ ΔHf° produk − Σ ΔHf° reaktan.',
      ] },
      { title: 'Diagram tingkat energi', text: [
        'Pada reaksi eksoterm, tingkat energi produk lebih rendah daripada reaktan. Pada reaksi endoterm, produk lebih tinggi.',
        'Selisih ketinggian keduanya adalah ΔH, sedangkan "bukit" di antaranya adalah energi aktivasi.',
      ] },
    ],
    quiz: [
      q('ΔHf° H₂O(l) = −286 kJ/mol artinya…', ['Pembentukan 1 mol H₂O dari H₂ dan O₂ melepas 286 kJ', 'Penguraian 1 mol air melepas 286 kJ', 'Air menyerap 286 kJ saat terbentuk', 'Air terbakar melepas 286 kJ'], 'Tanda negatif berarti kalor dilepas.'),
      q('ΔH reaksi dari data entalpi pembentukan dihitung dengan…', ['Σ ΔHf° produk − Σ ΔHf° reaktan', 'Σ ΔHf° reaktan − Σ ΔHf° produk', 'Σ ΔHf° produk + Σ ΔHf° reaktan', 'Tidak bisa dihitung'], 'Ini konsekuensi hukum Hess.'),
      q('Contoh reaksi endoterm adalah…', ['Fotosintesis', 'Pembakaran bensin', 'Respirasi sel', 'Netralisasi'], 'Fotosintesis menyerap energi cahaya.'),
      q('Pada reaksi eksoterm, entalpi produk dibanding reaktan…', ['Lebih rendah', 'Lebih tinggi', 'Sama', 'Nol'], 'Selisihnya dilepas sebagai kalor.'),
      q('ΔHf° unsur bebas dalam keadaan standar (misalnya O₂) bernilai…', ['0', '1', '−1', 'Tak terhingga'], 'Unsur bebas menjadi acuan.'),
      q('Kalor untuk menaikkan suhu 100 g air sebesar 10 °C (c = 4,2 J/g·°C) adalah…', ['4200 J', '420 J', '42 J', '42000 J'], '100 × 4,2 × 10.'),
      q('Penghangat tangan instan bekerja berdasarkan reaksi…', ['Eksoterm', 'Endoterm', 'Netral', 'Fotokimia'], 'Oksidasi serbuk besi melepas kalor.'),
    ],
  },
  'laju-reaksi': {
    sections: [
      { title: 'Menentukan orde reaksi', text: [
        'Bandingkan dua percobaan yang hanya berbeda konsentrasi satu zat. Jika [A] dinaikkan 2 kali dan laju naik 2ⁿ kali, orde terhadap A adalah n.',
        'Orde 0: laju tidak dipengaruhi konsentrasi. Orde 1: laju sebanding [A]. Orde 2: laju sebanding [A]².',
      ] },
      { title: 'Katalis di sekitar kita', text: [
        'Enzim di tubuh (amilase di air liur, pepsin di lambung), konverter katalitik di knalpot mobil (Pt, Pd, Rh), dan Fe pada proses Haber.',
      ] },
    ],
    quiz: [
      q('[A] dinaikkan 2 kali dan laju naik 4 kali. Orde reaksi terhadap A adalah…', ['2', '1', '0', '4'], '2ⁿ = 4, jadi n = 2.'),
      q('[A] dinaikkan 3 kali tetapi laju tetap. Orde reaksi terhadap A adalah…', ['0', '1', '2', '3'], 'Laju tidak bergantung pada [A].'),
      q('Satuan laju reaksi yang umum adalah…', ['M/s', 'mol', 's/M', 'L/mol'], 'Perubahan konsentrasi per satuan waktu.'),
      q('Katalis biologis di dalam tubuh disebut…', ['Enzim', 'Hormon', 'Vitamin', 'Mineral'], 'Enzim adalah protein yang mempercepat reaksi.'),
      q('Suhu tinggi mempercepat reaksi karena…', ['Lebih banyak partikel memiliki energi ≥ energi aktivasi', 'Energi aktivasi turun', 'Konsentrasi naik', 'Volume bertambah'], 'Tumbukan efektif bertambah.'),
      q('Mengunyah makanan sampai halus membantu pencernaan karena…', ['Memperluas permukaan sentuh', 'Menurunkan energi aktivasi', 'Menambah asam lambung', 'Mengurangi tumbukan'], 'Enzim bisa bekerja di lebih banyak permukaan.'),
      q('Energi minimum agar tumbukan menghasilkan reaksi disebut…', ['Energi aktivasi', 'Entalpi', 'Energi ionisasi', 'Energi ikatan'], 'Ea adalah "bukit" yang harus dilewati.'),
    ],
  },
  kesetimbangan: {
    sections: [
      { title: 'Kesetimbangan heterogen & Kp', text: [
        'Zat padat dan cair murni tidak dimasukkan ke rumus K. Contoh: CaCO₃(s) ⇌ CaO(s) + CO₂(g) memiliki Kc = [CO₂].',
        'Untuk gas, K juga bisa dinyatakan dengan tekanan parsial: Kp = Kc (RT)^Δn, dengan Δn = mol gas produk − mol gas reaktan.',
      ] },
      { title: 'Kesetimbangan di industri', text: [
        'Haber-Bosch (NH₃): suhu ±450 °C (kompromi antara laju dan hasil), tekanan 150–300 atm, dan katalis Fe.',
        'Proses kontak (H₂SO₄): 2SO₂ + O₂ ⇌ 2SO₃ dengan katalis V₂O₅.',
      ], ce: ['2SO2(g) + O2(g) <=>[V2O5] 2SO3(g)'] },
    ],
    quiz: [
      q('Rumus Kc untuk N₂ + 3H₂ ⇌ 2NH₃ adalah…', ['[NH₃]² / ([N₂][H₂]³)', '[N₂][H₂]³ / [NH₃]²', '[NH₃] / ([N₂][H₂])', '2[NH₃] / ([N₂] + 3[H₂])'], 'Produk di atas, reaktan di bawah, masing-masing dipangkatkan koefisien.'),
      q('Rumus Kc untuk CaCO₃(s) ⇌ CaO(s) + CO₂(g) adalah…', ['[CO₂]', '[CaO][CO₂] / [CaCO₃]', '1 / [CO₂]', '[CaCO₃]'], 'Padatan tidak dimasukkan.'),
      q('Katalis pada proses kontak pembuatan asam sulfat adalah…', ['V₂O₅', 'Fe', 'Ni', 'MnO₂'], 'Vanadium(V) oksida.'),
      q('Pada H₂(g) + I₂(g) ⇌ 2HI(g), jika tekanan dinaikkan, kesetimbangan…', ['Tidak bergeser', 'Bergeser ke kanan', 'Bergeser ke kiri', 'Berhenti'], 'Jumlah mol gas kiri dan kanan sama-sama 2.'),
      q('Kesetimbangan kimia bersifat dinamis, artinya…', ['Reaksi maju dan balik tetap berlangsung dengan laju sama', 'Semua reaksi berhenti', 'Hanya reaksi maju yang berlangsung', 'Konsentrasi zat terus berubah'], 'Secara makroskopis tampak diam.'),
      q('Pada Fe³⁺ + SCN⁻ ⇌ FeSCN²⁺ ditambahkan ion SCN⁻. Warna merah larutan…', ['Makin pekat', 'Memudar', 'Tetap', 'Hilang'], 'Kesetimbangan bergeser ke kanan.'),
      q('Nilai K yang sangat besar (K ≫ 1) berarti…', ['Saat setimbang, produk jauh lebih banyak daripada reaktan', 'Reaktan lebih banyak', 'Reaksinya lambat', 'Reaksinya endoterm'], 'K tidak memberi informasi tentang laju.'),
    ],
  },
  'asam-basa': {
    sections: [
      { title: 'Asam & basa lemah', text: [
        'Asam lemah: [H⁺] = √(Ka · M), dengan derajat ionisasi α = √(Ka / M). Basa lemah: [OH⁻] = √(Kb · M).',
        'Contoh: CH₃COOH 0,1 M (Ka = 10⁻⁵) memiliki [H⁺] = √(10⁻⁶) = 10⁻³, jadi pH = 3.',
      ] },
      { title: 'Kurva titrasi', text: [
        'Titrasi asam kuat dengan basa kuat mencapai titik ekuivalen di pH 7. Asam lemah dengan basa kuat di pH > 7, sehingga cocok memakai fenolftalein. Basa lemah dengan asam kuat di pH < 7, sehingga cocok memakai metil merah atau metil jingga.',
      ] },
    ],
    quiz: [
      q('Pada reaksi NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, pasangan asam-basa konjugasinya adalah…', ['NH₃ dan NH₄⁺', 'NH₃ dan H₂O', 'H₂O dan NH₄⁺', 'NH₄⁺ dan OH⁻'], 'Pasangan konjugasi hanya berbeda satu H⁺.'),
      q('pH larutan dengan [H⁺] = 10⁻⁵ M adalah…', ['5', '9', '−5', '10'], '−log 10⁻⁵ = 5.'),
      q('pH larutan CH₃COOH 0,1 M (Ka = 10⁻⁵) adalah…', ['3', '1', '5', '2'], '[H⁺] = √(10⁻⁵ × 0,1) = 10⁻³.'),
      q('Indikator yang tepat untuk titrasi asam lemah dengan basa kuat adalah…', ['Fenolftalein', 'Metil jingga', 'Lakmus merah saja', 'Tidak perlu indikator'], 'Titik ekuivalennya di pH > 7.'),
      q('Menurut Brønsted-Lowry, basa adalah…', ['Akseptor proton', 'Donor proton', 'Penghasil H⁺', 'Akseptor pasangan elektron'], 'Basa menerima H⁺.'),
      q('Larutan dengan pH 12 bersifat…', ['Basa', 'Asam', 'Netral', 'Penyangga'], 'pH > 7.'),
      q('pOH larutan NaOH 0,01 M adalah…', ['2', '12', '1', '0,01'], '[OH⁻] = 10⁻², jadi pOH = 2.'),
    ],
  },
  'penyangga-hidrolisis': {
    sections: [
      { title: 'Buffer basa & pH hidrolisis', text: [
        'Buffer basa: [OH⁻] = Kb × (mol basa lemah / mol asam konjugasi). Contohnya campuran NH₃ dan NH₄Cl.',
        'Garam dari asam lemah + basa kuat: [OH⁻] = √(Kw/Ka × [anion]). Garam dari basa lemah + asam kuat: [H⁺] = √(Kw/Kb × [kation]).',
      ] },
      { title: 'Kegunaan buffer', text: [
        'Obat tetes mata dan cairan infus (menyesuaikan pH tubuh), sampo, minuman kemasan, proses fermentasi, dan darah (H₂CO₃/HCO₃⁻) serta cairan sel (H₂PO₄⁻/HPO₄²⁻).',
      ] },
    ],
    quiz: [
      q('Pasangan zat yang membentuk larutan penyangga adalah…', ['CH₃COOH dan CH₃COONa', 'HCl dan NaCl', 'NaOH dan NaCl', 'H₂SO₄ dan Na₂SO₄'], 'Asam lemah + basa konjugasinya.'),
      q('Buffer basa dapat dibuat dari campuran…', ['NH₃ dan NH₄Cl', 'NaOH dan HCl', 'NH₃ dan NaOH', 'HCl dan NH₄Cl'], 'Basa lemah + asam konjugasinya.'),
      q('Larutan garam NH₄Cl bersifat…', ['Asam', 'Basa', 'Netral', 'Penyangga'], 'NH₄⁺ terhidrolisis menghasilkan H₃O⁺.'),
      q('Campuran 0,1 mol CH₃COOH dan 0,1 mol CH₃COONa (Ka = 10⁻⁵) memiliki pH…', ['5', '7', '9', '1'], '[H⁺] = Ka × 0,1/0,1 = 10⁻⁵.'),
      q('Garam yang tidak mengalami hidrolisis adalah…', ['KNO₃', 'NH₄Cl', 'CH₃COONa', 'Na₂CO₃'], 'KNO₃ berasal dari asam kuat dan basa kuat.'),
      q('Fungsi buffer dalam obat tetes mata adalah…', ['Menjaga pH sesuai pH air mata', 'Membunuh bakteri', 'Memberi warna', 'Membuat obat awet selamanya'], 'Agar mata tidak perih.'),
      q('Larutan garam Na₂CO₃ dalam air bersifat…', ['Basa', 'Asam', 'Netral', 'Tidak larut'], 'CO₃²⁻ terhidrolisis menghasilkan OH⁻.'),
    ],
  },
  'kelarutan-ksp': {
    sections: [
      { title: 'Pengaruh pH & pemisahan ion', text: [
        'Basa sukar larut seperti Mg(OH)₂ lebih mudah larut dalam asam, karena H⁺ mengikat OH⁻. Itulah cara kerja obat maag.',
        'Ion-ion dalam campuran dapat dipisahkan dengan pengendapan selektif: pereaksi ditambahkan sedikit demi sedikit sehingga garam dengan Ksp terkecil mengendap lebih dulu.',
      ] },
    ],
    quiz: [
      q('Rumus Ksp Ag₂CrO₄ dalam kelarutan s adalah…', ['4s³', 's²', '27s⁴', '2s²'], '[Ag⁺] = 2s, [CrO₄²⁻] = s, jadi (2s)² · s.'),
      q('Kelarutan Mg(OH)₂ dalam larutan NaOH dibanding dalam air murni…', ['Lebih kecil', 'Lebih besar', 'Sama', 'Tak terhingga'], 'Efek ion senama OH⁻.'),
      q('Ksp CaF₂ = 3,2 × 10⁻¹¹ (Ksp = 4s³). Kelarutannya adalah…', ['2 × 10⁻⁴ M', '4 × 10⁻⁴ M', '8 × 10⁻¹² M', '1,6 × 10⁻¹¹ M'], 's³ = 8 × 10⁻¹², jadi s = 2 × 10⁻⁴.'),
      q('Kelarutan AgCl dalam larutan NaCl 0,1 M dibanding dalam air murni…', ['Lebih kecil', 'Lebih besar', 'Sama', 'Tidak dapat ditentukan'], 'Ion Cl⁻ senama menekan kelarutan.'),
      q('Satuan kelarutan (s) yang umum adalah…', ['mol/L', 'g/mol', 'L/mol', 'J/mol'], 'Konsentrasi larutan jenuh.'),
      q('Jika Qsp = Ksp, larutan tersebut…', ['Tepat jenuh', 'Belum jenuh', 'Lewat jenuh', 'Mengendap banyak'], 'Batas antara larut dan mengendap.'),
      q('Mg(OH)₂ dalam obat maag lebih mudah larut di dalam…', ['Asam lambung (HCl)', 'Air murni', 'Larutan NaOH', 'Minyak'], 'H⁺ bereaksi dengan OH⁻ sehingga kesetimbangan bergeser.'),
    ],
  },
  koloid: {
    sections: [
      { title: 'Pembuatan koloid', text: [
        'Cara kondensasi (partikel kecil digabungkan): reaksi redoks, hidrolisis (FeCl₃ diteteskan ke air mendidih membentuk sol Fe(OH)₃), dan dekomposisi rangkap.',
        'Cara dispersi (partikel besar dipecah): penggilingan mekanik, peptisasi (agar-agar dengan air), dan busur Bredig untuk sol logam.',
      ] },
      { title: 'Liofil, liofob & dialisis', text: [
        'Koloid liofil "suka" medium dan stabil (gelatin, kanji, sabun). Koloid liofob tidak suka medium dan mudah menggumpal (sol logam, sol Fe(OH)₃).',
        'Dialisis memisahkan ion pengganggu dari koloid lewat membran semipermeabel. Prinsip ini dipakai dalam cuci darah.',
      ] },
    ],
    quiz: [
      q('Busa sabun termasuk koloid jenis…', ['Buih (gas dalam cair)', 'Emulsi', 'Sol', 'Aerosol'], 'Gas terdispersi dalam cairan.'),
      q('Asap termasuk koloid jenis…', ['Aerosol padat', 'Emulsi', 'Buih', 'Gel'], 'Partikel padat dalam gas.'),
      q('Pembuatan koloid dengan memecah partikel besar menjadi kecil disebut cara…', ['Dispersi', 'Kondensasi', 'Koagulasi', 'Dialisis'], 'Contohnya penggilingan.'),
      q('Proses cuci darah (hemodialisis) memanfaatkan sifat koloid, yaitu…', ['Dialisis', 'Efek Tyndall', 'Gerak Brown', 'Elektroforesis'], 'Zat sisa melewati membran, protein darah tertahan.'),
      q('Contoh koloid liofil adalah…', ['Gelatin dalam air', 'Sol emas', 'Sol Fe(OH)₃', 'Sol belerang'], 'Gelatin mengikat air dengan kuat.'),
      q('Penggumpalan lateks dengan asam format adalah contoh…', ['Koagulasi', 'Adsorpsi', 'Dialisis', 'Efek Tyndall'], 'Muatan koloid dinetralkan.'),
      q('Mayones termasuk koloid jenis…', ['Emulsi', 'Sol', 'Buih', 'Gel'], 'Minyak terdispersi dalam cairan, distabilkan kuning telur.'),
    ],
  },
  koligatif: {
    sections: [
      { title: 'Satuan konsentrasi', text: [
        'Molalitas (m) = mol zat terlarut / kg pelarut. Satuan ini tidak berubah oleh suhu, sehingga dipakai untuk ΔTb dan ΔTf.',
        'Fraksi mol (X) = mol zat / mol total, dipakai untuk penurunan tekanan uap.',
      ] },
      { title: 'Osmosis balik', text: [
        'Jika larutan pekat ditekan melebihi tekanan osmotiknya, air murni justru mengalir keluar melewati membran. Prinsip ini dipakai untuk mengubah air laut menjadi air tawar dan pada filter air RO.',
      ] },
    ],
    quiz: [
      q('Molalitas larutan 0,2 mol gula dalam 500 g air adalah…', ['0,4 m', '0,1 m', '0,2 m', '100 m'], '0,2 / 0,5 kg.'),
      q('Titik didih larutan urea 1 m (Kb air = 0,52 °C/m) adalah…', ['100,52 °C', '99,48 °C', '101,04 °C', '100 °C'], 'ΔTb = 0,52 × 1.'),
      q('Faktor van \'t Hoff (i) ideal untuk CaCl₂ adalah…', ['3', '2', '1', '4'], 'Terurai menjadi Ca²⁺ + 2Cl⁻.'),
      q('Garam ditaburkan di jalan bersalju untuk…', ['Menurunkan titik beku air', 'Menaikkan titik beku air', 'Memanaskan jalan', 'Membuat jalan licin'], 'Es mencair walau di bawah 0 °C.'),
      q('Osmosis adalah perpindahan pelarut dari larutan…', ['Encer ke pekat melalui membran semipermeabel', 'Pekat ke encer', 'Zat terlarut ke pelarut', 'Tanpa melalui membran'], 'Pelarut bergerak menyamakan konsentrasi.'),
      q('Mentimun yang direndam air garam menjadi layu karena…', ['Air keluar dari sel secara osmosis', 'Garam masuk ke dalam sel', 'Mentimunnya sudah tua', 'Suhunya turun'], 'Larutan di luar sel lebih pekat (hipertonik).'),
      q('Pengolahan air laut menjadi air tawar dengan tekanan tinggi memakai prinsip…', ['Osmosis balik', 'Elektroforesis', 'Efek Tyndall', 'Kromatografi'], 'Reverse osmosis.'),
    ],
  },
  elektrokimia: {
    sections: [
      { title: 'Sel volta dalam kehidupan', text: [
        'Baterai kering (anode Zn, katode MnO₂), aki (Pb dan PbO₂ dalam H₂SO₄, bisa diisi ulang), dan baterai litium-ion pada HP dan mobil listrik.',
      ] },
      { title: 'Reaksi elektrolisis larutan', text: [
        'Katode: kation logam aktif (golongan IA, IIA, Al, Mn) tidak tereduksi, sehingga air yang tereduksi menjadi H₂. Kation lain (Cu²⁺, Ag⁺, Zn²⁺) mengendap sebagai logam.',
        'Anode inert (C, Pt): anion sisa asam oksi (SO₄²⁻, NO₃⁻) tidak teroksidasi, sehingga air yang teroksidasi menjadi O₂. Ion halida membentuk X₂. Anode aktif (misalnya Cu) ikut teroksidasi.',
        'Penerapannya: penyepuhan (benda yang dilapisi dipasang sebagai katode) dan pemurnian tembaga.',
      ] },
    ],
    quiz: [
      q('Pada elektrolisis larutan NaCl dengan elektrode inert, di katode terbentuk…', ['Gas H₂', 'Logam Na', 'Gas Cl₂', 'Gas O₂'], 'Na⁺ logam aktif, jadi air yang tereduksi.'),
      q('Pada elektrolisis larutan CuSO₄ dengan elektrode karbon, di katode terjadi…', ['Endapan logam Cu', 'Gas H₂', 'Gas O₂', 'Gas SO₂'], 'Cu²⁺ mudah tereduksi.'),
      q('Pada penyepuhan sendok dengan perak, sendok dipasang sebagai…', ['Katode', 'Anode', 'Jembatan garam', 'Elektrolit'], 'Ion Ag⁺ tereduksi dan melapisi sendok.'),
      q('Fungsi jembatan garam pada sel volta adalah…', ['Menetralkan muatan larutan agar arus tetap mengalir', 'Menyediakan elektron', 'Mempercepat korosi', 'Menambah logam elektrode'], 'Ion dari jembatan garam bergerak menyeimbangkan muatan.'),
      q('Logam yang dapat melindungi pipa besi secara katodik adalah…', ['Mg', 'Cu', 'Ag', 'Au'], 'Mg lebih mudah teroksidasi daripada Fe.'),
      q('Massa Cu (Ar = 63,5) yang mengendap oleh arus 1 Faraday dari larutan Cu²⁺ adalah…', ['31,75 g', '63,5 g', '127 g', '15,9 g'], '1 F = 1 mol e⁻ = ½ mol Cu.'),
      q('Aki kendaraan bermotor menggunakan elektrode…', ['Pb dan PbO₂', 'Zn dan Cu', 'Li dan C', 'Fe dan Ni'], 'Elektrolitnya H₂SO₄.'),
    ],
  },
  'kimia-unsur': {
    sections: [
      { title: 'Sifat unsur periode 3', text: [
        'Na, Mg, Al adalah logam. Si adalah metaloid. P, S, Cl adalah nonlogam. Ar adalah gas mulia.',
        'Oksidanya berubah dari basa (Na₂O, MgO) ke amfoter (Al₂O₃) lalu ke asam (P₄O₁₀, SO₃, Cl₂O₇).',
      ] },
      { title: 'Kekayaan unsur Indonesia', text: [
        'Nikel (Sulawesi, untuk baterai mobil listrik), timah (Bangka Belitung), bauksit untuk aluminium (Kalimantan Barat, Bintan), belerang (Kawah Ijen), serta tembaga dan emas (Papua).',
      ] },
    ],
    quiz: [
      q('Oksida yang bersifat amfoter adalah…', ['Al₂O₃', 'Na₂O', 'SO₃', 'MgO'], 'Al₂O₃ bereaksi dengan asam maupun basa.'),
      q('Unsur periode 3 yang bersifat metaloid adalah…', ['Si', 'Al', 'P', 'S'], 'Silikon bersifat semikonduktor.'),
      q('Indonesia termasuk penghasil nikel terbesar dunia, terutama dari pulau…', ['Sulawesi', 'Jawa', 'Bali', 'Madura'], 'Contohnya Morowali dan Sorowako.'),
      q('Gas mulia yang dipakai untuk mengisi balon udara dan balon pesta adalah…', ['Helium', 'Neon', 'Argon', 'Radon'], 'Ringan dan tidak terbakar.'),
      q('Halogen dengan daya oksidasi paling kuat adalah…', ['F₂', 'Cl₂', 'Br₂', 'I₂'], 'F paling elektronegatif.'),
      q('Bahan baku utama pembuatan aluminium adalah…', ['Bauksit', 'Hematit', 'Kasiterit', 'Pirit'], 'Bauksit mengandung Al₂O₃.'),
      q('Proses Haber-Bosch menghasilkan…', ['Amonia', 'Asam sulfat', 'Aluminium', 'Baja'], 'N₂ + 3H₂ ⇌ 2NH₃.'),
    ],
  },
  organik: {
    sections: [
      { title: 'Isomer', text: [
        'Isomer rantai (n-butana dan 2-metilpropana), isomer posisi (1-butena dan 2-butena), dan isomer fungsi (etanol dan dimetil eter, sama-sama C₂H₆O).',
        'Isomer geometri cis-trans terjadi pada alkena tertentu, misalnya cis-2-butena dan trans-2-butena.',
      ] },
      { title: 'Jenis reaksi senyawa karbon', text: [
        'Substitusi (penggantian atom): CH₄ + Cl₂ → CH₃Cl + HCl. Adisi (pemutusan ikatan rangkap): C₂H₄ + H₂ → C₂H₆. Eliminasi (pembentukan ikatan rangkap): kebalikan adisi.',
        'Uji alkena: air brom berwarna cokelat memudar jika ditambahkan alkena.',
      ], ce: ['CH2=CH2 + Br2 -> CH2Br-CH2Br'] },
    ],
    quiz: [
      q('Isomer fungsi dari etanol (C₂H₅OH) adalah…', ['Dimetil eter', 'Etana', 'Asam asetat', 'Etena'], 'Keduanya memiliki rumus C₂H₆O.'),
      q('Reaksi CH₂=CH₂ + H₂ → CH₃–CH₃ termasuk reaksi…', ['Adisi', 'Substitusi', 'Eliminasi', 'Esterifikasi'], 'Ikatan rangkap terbuka.'),
      q('Pereaksi untuk membedakan alkena dan alkana adalah…', ['Air brom (memudar pada alkena)', 'Fenolftalein', 'Kertas lakmus', 'Larutan NaCl'], 'Br₂ teradisi ke ikatan rangkap.'),
      q('Nama IUPAC senyawa CH₃–CH(CH₃)–CH₃ adalah…', ['2-metilpropana', 'Butana', '2-metilbutana', 'Isopentana'], 'Rantai utama 3 C dengan cabang metil di C2.'),
      q('Bensin dengan bilangan oktan 90 berarti mutunya setara campuran…', ['90% isooktana dan 10% n-heptana', '90% n-heptana dan 10% isooktana', '90% etanol', '90 g oktana per liter'], 'Isooktana diberi nilai 100 dan n-heptana 0.'),
      q('Rumus umum alkena adalah…', ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'], 'Satu ikatan rangkap mengurangi 2 atom H.'),
      q('Reaksi asam karboksilat dengan alkohol menghasilkan…', ['Ester dan air', 'Eter dan air', 'Keton', 'Aldehid'], 'Reaksi esterifikasi.'),
    ],
  },
  makromolekul: {
    sections: [
      { title: 'Reaksi benzena', text: [
        'Benzena lebih mudah mengalami substitusi daripada adisi karena cincinnya stabil: nitrasi, halogenasi, sulfonasi, dan alkilasi.',
        'Posisi dua substituen pada cincin disebut orto (1,2), meta (1,3), dan para (1,4).',
      ] },
      { title: 'Plastik & lingkungan', text: [
        'Termoplas melunak saat dipanaskan dan bisa didaur ulang (PE, PP, PVC, PET). Termoset tetap keras dan tidak bisa dilelehkan ulang (bakelit, melamin).',
        'Kode segitiga daur ulang 1–7 menandai jenis plastik. Plastik biodegradable dari pati atau PLA lebih mudah terurai.',
      ] },
      { title: 'Uji karbohidrat & protein', text: [
        'Monosakarida (glukosa, fruktosa, galaktosa). Disakarida: sukrosa = glukosa + fruktosa, laktosa = glukosa + galaktosa, maltosa = glukosa + glukosa.',
        'Uji Fehling atau Benedict menghasilkan endapan merah bata jika ada gula pereduksi. Uji xantoproteat berwarna kuning jika ada protein dengan cincin benzena.',
        'Protein yang dipanaskan mengalami denaturasi (strukturnya rusak), misalnya putih telur yang mengeras.',
      ] },
    ],
    quiz: [
      q('Benzena lebih mudah mengalami reaksi…', ['Substitusi', 'Adisi', 'Eliminasi', 'Polimerisasi adisi'], 'Cincin aromatik tetap utuh.'),
      q('Contoh polimer termoset adalah…', ['Bakelit', 'Polietena', 'PVC', 'Polistirena'], 'Tidak bisa dilelehkan ulang.'),
      q('Monomer penyusun karet alam adalah…', ['Isoprena', 'Etena', 'Vinil klorida', 'Stirena'], 'Poliisoprena.'),
      q('Uji Fehling positif (endapan merah bata) menunjukkan adanya…', ['Gula pereduksi, misalnya glukosa', 'Protein', 'Amilum', 'Lemak'], 'Cu²⁺ tereduksi menjadi Cu₂O.'),
      q('Sukrosa (gula pasir) tersusun dari…', ['Glukosa + fruktosa', 'Glukosa + glukosa', 'Glukosa + galaktosa', 'Fruktosa + galaktosa'], 'Disakarida dengan ikatan glikosida.'),
      q('Telur yang dimasak menjadi padat karena proteinnya mengalami…', ['Denaturasi', 'Hidrolisis', 'Esterifikasi', 'Fermentasi'], 'Struktur 3D protein rusak oleh panas.'),
      q('Fenol (C₆H₅OH) banyak digunakan sebagai…', ['Antiseptik atau desinfektan', 'Pemanis', 'Bahan bakar', 'Pupuk'], 'Fenol membunuh kuman.'),
    ],
  },
  'kimia-inti': {
    sections: [
      { title: 'Kestabilan inti & jenis peluruhan', text: [
        'Inti stabil memiliki perbandingan n/p ≈ 1 untuk unsur ringan, naik hingga ±1,5 untuk unsur berat.',
        'Inti yang kelebihan neutron meluruh β⁻. Inti yang kelebihan proton meluruh dengan positron (β⁺) atau penangkapan elektron. Inti sangat berat (Z > 83) memancarkan α.',
        'Dalam persamaan inti, jumlah nomor massa dan nomor atom di kiri harus sama dengan di kanan.',
      ], ce: ['^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e'] },
      { title: 'Fisi & fusi', text: [
        'Fisi adalah pembelahan inti berat. U-235 ditembak neutron membelah menjadi inti lebih kecil + 2–3 neutron + energi besar, sehingga terjadi reaksi berantai (PLTN).',
        'Fusi adalah penggabungan inti ringan, misalnya ²H + ³H → ⁴He + n. Fusi menjadi sumber energi Matahari.',
      ] },
    ],
    quiz: [
      q('¹⁴₆C meluruh dengan memancarkan β⁻ menjadi…', ['¹⁴₇N', '¹⁴₅B', '¹⁰₄Be', '¹⁴₆C'], 'Neutron berubah menjadi proton, sehingga Z naik 1.'),
      q('Inti ²²⁶₈₈Ra memancarkan partikel α menjadi…', ['²²²₈₆Rn', '²²⁶₈₉Ac', '²²²₈₈Ra', '²³⁰₉₀Th'], 'A berkurang 4 dan Z berkurang 2.'),
      q('Reaksi penggabungan inti-inti ringan di Matahari disebut…', ['Fusi', 'Fisi', 'Peluruhan α', 'Transmutasi buatan'], 'Hidrogen bergabung menjadi helium.'),
      q('PLTN memanfaatkan reaksi…', ['Fisi uranium-235', 'Fusi hidrogen', 'Pembakaran batu bara', 'Peluruhan karbon-14'], 'Reaksi berantai yang dikendalikan.'),
      q('Bagian zat radioaktif yang tersisa setelah 4 kali waktu paruh adalah…', ['1/16', '1/4', '1/8', '1/2'], '(½)⁴ = 1/16.'),
      q('Radioisotop untuk mendeteksi kelainan kelenjar tiroid adalah…', ['I-131', 'C-14', 'Co-60', 'U-235'], 'Tiroid menyerap iodin.'),
      q('Inti yang kelebihan neutron cenderung meluruh dengan memancarkan…', ['Beta (β⁻)', 'Alfa (α)', 'Positron (β⁺)', 'Hanya gamma'], 'n → p + e⁻ menurunkan rasio n/p.'),
    ],
  },
}
