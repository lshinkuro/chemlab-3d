import type { Depth } from './index'
import { contoh, glosarium, q, rangkuman } from './q'

// Kelas 12: sifat koligatif sampai kimia inti.
export const KELAS_12: Depth = {
  koligatif: {
    sections: [
      { title: 'Mencari Mr dari sifat koligatif', text: [
        'Karena ΔTb, ΔTf, dan π bergantung pada jumlah mol, sifat koligatif bisa dipakai untuk menentukan massa molekul relatif (Mr) zat yang belum diketahui.',
        'Langkahnya: hitung molalitas dari ΔT (m = ΔT / K), lalu mol = m × kg pelarut, dan Mr = massa zat / mol.',
      ] },
      { title: 'Sifat koligatif dalam kehidupan', text: [
        'Etilen glikol ditambahkan ke air radiator agar tidak membeku di daerah dingin dan tidak cepat mendidih saat mesin panas.',
        'Penjual es puter mencampur es dengan garam supaya suhunya turun di bawah 0 °C. Ikan asin dan manisan awet karena garam atau gula menarik air keluar dari sel bakteri lewat osmosis.',
        'Cairan infus dibuat isotonik dengan darah, misalnya NaCl 0,9%. Dalam air murni (hipotonik) sel darah merah menggembung dan bisa pecah. Dalam larutan pekat (hipertonik) sel mengerut.',
      ] },
      contoh('Contoh soal 1: Titik beku larutan elektrolit', 'Sebanyak 11,7 g NaCl (Mr = 58,5) dilarutkan dalam 500 g air. Hitung titik beku larutan (Kf air = 1,86 °C/m, anggap NaCl terion sempurna).', [
        'mol NaCl = 11,7 / 58,5 = 0,2 mol, jadi m = 0,2 / 0,5 kg = 0,4 molal.',
        'NaCl → Na⁺ + Cl⁻, sehingga i = 2.',
        'ΔTf = Kf · m · i = 1,86 × 0,4 × 2 ≈ 1,49 °C.',
        'Tf = 0 − 1,49 = −1,49 °C.',
      ]),
      contoh('Contoh soal 2: Menentukan Mr', 'Sebanyak 18 g zat nonelektrolit dilarutkan dalam 250 g air. Larutan mendidih pada 100,208 °C (Kb air = 0,52 °C/m). Tentukan Mr zat tersebut.', [
        'ΔTb = 100,208 − 100 = 0,208 °C.',
        'm = ΔTb / Kb = 0,208 / 0,52 = 0,4 molal.',
        'mol = 0,4 × 0,25 kg = 0,1 mol.',
        'Mr = 18 / 0,1 = 180. Kemungkinan zat itu adalah glukosa (C₆H₁₂O₆).',
      ]),
      contoh('Contoh soal 3: Tekanan osmotik', 'Hitung tekanan osmotik larutan glukosa 0,1 M pada 27 °C (R = 0,082 L·atm/mol·K).', [
        'Glukosa nonelektrolit, sehingga i = 1. T = 27 + 273 = 300 K.',
        'π = M · R · T = 0,1 × 0,082 × 300 = 2,46 atm.',
      ]),
      rangkuman([
        'Sifat koligatif hanya bergantung pada jumlah partikel zat terlarut, bukan jenisnya.',
        'ΔP = X_terlarut · P°, ΔTb = Kb · m · i, ΔTf = Kf · m · i, dan π = M · R · T · i.',
        'Untuk elektrolit, i = 1 + (n − 1)α, dengan n adalah jumlah ion.',
        'Sifat koligatif dipakai untuk mencari Mr, membuat antibeku, mengawetkan makanan, dan membuat cairan infus.',
      ]),
      glosarium([
        ['Sifat koligatif', 'sifat larutan yang hanya bergantung pada jumlah partikel zat terlarut'],
        ['Molalitas (m)', 'mol zat terlarut per kilogram pelarut'],
        ['Fraksi mol (X)', 'perbandingan mol suatu zat dengan mol total'],
        ["Faktor van 't Hoff (i)", 'jumlah partikel yang dihasilkan per satuan zat terlarut'],
        ['Osmosis', 'perpindahan pelarut melalui membran semipermeabel dari larutan encer ke pekat'],
        ['Tekanan osmotik', 'tekanan yang diperlukan untuk menghentikan osmosis'],
        ['Isotonik', 'larutan dengan tekanan osmotik sama, misalnya infus dan darah'],
        ['Hipertonik', 'larutan dengan tekanan osmotik lebih tinggi'],
      ]),
    ],
    quiz: [
      q('Sebanyak 11,7 g NaCl (Mr = 58,5) dalam 500 g air (Kf = 1,86) membeku pada…', ['−1,49 °C', '−0,74 °C', '−3,72 °C', '+1,49 °C'], 'm = 0,4; i = 2; ΔTf = 1,86 × 0,4 × 2 ≈ 1,49.'),
      q('18 g zat nonelektrolit dalam 250 g air menaikkan titik didih 0,208 °C (Kb = 0,52). Mr zat adalah…', ['180', '90', '360', '60'], 'm = 0,4, mol = 0,1, Mr = 18 / 0,1.'),
      q('Tekanan osmotik glukosa 0,1 M pada 27 °C (R = 0,082) adalah…', ['2,46 atm', '0,22 atm', '24,6 atm', '8,2 atm'], 'π = 0,1 × 0,082 × 300.'),
      q('Etilen glikol ditambahkan ke air radiator agar…', ['Air tidak membeku pada suhu dingin', 'Air lebih cepat mendidih', 'Air berwarna', 'Mesin lebih ringan'], 'Titik beku turun dan titik didih naik.'),
      q('Pada molalitas yang sama (0,1 m), larutan dengan titik didih paling tinggi adalah…', ['AlCl₃', 'NaCl', 'Glukosa', 'Urea'], 'AlCl₃ menghasilkan 4 ion (i = 4).'),
      q('Larutan NaCl yang isotonik dengan darah kadarnya sekitar…', ['0,9%', '9%', '0,09%', '90%'], 'Dikenal sebagai larutan garam fisiologis.'),
      q('Sel darah merah yang dimasukkan ke dalam air murni akan…', ['Menggembung dan bisa pecah', 'Mengerut', 'Tidak berubah', 'Membeku'], 'Air masuk ke dalam sel lewat osmosis.'),
      q('Ikan asin awet karena…', ['Garam menarik air keluar dari sel bakteri lewat osmosis', 'Garam memanaskan ikan', 'Garam menambah protein', 'Garam mengubah ikan menjadi plastik'], 'Bakteri kekurangan air sehingga tidak bisa berkembang biak.'),
      q('Penurunan tekanan uap larutan bergantung pada…', ['Fraksi mol zat terlarut', 'Warna zat terlarut', 'Bentuk wadah', 'Massa jenis wadah'], 'ΔP = X_terlarut · P°.'),
      q('Elektrolit biner yang terionisasi 80% memiliki faktor van \'t Hoff…', ['1,8', '2', '0,8', '1,6'], 'i = 1 + (2 − 1) × 0,8 = 1,8.'),
    ],
  },

  elektrokimia: {
    sections: [
      { title: 'Meramal reaksi spontan', text: [
        'Reaksi redoks berlangsung spontan jika E°sel > 0. Dalam deret volta, logam di sebelah kiri dapat mendesak (mereduksi) ion logam yang ada di sebelah kanannya.',
        'Contohnya paku besi dicelup ke larutan CuSO₄ akan terlapisi tembaga kemerahan. Sebaliknya, tembaga dicelup ke larutan FeSO₄ tidak bereaksi.',
      ], ce: ['Fe(s) + Cu^2+(aq) -> Fe^2+(aq) + Cu(s)'] },
      { title: 'Elektrolisis di industri', text: [
        'Hukum Faraday II: jika arus yang sama dialirkan ke beberapa sel, massa zat yang terbentuk sebanding dengan massa ekuivalennya (Ar / jumlah elektron).',
        'Pemurnian tembaga: tembaga kotor dipasang sebagai anode dan tembaga murni sebagai katode. Proses klor-alkali mengelektrolisis larutan NaCl menghasilkan Cl₂, H₂, dan NaOH. Penyepuhan melapisi benda dengan logam lain, dengan benda dipasang di katode.',
      ] },
      { title: 'Baterai masa depan', text: [
        'Pada baterai litium-ion, ion Li⁺ berpindah dari grafit ke katode oksida logam saat dipakai, dan kembali saat diisi ulang. Banyak katode memakai nikel, mangan, dan kobalt. Indonesia punya cadangan nikel yang sangat besar.',
        'Sel bahan bakar hidrogen mereaksikan H₂ dan O₂ untuk menghasilkan listrik secara langsung, dengan buangan hanya berupa air.',
      ], ce: ['2H2 + O2 -> 2H2O'] },
      contoh('Contoh soal 1: Potensial sel', 'Diketahui E° Mg²⁺/Mg = −2,37 V dan E° Ag⁺/Ag = +0,80 V. Tentukan notasi sel dan E°sel.', [
        'Mg lebih negatif, sehingga menjadi anode (oksidasi). Ag menjadi katode (reduksi).',
        'Notasi sel: Mg | Mg²⁺ || Ag⁺ | Ag.',
        'E°sel = E°katode − E°anode = 0,80 − (−2,37) = 3,17 V.',
      ]),
      contoh('Contoh soal 2: Hukum Faraday I', 'Larutan CuSO₄ dielektrolisis dengan arus 2 A selama 965 detik. Berapa gram Cu yang mengendap? (Ar Cu = 63,5)', [
        'Muatan Q = i × t = 2 × 965 = 1930 C, setara 1930 / 96500 = 0,02 mol elektron.',
        'Cu²⁺ + 2e⁻ → Cu, jadi mol Cu = 0,02 / 2 = 0,01 mol.',
        'Massa Cu = 0,01 × 63,5 = 0,635 g.',
      ], ['Cu^2+ + 2e^- -> Cu']),
      contoh('Contoh soal 3: Hukum Faraday II', 'Arus yang sama dialirkan ke larutan AgNO₃ dan CuSO₄ yang disusun seri. Di sel pertama mengendap 1,08 g Ag (Ar = 108). Berapa gram Cu yang mengendap di sel kedua? (Ar Cu = 63,5)', [
        'mol Ag = 1,08 / 108 = 0,01 mol. Ag⁺ + e⁻ → Ag, jadi mol elektron = 0,01.',
        'Elektron yang sama masuk ke sel kedua: mol Cu = 0,01 / 2 = 0,005 mol.',
        'Massa Cu = 0,005 × 63,5 ≈ 0,32 g.',
      ]),
      rangkuman([
        'Sel volta: kimia → listrik, anode (−) oksidasi. Elektrolisis: listrik → kimia, anode (+) oksidasi.',
        'E°sel = E°katode − E°anode. Reaksi spontan jika E°sel > 0.',
        'Hukum Faraday: w = (e · i · t) / 96500, dengan e = Ar / jumlah elektron.',
        'Korosi dicegah dengan cat, galvanisasi, atau perlindungan katodik.',
        'Aplikasi: baterai, aki, Li-ion, sel bahan bakar, penyepuhan, dan pemurnian logam.',
      ]),
      glosarium([
        ['Anode', 'elektrode tempat oksidasi'],
        ['Katode', 'elektrode tempat reduksi'],
        ['Potensial elektrode standar (E°)', 'kecenderungan suatu spesi untuk tereduksi, diukur terhadap elektrode hidrogen'],
        ['Deret volta', 'urutan logam dari yang paling mudah teroksidasi'],
        ['Jembatan garam', 'penghubung dua setengah sel agar muatan larutan tetap seimbang'],
        ['Faraday (F)', 'muatan 1 mol elektron, yaitu 96.500 C'],
        ['Penyepuhan', 'pelapisan benda dengan logam lain lewat elektrolisis'],
        ['Korosi', 'kerusakan logam akibat reaksi redoks dengan lingkungan'],
      ]),
    ],
    quiz: [
      q('E° Mg = −2,37 V dan E° Ag = +0,80 V. E°sel Mg–Ag adalah…', ['3,17 V', '1,57 V', '−3,17 V', '2,37 V'], '0,80 − (−2,37) = 3,17 V.'),
      q('Larutan CuSO₄ dielektrolisis dengan arus 2 A selama 965 detik. Massa Cu (Ar = 63,5) yang mengendap adalah…', ['0,635 g', '1,27 g', '0,3175 g', '6,35 g'], '0,02 mol elektron menghasilkan 0,01 mol Cu.'),
      q('Pada sel seri, 1,08 g Ag (Ar = 108) mengendap. Massa Cu (Ar = 63,5) yang mengendap di sel CuSO₄ adalah…', ['0,32 g', '0,635 g', '1,08 g', '0,16 g'], '0,01 mol elektron menghasilkan 0,005 mol Cu.'),
      q('Reaksi yang berlangsung spontan adalah…', ['Zn + Cu²⁺ → Zn²⁺ + Cu', 'Cu + Zn²⁺ → Cu²⁺ + Zn', '2Ag + Cu²⁺ → 2Ag⁺ + Cu', 'Cu + Fe²⁺ → Cu²⁺ + Fe'], 'Zn berada di kiri Cu dalam deret volta.'),
      q('Pada pemurnian tembaga, tembaga kotor dipasang sebagai…', ['Anode', 'Katode', 'Jembatan garam', 'Elektrolit'], 'Tembaga kotor teroksidasi lalu mengendap murni di katode.'),
      q('Katode baterai Li-ion banyak memakai logam yang cadangannya besar di Indonesia, yaitu…', ['Nikel', 'Emas', 'Perak', 'Platina'], 'Nikel ditambang terutama di Sulawesi.'),
      q('Sel bahan bakar hidrogen menghasilkan listrik dengan buangan berupa…', ['Air', 'CO₂', 'SO₂', 'Asap hitam'], '2H₂ + O₂ → 2H₂O.'),
      q('Pada elektrolisis lelehan NaCl, di katode dihasilkan…', ['Logam Na', 'Gas H₂', 'Gas O₂', 'Gas Cl₂'], 'Tanpa air, Na⁺ sendiri yang tereduksi.'),
      q('Satu Faraday setara dengan muatan…', ['96.500 C', '1 C', '6,02 × 10²³ C', '1.000 C'], 'Itulah muatan 1 mol elektron.'),
      q('Di antara dua logam dalam sel volta, logam yang E°-nya lebih negatif bertindak sebagai…', ['Anode', 'Katode', 'Jembatan garam', 'Elektrolit'], 'Logam itu lebih mudah teroksidasi.'),
    ],
  },

  'kimia-unsur': {
    sections: [
      { title: 'Unsur di tubuh & makanan', text: [
        'Kalsium membentuk tulang dan gigi. Besi ada di hemoglobin yang mengangkut oksigen, dan kekurangannya menyebabkan anemia.',
        'Iodin dibutuhkan kelenjar tiroid, dan kekurangannya menyebabkan gondok. Karena itu garam dapur di Indonesia wajib beryodium. Natrium dan kalium mengatur sinyal saraf, sedangkan seng membantu kerja banyak enzim.',
      ] },
      { title: 'Unsur transisi periode 4', text: [
        'Unsur Sc sampai Zn mengisi subkulit 3d. Ion-ionnya sering berwarna: Cu²⁺ biru, Ni²⁺ hijau, Fe³⁺ kuning-cokelat, MnO₄⁻ ungu, dan Cr₂O₇²⁻ jingga. Zn²⁺ tidak berwarna karena subkulit d-nya penuh.',
        'Unsur transisi membentuk ion kompleks, misalnya [Cu(NH₃)₄]²⁺ yang berwarna biru tua saat larutan Cu²⁺ ditetesi amonia.',
      ], ce: ['Cu^2+ + 4NH3 -> [Cu(NH3)4]^2+'] },
      { title: 'Pembuatan unsur & senyawa penting', text: [
        'O₂ dan N₂ diperoleh dari distilasi bertingkat udara cair. Cl₂ dan NaOH dibuat dengan elektrolisis larutan NaCl (proses klor-alkali).',
        'Air sadah mengandung Ca²⁺ dan Mg²⁺ yang membuat sabun sulit berbusa dan menimbulkan kerak. Kesadahan sementara (Ca(HCO₃)₂) hilang dengan pemanasan, sedangkan kesadahan tetap (CaSO₄) dihilangkan dengan Na₂CO₃ atau resin penukar ion.',
      ], ce: ['Ca(HCO3)2 -> CaCO3 + H2O + CO2'] },
      contoh('Contoh soal 1: Reaksi pendesakan halogen', 'Apakah reaksi terjadi jika gas Cl₂ dialirkan ke larutan KBr? Bagaimana jika Br₂ ditambahkan ke larutan KCl?', [
        'Daya oksidasi halogen: F₂ > Cl₂ > Br₂ > I₂. Halogen di atas dapat mendesak ion halida di bawahnya.',
        'Cl₂ + 2KBr → 2KCl + Br₂ terjadi, dan larutan berubah cokelat karena Br₂.',
        'Br₂ + KCl tidak bereaksi, karena Br₂ lebih lemah daripada Cl₂.',
      ], ['Cl2 + 2KBr -> 2KCl + Br2']),
      contoh('Contoh soal 2: Hitungan tanur tinggi', 'Berapa kg besi yang dapat diperoleh dari 1 ton bijih yang mengandung 80% Fe₂O₃? (Ar Fe = 56, O = 16)', [
        'Massa Fe₂O₃ = 80% × 1000 kg = 800 kg. Mr Fe₂O₃ = 2(56) + 3(16) = 160.',
        'mol Fe₂O₃ = 800.000 g / 160 = 5000 mol. Setiap Fe₂O₃ menghasilkan 2 Fe, jadi mol Fe = 10.000 mol.',
        'Massa Fe = 10.000 × 56 = 560.000 g = 560 kg.',
      ], ['Fe2O3 + 3CO -> 2Fe + 3CO2']),
      contoh('Contoh soal 3: Air sadah', 'Air sumur membuat kerak putih di panci dan sabun sulit berbusa. Setelah direbus, keraknya bertambah tetapi airnya menjadi lebih "lunak". Jenis kesadahan apa ini?', [
        'Air sadah mengandung Ca²⁺ atau Mg²⁺. Ion ini mengikat sabun menjadi endapan, sehingga busanya sedikit.',
        'Kesadahan yang hilang saat dididihkan adalah kesadahan sementara, karena Ca(HCO₃)₂ terurai menjadi kerak CaCO₃.',
      ]),
      rangkuman([
        'Gas mulia stabil, halogen oksidator kuat (F > Cl > Br > I), dan logam alkali sangat reaktif.',
        'Sifat periode 3 berubah dari logam ke nonlogam. Oksidanya berubah dari basa, amfoter, lalu asam.',
        'Unsur transisi: ion berwarna, biloks beragam, membentuk ion kompleks, dan sering menjadi katalis.',
        'Proses industri: tanur tinggi (Fe), Hall-Héroult (Al), Haber-Bosch (NH₃), kontak (H₂SO₄), dan klor-alkali (Cl₂, NaOH).',
      ]),
      glosarium([
        ['Gas mulia', 'unsur golongan VIIIA yang sangat stabil'],
        ['Halogen', 'unsur golongan VIIA, pembentuk garam'],
        ['Logam alkali', 'unsur golongan IA selain hidrogen'],
        ['Unsur transisi', 'unsur blok d yang mengisi subkulit d'],
        ['Ion kompleks', 'ion logam pusat yang dikelilingi molekul atau ion (ligan)'],
        ['Air sadah', 'air yang mengandung banyak ion Ca²⁺ dan Mg²⁺'],
        ['Bijih', 'batuan yang mengandung logam dalam jumlah cukup untuk ditambang'],
      ]),
    ],
    quiz: [
      q('Kekurangan iodin dalam makanan dapat menyebabkan…', ['Gondok', 'Anemia', 'Rabun senja', 'Rakitis'], 'Iodin dibutuhkan kelenjar tiroid.'),
      q('Unsur logam yang menjadi pusat hemoglobin adalah…', ['Besi', 'Kalsium', 'Natrium', 'Tembaga'], 'Atom Fe mengikat oksigen di dalam darah.'),
      q('Halogen yang dapat mendesak ion Br⁻ dari larutan KBr adalah…', ['Cl₂', 'I₂', 'Ne', 'N₂'], 'Cl₂ adalah oksidator yang lebih kuat daripada Br₂.'),
      q('Dari 1 ton bijih berkadar 80% Fe₂O₃ (Ar Fe = 56, O = 16) dapat diperoleh besi sebanyak…', ['560 kg', '800 kg', '280 kg', '1000 kg'], '800 kg Fe₂O₃ × (112 / 160) = 560 kg.'),
      q('Kesadahan sementara pada air dapat dihilangkan dengan…', ['Mendidihkan air', 'Menambah gula', 'Mendinginkan air', 'Menyaring dengan kain'], 'Ca(HCO₃)₂ terurai menjadi CaCO₃ yang mengendap.'),
      q('Ion Cu²⁺ dalam air berwarna…', ['Biru', 'Merah muda', 'Tidak berwarna', 'Hitam'], 'Contohnya larutan terusi (CuSO₄).'),
      q('Ion Zn²⁺ tidak berwarna karena…', ['Subkulit 3d-nya terisi penuh', 'Zn bukan logam', 'Zn bermuatan negatif', 'Zn terlalu ringan'], 'Tanpa transisi elektron d, tidak ada cahaya tampak yang diserap.'),
      q('Gas Cl₂ dan NaOH dibuat di industri melalui…', ['Elektrolisis larutan NaCl (klor-alkali)', 'Proses kontak', 'Proses Haber-Bosch', 'Tanur tinggi'], 'Di katode terbentuk H₂ dan NaOH, di anode terbentuk Cl₂.'),
      q('Oksigen dan nitrogen untuk industri diperoleh dari…', ['Distilasi bertingkat udara cair', 'Elektrolisis air laut', 'Pembakaran batu bara', 'Fermentasi'], 'Komponen udara dipisahkan berdasarkan titik didihnya.'),
      q('Larutan kalium permanganat (KMnO₄) berwarna…', ['Ungu', 'Biru', 'Kuning', 'Hijau'], 'Warna ungu berasal dari ion MnO₄⁻.'),
    ],
  },

  organik: {
    sections: [
      { title: 'Minyak bumi & bensin', text: [
        'Minyak mentah dipisahkan dengan distilasi bertingkat berdasarkan titik didih: gas (LPG), bensin, kerosin, solar, oli, dan aspal (titik didih makin tinggi).',
        'Cracking memecah rantai karbon panjang menjadi rantai pendek agar bensin yang dihasilkan lebih banyak. Bensin beroktan tinggi lebih tahan terhadap ketukan (knocking) di mesin.',
        'Pembakaran bahan bakar menghasilkan CO₂ (gas rumah kaca), dan jika tidak sempurna juga CO, jelaga, serta NOₓ yang mencemari udara.',
      ] },
      { title: 'Turunan alkana di sekitar kita', text: [
        'Metanol sangat beracun dan dapat menyebabkan kebutaan, sehingga sering menjadi penyebab korban minuman oplosan. Etanol dipakai untuk antiseptik, pelarut, dan bahan bakar (bioetanol).',
        'Formalin (larutan formaldehida) dipakai untuk mengawetkan spesimen dan dilarang untuk makanan. Aseton adalah pelarut penghapus cat kuku. Ester memberi aroma buah. CFC (haloalkana) dulu dipakai di kulkas, tetapi kini dilarang karena merusak lapisan ozon.',
      ] },
      { title: 'Oksidasi alkohol', text: [
        'Alkohol primer dioksidasi menjadi aldehid, lalu menjadi asam karboksilat. Alkohol sekunder dioksidasi menjadi keton. Alkohol tersier sukar dioksidasi.',
        'Aldehid dapat dibedakan dari keton dengan pereaksi Tollens (membentuk cermin perak) atau Fehling (endapan merah bata). Keton tidak bereaksi.',
      ] },
      contoh('Contoh soal 1: Tata nama alkana bercabang', 'Beri nama IUPAC untuk CH₃–CH₂–CH(CH₃)–CH₂–CH₃.', [
        'Rantai terpanjang berisi 5 atom C, jadi induknya pentana.',
        'Cabang metil (–CH₃) ada di atom C nomor 3, baik dihitung dari kiri maupun kanan.',
        'Namanya 3-metilpentana.',
      ]),
      contoh('Contoh soal 2: Jumlah isomer', 'Gambarkan semua isomer rantai C₅H₁₂.', [
        'Rantai lurus: n-pentana, CH₃–CH₂–CH₂–CH₂–CH₃.',
        'Satu cabang: 2-metilbutana, CH₃–CH(CH₃)–CH₂–CH₃.',
        'Dua cabang di satu atom: 2,2-dimetilpropana, C(CH₃)₄.',
        'Jadi C₅H₁₂ memiliki 3 isomer.',
      ]),
      contoh('Contoh soal 3: Esterifikasi', 'Tuliskan reaksi asam asetat dengan etanol menggunakan katalis H₂SO₄ pekat, dan sebutkan nama produknya.', [
        'Gugus –COOH dari asam bergabung dengan gugus –OH dari alkohol, lalu melepas H₂O.',
        'Produknya etil asetat (etil etanoat) yang beraroma seperti pelarut cat kuku dan buah. Ester sejenis dipakai sebagai perisa makanan.',
      ], ['CH3COOH + C2H5OH -> CH3COOC2H5 + H2O']),
      rangkuman([
        'Karbon membentuk 4 ikatan, rantai, dan cincin, sehingga senyawanya sangat beragam.',
        'Alkana CₙH₂ₙ₊₂, alkena CₙH₂ₙ, dan alkuna CₙH₂ₙ₋₂.',
        'Gugus fungsi menentukan sifat: alkohol, eter, aldehid, keton, asam karboksilat, dan ester.',
        'Isomer: rantai, posisi, fungsi, dan geometri (cis-trans).',
        'Reaksi: substitusi, adisi, eliminasi, oksidasi alkohol, dan esterifikasi.',
      ]),
      glosarium([
        ['Hidrokarbon', 'senyawa yang hanya tersusun dari atom C dan H'],
        ['Gugus fungsi', 'bagian molekul yang menentukan sifat khas senyawa'],
        ['Isomer', 'senyawa dengan rumus molekul sama tetapi struktur berbeda'],
        ['Alkohol primer', 'alkohol dengan gugus –OH pada atom C yang terikat satu atom C lain'],
        ['Ester', 'senyawa R–COO–R hasil reaksi asam karboksilat dan alkohol'],
        ['Esterifikasi', 'reaksi pembentukan ester'],
        ['Cracking', 'pemecahan rantai karbon panjang menjadi lebih pendek'],
        ['Bilangan oktan', 'ukuran ketahanan bensin terhadap ketukan di mesin'],
      ]),
    ],
    quiz: [
      q('Nama IUPAC CH₃–CH₂–CH(CH₃)–CH₂–CH₃ adalah…', ['3-metilpentana', '2-etilbutana', '3-etilbutana', '2-metilpentana'], 'Rantai terpanjang 5 C dengan metil di C-3.'),
      q('Jumlah isomer rantai C₅H₁₂ adalah…', ['3', '2', '4', '5'], 'n-pentana, 2-metilbutana, dan 2,2-dimetilpropana.'),
      q('Oksidasi alkohol primer menghasilkan…', ['Aldehid, lalu asam karboksilat', 'Keton', 'Eter', 'Alkana'], 'Contohnya etanol → etanal → asam asetat.'),
      q('Oksidasi alkohol sekunder menghasilkan…', ['Keton', 'Aldehid', 'Asam karboksilat', 'Ester'], 'Contohnya 2-propanol → aseton.'),
      q('Pereaksi Tollens membentuk cermin perak jika direaksikan dengan…', ['Aldehid', 'Keton', 'Alkana', 'Eter'], 'Aldehid mudah dioksidasi dan mereduksi Ag⁺ menjadi Ag.'),
      q('Formalin dilarang digunakan pada makanan karena…', ['Beracun dan dapat memicu kanker', 'Membuat makanan terlalu manis', 'Harganya mahal', 'Membuat makanan berwarna'], 'Formalin hanya untuk mengawetkan spesimen, bukan makanan.'),
      q('Pelarut yang umum dipakai sebagai penghapus cat kuku adalah…', ['Aseton', 'Etanol', 'Formalin', 'Gliserol'], 'Aseton adalah keton yang sangat mudah menguap.'),
      q('Fraksi minyak bumi dengan titik didih paling rendah adalah…', ['Gas (LPG)', 'Aspal', 'Solar', 'Oli'], 'Rantai karbon paling pendek, keluar di puncak menara distilasi.'),
      q('Tujuan proses cracking pada pengolahan minyak bumi adalah…', ['Memecah rantai panjang agar bensin lebih banyak', 'Menaikkan titik didih', 'Membuat aspal', 'Menghilangkan air'], 'Kebutuhan bensin jauh lebih besar daripada fraksi berat.'),
      q('Metanol dalam minuman oplosan berbahaya karena…', ['Dapat menyebabkan kebutaan dan kematian', 'Membuat rasa lebih manis', 'Menambah vitamin', 'Tidak berbahaya sama sekali'], 'Di tubuh, metanol diubah menjadi formaldehida dan asam format.'),
    ],
  },

  makromolekul: {
    sections: [
      { title: 'Lemak, minyak & sabun', text: [
        'Lemak dan minyak adalah trigliserida, yaitu ester dari gliserol dan tiga asam lemak. Lemak (padat) banyak mengandung asam lemak jenuh, sedangkan minyak (cair) banyak mengandung asam lemak tak jenuh berikatan rangkap.',
        'Margarin dibuat dengan hidrogenasi minyak nabati, yaitu adisi H₂ pada ikatan rangkap sehingga minyak menjadi padat. Sabun dibuat dengan saponifikasi: trigliserida + NaOH menghasilkan gliserol dan sabun.',
      ] },
      { title: 'Protein & enzim', text: [
        'Protein tersusun dari asam amino yang dihubungkan ikatan peptida. Enzim adalah protein yang menjadi katalis dan bekerja sangat spesifik, seperti kunci dan gembok.',
        'Panas, asam kuat, alkohol, dan logam berat merusak bentuk protein (denaturasi), sehingga enzim kehilangan fungsinya.',
        'Uji xantoproteat (HNO₃ pekat) berwarna kuning jika protein mengandung cincin benzena. Uji timbal(II) asetat menghasilkan endapan hitam jika protein mengandung belerang.',
      ] },
      { title: 'Polimer di sekitar kita', text: [
        'Polimer adisi: etena → polietena (kantong plastik), propena → polipropena (wadah makanan), vinil klorida → PVC (pipa), stirena → polistirena (styrofoam), tetrafluoroetena → teflon, isoprena → karet alam.',
        'Polimer kondensasi: nilon (kain, tali), PET (botol minuman, kode daur ulang 1), protein, serta amilum dan selulosa dari glukosa.',
        'Manusia tidak punya enzim untuk memecah ikatan pada selulosa, sehingga sayur tidak dicerna menjadi glukosa. Meski begitu, seratnya tetap berguna bagi pencernaan.',
      ] },
      contoh('Contoh soal 1: Menentukan monomer', 'PVC memiliki unit berulang –(CH₂–CHCl)ₙ–. Apa monomernya dan jenis polimerisasinya?', [
        'Unit berulang tersusun dari 2 atom C. Jika ikatan tunggal di antaranya diubah kembali menjadi ikatan rangkap, monomernya adalah CH₂=CHCl.',
        'Nama monomernya vinil klorida (kloroetena).',
        'Monomer berikatan rangkap bergabung tanpa melepas molekul kecil, sehingga termasuk polimerisasi adisi.',
      ]),
      contoh('Contoh soal 2: Saponifikasi', 'Jelaskan reaksi pembuatan sabun dari minyak kelapa dan NaOH.', [
        'Minyak kelapa adalah trigliserida (ester gliserol dengan asam lemak).',
        'NaOH memutus ikatan ester sehingga menghasilkan gliserol dan garam natrium asam lemak, yaitu sabun.',
        'Sabun membersihkan karena ujung ionnya suka air, sedangkan ekor hidrokarbonnya suka minyak.',
      ], ['trigliserida + 3NaOH -> gliserol + 3 sabun']),
      contoh('Contoh soal 3: Uji bahan makanan', 'Sampel X: biuret ungu, xantoproteat kuning, Fehling negatif. Sampel Y: iodin biru-ungu, biuret negatif. Apa kandungan masing-masing?', [
        'X: biuret ungu berarti protein. Xantoproteat kuning berarti proteinnya mengandung cincin benzena. Fehling negatif berarti tidak ada gula pereduksi.',
        'Y: iodin biru-ungu berarti mengandung amilum (pati), dan tidak mengandung protein.',
      ]),
      rangkuman([
        'Benzena stabil dan lebih mudah mengalami substitusi daripada adisi.',
        'Polimer adisi berasal dari monomer berikatan rangkap. Polimer kondensasi melepas molekul kecil seperti H₂O.',
        'Karbohidrat (glukosa → amilum, selulosa), protein (asam amino → ikatan peptida), dan lemak (trigliserida).',
        'Uji makanan: iodin (amilum), Fehling/Benedict (gula pereduksi), biuret (protein), xantoproteat (cincin benzena), dan Pb asetat (belerang).',
      ]),
      glosarium([
        ['Monomer', 'molekul kecil penyusun polimer'],
        ['Polimer', 'molekul raksasa dari banyak monomer yang berulang'],
        ['Polimerisasi adisi', 'penggabungan monomer berikatan rangkap tanpa melepas zat lain'],
        ['Polimerisasi kondensasi', 'penggabungan monomer dengan melepas molekul kecil seperti H₂O'],
        ['Ikatan peptida', 'ikatan –CO–NH– antar asam amino'],
        ['Denaturasi', 'rusaknya struktur protein oleh panas, asam, atau logam berat'],
        ['Saponifikasi', 'reaksi lemak dengan basa kuat menghasilkan sabun'],
        ['Trigliserida', 'ester dari gliserol dan tiga asam lemak'],
      ]),
    ],
    quiz: [
      q('Monomer PVC adalah…', ['Vinil klorida (CH₂=CHCl)', 'Etena', 'Propena', 'Stirena'], 'Unit berulangnya –CH₂–CHCl–.'),
      q('Styrofoam terbuat dari polimer…', ['Polistirena', 'Polietena', 'PVC', 'Nilon'], 'Monomernya stirena.'),
      q('Monomer teflon adalah…', ['Tetrafluoroetena', 'Isoprena', 'Vinil klorida', 'Etena'], 'CF₂=CF₂ berpolimerisasi menjadi –(CF₂–CF₂)ₙ–.'),
      q('Botol air minum kemasan dengan kode daur ulang 1 terbuat dari…', ['PET', 'PVC', 'Bakelit', 'Karet alam'], 'PET adalah poliester hasil polimerisasi kondensasi.'),
      q('Margarin dibuat dari minyak nabati melalui reaksi…', ['Hidrogenasi (adisi H₂)', 'Saponifikasi', 'Fermentasi', 'Esterifikasi'], 'Ikatan rangkap diubah menjadi ikatan tunggal, sehingga minyak memadat.'),
      q('Minyak goreng berwujud cair pada suhu kamar karena asam lemaknya…', ['Tak jenuh (berikatan rangkap)', 'Jenuh semua', 'Mengandung logam', 'Tidak punya gliserol'], 'Ikatan rangkap membuat rantai bengkok sehingga sulit tersusun rapat.'),
      q('Uji xantoproteat yang positif (kuning) menunjukkan protein mengandung…', ['Cincin benzena', 'Belerang', 'Glukosa', 'Lemak'], 'HNO₃ menitrasi cincin aromatik pada asam amino.'),
      q('Protein yang mengandung belerang dikenali dengan uji…', ['Timbal(II) asetat', 'Iodin', 'Fehling', 'Benedict'], 'Terbentuk endapan hitam PbS.'),
      q('Enzim tidak bekerja lagi setelah dipanaskan tinggi karena…', ['Mengalami denaturasi', 'Berubah menjadi lemak', 'Larut dalam air', 'Menjadi katalis yang lebih kuat'], 'Bentuk tiga dimensinya rusak, sehingga "gembok" tidak cocok lagi.'),
      q('Manusia tidak dapat mencerna selulosa karena…', ['Tidak punya enzim pemecah ikatan selulosa', 'Selulosa beracun', 'Selulosa larut dalam air', 'Molekul selulosa terlalu kecil'], 'Hewan pemamah biak dibantu oleh mikroba di perutnya.'),
    ],
  },

  'kimia-inti': {
    sections: [
      { title: 'Menyetarakan reaksi inti', text: [
        'Dalam reaksi inti, jumlah nomor massa (atas) dan jumlah nomor atom (bawah) di kiri dan kanan selalu sama.',
        'Partikel penting: alfa ⁴₂He, beta ⁰₋₁e, positron ⁰₊₁e, neutron ¹₀n, dan proton ¹₁p. Peluruhan α mengurangi nomor massa 4 dan nomor atom 2. Peluruhan β⁻ menaikkan nomor atom 1 tanpa mengubah nomor massa.',
      ], ce: ['^{238}_{92}U -> ^{234}_{90}Th + ^{4}_{2}He', '^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e'] },
      { title: 'Penanggalan radioaktif', text: [
        'Makhluk hidup terus menyerap C-14 dari udara. Setelah mati, C-14 meluruh dengan waktu paruh 5730 tahun. Dengan mengukur sisa C-14, umur fosil sampai ±50.000 tahun dapat dihitung.',
        'Untuk batuan dan fosil dinosaurus yang berumur jutaan tahun, ilmuwan memakai isotop dengan waktu paruh panjang, seperti U-238 → Pb-206 atau K-40 → Ar-40.',
      ] },
      { title: 'Radiasi di sekitar kita', text: [
        'Radiasi latar selalu ada: dari sinar kosmik, gas radon di tanah, dan K-40 di tubuh dan makanan. Dosis radiasi pada tubuh diukur dalam sievert (Sv), sedangkan aktivitas sumber diukur dalam becquerel (Bq).',
        'Indonesia mengoperasikan tiga reaktor riset di Serpong, Bandung, dan Yogyakarta untuk membuat radioisotop medis dan penelitian.',
      ] },
      contoh('Contoh soal 1: Menentukan partikel', 'Tentukan partikel X pada reaksi: ²³⁸₉₂U → ²³⁴₉₀Th + X.', [
        'Nomor massa: 238 = 234 + A, jadi A = 4.',
        'Nomor atom: 92 = 90 + Z, jadi Z = 2.',
        'X = ⁴₂He, yaitu partikel alfa.',
      ]),
      contoh('Contoh soal 2: Deret peluruhan', '²³⁸₉₂U meluruh bertahap menjadi ²⁰⁶₈₂Pb. Berapa partikel α dan β⁻ yang dipancarkan?', [
        'Nomor massa turun 238 − 206 = 32. Hanya α yang mengubah nomor massa (4 per partikel), jadi jumlah α = 32 / 4 = 8.',
        '8 α menurunkan nomor atom 8 × 2 = 16, sehingga nomor atom menjadi 92 − 16 = 76.',
        'Nomor atom akhir harus 82, jadi perlu naik 6. Setiap β⁻ menaikkan nomor atom 1, sehingga ada 6 partikel β⁻.',
      ]),
      contoh('Contoh soal 3: Umur fosil', 'Sepotong kayu kuno mengandung C-14 sebanyak 25% dari kayu yang masih hidup. Waktu paruh C-14 adalah 5730 tahun. Berapa umur kayu itu?', [
        '100% → 50% → 25%, berarti sudah 2 kali waktu paruh.',
        'Umur = 2 × 5730 = 11.460 tahun.',
      ]),
      rangkuman([
        'Sinar α (inti He), β (elektron), dan γ (gelombang elektromagnetik), dengan daya tembus γ paling besar.',
        'Reaksi inti: nomor massa dan nomor atom selalu setara.',
        'N = N₀ × (½)^(t / T½).',
        'Radioisotop dipakai di kedokteran, industri, penanggalan, dan PLTN. Fisi membelah inti berat, sedangkan fusi menggabung inti ringan.',
        'Lindungi diri dari radiasi dengan perisai, jarak, dan batas waktu paparan.',
      ]),
      glosarium([
        ['Radioisotop', 'isotop yang intinya tidak stabil dan memancarkan radiasi'],
        ['Nuklida', 'jenis inti atom dengan nomor atom dan nomor massa tertentu'],
        ['Waktu paruh', 'waktu yang dibutuhkan agar separuh zat radioaktif meluruh'],
        ['Peluruhan', 'perubahan inti tidak stabil dengan memancarkan radiasi'],
        ['Positron', 'partikel bermassa seperti elektron tetapi bermuatan positif'],
        ['Fisi', 'pembelahan inti berat menjadi inti-inti lebih ringan'],
        ['Fusi', 'penggabungan inti-inti ringan menjadi inti lebih berat'],
        ['Radiasi latar', 'radiasi alami yang selalu ada di lingkungan'],
      ]),
    ],
    quiz: [
      q('Pada reaksi ²³⁸₉₂U → ²³⁴₉₀Th + X, partikel X adalah…', ['Partikel α', 'Partikel β', 'Neutron', 'Positron'], 'X memiliki nomor massa 4 dan nomor atom 2.'),
      q('²³⁸₉₂U meluruh menjadi ²⁰⁶₈₂Pb dengan memancarkan…', ['8 α dan 6 β⁻', '6 α dan 8 β⁻', '8 α dan 8 β⁻', '4 α dan 6 β⁻'], 'Selisih nomor massa 32 = 8 α. Nomor atom 92 − 16 + 6 = 82.'),
      q('Kayu kuno mengandung 25% C-14 dibanding kayu hidup (T½ = 5730 tahun). Umurnya sekitar…', ['11.460 tahun', '5.730 tahun', '17.190 tahun', '2.865 tahun'], 'Sudah 2 kali waktu paruh.'),
      q('100 g zat radioaktif tinggal 12,5 g setelah 15 hari. Waktu paruhnya adalah…', ['5 hari', '7,5 hari', '3 hari', '15 hari'], '100 → 50 → 25 → 12,5 adalah 3 kali waktu paruh dalam 15 hari.'),
      q('Penanggalan C-14 tidak cocok untuk fosil dinosaurus karena…', ['Umurnya jutaan tahun, sehingga C-14 sudah hampir habis', 'Dinosaurus tidak mengandung karbon', 'C-14 tidak radioaktif', 'Waktu paruh C-14 terlalu panjang'], 'C-14 hanya berguna sampai sekitar 50.000 tahun.'),
      q('Positron adalah partikel yang…', ['Bermassa seperti elektron dan bermuatan positif', 'Bermassa 4 dan bermuatan +2', 'Bermassa 1 dan tidak bermuatan', 'Sama dengan inti helium'], 'Lambangnya ⁰₊₁e.'),
      q('Satuan dosis radiasi yang memperhitungkan efeknya pada tubuh adalah…', ['Sievert (Sv)', 'Becquerel (Bq)', 'Joule (J)', 'Kelvin (K)'], 'Becquerel mengukur aktivitas sumber, bukan dosis pada tubuh.'),
      q('Gas radioaktif alami yang dapat menumpuk di ruangan tertutup dekat tanah adalah…', ['Radon', 'Neon', 'Argon', 'Helium'], 'Radon berasal dari peluruhan uranium di tanah dan batuan.'),
      q('Indonesia mengoperasikan reaktor riset nuklir di…', ['Serpong, Bandung, dan Yogyakarta', 'Jakarta, Surabaya, dan Medan', 'Bali dan Lombok', 'Makassar dan Manado'], 'Reaktor ini membuat radioisotop untuk kedokteran dan penelitian.'),
      q('Pada setiap reaksi inti, yang selalu sama di kiri dan kanan adalah…', ['Jumlah nomor massa dan nomor atom', 'Jumlah neutron saja', 'Jenis unsurnya', 'Jumlah elektron valensi'], 'Inilah dasar untuk menyetarakan reaksi inti.'),
    ],
  },
}
