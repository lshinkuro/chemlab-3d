import type { Depth } from './index'
import { contoh, glosarium, q, rangkuman } from './q'

// Kelas 10, bab 5–9.
export const KELAS_10_B: Depth = {
  'sistem-periodik': {
    sections: [
      { title: 'Perkembangan pengelompokan unsur', text: [
        'Triade Döbereiner (1829): tiga unsur bersifat mirip, dan massa atom unsur tengah ≈ rata-rata dua unsur lainnya (Ca, Sr, Ba). Kelemahannya, hanya sedikit triade yang ditemukan.',
        'Hukum Oktaf Newlands (1865): sifat berulang setiap unsur ke-8, seperti tangga nada. Hukum ini hanya berlaku untuk unsur ringan.',
        'Mendeleev (1869) menyusun unsur berdasarkan massa atom dan kemiripan sifat. Ia meramalkan unsur yang belum ditemukan, misalnya eka-silikon yang kemudian ditemukan sebagai germanium.',
        'Moseley (1913) menunjukkan bahwa urutan yang benar adalah berdasarkan nomor atom. Itulah dasar tabel periodik modern.',
      ] },
      { title: 'Mengapa sifat berubah secara periodik?', text: [
        'Dalam satu periode, jumlah proton bertambah tetapi jumlah kulit tetap. Tarikan inti terhadap elektron makin kuat, sehingga jari-jari mengecil dan elektron makin sulit dilepas.',
        'Dalam satu golongan, jumlah kulit bertambah. Elektron terluar makin jauh dan terlindungi oleh elektron dalam, sehingga jari-jari membesar dan elektron makin mudah dilepas.',
        'Jari-jari kation lebih kecil daripada atomnya (kehilangan elektron), sedangkan jari-jari anion lebih besar daripada atomnya (tolakan antarelektron bertambah).',
      ] },
      contoh('Contoh soal 1: Membandingkan jari-jari', 'Urutkan jari-jari atom Na, Mg, K dari yang terkecil.', [
        'Na dan Mg seperiode (periode 3). Mg di kanan Na, jadi Mg < Na.',
        'Na dan K segolongan (IA). K di bawah Na, jadi Na < K.',
        'Urutannya: Mg < Na < K.',
      ]),
      contoh('Contoh soal 2: Energi ionisasi', 'Mengapa energi ionisasi kedua Na jauh lebih besar daripada energi ionisasi pertamanya?', [
        'Na: [Ne] 3s¹. Elektron pertama yang dilepas adalah 3s¹, yang jauh dari inti.',
        'Setelah itu Na⁺ berkonfigurasi gas mulia [Ne] yang stabil.',
        'Elektron kedua harus diambil dari kulit n = 2 yang lebih dekat dan tertarik kuat oleh inti, sehingga energinya melonjak.',
      ]),
      contoh('Contoh soal 3: Letak dari nomor atom', 'Unsur dengan Z = 20 terletak di golongan dan periode berapa? Logam atau nonlogam?', [
        'Konfigurasi kulit: 2, 8, 8, 2 (atau [Ar] 4s²).',
        'Ada 4 kulit, jadi periode 4. Ada 2 elektron valensi, jadi golongan IIA.',
        'Unsur ini adalah kalsium, logam alkali tanah.',
      ]),
      rangkuman([
        'Tabel periodik modern disusun menurut kenaikan nomor atom (Moseley).',
        'Golongan berisi unsur dengan elektron valensi sama, sehingga sifatnya mirip. Periode berisi unsur dengan jumlah kulit sama.',
        'Ke kanan: jari-jari mengecil; energi ionisasi, afinitas elektron, dan keelektronegatifan membesar.',
        'Ke bawah: jari-jari membesar; energi ionisasi dan keelektronegatifan mengecil.',
        'Sifat logam makin kuat ke kiri bawah, sifat nonlogam makin kuat ke kanan atas.',
      ]),
      glosarium([
        ['Golongan', 'kolom vertikal tabel periodik'],
        ['Periode', 'baris horizontal tabel periodik'],
        ['Energi ionisasi', 'energi minimum untuk melepas satu elektron dari atom gas'],
        ['Afinitas elektron', 'energi yang menyertai penangkapan satu elektron oleh atom gas'],
        ['Keelektronegatifan', 'kemampuan atom menarik pasangan elektron ikatan'],
        ['Jari-jari atom', 'jarak inti ke kulit elektron terluar'],
      ]),
    ],
    quiz: [
      q('Urutan jari-jari atom yang benar adalah…', ['Mg < Na < K', 'K < Na < Mg', 'Na < Mg < K', 'Mg < K < Na'], 'Ke kanan mengecil, ke bawah membesar.'),
      q('Jari-jari ion Na⁺ dibanding atom Na…', ['Lebih kecil', 'Lebih besar', 'Sama', 'Tidak bisa dibandingkan'], 'Kehilangan satu kulit elektron.'),
      q('Mendeleev meramalkan unsur eka-silikon yang kemudian dikenal sebagai…', ['Germanium', 'Galium', 'Skandium', 'Timah'], 'Ditemukan tahun 1886.'),
      q('Kelemahan hukum oktaf Newlands adalah…', ['Hanya cocok untuk unsur ringan', 'Tidak memakai massa atom', 'Terlalu banyak golongan', 'Tidak ada unsur logam'], 'Pola tiap 8 unsur rusak setelah Ca.'),
      q('Unsur dengan Z = 20 terletak di…', ['Golongan IIA periode 4', 'Golongan IIA periode 3', 'Golongan IVA periode 2', 'Golongan VIIIA periode 4'], '2, 8, 8, 2.'),
      q('Energi ionisasi kedua Na sangat besar karena…', ['Elektron diambil dari kulit dalam yang stabil', 'Na menjadi anion', 'Na bermassa besar', 'Inti Na lemah'], 'Na⁺ sudah berkonfigurasi gas mulia.'),
      q('Jari-jari ion Cl⁻ dibanding atom Cl…', ['Lebih besar', 'Lebih kecil', 'Sama', 'Setengahnya'], 'Tolakan antarelektron bertambah.'),
      q('Unsur paling bersifat logam di antara Na, Mg, Al, Si adalah…', ['Na', 'Mg', 'Al', 'Si'], 'Paling kiri dalam periode 3.'),
      q('Dasar penyusunan tabel periodik modern adalah…', ['Nomor atom', 'Massa atom', 'Titik leleh', 'Jumlah neutron'], 'Dari penelitian Moseley.'),
      q('Dalam satu golongan dari atas ke bawah, keelektronegatifan…', ['Berkurang', 'Bertambah', 'Tetap', 'Naik lalu turun'], 'Elektron terluar makin jauh dari inti.'),
    ],
  },
  'ikatan-kimia': {
    sections: [
      { title: 'Menggambar struktur Lewis', text: [
        'Langkah 1: hitung total elektron valensi semua atom (untuk ion, tambah atau kurangi sesuai muatan).',
        'Langkah 2: tempatkan atom yang paling kurang elektronegatif di tengah (H selalu di ujung), lalu hubungkan dengan ikatan tunggal.',
        'Langkah 3: lengkapi oktet atom-atom luar, sisa elektron diletakkan di atom pusat.',
        'Langkah 4: jika atom pusat belum oktet, ubah pasangan bebas atom luar menjadi ikatan rangkap.',
      ] },
      { title: 'Pengecualian aturan oktet', text: [
        'Oktet tidak lengkap: atom pusat kurang dari 8 elektron, misalnya BeCl₂ (4) dan BF₃ (6).',
        'Oktet berkembang: unsur periode 3 ke bawah bisa memiliki lebih dari 8 elektron, misalnya PCl₅ (10) dan SF₆ (12), karena tersedia orbital d.',
        'Jumlah elektron ganjil: NO dan NO₂ tidak bisa semua atomnya oktet.',
      ] },
      { title: 'Kepolaran ikatan', text: [
        'Selisih keelektronegatifan menentukan jenis ikatan. Selisih 0 berarti kovalen nonpolar (H₂, Cl₂). Selisih kecil–sedang berarti kovalen polar (HCl: 3,16 − 2,20 = 0,96). Selisih besar (umumnya > 1,7) berarti ionik (NaCl: 3,16 − 0,93 = 2,23).',
        'Pada ikatan polar, atom yang lebih elektronegatif bermuatan parsial negatif (δ⁻) dan pasangannya δ⁺.',
      ] },
      contoh('Contoh soal 1: Struktur Lewis CO₂', 'Gambarkan struktur Lewis CO₂ dan tentukan jumlah PEI dan PEB.', [
        'Elektron valensi: C = 4, O = 6 × 2 = 12, total 16.',
        'C di tengah: O–C–O memakai 4 elektron. Lengkapi oktet kedua O (12 elektron), total 16, tetapi C baru punya 4 elektron.',
        'Ubah satu PEB dari tiap O menjadi ikatan rangkap: O=C=O. Sekarang semua atom oktet.',
        'PEI = 4 pasang (dua ikatan rangkap). PEB = 4 pasang (2 pada tiap O).',
      ]),
      contoh('Contoh soal 2: Jenis ikatan dari keelektronegatifan', 'Diketahui keelektronegatifan K = 0,82, Br = 2,96, C = 2,55, H = 2,20. Tentukan jenis ikatan K–Br dan C–H.', [
        'K–Br: selisih 2,14 > 1,7, jadi ikatan ion.',
        'C–H: selisih 0,35, sangat kecil, jadi kovalen yang hampir nonpolar.',
        'Itulah sebabnya hidrokarbon tidak larut dalam air.',
      ]),
      contoh('Contoh soal 3: Rumus senyawa ion', 'Tentukan rumus senyawa dari ₁₂Mg dan ₇N.', [
        'Mg (2, 8, 2) melepas 2 elektron menjadi Mg²⁺. N (2, 5) menerima 3 elektron menjadi N³⁻.',
        'Muatan total harus nol: 3 × (+2) + 2 × (−3) = 0.',
        'Rumusnya Mg₃N₂ (magnesium nitrida).',
      ]),
      rangkuman([
        'Atom berikatan untuk mencapai konfigurasi stabil gas mulia (oktet/duplet).',
        'Ikatan ion: serah terima elektron, antara logam dan nonlogam.',
        'Ikatan kovalen: pemakaian bersama elektron. Bisa tunggal, rangkap dua, atau rangkap tiga, dan bisa polar atau nonpolar.',
        'Kovalen koordinasi: pasangan elektron berasal dari satu atom.',
        'Ikatan logam: kation dalam lautan elektron bebas.',
        'Ada pengecualian oktet: BF₃, PCl₅, SF₆, NO.',
      ]),
      glosarium([
        ['Aturan oktet', 'kecenderungan atom memiliki 8 elektron valensi'],
        ['PEI', 'pasangan elektron ikatan'],
        ['PEB', 'pasangan elektron bebas'],
        ['Kovalen polar', 'ikatan kovalen dengan pembagian elektron yang tidak seimbang'],
        ['Kovalen koordinasi', 'ikatan dengan pasangan elektron dari satu atom saja'],
        ['Struktur Lewis', 'gambar elektron valensi atom dalam molekul'],
      ]),
    ],
    quiz: [
      q('Rumus senyawa dari Mg dan N adalah…', ['Mg₃N₂', 'MgN', 'Mg₂N₃', 'MgN₂'], 'Mg²⁺ dan N³⁻.'),
      q('Molekul yang tidak memenuhi aturan oktet adalah…', ['BF₃', 'CH₄', 'NH₃', 'H₂O'], 'Atom B hanya punya 6 elektron.'),
      q('Atom pusat PCl₅ dikelilingi elektron sebanyak…', ['10', '8', '12', '6'], 'Lima ikatan, jadi oktet berkembang.'),
      q('Ikatan K–Br (selisih keelektronegatifan 2,14) termasuk…', ['Ion', 'Kovalen nonpolar', 'Kovalen polar', 'Logam'], 'Selisih besar.'),
      q('Pada HCl, atom yang bermuatan parsial negatif adalah…', ['Cl', 'H', 'Keduanya', 'Tidak ada'], 'Cl lebih elektronegatif.'),
      q('Jumlah elektron valensi total pada molekul NH₃ adalah…', ['8', '5', '7', '10'], '5 + 3 × 1 = 8.'),
      q('Molekul dengan jumlah elektron ganjil adalah…', ['NO', 'CO', 'N₂', 'O₂'], 'N (5) + O (6) = 11.'),
      q('Ikatan pada logam tembaga disebut…', ['Ikatan logam', 'Ikatan ion', 'Kovalen polar', 'Ikatan hidrogen'], 'Kation dalam lautan elektron.'),
      q('Senyawa ion umumnya bersifat…', ['Keras, titik leleh tinggi, lelehannya menghantar listrik', 'Lunak dan mudah menguap', 'Gas pada suhu kamar', 'Tidak larut dalam air sama sekali'], 'Gaya elektrostatik antarion kuat.'),
      q('Atom pusat dalam struktur Lewis biasanya atom yang…', ['Paling kurang elektronegatif (selain H)', 'Paling elektronegatif', 'Hidrogen', 'Paling berat'], 'H selalu di ujung.'),
    ],
  },
  'bentuk-molekul': {
    sections: [
      { title: 'Menentukan bentuk dengan rumus AXₘEₙ', text: [
        'A = atom pusat, X = jumlah atom yang terikat (PEI, ikatan rangkap dihitung satu), E = jumlah pasangan elektron bebas pada atom pusat.',
        'E = (elektron valensi atom pusat − jumlah elektron yang dipakai berikatan) / 2.',
        'Domain elektron = X + E. Domain 2 berarti linear, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipiramida, dan 6 oktahedral. Bentuk molekul hanya dilihat dari posisi atom, bukan PEB.',
      ] },
      { title: 'Bentuk-bentuk dengan pasangan bebas', text: [
        'AX₂E (SO₂): bengkok ±119°. AX₃E (NH₃): trigonal piramida. AX₂E₂ (H₂O): bengkok.',
        'AX₄E (SF₄): jungkat-jungkit. AX₃E₂ (ClF₃): bentuk T. AX₂E₃ (XeF₂): linear.',
        'AX₅E (BrF₅): piramida segi empat. AX₄E₂ (XeF₄): segi empat datar.',
      ] },
      contoh('Contoh soal 1: Bentuk molekul H₂O', 'Tentukan bentuk molekul H₂O (O golongan VIA).', [
        'Elektron valensi O = 6, dua dipakai untuk 2 ikatan O–H.',
        'E = (6 − 2) / 2 = 2 pasang elektron bebas.',
        'Notasi AX₂E₂, domain 4 (tetrahedral), tetapi bentuk molekulnya bengkok (±104,5°).',
      ]),
      contoh('Contoh soal 2: Bentuk molekul XeF₄', 'Tentukan bentuk molekul XeF₄ (Xe golongan VIIIA).', [
        'Elektron valensi Xe = 8, empat dipakai untuk 4 ikatan Xe–F.',
        'E = (8 − 4) / 2 = 2.',
        'AX₄E₂ dengan 6 domain (oktahedral). Kedua PEB saling berseberangan, sehingga bentuknya segi empat datar.',
      ]),
      contoh('Contoh soal 3: Kepolaran dari bentuk', 'Manakah yang polar: CCl₄ atau CHCl₃?', [
        'Keduanya tetrahedral (AX₄).',
        'Pada CCl₄ keempat ikatan C–Cl identik dan simetris, sehingga dipolnya saling meniadakan: nonpolar.',
        'Pada CHCl₃ satu ikatan diganti C–H, sehingga tidak simetris: polar.',
      ]),
      rangkuman([
        'Teori VSEPR: pasangan elektron di sekitar atom pusat saling tolak sejauh mungkin.',
        'Tolakan PEB–PEB > PEB–PEI > PEI–PEI, sehingga PEB memperkecil sudut ikatan.',
        'Bentuk molekul ditentukan oleh notasi AXₘEₙ.',
        'Molekul simetris dengan ikatan polar bisa nonpolar (CO₂, CCl₄, BF₃).',
        'Hibridisasi: sp (linear), sp² (trigonal planar), sp³ (tetrahedral), sp³d, dan sp³d².',
      ]),
      glosarium([
        ['VSEPR', 'teori tolakan pasangan elektron kulit valensi'],
        ['Domain elektron', 'daerah keberadaan pasangan elektron (PEI atau PEB) di sekitar atom pusat'],
        ['Hibridisasi', 'peleburan orbital-orbital atom pusat menjadi orbital setara'],
        ['Momen dipol', 'ukuran kepolaran molekul'],
      ]),
    ],
    quiz: [
      q('Bentuk molekul XeF₄ adalah…', ['Segi empat datar', 'Tetrahedral', 'Piramida segi empat', 'Jungkat-jungkit'], 'AX₄E₂.'),
      q('Notasi VSEPR untuk SF₄ adalah…', ['AX₄E', 'AX₄', 'AX₄E₂', 'AX₅'], 'S punya 6 elektron valensi, 4 dipakai berikatan, jadi 1 PEB.'),
      q('Bentuk molekul ClF₃ adalah…', ['Bentuk T', 'Trigonal planar', 'Trigonal piramida', 'Bengkok'], 'AX₃E₂.'),
      q('Molekul tetrahedral yang bersifat polar adalah…', ['CHCl₃', 'CCl₄', 'CH₄', 'SiF₄'], 'Tidak simetris.'),
      q('Jumlah PEB pada atom pusat NH₃ adalah…', ['1', '0', '2', '3'], 'N: 5 − 3 = 2 elektron, jadi 1 pasang.'),
      q('Bentuk molekul SO₂ adalah…', ['Bengkok', 'Linear', 'Trigonal planar', 'Tetrahedral'], 'AX₂E.'),
      q('Molekul XeF₂ berbentuk…', ['Linear', 'Bengkok', 'Bentuk T', 'Trigonal planar'], 'AX₂E₃: ketiga PEB di bidang ekuator.'),
      q('Hibridisasi atom pusat pada BF₃ adalah…', ['sp²', 'sp', 'sp³', 'sp³d'], 'Tiga domain elektron.'),
      q('Urutan kekuatan tolakan yang benar adalah…', ['PEB–PEB > PEB–PEI > PEI–PEI', 'PEI–PEI > PEB–PEI > PEB–PEB', 'Semuanya sama', 'PEB–PEI > PEB–PEB > PEI–PEI'], 'PEB lebih "gemuk" daripada PEI.'),
      q('Molekul BeCl₂ berbentuk…', ['Linear', 'Bengkok', 'Trigonal planar', 'Tetrahedral'], 'AX₂ tanpa PEB.'),
    ],
  },
  'gaya-antarmolekul': {
    sections: [
      { title: 'Gaya antarmolekul vs ikatan kimia', text: [
        'Ikatan kimia (ion, kovalen, logam) bekerja di dalam molekul dan sangat kuat: ratusan kJ/mol.',
        'Gaya antarmolekul bekerja di antara molekul dan jauh lebih lemah: beberapa sampai puluhan kJ/mol.',
        'Saat air mendidih, yang terputus adalah ikatan hidrogen antarmolekul, bukan ikatan O–H. Uap air tetap H₂O.',
      ] },
      { title: 'Gaya ion–dipol & dipol terinduksi', text: [
        'Gaya ion–dipol terjadi saat garam larut dalam air: ion Na⁺ dikelilingi kutub negatif (O) molekul air, sedangkan ion Cl⁻ dikelilingi kutub positif (H).',
        'Gaya dipol–dipol terinduksi terjadi saat molekul polar menginduksi dipol sementara pada molekul nonpolar, misalnya O₂ yang sedikit larut dalam air. Inilah yang membuat ikan bisa bernapas.',
      ] },
      contoh('Contoh soal 1: Urutan titik didih', 'Urutkan titik didih CH₄, HCl, dan H₂O dari yang terendah.', [
        'CH₄ nonpolar dan hanya punya gaya London, sehingga titik didihnya paling rendah (−162 °C).',
        'HCl polar dan punya gaya dipol–dipol (−85 °C).',
        'H₂O punya ikatan hidrogen, sehingga titik didihnya paling tinggi (100 °C). Urutannya: CH₄ < HCl < H₂O.',
      ]),
      contoh('Contoh soal 2: Anomali HF', 'Titik didih HF (20 °C) lebih tinggi daripada HCl (−85 °C), padahal Mr HCl lebih besar. Jelaskan.', [
        'Mr yang lebih besar memang memperkuat gaya London.',
        'Tetapi HF membentuk ikatan hidrogen karena F sangat elektronegatif dan berukuran kecil.',
        'Ikatan hidrogen jauh lebih kuat daripada selisih gaya London, sehingga HF mendidih lebih tinggi.',
      ]),
      contoh('Contoh soal 3: Kelarutan', 'Mengapa etanol larut sempurna dalam air, tetapi heksana tidak?', [
        'Etanol (C₂H₅OH) memiliki gugus –OH yang membentuk ikatan hidrogen dengan air.',
        'Heksana nonpolar dan hanya memiliki gaya London, sehingga tidak bisa menggantikan ikatan hidrogen antarmolekul air.',
        'Like dissolves like.',
      ]),
      rangkuman([
        'Gaya antarmolekul jauh lebih lemah daripada ikatan kimia.',
        'Gaya London ada pada semua molekul dan makin kuat jika Mr dan luas permukaan makin besar.',
        'Gaya dipol–dipol bekerja pada molekul polar.',
        'Ikatan hidrogen (H–F, H–O, H–N) adalah gaya antarmolekul terkuat dan menyebabkan anomali titik didih.',
        'Makin kuat gaya antarmolekul, makin tinggi titik didih dan kekentalannya.',
      ]),
      glosarium([
        ['Gaya London', 'tarikan dipol sesaat antarmolekul'],
        ['Dipol permanen', 'pemisahan muatan tetap dalam molekul polar'],
        ['Ikatan hidrogen', 'tarikan antara H yang terikat F/O/N dengan atom F/O/N molekul lain'],
        ['Viskositas', 'kekentalan, yaitu hambatan zat cair untuk mengalir'],
      ]),
    ],
    quiz: [
      q('Saat air mendidih, yang terputus adalah…', ['Ikatan hidrogen antarmolekul', 'Ikatan O–H', 'Ikatan ion', 'Inti atom'], 'Uap air tetap H₂O.'),
      q('Urutan titik didih yang benar adalah…', ['CH₄ < HCl < H₂O', 'H₂O < HCl < CH₄', 'HCl < CH₄ < H₂O', 'CH₄ < H₂O < HCl'], 'London < dipol–dipol < ikatan hidrogen.'),
      q('Titik didih HF lebih tinggi daripada HCl karena…', ['HF membentuk ikatan hidrogen', 'Mr HF lebih besar', 'HF ionik', 'HCl nonpolar'], 'F sangat elektronegatif dan kecil.'),
      q('Gaya yang terjadi saat NaCl larut dalam air adalah…', ['Ion–dipol', 'Gaya London saja', 'Ikatan logam', 'Kovalen koordinasi'], 'Ion dikelilingi molekul air.'),
      q('Oksigen sedikit larut dalam air karena gaya…', ['Dipol–dipol terinduksi', 'Ikatan hidrogen', 'Ion–dipol', 'Ikatan ion'], 'Air menginduksi dipol pada O₂.'),
      q('Di antara alkana berikut, titik didih tertinggi dimiliki…', ['Oktana', 'Metana', 'Etana', 'Propana'], 'Mr terbesar.'),
      q('Etanol larut dalam air karena…', ['Membentuk ikatan hidrogen dengan air', 'Etanol ionik', 'Etanol nonpolar', 'Etanol bereaksi dengan air'], 'Gugus –OH.'),
      q('Gaya antarmolekul pada I₂ padat adalah…', ['Gaya London', 'Ikatan hidrogen', 'Dipol–dipol', 'Ion–dipol'], 'I₂ nonpolar.'),
      q('Kekentalan gliserol yang tinggi disebabkan oleh…', ['Banyak gugus –OH yang membentuk ikatan hidrogen', 'Mr yang kecil', 'Sifat nonpolar', 'Ikatan ion'], 'Gliserol punya tiga gugus –OH.'),
      q('Ikatan hidrogen TIDAK terjadi pada…', ['CH₄', 'NH₃', 'H₂O', 'HF'], 'H terikat pada C, bukan F/O/N.'),
    ],
  },
  'tata-nama': {
    sections: [
      { title: 'Senyawa ion dengan ion poliatom', text: [
        'Tuliskan kation, lalu anion poliatomnya. Gunakan tanda kurung jika ion poliatom lebih dari satu: Ca(NO₃)₂ kalsium nitrat, (NH₄)₂SO₄ amonium sulfat, Al₂(SO₄)₃ aluminium sulfat.',
        'Akhiran -at menunjukkan oksigen lebih banyak, -it lebih sedikit: SO₄²⁻ sulfat vs SO₃²⁻ sulfit, NO₃⁻ nitrat vs NO₂⁻ nitrit.',
        'Senyawa hidrat: CuSO₄·5H₂O adalah tembaga(II) sulfat pentahidrat.',
      ] },
      { title: 'Tata nama senyawa organik sederhana', text: [
        'CH₄ metana, C₂H₅OH etanol, CH₃COOH asam asetat (asam etanoat), CH₃COCH₃ aseton (propanon), HCHO formaldehida (metanal).',
        'Tata nama IUPAC lengkap dipelajari di bab Kimia Organik.',
      ] },
      { title: 'Menyetarakan reaksi dengan cara aljabar', text: [
        'Beri koefisien huruf (a, b, c, …) pada setiap zat, lalu buat persamaan untuk setiap unsur.',
        'Tetapkan salah satu koefisien = 1, selesaikan persamaannya, lalu kalikan agar semua koefisien menjadi bilangan bulat terkecil.',
      ] },
      contoh('Contoh soal 1: Rumus dari nama', 'Tuliskan rumus kimia aluminium sulfat.', [
        'Ion aluminium Al³⁺ dan ion sulfat SO₄²⁻.',
        'Muatan total nol: 2 × (+3) + 3 × (−2) = 0.',
        'Rumusnya Al₂(SO₄)₃.',
      ]),
      contoh('Contoh soal 2: Penyetaraan cara aljabar', 'Setarakan: a C₂H₆ + b O₂ → c CO₂ + d H₂O.', [
        'C: 2a = c. H: 6a = 2d. O: 2b = 2c + d.',
        'Misalkan a = 1, maka c = 2, d = 3, dan 2b = 4 + 3 = 7, jadi b = 3,5.',
        'Kalikan semuanya dengan 2: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O.',
      ], ['2C2H6 + 7O2 -> 4CO2 + 6H2O']),
      contoh('Contoh soal 3: Nama senyawa', 'Berikan nama: (a) FeO, (b) N₂O₄, (c) KMnO₄.', [
        '(a) Fe bermuatan +2, jadi besi(II) oksida.',
        '(b) Kovalen biner dengan awalan jumlah atom: dinitrogen tetraoksida.',
        '(c) Ion MnO₄⁻ adalah permanganat, jadi kalium permanganat.',
      ]),
      rangkuman([
        'Senyawa ion: nama kation + nama anion. Biloks logam transisi ditulis dengan angka Romawi.',
        'Senyawa kovalen biner memakai awalan mono-, di-, tri-, tetra-, penta-, heksa-.',
        'Akhiran -ida untuk anion monoatom, -at/-it untuk anion poliatom beroksigen.',
        'Persamaan reaksi setara: jumlah atom tiap unsur di kiri sama dengan di kanan. Indeks tidak boleh diubah.',
      ]),
      glosarium([
        ['Ion poliatom', 'ion yang tersusun atas beberapa atom, misalnya SO₄²⁻'],
        ['Koefisien reaksi', 'angka di depan rumus zat yang menyatakan perbandingan jumlah partikel'],
        ['Indeks', 'angka kecil di bawah simbol yang menyatakan jumlah atom dalam satu rumus'],
        ['Hidrat', 'senyawa yang mengikat molekul air dalam kristalnya'],
      ]),
    ],
    quiz: [
      q('Rumus kimia aluminium sulfat adalah…', ['Al₂(SO₄)₃', 'AlSO₄', 'Al₃(SO₄)₂', 'Al(SO₄)₃'], 'Al³⁺ dan SO₄²⁻.'),
      q('Nama senyawa NaNO₂ adalah…', ['Natrium nitrit', 'Natrium nitrat', 'Natrium nitrida', 'Natrium dioksonitrat'], 'NO₂⁻ adalah nitrit.'),
      q('Koefisien O₂ pada reaksi pembakaran etana yang setara adalah…', ['7', '3', '5', '3,5'], '2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O.'),
      q('Nama senyawa N₂O₄ adalah…', ['Dinitrogen tetraoksida', 'Nitrogen oksida', 'Nitrogen(IV) oksida', 'Dinitrat'], 'Senyawa kovalen biner.'),
      q('Rumus amonium sulfat adalah…', ['(NH₄)₂SO₄', 'NH₄SO₄', 'NH₄(SO₄)₂', 'NH₃SO₄'], 'NH₄⁺ dan SO₄²⁻.'),
      q('Nama senyawa CuSO₄·5H₂O adalah…', ['Tembaga(II) sulfat pentahidrat', 'Tembaga sulfida', 'Tembaga(I) sulfat hidrat', 'Pentatembaga sulfat'], 'Hidrat dengan 5 molekul air.'),
      q('Pada a Al + b O₂ → c Al₂O₃, koefisien yang setara adalah…', ['4, 3, 2', '2, 3, 1', '4, 2, 3', '1, 3, 2'], '4Al + 3O₂ → 2Al₂O₃.'),
      q('Nama senyawa FeCl₃ adalah…', ['Besi(III) klorida', 'Besi(II) klorida', 'Besi triklorida', 'Ferro klorida'], 'Fe bermuatan +3.'),
      q('Rumus kalsium fosfat adalah…', ['Ca₃(PO₄)₂', 'CaPO₄', 'Ca₂(PO₄)₃', 'Ca(PO₄)₂'], 'Ca²⁺ dan PO₄³⁻.'),
      q('Pada persamaan reaksi, yang tidak boleh diubah saat menyetarakan adalah…', ['Indeks rumus kimia', 'Koefisien', 'Urutan zat', 'Wujud zat'], 'Mengubah indeks berarti mengubah zatnya.'),
    ],
  },
}
