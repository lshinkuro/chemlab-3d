import type { Depth } from './index'
import { contoh, glosarium, q, rangkuman } from './q'

// Kelas 10, bab 10–13.
export const KELAS_10_C: Depth = {
  'hukum-dasar': {
    sections: [
      { title: 'Hukum perbandingan berganda (Dalton) lebih rinci', text: [
        'Nitrogen dan oksigen membentuk beberapa senyawa: N₂O, NO, N₂O₃, NO₂, dan N₂O₅.',
        'Jika massa N dibuat tetap (misalnya 28 g), massa O-nya 16, 32, 48, 64, dan 80 g. Perbandingannya 1 : 2 : 3 : 4 : 5, berupa bilangan bulat sederhana.',
      ] },
      { title: 'Hukum Avogadro & perbandingan volume', text: [
        'Pada suhu dan tekanan yang sama, gas-gas bervolume sama mengandung jumlah molekul yang sama.',
        'Akibatnya, perbandingan volume gas = perbandingan jumlah molekul = perbandingan koefisien reaksi: V₁/V₂ = n₁/n₂.',
        'Hukum ini menjelaskan mengapa hidrogen dan oksigen berupa molekul diatomik (H₂, O₂): 2 volume H₂ + 1 volume O₂ menghasilkan 2 volume uap air, bukan 1.',
      ] },
      contoh('Contoh soal 1: Hukum Proust', 'Dalam senyawa CaO, perbandingan massa Ca : O = 5 : 2. Jika 10 g Ca direaksikan dengan 6 g O, berapa gram CaO yang terbentuk dan zat apa yang bersisa?', [
        '10 g Ca butuh O = 10 × 2/5 = 4 g. Oksigen tersedia 6 g, jadi O berlebih 2 g.',
        'CaO yang terbentuk = 10 + 4 = 14 g.',
        'Sisa: 2 g oksigen.',
      ]),
      contoh('Contoh soal 2: Hukum Gay-Lussac', 'Sebanyak 6 L gas propana dibakar sempurna: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O(g). Berapa liter O₂ yang dibutuhkan dan CO₂ yang dihasilkan (T, P sama)?', [
        'Perbandingan volume = perbandingan koefisien = 1 : 5 : 3 : 4.',
        'O₂ = 5 × 6 L = 30 L.',
        'CO₂ = 3 × 6 L = 18 L.',
      ], ['C3H8 + 5O2 -> 3CO2 + 4H2O']),
      contoh('Contoh soal 3: Menentukan rumus dari volume', '2 L gas NₓOᵧ terurai menjadi 2 L gas N₂ dan 1 L gas O₂ (T, P sama). Tentukan rumus NₓOᵧ.', [
        'Perbandingan volume 2 : 2 : 1, jadi 2 NₓOᵧ → 2 N₂ + O₂.',
        'Atom N: 2x = 4, jadi x = 2. Atom O: 2y = 2, jadi y = 1.',
        'Rumusnya N₂O (dinitrogen oksida, gas tertawa).',
      ]),
      rangkuman([
        'Lavoisier: massa zat sebelum dan sesudah reaksi dalam sistem tertutup selalu sama.',
        'Proust: perbandingan massa unsur dalam satu senyawa selalu tetap.',
        'Dalton: dua unsur yang membentuk beberapa senyawa memiliki perbandingan massa berupa bilangan bulat sederhana.',
        'Gay-Lussac: perbandingan volume gas (T, P sama) = perbandingan koefisien reaksi.',
        'Avogadro: volume gas sama (T, P sama) berarti jumlah molekul sama.',
      ]),
      glosarium([
        ['Sistem tertutup', 'sistem yang tidak bertukar materi dengan lingkungan'],
        ['Perbandingan tetap', 'rasio massa unsur penyusun senyawa yang selalu sama'],
        ['Molekul diatomik', 'molekul yang terdiri dari dua atom, misalnya H₂, O₂, N₂'],
      ]),
    ],
    quiz: [
      q('10 g Ca bereaksi dengan 6 g O (Ca : O = 5 : 2). Massa CaO yang terbentuk adalah…', ['14 g', '16 g', '10 g', '12 g'], 'Hanya 4 g O yang bereaksi.'),
      q('Untuk membakar 6 L C₃H₈ dibutuhkan O₂ sebanyak…', ['30 L', '6 L', '18 L', '24 L'], 'Koefisien O₂ = 5.'),
      q('2 L NₓOᵧ terurai menjadi 2 L N₂ dan 1 L O₂. Rumus NₓOᵧ adalah…', ['N₂O', 'NO', 'NO₂', 'N₂O₃'], '2N₂O → 2N₂ + O₂.'),
      q('Dalam senyawa N₂O, NO, dan NO₂, perbandingan massa O (massa N tetap) adalah…', ['1 : 2 : 4', '1 : 1 : 2', '2 : 1 : 1', '1 : 2 : 3'], 'Massa N tetap 28 g: O = 16, 32, 64 g.'),
      q('Hidrogen berupa molekul H₂ dapat disimpulkan dari…', ['Hukum Avogadro dan data volume Gay-Lussac', 'Hukum Lavoisier', 'Hukum Proust', 'Teori Bohr'], '2 vol H₂ + 1 vol O₂ → 2 vol H₂O.'),
      q('Pada pembakaran kayu di wadah tertutup rapat, massa total sistem…', ['Tetap', 'Berkurang', 'Bertambah', 'Menjadi nol'], 'Hukum kekekalan massa.'),
      q('Massa S dalam 8 g SO₃ (S : O = 2 : 3) adalah…', ['3,2 g', '4,8 g', '2,0 g', '6,4 g'], '8 × 2/5 = 3,2 g.'),
      q('Pada T dan P sama, 2 L gas NH₃ dan 2 L gas CH₄ memiliki…', ['Jumlah molekul sama', 'Massa sama', 'Jumlah atom sama', 'Massa jenis sama'], 'Hipotesis Avogadro.'),
      q('Hukum yang menjelaskan "susu kemasan selalu berkomposisi sama walau dibuat di pabrik berbeda" tidak tepat, karena susu adalah…', ['Campuran, bukan senyawa', 'Unsur', 'Senyawa ion', 'Gas'], 'Hukum Proust hanya berlaku untuk senyawa.'),
      q('N₂ + 3H₂ → 2NH₃. Jika 10 L N₂ dan 24 L H₂ bereaksi, gas NH₃ yang terbentuk adalah…', ['16 L', '20 L', '24 L', '10 L'], 'H₂ pembatas: 24 L butuh 8 L N₂, menghasilkan 16 L NH₃.'),
    ],
  },
  stoikiometri: {
    sections: [
      { title: 'Gas pada keadaan bukan STP', text: [
        'Persamaan gas ideal: PV = nRT, dengan P dalam atm, V dalam L, T dalam K, dan R = 0,082 L·atm/(mol·K).',
        'Pada RTP (25 °C, 1 atm), 1 mol gas bervolume ±24,4 L.',
        'Perbandingan dengan gas lain pada T, P sama: V₁/n₁ = V₂/n₂.',
      ] },
      { title: 'Kadar & air kristal', text: [
        'Kadar unsur dalam senyawa: % = (jumlah atom × Ar / Mr) × 100%.',
        'Air kristal ditentukan dengan memanaskan hidrat sampai semua airnya lepas. Selisih massa = massa air. Perbandingan mol garam : mol air menentukan x pada rumus garam·xH₂O.',
      ] },
      { title: 'Hasil reaksi & rendemen', text: [
        'Hasil teoretis dihitung dari pereaksi pembatas. Hasil nyata biasanya lebih kecil karena ada zat yang tertinggal, reaksi samping, atau kehilangan saat penyaringan.',
        'Rendemen (%) = hasil nyata / hasil teoretis × 100%.',
      ] },
      contoh('Contoh soal 1: Pereaksi pembatas', 'Sebanyak 5,4 g Al (Ar 27) direaksikan dengan 0,48 mol HCl: 2Al + 6HCl → 2AlCl₃ + 3H₂. Tentukan pereaksi pembatas, volume H₂ pada STP, dan sisa pereaksi.', [
        'mol Al = 5,4 / 27 = 0,2 mol.',
        'Bagi mol dengan koefisien: Al = 0,2/2 = 0,1, HCl = 0,48/6 = 0,08. Nilai terkecil adalah HCl, jadi HCl pereaksi pembatas.',
        'mol H₂ = 3/6 × 0,48 = 0,24 mol, jadi V = 0,24 × 22,4 = 5,376 L.',
        'Al yang bereaksi = 2/6 × 0,48 = 0,16 mol, jadi sisa Al = 0,2 − 0,16 = 0,04 mol (1,08 g).',
      ], ['2Al + 6HCl -> 2AlCl3 + 3H2']),
      contoh('Contoh soal 2: Rumus empiris dan molekul', 'Senyawa karbon mengandung 40% C, 6,67% H, sisanya O, dengan Mr = 180. Tentukan rumus molekulnya (Ar C = 12, H = 1, O = 16).', [
        'Dalam 100 g: C 40 g, H 6,67 g, O 53,33 g.',
        'mol C : H : O = 40/12 : 6,67/1 : 53,33/16 = 3,33 : 6,67 : 3,33 = 1 : 2 : 1, jadi rumus empiris CH₂O (Mr 30).',
        'n = 180/30 = 6, jadi rumus molekul C₆H₁₂O₆ (glukosa).',
      ]),
      contoh('Contoh soal 3: Air kristal', 'Sebanyak 25 g CuSO₄·xH₂O dipanaskan sehingga tersisa 16 g CuSO₄ (Mr 160). Tentukan x (Mr H₂O = 18).', [
        'Massa air = 25 − 16 = 9 g.',
        'mol CuSO₄ = 16/160 = 0,1. mol H₂O = 9/18 = 0,5.',
        'x = 0,5 / 0,1 = 5. Rumusnya CuSO₄·5H₂O.',
      ]),
      contoh('Contoh soal 4: Gas ideal', 'Berapa volume 0,5 mol gas O₂ pada 27 °C dan 2 atm?', [
        'T = 27 + 273 = 300 K.',
        'V = nRT/P = 0,5 × 0,082 × 300 / 2.',
        'V = 6,15 L.',
      ]),
      rangkuman([
        'mol = massa/Mr = jumlah partikel/(6,02 × 10²³) = V(STP)/22,4 = M × V.',
        'Perbandingan mol zat dalam reaksi = perbandingan koefisien.',
        'Pereaksi pembatas memiliki nilai mol/koefisien terkecil.',
        'Rumus empiris: perbandingan mol paling sederhana. Rumus molekul = (rumus empiris)ₙ.',
        'Gas bukan STP: PV = nRT.',
      ]),
      glosarium([
        ['Mol', 'jumlah zat yang mengandung 6,02 × 10²³ partikel'],
        ['Mr', 'massa molekul relatif, jumlah Ar atom penyusun'],
        ['STP', 'suhu 0 °C dan tekanan 1 atm'],
        ['Pereaksi pembatas', 'pereaksi yang habis lebih dulu'],
        ['Rendemen', 'persentase hasil nyata terhadap hasil teoretis'],
        ['Molaritas', 'mol zat terlarut per liter larutan'],
      ]),
    ],
    quiz: [
      q('Volume 0,5 mol O₂ pada 27 °C dan 2 atm (R = 0,082) adalah…', ['6,15 L', '11,2 L', '12,3 L', '22,4 L'], 'V = nRT/P.'),
      q('Rumus molekul senyawa CH₂O dengan Mr 180 adalah…', ['C₆H₁₂O₆', 'C₂H₄O₂', 'C₃H₆O₃', 'C₁₂H₂₂O₁₁'], 'n = 180/30 = 6.'),
      q('25 g CuSO₄·xH₂O dipanaskan tersisa 16 g CuSO₄. Nilai x adalah…', ['5', '2', '4', '9'], '0,5 mol H₂O : 0,1 mol CuSO₄.'),
      q('5,4 g Al (Ar 27) bereaksi sempurna dengan HCl. Volume H₂ (STP) yang terbentuk adalah…', ['6,72 L', '4,48 L', '2,24 L', '3,36 L'], '0,3 mol H₂.'),
      q('Jumlah atom dalam 0,1 mol H₂O adalah…', ['1,806 × 10²³', '6,02 × 10²²', '6,02 × 10²³', '3,01 × 10²²'], 'Tiap molekul punya 3 atom: 0,3 × 6,02 × 10²³.'),
      q('Hasil teoretis 20 g, hasil nyata 16 g. Rendemennya adalah…', ['80%', '20%', '125%', '64%'], '16/20 × 100%.'),
      q('Massa 3,01 × 10²² molekul CO₂ (Mr 44) adalah…', ['2,2 g', '4,4 g', '22 g', '0,44 g'], '0,05 mol × 44.'),
      q('Kadar N dalam urea CO(NH₂)₂ (Mr 60) adalah…', ['46,7%', '23,3%', '28%', '60%'], '28/60 × 100%.'),
      q('Molaritas 4 g NaOH (Mr 40) dalam 250 mL larutan adalah…', ['0,4 M', '0,1 M', '1 M', '0,016 M'], '0,1 mol / 0,25 L.'),
      q('Volume 1 mol gas pada RTP (25 °C, 1 atm) kira-kira…', ['24,4 L', '22,4 L', '11,2 L', '1 L'], 'Lebih besar dari STP karena suhunya lebih tinggi.'),
    ],
  },
  elektrolit: {
    sections: [
      { title: 'Persamaan ionisasi', text: [
        'Elektrolit kuat ditulis dengan satu panah (terion sempurna): H₂SO₄ → 2H⁺ + SO₄²⁻, Ba(OH)₂ → Ba²⁺ + 2OH⁻.',
        'Elektrolit lemah ditulis dengan panah bolak-balik karena hanya sebagian yang terion: CH₃COOH ⇌ CH₃COO⁻ + H⁺.',
        'Jumlah ion menentukan banyaknya pembawa muatan. Larutan 0,1 M CaCl₂ (3 ion) menghantar lebih baik daripada 0,1 M NaCl (2 ion).',
      ], ce: ['H2SO4 -> 2H+ + SO4^2-', 'CH3COOH <=> CH3COO- + H+'] },
      { title: 'Elektrolit dalam tubuh & kehidupan', text: [
        'Cairan tubuh mengandung ion Na⁺, K⁺, Cl⁻, Ca²⁺ yang menghantarkan sinyal saraf dan mengatur kontraksi otot. Minuman isotonik dan oralit mengganti elektrolit yang hilang lewat keringat atau diare.',
        'Elektrolit juga dipakai di aki (H₂SO₄), baterai, dan penyepuhan logam.',
      ] },
      contoh('Contoh soal 1: Derajat ionisasi', 'Dalam 1 L larutan terdapat 0,1 mol HA, dan 0,01 mol di antaranya terion. Hitung α dan tentukan jenis elektrolitnya.', [
        'α = mol terion / mol mula-mula = 0,01 / 0,1 = 0,1.',
        '0 < α < 1, jadi termasuk elektrolit lemah.',
      ]),
      contoh('Contoh soal 2: Jumlah ion', 'Berapa mol ion total dalam 0,2 mol Al₂(SO₄)₃ yang terion sempurna?', [
        'Al₂(SO₄)₃ → 2Al³⁺ + 3SO₄²⁻, jadi tiap rumus menghasilkan 5 ion.',
        'mol ion = 0,2 × 5 = 1 mol.',
      ], ['Al2(SO4)3 -> 2Al^3+ + 3SO4^2-']),
      contoh('Contoh soal 3: Membaca hasil uji', 'Larutan P: lampu terang, banyak gelembung. Q: lampu mati, ada sedikit gelembung. R: lampu mati, tidak ada gelembung. Golongkan masing-masing.', [
        'P: elektrolit kuat (banyak ion).',
        'Q: elektrolit lemah. Ion sedikit sehingga arus terlalu kecil untuk menyalakan lampu, tetapi masih ada gelembung di elektrode.',
        'R: non-elektrolit.',
      ]),
      rangkuman([
        'Elektrolit menghantar listrik karena mengandung ion yang bebas bergerak.',
        'Elektrolit kuat (α ≈ 1): asam kuat, basa kuat, garam. Elektrolit lemah (0 < α < 1): asam/basa lemah. Non-elektrolit (α = 0): gula, urea, alkohol.',
        'Senyawa ion menghantar saat lelehan atau larutan. Senyawa kovalen polar hanya menghantar saat larut.',
        'Jumlah ion per rumus memengaruhi daya hantar dan sifat koligatif.',
      ]),
      glosarium([
        ['Elektrolit', 'zat yang larutannya dapat menghantarkan listrik'],
        ['Ionisasi', 'penguraian zat menjadi ion-ion dalam larutan'],
        ['Derajat ionisasi (α)', 'perbandingan mol zat yang terion terhadap mol mula-mula'],
        ['Isotonik', 'memiliki tekanan osmotik sama dengan cairan tubuh'],
      ]),
    ],
    quiz: [
      q('0,01 mol dari 0,1 mol HA terion. Nilai α adalah…', ['0,1', '0,01', '1', '10'], 'α = 0,01 / 0,1.'),
      q('Jumlah ion dari 0,2 mol Al₂(SO₄)₃ adalah…', ['1 mol', '0,2 mol', '0,4 mol', '0,6 mol'], '5 ion per rumus.'),
      q('Lampu mati tetapi ada sedikit gelembung menunjukkan…', ['Elektrolit lemah', 'Elektrolit kuat', 'Non-elektrolit', 'Logam'], 'Arus terlalu kecil untuk menyalakan lampu.'),
      q('Persamaan ionisasi Ba(OH)₂ yang benar adalah…', ['Ba(OH)₂ → Ba²⁺ + 2OH⁻', 'Ba(OH)₂ → Ba⁺ + OH⁻', 'Ba(OH)₂ ⇌ Ba²⁺ + 2OH⁻', 'Ba(OH)₂ → BaO + H₂O'], 'Basa kuat terion sempurna.'),
      q('Larutan 0,1 M yang paling kuat menghantar listrik adalah…', ['CaCl₂', 'NaCl', 'CH₃COOH', 'C₆H₁₂O₆'], 'CaCl₂ menghasilkan 3 ion.'),
      q('Oralit diberikan saat diare untuk mengganti…', ['Elektrolit dan cairan tubuh', 'Protein', 'Lemak', 'Vitamin'], 'Mengandung NaCl, KCl, dan glukosa.'),
      q('Persamaan ionisasi elektrolit lemah ditulis dengan…', ['Panah bolak-balik', 'Satu panah', 'Tanda sama dengan', 'Tanpa panah'], 'Hanya sebagian yang terion.'),
      q('Senyawa yang menghantar listrik dalam keadaan lelehan adalah…', ['KCl', 'HCl', 'C₁₂H₂₂O₁₁', 'CCl₄'], 'Senyawa ion.'),
      q('Air suling murni termasuk…', ['Elektrolit sangat lemah', 'Elektrolit kuat', 'Logam', 'Koloid'], 'Air terion sangat sedikit.'),
      q('Ion yang berperan dalam penghantaran sinyal saraf adalah…', ['Na⁺ dan K⁺', 'Fe³⁺', 'SO₄²⁻', 'CO₃²⁻'], 'Pompa natrium-kalium.'),
    ],
  },
  redoks: {
    sections: [
      { title: 'Menyetarakan reaksi redoks: setengah reaksi', text: [
        'Langkah 1: pisahkan reaksi oksidasi dan reduksi.',
        'Langkah 2: setarakan atom selain O dan H.',
        'Langkah 3: suasana asam: tambah H₂O di sisi yang kurang O, lalu H⁺ di sisi yang kurang H. Suasana basa: tambah OH⁻ dan H₂O.',
        'Langkah 4: setarakan muatan dengan menambah elektron. Langkah 5: samakan jumlah elektron kedua setengah reaksi, lalu jumlahkan.',
      ] },
      { title: 'Menyetarakan dengan perubahan biloks', text: [
        'Tentukan unsur yang biloksnya berubah, hitung kenaikan dan penurunannya, lalu samakan dengan mengalikan silang.',
        'Setelah itu setarakan muatan dengan H⁺ (asam) atau OH⁻ (basa), dan terakhir setarakan H dengan H₂O.',
      ] },
      { title: 'Tata nama berdasarkan biloks (IUPAC)', text: [
        'Biloks logam ditulis dengan angka Romawi: Cu₂O tembaga(I) oksida, CuO tembaga(II) oksida, MnO₂ mangan(IV) oksida.',
        'Nama lama memakai akhiran -o (biloks rendah) dan -i (biloks tinggi): fero (Fe²⁺) dan feri (Fe³⁺), kupro (Cu⁺) dan kupri (Cu²⁺).',
      ] },
      contoh('Contoh soal 1: Menentukan biloks', 'Tentukan biloks Cr dalam K₂Cr₂O₇ dan S dalam S₂O₃²⁻.', [
        'K₂Cr₂O₇: 2(+1) + 2x + 7(−2) = 0, jadi 2x = 12 dan x = +6.',
        'S₂O₃²⁻: 2x + 3(−2) = −2, jadi 2x = 4 dan x = +2.',
      ]),
      contoh('Contoh soal 2: Setengah reaksi (asam)', 'Setarakan reaksi MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ dalam suasana asam.', [
        'Reduksi: MnO₄⁻ → Mn²⁺. Tambah 4H₂O di kanan dan 8H⁺ di kiri: MnO₄⁻ + 8H⁺ → Mn²⁺ + 4H₂O. Muatan kiri +7, kanan +2, jadi tambah 5e⁻ di kiri.',
        'Oksidasi: Fe²⁺ → Fe³⁺ + e⁻, dikalikan 5.',
        'Jumlahkan: MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.',
      ], ['MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O']),
      contoh('Contoh soal 3: Oksidator & reduktor', 'Pada reaksi 2KI + Cl₂ → 2KCl + I₂, tentukan oksidator, reduktor, hasil oksidasi, dan hasil reduksi.', [
        'I⁻ (−1) menjadi I₂ (0): oksidasi, jadi KI adalah reduktor dan I₂ hasil oksidasi.',
        'Cl₂ (0) menjadi Cl⁻ (−1): reduksi, jadi Cl₂ adalah oksidator dan KCl hasil reduksi.',
      ], ['2KI + Cl2 -> 2KCl + I2']),
      rangkuman([
        'Oksidasi: biloks naik dan melepas elektron. Reduksi: biloks turun dan menerima elektron.',
        'Oksidator mengalami reduksi, reduktor mengalami oksidasi.',
        'Autoredoks: satu zat mengalami oksidasi dan reduksi sekaligus.',
        'Reaksi redoks disetarakan dengan metode setengah reaksi atau perubahan biloks, sesuai suasana asam/basa.',
        'Redoks ada di baterai, perkaratan, fotosintesis, respirasi, dan pemutih.',
      ]),
      glosarium([
        ['Bilangan oksidasi', 'muatan yang dimiliki atom jika semua ikatannya dianggap ionik'],
        ['Oksidator', 'zat yang mengoksidasi zat lain dan dirinya tereduksi'],
        ['Reduktor', 'zat yang mereduksi zat lain dan dirinya teroksidasi'],
        ['Autoredoks', 'reaksi ketika satu zat mengalami oksidasi dan reduksi sekaligus'],
        ['Setengah reaksi', 'bagian oksidasi atau reduksi dari reaksi redoks yang ditulis terpisah'],
      ]),
    ],
    quiz: [
      q('Biloks S dalam S₂O₃²⁻ adalah…', ['+2', '+4', '+6', '−2'], '2x − 6 = −2.'),
      q('Jumlah elektron pada setengah reaksi MnO₄⁻ → Mn²⁺ (asam) adalah…', ['5', '3', '7', '2'], 'Biloks Mn turun dari +7 ke +2.'),
      q('Koefisien Fe²⁺ pada reaksi MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ (setara) adalah…', ['5', '1', '2', '8'], 'Lima Fe²⁺ untuk satu MnO₄⁻.'),
      q('Pada 2KI + Cl₂ → 2KCl + I₂, yang bertindak sebagai reduktor adalah…', ['KI', 'Cl₂', 'KCl', 'I₂'], 'I⁻ teroksidasi.'),
      q('Nama IUPAC untuk Cu₂O adalah…', ['Tembaga(I) oksida', 'Tembaga(II) oksida', 'Dikupri oksida', 'Tembaga oksida'], 'Cu bermuatan +1.'),
      q('Dalam suasana asam, kekurangan atom O disetarakan dengan menambah…', ['H₂O', 'OH⁻', 'O₂', 'e⁻'], 'Lalu H⁺ di sisi lainnya.'),
      q('Biloks Cl paling tinggi terdapat pada…', ['HClO₄', 'HClO', 'Cl₂', 'NaCl'], 'Cl = +7.'),
      q('Nama lama untuk ion Fe³⁺ adalah…', ['Feri', 'Fero', 'Ferit', 'Ferat'], 'Akhiran -i untuk biloks lebih tinggi.'),
      q('Reaksi fotosintesis termasuk redoks karena…', ['C dalam CO₂ tereduksi dan O dalam H₂O teroksidasi', 'Tidak ada perubahan biloks', 'Hanya melibatkan ion', 'Membutuhkan cahaya'], 'Biloks C turun dari +4, O naik menjadi 0.'),
      q('Zat yang dapat mengalami autoredoks adalah zat yang…', ['Biloksnya di antara nilai minimum dan maksimum', 'Biloksnya maksimum', 'Biloksnya minimum', 'Tidak punya biloks'], 'Contohnya Cl₂ (0) bisa naik atau turun.'),
    ],
  },
}
