import type { Depth } from './index'
import { contoh, glosarium, q, rangkuman } from './q'

// Kelas 11: termokimia sampai koloid.
export const KELAS_11: Depth = {
  termokimia: {
    sections: [
      { title: 'Nilai kalor bahan bakar & makanan', text: [
        'Nilai kalor adalah kalor yang dilepas saat 1 gram bahan dibakar sempurna. Kira-kira: hidrogen 142 kJ/g, metana (gas alam) 55 kJ/g, bensin 47 kJ/g, etanol 30 kJ/g, dan kayu 16 kJ/g.',
        'Energi makanan biasanya ditulis dalam kalori makanan (kkal). 1 kkal = 4,18 kJ. Karbohidrat dan protein memberi sekitar 4 kkal/g, sedangkan lemak sekitar 9 kkal/g.',
        'Pembakaran tidak sempurna (oksigen kurang) menghasilkan CO yang beracun dan jelaga, serta melepas kalor lebih sedikit. Karena itu kompor dan mesin perlu pasokan udara yang cukup.',
      ] },
      { title: 'Aturan memakai persamaan termokimia', text: [
        'Jika reaksi dibalik, tanda ΔH ikut dibalik. Jika koefisien reaksi dikali n, ΔH juga dikali n.',
        'Wujud zat harus ditulis, karena ΔH bergantung pada wujud. Contohnya pembentukan H₂O(l) melepas 286 kJ/mol, sedangkan H₂O(g) hanya 242 kJ/mol. Selisihnya adalah kalor penguapan air.',
        'Kalorimeter bom dipakai untuk reaksi pembakaran. Kalornya dihitung dengan q = C · ΔT, dengan C adalah kapasitas kalor kalorimeter (J/°C).',
      ] },
      contoh('Contoh soal 1: Kalorimeter', '50 mL HCl 1 M dicampur dengan 50 mL NaOH 1 M. Suhu naik dari 25,0 °C menjadi 31,5 °C. Anggap massa larutan 100 g dan c = 4,18 J/g·°C. Hitung ΔH netralisasi per mol air.', [
        'q = m · c · ΔT = 100 × 4,18 × 6,5 = 2717 J = 2,717 kJ.',
        'Mol air yang terbentuk = mol HCl = 0,05 L × 1 M = 0,05 mol.',
        'Reaksi melepas kalor, jadi ΔH negatif: ΔH = −2,717 / 0,05 = −54,3 kJ/mol.',
      ], ['HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)']),
      contoh('Contoh soal 2: Entalpi pembentukan', 'Diketahui ΔHf° CH₄ = −75 kJ/mol, CO₂ = −394 kJ/mol, dan H₂O(l) = −286 kJ/mol. Hitung ΔH pembakaran 1 mol metana.', [
        'ΔH = Σ ΔHf° produk − Σ ΔHf° reaktan.',
        'Produk: −394 + 2(−286) = −966 kJ. Reaktan: −75 + 2(0) = −75 kJ, karena O₂ adalah unsur bebas.',
        'ΔH = −966 − (−75) = −891 kJ/mol.',
      ], ['CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)']),
      contoh('Contoh soal 3: Energi ikatan', 'Energi ikatan rata-rata: H–H = 436, Cl–Cl = 242, dan H–Cl = 431 kJ/mol. Hitung ΔH reaksi H₂ + Cl₂ → 2HCl.', [
        'Ikatan yang diputus: 1 H–H + 1 Cl–Cl = 436 + 242 = 678 kJ.',
        'Ikatan yang dibentuk: 2 H–Cl = 2 × 431 = 862 kJ.',
        'ΔH = diputus − dibentuk = 678 − 862 = −184 kJ, jadi reaksinya eksoterm.',
      ]),
      rangkuman([
        'Eksoterm: ΔH < 0, lingkungan menjadi panas. Endoterm: ΔH > 0, lingkungan menjadi dingin.',
        'Kalorimeter: q = m · c · ΔT, lalu ΔH = −q / mol.',
        'ΔH = Σ ΔHf° produk − Σ ΔHf° reaktan, dan ΔHf° unsur bebas = 0.',
        'Hukum Hess: ΔH hanya bergantung pada keadaan awal dan akhir. Reaksi dibalik berarti tanda ΔH dibalik.',
        'Energi ikatan: ΔH = Σ ikatan diputus − Σ ikatan dibentuk.',
      ]),
      glosarium([
        ['Sistem', 'bagian yang sedang diamati, yaitu zat-zat yang bereaksi'],
        ['Lingkungan', 'segala sesuatu di luar sistem, misalnya wadah dan udara sekitar'],
        ['Entalpi (H)', 'kandungan kalor suatu zat pada tekanan tetap'],
        ['Kalor jenis (c)', 'kalor untuk menaikkan suhu 1 gram zat sebesar 1 °C'],
        ['Kalorimeter', 'alat untuk mengukur kalor reaksi'],
        ['Energi ikatan', 'energi untuk memutus 1 mol ikatan dalam wujud gas'],
        ['Hukum Hess', 'ΔH reaksi tidak bergantung pada jalannya reaksi'],
      ]),
    ],
    quiz: [
      q('1 kkal (kalori makanan) setara dengan sekitar…', ['4,18 kJ', '1 kJ', '41,8 kJ', '0,418 kJ'], '1 kal = 4,18 J, jadi 1 kkal = 4,18 kJ.'),
      q('Energi ikatan H–H = 436, Cl–Cl = 242, dan H–Cl = 431 kJ/mol. ΔH reaksi H₂ + Cl₂ → 2HCl adalah…', ['−184 kJ', '+184 kJ', '−247 kJ', '+678 kJ'], '(436 + 242) − 2(431) = −184 kJ.'),
      q('ΔHf° CO₂ = −394, H₂O(l) = −286, dan CH₄ = −75 kJ/mol. ΔH pembakaran CH₄ adalah…', ['−891 kJ/mol', '−605 kJ/mol', '+891 kJ/mol', '−966 kJ/mol'], '[−394 + 2(−286)] − (−75) = −891 kJ/mol.'),
      q('A → B memiliki ΔH = +50 kJ, dan B → C memiliki ΔH = −80 kJ. ΔH untuk A → C adalah…', ['−30 kJ', '+130 kJ', '−130 kJ', '+30 kJ'], 'Hukum Hess: jumlahkan saja, +50 + (−80) = −30 kJ.'),
      q('Jika persamaan termokimia dibalik arahnya, nilai ΔH…', ['Berubah tanda', 'Tetap', 'Menjadi dua kali', 'Menjadi nol'], 'Reaksi kebalikan dari eksoterm adalah endoterm dengan besar kalor yang sama.'),
      q('Jika semua koefisien reaksi dikali 2, nilai ΔH…', ['Ikut dikali 2', 'Tetap', 'Dibagi 2', 'Berubah tanda'], 'Jumlah zat dua kali lipat, jadi kalornya juga dua kali lipat.'),
      q('Bahan bakar dengan nilai kalor per gram paling besar adalah…', ['Hidrogen', 'Kayu', 'Etanol', 'Bensin'], 'Hidrogen melepas sekitar 142 kJ/g, tiga kali bensin.'),
      q('Pembakaran tidak sempurna menghasilkan gas beracun, yaitu…', ['CO', 'CO₂', 'O₂', 'N₂'], 'Karbon monoksida terbentuk saat oksigen kurang.'),
      q('Dalam termokimia, yang disebut "sistem" adalah…', ['Zat-zat yang sedang bereaksi', 'Wadah dan udara sekitar', 'Termometer', 'Seluruh ruangan laboratorium'], 'Selain sistem disebut lingkungan.'),
      q('Lemak memberi energi sekitar … kkal per gram.', ['9', '4', '2', '15'], 'Lemak menyimpan energi lebih dari dua kali karbohidrat.'),
    ],
  },

  'laju-reaksi': {
    sections: [
      { title: 'Mekanisme & tahap penentu laju', text: [
        'Banyak reaksi berlangsung dalam beberapa tahap kecil yang disebut mekanisme reaksi.',
        'Tahap yang paling lambat menentukan laju keseluruhan, seperti antrean kasir yang paling lambat menentukan cepatnya belanja. Orde reaksi mengikuti tahap paling lambat ini, bukan koefisien persamaan total.',
      ] },
      { title: 'Grafik orde reaksi & waktu paruh', text: [
        'Orde 0: grafik [A] terhadap waktu berupa garis lurus menurun, karena lajunya tetap. Orde 1: grafiknya melengkung, makin lama makin landai.',
        'Pada reaksi orde 1, waktu paruh t½ = 0,693 / k dan tidak bergantung pada konsentrasi awal. Peluruhan radioaktif dan penguraian banyak obat di tubuh mengikuti orde 1.',
        'Katalis homogen sefase dengan pereaksi (misalnya H⁺ pada esterifikasi). Katalis heterogen berbeda fase (misalnya logam Pt untuk gas di knalpot). Inhibitor justru memperlambat reaksi, seperti pengawet makanan.',
      ] },
      contoh('Contoh soal 1: Laju rata-rata', 'Pualam direaksikan dengan HCl, dan gas CO₂ yang terkumpul sebanyak 60 mL dalam 30 detik. Berapa laju rata-rata pembentukan CO₂?', [
        'Laju = perubahan jumlah produk / waktu.',
        'v = 60 mL / 30 s = 2 mL/s.',
      ], ['CaCO3 + 2HCl -> CaCl2 + H2O + CO2']),
      contoh('Contoh soal 2: Orde & tetapan laju', 'Untuk A + B → C diperoleh data: (1) [A] 0,1 M, [B] 0,1 M, v = 2 × 10⁻³ M/s; (2) [A] 0,2 M, [B] 0,1 M, v = 8 × 10⁻³ M/s; (3) [A] 0,1 M, [B] 0,2 M, v = 4 × 10⁻³ M/s. Tentukan persamaan laju dan nilai k.', [
        'Percobaan 1 dan 2: [A] naik 2 kali, laju naik 4 kali = 2², jadi orde A = 2.',
        'Percobaan 1 dan 3: [B] naik 2 kali, laju naik 2 kali = 2¹, jadi orde B = 1.',
        'v = k[A]²[B], dengan orde total 3.',
        'k = v / ([A]²[B]) = 2 × 10⁻³ / (0,01 × 0,1) = 2 M⁻² s⁻¹.',
      ]),
      contoh('Contoh soal 3: Pengaruh suhu', 'Laju suatu reaksi naik 2 kali setiap kenaikan 10 °C. Pada 25 °C reaksi selesai dalam 80 detik. Berapa lama reaksi selesai pada 55 °C?', [
        'Kenaikan suhu 30 °C berarti 3 kali kenaikan 10 °C.',
        'Laju naik 2³ = 8 kali, sehingga waktunya menjadi 1/8 kali.',
        't = 80 / 8 = 10 detik.',
      ]),
      rangkuman([
        'Laju reaksi adalah perubahan konsentrasi per satuan waktu (M/s).',
        'Reaksi terjadi lewat tumbukan efektif dengan energi ≥ energi aktivasi.',
        'Konsentrasi, luas permukaan, suhu, dan katalis memengaruhi laju.',
        'v = k[A]^m[B]^n, dengan orde ditentukan dari eksperimen dan mengikuti tahap paling lambat.',
        'Katalis menurunkan energi aktivasi dan tidak ikut habis bereaksi.',
      ]),
      glosarium([
        ['Laju reaksi', 'perubahan konsentrasi pereaksi atau produk per satuan waktu'],
        ['Orde reaksi', 'pangkat konsentrasi dalam persamaan laju'],
        ['Tetapan laju (k)', 'konstanta yang nilainya bergantung pada suhu dan katalis'],
        ['Energi aktivasi', 'energi minimum agar tumbukan menghasilkan reaksi'],
        ['Tumbukan efektif', 'tumbukan dengan energi dan arah yang tepat sehingga terjadi reaksi'],
        ['Katalis', 'zat yang mempercepat reaksi tanpa ikut habis'],
        ['Inhibitor', 'zat yang memperlambat reaksi'],
        ['Tahap penentu laju', 'tahap paling lambat dalam mekanisme reaksi'],
      ]),
    ],
    quiz: [
      q('Persamaan laju v = k[A]²[B] memiliki orde total…', ['3', '2', '1', '4'], '2 + 1 = 3.'),
      q('Pada v = k[A]²[B], jika [A] dan [B] sama-sama dinaikkan 2 kali, laju menjadi…', ['8 kali', '4 kali', '6 kali', '2 kali'], '2² × 2¹ = 8.'),
      q('Reaksi selesai dalam 40 detik pada 30 °C. Laju naik 2 kali tiap 10 °C. Pada 50 °C, reaksi selesai dalam…', ['10 detik', '20 detik', '80 detik', '5 detik'], 'Naik 20 °C berarti laju 4 kali, jadi waktu 40 / 4 = 10 detik.'),
      q('Pada reaksi yang berlangsung bertahap, laju keseluruhan ditentukan oleh…', ['Tahap paling lambat', 'Tahap paling cepat', 'Tahap pertama', 'Tahap terakhir'], 'Tahap paling lambat menjadi "leher botol".'),
      q('Waktu paruh reaksi orde satu…', ['Tidak bergantung pada konsentrasi awal', 'Makin lama jika konsentrasi besar', 'Selalu 1 menit', 'Sama dengan nilai k'], 't½ = 0,693 / k.'),
      q('Katalis yang fasenya berbeda dengan pereaksi disebut katalis…', ['Heterogen', 'Homogen', 'Inhibitor', 'Enzim'], 'Contohnya logam Pt padat untuk gas buang kendaraan.'),
      q('Zat yang ditambahkan untuk memperlambat reaksi disebut…', ['Inhibitor', 'Katalis', 'Enzim', 'Reaktan'], 'Pengawet makanan termasuk inhibitor.'),
      q('Makanan di kulkas lebih awet karena…', ['Suhu rendah memperlambat reaksi pembusukan', 'Kulkas menambah oksigen', 'Kulkas menghilangkan semua air', 'Lampu kulkas membunuh kuman'], 'Partikel bergerak lebih lambat, sehingga tumbukan efektif lebih jarang.'),
      q('Debu tepung di pabrik bisa meledak, padahal karung tepung tidak. Penyebabnya…', ['Luas permukaan debu sangat besar', 'Tepung mengandung bensin', 'Kadar oksigen pabrik rendah', 'Suhu pabrik selalu 0 °C'], 'Partikel halus bersentuhan dengan oksigen di permukaan yang sangat luas.'),
      q('Grafik [A] terhadap waktu yang berupa garis lurus menurun menunjukkan reaksi orde…', ['Nol', 'Satu', 'Dua', 'Tiga'], 'Laju tetap, tidak dipengaruhi konsentrasi.'),
    ],
  },

  kesetimbangan: {
    sections: [
      { title: 'Qc: ke mana reaksi akan bergerak?', text: [
        'Qc dihitung dengan rumus yang sama seperti Kc, tetapi memakai konsentrasi saat ini (belum tentu setimbang).',
        'Qc < Kc: reaksi bergerak ke kanan (produk). Qc > Kc: reaksi bergerak ke kiri. Qc = Kc: sudah setimbang.',
        'Jika reaksi dibalik, K menjadi 1/K. Jika koefisien dikali n, K menjadi Kⁿ. Hanya suhu yang dapat mengubah nilai K.',
      ] },
      { title: 'Derajat disosiasi & tabel MRS', text: [
        'Derajat disosiasi α = mol zat yang terurai / mol zat mula-mula. Nilainya 0 (tidak terurai) sampai 1 (terurai sempurna).',
        'Soal kesetimbangan paling mudah dikerjakan dengan tabel MRS: Mula-mula, Reaksi (perbandingan sesuai koefisien), dan Setimbang (mula-mula − reaksi).',
      ] },
      { title: 'Kesetimbangan di dalam tubuh', text: [
        'Hemoglobin mengikat oksigen secara bolak-balik: Hb + O₂ ⇌ HbO₂. Di paru-paru yang kaya O₂ kesetimbangan bergeser ke kanan, sedangkan di jaringan yang kekurangan O₂ bergeser ke kiri sehingga O₂ dilepas.',
        'Di pegunungan tinggi kadar O₂ rendah, jadi pendaki mudah lelah. Lama-kelamaan tubuh membuat lebih banyak hemoglobin. Gas CO berbahaya karena terikat pada hemoglobin sekitar 200 kali lebih kuat daripada O₂.',
      ], ce: ['Hb + O2 <=> HbO2'] },
      contoh('Contoh soal 1: Kc & derajat disosiasi', 'Dalam wadah 1 L dimasukkan 1 mol N₂O₄. Saat setimbang terdapat 0,4 mol NO₂. Hitung Kc dan derajat disosiasi N₂O₄.', [
        'Reaksi: N₂O₄ ⇌ 2NO₂. Terbentuk 0,4 mol NO₂, jadi N₂O₄ yang terurai = 0,4 / 2 = 0,2 mol.',
        'Saat setimbang: N₂O₄ = 1 − 0,2 = 0,8 M dan NO₂ = 0,4 M.',
        'Kc = [NO₂]² / [N₂O₄] = 0,16 / 0,8 = 0,2.',
        'α = 0,2 / 1 = 0,2, artinya 20% N₂O₄ terurai.',
      ], ['N2O4(g) <=> 2NO2(g)']),
      contoh('Contoh soal 2: Kp dari Kc', 'Untuk reaksi N₂O₄ ⇌ 2NO₂ pada 300 K, Kc = 0,2. Hitung Kp (R = 0,082 L·atm/mol·K).', [
        'Δn = mol gas produk − mol gas reaktan = 2 − 1 = 1.',
        'Kp = Kc (RT)^Δn = 0,2 × (0,082 × 300)¹ = 0,2 × 24,6 = 4,92.',
      ]),
      contoh('Contoh soal 3: Asas Le Chatelier', 'Pada proses kontak: 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) dengan ΔH = −198 kJ. Ke mana kesetimbangan bergeser jika (a) tekanan dinaikkan, (b) suhu dinaikkan, (c) SO₃ terus diambil?', [
        '(a) Mol gas kiri 3 dan kanan 2. Tekanan naik membuat kesetimbangan bergeser ke jumlah mol yang lebih kecil, yaitu ke kanan.',
        '(b) Reaksi ke kanan eksoterm. Suhu naik membuat kesetimbangan bergeser ke arah endoterm, yaitu ke kiri.',
        '(c) Produk dikurangi, sehingga kesetimbangan bergeser ke kanan untuk menggantinya. Inilah trik industri untuk memperbanyak hasil.',
      ], ['2SO2(g) + O2(g) <=> 2SO3(g)']),
      rangkuman([
        'Kesetimbangan dinamis: laju reaksi maju = laju reaksi balik, dan konsentrasi tetap.',
        'Kc = [produk]^koef / [reaktan]^koef, tanpa zat padat dan cair murni. Kp = Kc (RT)^Δn.',
        'Bandingkan Qc dengan Kc untuk menentukan arah reaksi.',
        'Le Chatelier: sistem melawan gangguan konsentrasi, tekanan, dan suhu. Katalis tidak menggeser kesetimbangan.',
        'Hanya suhu yang mengubah nilai K.',
      ]),
      glosarium([
        ['Reaksi reversibel', 'reaksi yang dapat berlangsung dua arah'],
        ['Kesetimbangan dinamis', 'keadaan saat laju reaksi maju sama dengan laju reaksi balik'],
        ['Kc', 'tetapan kesetimbangan berdasarkan konsentrasi'],
        ['Kp', 'tetapan kesetimbangan berdasarkan tekanan parsial gas'],
        ['Qc', 'hasil bagi reaksi pada keadaan sembarang, untuk meramal arah reaksi'],
        ['Derajat disosiasi', 'perbandingan mol zat terurai dengan mol mula-mula'],
        ['Asas Le Chatelier', 'sistem setimbang akan bergeser untuk mengurangi gangguan'],
      ]),
    ],
    quiz: [
      q('Jika Qc < Kc, reaksi akan…', ['Bergeser ke kanan (produk)', 'Bergeser ke kiri', 'Sudah setimbang', 'Berhenti'], 'Produk masih kurang, jadi reaksi maju lebih cepat.'),
      q('Kc reaksi A ⇌ B adalah 4. Kc reaksi B ⇌ A adalah…', ['0,25', '4', '−4', '16'], 'Reaksi dibalik berarti K menjadi 1/K.'),
      q('Kc reaksi A ⇌ B adalah 3. Kc reaksi 2A ⇌ 2B adalah…', ['9', '6', '3', '1,5'], 'Koefisien dikali 2 berarti K dipangkatkan 2.'),
      q('2 mol PCl₅ dalam 1 L terurai 25% (PCl₅ ⇌ PCl₃ + Cl₂). Mol PCl₃ saat setimbang adalah…', ['0,5 mol', '1,5 mol', '0,25 mol', '2 mol'], '25% × 2 mol = 0,5 mol PCl₅ terurai menjadi 0,5 mol PCl₃.'),
      q('Kp sama dengan Kc jika…', ['Jumlah mol gas di kiri sama dengan di kanan', 'Suhu 0 °C', 'Kc = 1', 'Ada zat padat'], 'Δn = 0, sehingga (RT)⁰ = 1.'),
      q('Gas CO berbahaya bagi tubuh karena…', ['Terikat pada hemoglobin jauh lebih kuat daripada O₂', 'Membuat darah sangat asam', 'Mengubah warna darah menjadi biru', 'Menaikkan suhu tubuh'], 'Hemoglobin yang terikat CO tidak bisa lagi membawa oksigen.'),
      q('Untuk reaksi endoterm, jika suhu dinaikkan nilai K…', ['Bertambah besar', 'Mengecil', 'Tetap', 'Menjadi nol'], 'Kesetimbangan bergeser ke kanan (arah endoterm), sehingga produk bertambah.'),
      q('Faktor yang dapat mengubah nilai tetapan kesetimbangan adalah…', ['Suhu', 'Tekanan', 'Konsentrasi', 'Katalis'], 'Tekanan dan konsentrasi hanya menggeser posisi kesetimbangan, sedangkan K tetap.'),
      q('Derajat disosiasi α = 1 berarti…', ['Zat terurai sempurna', 'Zat tidak terurai', 'Zat terurai setengah', 'Reaksi belum dimulai'], 'Semua zat mula-mula habis terurai.'),
      q('Di paru-paru yang kaya oksigen, kesetimbangan Hb + O₂ ⇌ HbO₂ bergeser ke…', ['Kanan, sehingga terbentuk HbO₂', 'Kiri, sehingga O₂ dilepas', 'Tidak bergeser', 'Arah yang acak'], 'Konsentrasi O₂ tinggi mendorong reaksi ke kanan.'),
    ],
  },

  'asam-basa': {
    sections: [
      { title: 'Asam & basa kuat bervalensi lebih dari satu', text: [
        'Valensi asam adalah jumlah H⁺ yang dilepas, dan valensi basa adalah jumlah OH⁻. Untuk asam kuat [H⁺] = valensi × M, dan untuk basa kuat [OH⁻] = valensi × M.',
        'Contoh: H₂SO₄ 0,05 M memberi [H⁺] = 0,1 M, jadi pH = 1. Ca(OH)₂ 0,005 M memberi [OH⁻] = 0,01 M, jadi pOH = 2 dan pH = 12.',
      ] },
      { title: 'Pengenceran & pencampuran', text: [
        'Pengenceran: M₁V₁ = M₂V₂. Asam kuat yang diencerkan 10 kali, pH-nya naik 1.',
        'Asam kuat dicampur basa kuat: hitung mol H⁺ dan mol OH⁻, lalu kurangkan. Sisa yang berlebih dibagi volume total untuk mencari pH. Jika molnya sama, larutan netral (pH 7).',
      ] },
      { title: 'Asam-basa di sekitar kita', text: [
        'Hujan normal sedikit asam (pH ±5,6) karena CO₂ larut. Hujan asam (pH < 5,6) terjadi karena SO₂ dan NOₓ dari pabrik dan kendaraan.',
        'Lambung berisi HCl dengan pH sekitar 2. Obat maag mengandung basa lemah seperti Mg(OH)₂ dan Al(OH)₃. Tanah yang terlalu asam diperbaiki petani dengan kapur pertanian (dolomit).',
      ] },
      contoh('Contoh soal 1: Asam kuat bervalensi dua', 'Hitung pH larutan H₂SO₄ 0,005 M.', [
        'H₂SO₄ melepas 2 H⁺, sehingga [H⁺] = 2 × 0,005 = 0,01 M = 10⁻² M.',
        'pH = −log 10⁻² = 2.',
      ], ['H2SO4 -> 2H+ + SO4^2-']),
      contoh('Contoh soal 2: Mencampur asam dan basa kuat', '50 mL HCl 0,2 M dicampur dengan 50 mL NaOH 0,1 M. Hitung pH campuran.', [
        'mol H⁺ = 50 × 0,2 = 10 mmol, sedangkan mol OH⁻ = 50 × 0,1 = 5 mmol.',
        'Sisa H⁺ = 10 − 5 = 5 mmol dalam volume total 100 mL, jadi [H⁺] = 0,05 M = 5 × 10⁻² M.',
        'pH = 2 − log 5 ≈ 2 − 0,7 = 1,3.',
      ]),
      contoh('Contoh soal 3: Titrasi', 'Sebanyak 25 mL HCl dititrasi dengan NaOH 0,1 M. Titik akhir tercapai setelah 20 mL NaOH. Berapa konsentrasi HCl?', [
        'Pada titik ekuivalen: mol H⁺ = mol OH⁻, sehingga M_HCl × V_HCl = M_NaOH × V_NaOH.',
        'M_HCl × 25 = 0,1 × 20.',
        'M_HCl = 2 / 25 = 0,08 M.',
      ]),
      rangkuman([
        'Arrhenius (H⁺/OH⁻), Brønsted-Lowry (donor/akseptor proton), dan Lewis (akseptor/donor pasangan elektron).',
        'pH = −log[H⁺], dan pH + pOH = 14.',
        'Asam/basa kuat: [H⁺] atau [OH⁻] = valensi × M. Asam lemah: [H⁺] = √(Ka · M).',
        'Titrasi: M₁V₁ × valensi₁ = M₂V₂ × valensi₂ pada titik ekuivalen.',
        'Pilih indikator yang trayek pH-nya mencakup pH titik ekuivalen.',
      ]),
      glosarium([
        ['Asam kuat', 'asam yang terionisasi sempurna dalam air'],
        ['Asam lemah', 'asam yang hanya sebagian kecil terionisasi'],
        ['Ka', 'tetapan ionisasi asam, makin besar berarti makin kuat'],
        ['Pasangan konjugasi', 'dua spesi yang berbeda satu H⁺, misalnya NH₄⁺/NH₃'],
        ['Amfoter', 'zat yang dapat bersifat asam maupun basa, misalnya H₂O'],
        ['Titik ekuivalen', 'saat mol asam tepat habis bereaksi dengan mol basa'],
        ['Titik akhir titrasi', 'saat indikator berubah warna dan titrasi dihentikan'],
        ['Trayek pH', 'rentang pH tempat indikator berubah warna'],
      ]),
    ],
    quiz: [
      q('pH larutan H₂SO₄ 0,005 M adalah…', ['2', '2,3', '3', '1'], '[H⁺] = 2 × 0,005 = 0,01 M.'),
      q('pH larutan Ca(OH)₂ 0,005 M adalah…', ['12', '11,7', '2', '12,3'], '[OH⁻] = 2 × 0,005 = 0,01 M, pOH = 2, pH = 12.'),
      q('Larutan HCl pH 2 diencerkan 10 kali. pH-nya menjadi…', ['3', '1', '2', '20'], '[H⁺] turun 10 kali, jadi pH naik 1.'),
      q('Sebanyak 25 mL HCl tepat dinetralkan oleh 20 mL NaOH 0,1 M. Konsentrasi HCl adalah…', ['0,08 M', '0,1 M', '0,125 M', '0,05 M'], '0,1 × 20 / 25 = 0,08 M.'),
      q('Hujan disebut hujan asam jika pH-nya…', ['Kurang dari 5,6', 'Tepat 7', 'Lebih dari 8', 'Antara 7 dan 8'], 'Hujan normal ±5,6 karena CO₂. Lebih rendah dari itu akibat SO₂ dan NOₓ.'),
      q('Tanah perkebunan yang terlalu asam diperbaiki dengan…', ['Kapur pertanian (dolomit)', 'Cuka', 'Asam sulfat', 'Garam dapur'], 'Kapur bersifat basa dan menetralkan keasaman tanah.'),
      q('pH larutan NH₃ 0,1 M (Kb = 10⁻⁵) adalah…', ['11', '3', '13', '9'], '[OH⁻] = √(10⁻⁵ × 0,1) = 10⁻³, pOH = 3, pH = 11.'),
      q('Contoh asam Lewis adalah…', ['BF₃', 'NH₃', 'OH⁻', 'Cl⁻'], 'Atom B pada BF₃ kekurangan elektron, sehingga menerima pasangan elektron.'),
      q('Basa konjugasi dari HSO₄⁻ adalah…', ['SO₄²⁻', 'H₂SO₄', 'H₃O⁺', 'OH⁻'], 'Basa konjugasi = asam dikurangi satu H⁺.'),
      q('Zat yang dapat bertindak sebagai asam maupun basa disebut…', ['Amfoter', 'Indikator', 'Buffer', 'Elektrolit'], 'Air adalah contoh paling umum.'),
    ],
  },

  'penyangga-hidrolisis': {
    sections: [
      { title: 'Membuat larutan penyangga', text: [
        'Cara langsung: campurkan asam lemah dengan garamnya, misalnya CH₃COOH + CH₃COONa.',
        'Cara tidak langsung: asam lemah berlebih direaksikan dengan sedikit basa kuat. Sebagian asam berubah menjadi basa konjugasinya, dan sisanya tetap asam lemah, sehingga terbentuk buffer.',
      ] },
      { title: 'Kapasitas buffer', text: [
        'Buffer hanya tahan terhadap sedikit asam atau basa. Kemampuan ini disebut kapasitas buffer.',
        'Kapasitas paling besar jika konsentrasinya pekat dan perbandingan asam : basa konjugasi mendekati 1 : 1. Saat diencerkan, perbandingan mol tidak berubah, sehingga pH buffer hampir tetap.',
        'Di dalam darah, HCO₃⁻ menetralkan asam yang masuk dan H₂CO₃ menetralkan basa yang masuk.',
      ], ce: ['HCO3^- + H+ -> H2CO3', 'H2CO3 + OH^- -> HCO3^- + H2O'] },
      contoh('Contoh soal 1: Buffer cara tidak langsung', '100 mL CH₃COOH 0,2 M dicampur dengan 50 mL NaOH 0,2 M (Ka = 10⁻⁵). Hitung pH campuran.', [
        'mol CH₃COOH = 20 mmol, sedangkan mol NaOH = 10 mmol.',
        'Reaksi: CH₃COOH + NaOH → CH₃COONa + H₂O. NaOH habis, sehingga tersisa 10 mmol CH₃COOH dan terbentuk 10 mmol CH₃COO⁻.',
        '[H⁺] = Ka × mol asam / mol basa konjugasi = 10⁻⁵ × 10 / 10 = 10⁻⁵, jadi pH = 5.',
      ]),
      contoh('Contoh soal 2: Buffer basa', 'Larutan berisi 0,2 mol NH₃ dan 0,1 mol NH₄Cl (Kb = 10⁻⁵). Hitung pH-nya.', [
        '[OH⁻] = Kb × mol basa / mol asam konjugasi = 10⁻⁵ × 0,2 / 0,1 = 2 × 10⁻⁵.',
        'pOH = 5 − log 2 ≈ 4,7.',
        'pH = 14 − 4,7 = 9,3.',
      ]),
      contoh('Contoh soal 3: pH garam terhidrolisis', 'Hitung pH larutan CH₃COONa 0,1 M (Ka CH₃COOH = 10⁻⁵).', [
        'Garam dari asam lemah + basa kuat bersifat basa, karena CH₃COO⁻ terhidrolisis.',
        '[OH⁻] = √(Kw / Ka × [garam]) = √(10⁻¹⁴ / 10⁻⁵ × 0,1) = √(10⁻¹⁰) = 10⁻⁵.',
        'pOH = 5, jadi pH = 9.',
      ], ['CH3COO^- + H2O <=> CH3COOH + OH^-']),
      rangkuman([
        'Buffer = asam lemah + basa konjugasinya, atau basa lemah + asam konjugasinya.',
        'Buffer asam: [H⁺] = Ka × mol asam / mol basa konjugasi. Buffer basa: [OH⁻] = Kb × mol basa / mol asam konjugasi.',
        'pH buffer hampir tetap saat ditambah sedikit asam, sedikit basa, atau diencerkan.',
        'Garam asam kuat + basa lemah bersifat asam. Garam asam lemah + basa kuat bersifat basa. Garam asam kuat + basa kuat bersifat netral.',
      ]),
      glosarium([
        ['Larutan penyangga', 'larutan yang pH-nya hampir tetap saat ditambah sedikit asam, sedikit basa, atau air'],
        ['Kapasitas buffer', 'banyaknya asam atau basa yang masih dapat ditahan buffer'],
        ['Hidrolisis', 'reaksi ion garam dengan air yang menghasilkan H⁺ atau OH⁻'],
        ['Hidrolisis parsial', 'hanya salah satu ion garam yang bereaksi dengan air'],
        ['Hidrolisis total', 'kation dan anion garam sama-sama bereaksi dengan air'],
        ['Kw', 'tetapan ionisasi air, 10⁻¹⁴ pada 25 °C'],
      ]),
    ],
    quiz: [
      q('Campuran 0,1 mol CH₃COOH dan 0,2 mol CH₃COONa (Ka = 10⁻⁵) memiliki pH…', ['5,3', '4,7', '5', '6'], '[H⁺] = 10⁻⁵ × 0,1 / 0,2 = 5 × 10⁻⁶, jadi pH = 6 − log 5 ≈ 5,3.'),
      q('Larutan penyangga diencerkan dua kali. pH-nya…', ['Hampir tetap', 'Naik 2', 'Turun 2', 'Menjadi 7'], 'Perbandingan mol asam dan basa konjugasinya tidak berubah.'),
      q('pH larutan CH₃COONa 0,1 M (Ka = 10⁻⁵) adalah…', ['9', '5', '7', '11'], '[OH⁻] = √(10⁻⁹ × 0,1) = 10⁻⁵.'),
      q('pH larutan NH₄Cl 0,1 M (Kb NH₃ = 10⁻⁵) adalah…', ['5', '9', '7', '3'], '[H⁺] = √(10⁻⁹ × 0,1) = 10⁻⁵.'),
      q('Buffer dapat dibuat dengan mereaksikan CH₃COOH berlebih dengan…', ['NaOH', 'HCl', 'NaCl', 'Air'], 'Sebagian CH₃COOH berubah menjadi CH₃COO⁻.'),
      q('Campuran berikut yang BUKAN larutan penyangga adalah…', ['HCl + NaCl', 'CH₃COOH + CH₃COONa', 'NH₃ + NH₄Cl', 'H₂CO₃ + NaHCO₃'], 'HCl adalah asam kuat, sehingga tidak membentuk pasangan buffer.'),
      q('Garam yang mengalami hidrolisis total berasal dari…', ['Asam lemah dan basa lemah', 'Asam kuat dan basa kuat', 'Asam kuat dan basa lemah', 'Asam lemah dan basa kuat'], 'Kation dan anionnya sama-sama bereaksi dengan air.'),
      q('Kapasitas buffer paling besar jika perbandingan asam : basa konjugasi…', ['1 : 1', '1 : 10', '10 : 1', '1 : 100'], 'Buffer sama kuat menahan asam maupun basa.'),
      q('Saat asam masuk ke dalam darah, ion yang menetralkannya adalah…', ['HCO₃⁻', 'H₂CO₃', 'Cl⁻', 'Na⁺'], 'HCO₃⁻ mengikat H⁺ menjadi H₂CO₃.'),
      q('Pada larutan NH₄Cl, ion yang mengalami hidrolisis adalah…', ['NH₄⁺', 'Cl⁻', 'Keduanya', 'Tidak ada'], 'Cl⁻ berasal dari asam kuat, sehingga tidak terhidrolisis.'),
    ],
  },

  'kelarutan-ksp': {
    sections: [
      { title: 'Kapan hidroksida logam mengendap?', text: [
        'Hidroksida logam seperti Mg(OH)₂ mulai mengendap saat [Mⁿ⁺][OH⁻]ⁿ melebihi Ksp. Karena itu pH larutan menentukan apakah endapan terbentuk.',
        'Caranya: hitung [OH⁻] = ⁿ√(Ksp / [Mⁿ⁺]), lalu ubah menjadi pOH dan pH. Di atas pH itu endapan mulai terbentuk.',
      ] },
      { title: 'Ksp di alam & tubuh', text: [
        'Stalaktit dan stalagmit di gua terbentuk dari CaCO₃ yang mengendap perlahan saat tetesan air kapur melepas CO₂ ke udara.',
        'Batu ginjal umumnya berupa kalsium oksalat yang sukar larut. Minum cukup air membantu menjaga ion-ionnya tetap di bawah batas jenuh.',
        'Email gigi tersusun dari hidroksiapatit. Fluorida dalam pasta gigi mengubahnya menjadi fluorapatit yang lebih sukar larut dalam asam, sehingga gigi lebih tahan terhadap asam dari bakteri.',
      ] },
      contoh('Contoh soal 1: Kelarutan dari Ksp', 'Ksp Ag₂CrO₄ = 4 × 10⁻¹². Hitung kelarutannya dalam air (mol/L).', [
        'Ag₂CrO₄ ⇌ 2Ag⁺ + CrO₄²⁻. Jika kelarutannya s, maka [Ag⁺] = 2s dan [CrO₄²⁻] = s.',
        'Ksp = (2s)² · s = 4s³ = 4 × 10⁻¹².',
        's³ = 10⁻¹², jadi s = 10⁻⁴ M.',
      ], ['Ag2CrO4(s) <=> 2Ag+(aq) + CrO4^2-(aq)']),
      contoh('Contoh soal 2: Mengendap atau tidak?', '50 mL AgNO₃ 2 × 10⁻⁴ M dicampur dengan 50 mL NaCl 2 × 10⁻⁴ M. Apakah terbentuk endapan AgCl (Ksp = 1,8 × 10⁻¹⁰)?', [
        'Setelah dicampur volumenya dua kali, jadi [Ag⁺] = [Cl⁻] = 10⁻⁴ M.',
        'Qsp = [Ag⁺][Cl⁻] = 10⁻⁴ × 10⁻⁴ = 10⁻⁸.',
        'Qsp (10⁻⁸) > Ksp (1,8 × 10⁻¹⁰), jadi terbentuk endapan putih AgCl.',
      ]),
      contoh('Contoh soal 3: pH saat mulai mengendap', 'Larutan berisi Mg²⁺ 0,05 M. Ksp Mg(OH)₂ ≈ 5 × 10⁻¹². Pada pH berapa Mg(OH)₂ mulai mengendap?', [
        'Ksp = [Mg²⁺][OH⁻]², sehingga [OH⁻]² = 5 × 10⁻¹² / 0,05 = 10⁻¹⁰.',
        '[OH⁻] = 10⁻⁵ M, jadi pOH = 5.',
        'pH = 14 − 5 = 9. Di atas pH 9, Mg(OH)₂ mulai mengendap.',
      ]),
      rangkuman([
        'Ksp adalah hasil kali konsentrasi ion dalam larutan jenuh, dipangkatkan koefisiennya.',
        'Rumus Ksp dalam s: AB = s², AB₂ atau A₂B = 4s³, AB₃ = 27s⁴, dan A₃B₂ = 108s⁵.',
        'Qsp > Ksp berarti mengendap, Qsp = Ksp berarti tepat jenuh, dan Qsp < Ksp berarti belum jenuh.',
        'Ion senama memperkecil kelarutan. pH memengaruhi kelarutan hidroksida dan garam dari asam lemah.',
      ]),
      glosarium([
        ['Kelarutan (s)', 'jumlah maksimum zat yang dapat larut, dalam mol/L'],
        ['Larutan jenuh', 'larutan yang sudah tidak dapat melarutkan zat lagi'],
        ['Ksp', 'tetapan hasil kali kelarutan'],
        ['Qsp', 'hasil kali konsentrasi ion saat ini, untuk meramal pengendapan'],
        ['Ion senama', 'ion yang sama dengan salah satu ion dari garam yang dilarutkan'],
        ['Pengendapan selektif', 'memisahkan ion dengan mengendapkannya satu per satu'],
      ]),
    ],
    quiz: [
      q('Ksp Ag₂CrO₄ = 4 × 10⁻¹². Kelarutannya adalah…', ['1 × 10⁻⁴ M', '2 × 10⁻⁶ M', '1 × 10⁻⁶ M', '4 × 10⁻⁴ M'], '4s³ = 4 × 10⁻¹², jadi s = 10⁻⁴ M.'),
      q('Kelarutan AgCl (Ksp = 1,8 × 10⁻¹⁰) dalam NaCl 0,1 M adalah…', ['1,8 × 10⁻⁹ M', '1,3 × 10⁻⁵ M', '1,8 × 10⁻¹⁰ M', '1,8 × 10⁻¹¹ M'], 's = Ksp / [Cl⁻] = 1,8 × 10⁻¹⁰ / 0,1.'),
      q('Ksp Mg(OH)₂ ≈ 5 × 10⁻¹² dan [Mg²⁺] = 0,05 M. Endapan mulai terbentuk pada pH…', ['9', '5', '7', '12'], '[OH⁻]² = 10⁻¹⁰, [OH⁻] = 10⁻⁵, pOH = 5.'),
      q('Batu ginjal paling sering tersusun dari…', ['Kalsium oksalat', 'Natrium klorida', 'Glukosa', 'Asam asetat'], 'Garam ini sangat sukar larut dalam air.'),
      q('Fluorida dalam pasta gigi menguatkan gigi karena…', ['Membentuk fluorapatit yang lebih sukar larut dalam asam', 'Melarutkan email gigi', 'Membuat pH mulut menjadi 14', 'Mewarnai gigi menjadi putih'], 'Email gigi jadi lebih tahan terhadap asam dari bakteri.'),
      q('Stalaktit di gua kapur terbentuk dari endapan…', ['CaCO₃', 'NaCl', 'CuSO₄', 'KNO₃'], 'CaCO₃ mengendap saat CO₂ lepas dari tetesan air.'),
      q('Rumus Ksp Ca₃(PO₄)₂ dalam kelarutan s adalah…', ['108s⁵', '27s⁴', '6s⁵', 's²'], '(3s)³ × (2s)² = 27s³ × 4s² = 108s⁵.'),
      q('Pada umumnya kenaikan suhu membuat kelarutan garam…', ['Bertambah', 'Berkurang', 'Selalu tetap', 'Menjadi nol'], 'Kebanyakan proses pelarutan garam bersifat endoterm.'),
      q('Larutan dengan Qsp < Ksp disebut…', ['Belum jenuh', 'Lewat jenuh', 'Jenuh', 'Koloid'], 'Zat masih dapat larut lagi.'),
      q('Na₂SO₄ ditambahkan ke larutan jenuh BaSO₄. Yang terjadi adalah…', ['Endapan BaSO₄ bertambah', 'BaSO₄ menjadi lebih mudah larut', 'Tidak terjadi apa pun', 'Terbentuk gas'], 'Ion senama SO₄²⁻ menggeser kesetimbangan ke arah endapan.'),
    ],
  },

  koloid: {
    sections: [
      { title: 'Muatan koloid & elektroforesis', text: [
        'Partikel koloid bermuatan listrik karena permukaannya menyerap (mengadsorpsi) ion dari medium. Muatan yang sejenis membuat partikel saling tolak sehingga koloid stabil.',
        'Elektroforesis adalah pergerakan partikel koloid dalam medan listrik menuju elektrode yang berlawanan muatan. Prinsip ini dipakai pada alat Cottrell untuk menangkap debu cerobong pabrik dan dalam uji DNA.',
      ] },
      { title: 'Emulgator & koloid pelindung', text: [
        'Minyak dan air tidak bercampur. Emulgator membuat emulsi stabil karena molekulnya punya ujung yang suka air dan ujung yang suka minyak. Contohnya sabun, deterjen, dan lesitin dalam kuning telur pada mayones.',
        'Koloid pelindung membungkus partikel koloid lain agar tidak menggumpal. Contohnya gelatin dalam es krim, yang mencegah kristal es tumbuh besar sehingga es krim tetap lembut.',
      ] },
      { title: 'Koloid di lingkungan', text: [
        'Penjernihan air: tawas (Al₂(SO₄)₃) menghasilkan Al(OH)₃ berbentuk koloid yang mengadsorpsi kotoran lalu menggumpal dan mengendap. Kaporit kemudian membunuh kuman.',
        'Delta di muara sungai terbentuk karena partikel lumpur koloid yang bermuatan dinetralkan oleh ion-ion garam laut, lalu menggumpal dan mengendap.',
      ], ce: ['Al^3+ + 3H2O -> Al(OH)3 + 3H+'] },
      contoh('Contoh soal 1: Menentukan jenis koloid', 'Tentukan fase terdispersi, medium pendispersi, dan jenis koloid dari: (a) buih sabun, (b) asap, (c) keju.', [
        '(a) Buih sabun: gas dalam cair, termasuk buih.',
        '(b) Asap: padat dalam gas, termasuk aerosol padat.',
        '(c) Keju: cair dalam padat, termasuk emulsi padat (gel).',
      ]),
      contoh('Contoh soal 2: Cara kerja tawas', 'Jelaskan mengapa air sungai keruh menjadi jernih setelah diberi tawas.', [
        'Ion Al³⁺ dari tawas bereaksi dengan air (hidrolisis) membentuk Al(OH)₃ yang berupa koloid.',
        'Koloid Al(OH)₃ mengadsorpsi partikel lumpur dan menetralkan muatannya.',
        'Partikel yang tidak bermuatan lagi saling menempel (koagulasi) menjadi gumpalan besar, lalu mengendap.',
      ]),
      contoh('Contoh soal 3: Koloid pelindung', 'Mengapa es krim tanpa gelatin atau penstabil terasa kasar seperti serutan es?', [
        'Tanpa koloid pelindung, kristal es kecil bergabung menjadi kristal besar saat disimpan.',
        'Gelatin membungkus kristal es dan gelembung udara sehingga tetap kecil.',
        'Kristal kecil yang tersebar merata memberi rasa lembut di mulut.',
      ]),
      rangkuman([
        'Koloid berukuran 1–1000 nm, antara larutan dan suspensi.',
        'Sifat koloid: efek Tyndall, gerak Brown, adsorpsi, muatan listrik (elektroforesis), dan koagulasi.',
        'Dibuat dengan cara kondensasi (partikel kecil digabung) atau dispersi (partikel besar dipecah).',
        'Emulgator menstabilkan emulsi, dan koloid pelindung mencegah penggumpalan.',
      ]),
      glosarium([
        ['Fase terdispersi', 'zat yang tersebar dalam koloid'],
        ['Medium pendispersi', 'zat tempat fase terdispersi tersebar'],
        ['Efek Tyndall', 'penghamburan cahaya oleh partikel koloid'],
        ['Gerak Brown', 'gerak zig-zag partikel koloid karena ditumbuk molekul medium'],
        ['Koagulasi', 'penggumpalan partikel koloid'],
        ['Elektroforesis', 'pergerakan partikel koloid dalam medan listrik'],
        ['Emulgator', 'zat penstabil emulsi'],
        ['Koloid pelindung', 'koloid yang mencegah koloid lain menggumpal'],
      ]),
    ],
    quiz: [
      q('Alat Cottrell untuk menangkap debu cerobong memanfaatkan sifat koloid, yaitu…', ['Muatan listrik (elektroforesis)', 'Efek Tyndall', 'Dialisis', 'Gerak Brown'], 'Partikel debu bermuatan ditarik ke elektrode.'),
      q('Fungsi gelatin dalam es krim adalah sebagai…', ['Koloid pelindung', 'Pemanis', 'Pewarna', 'Pelarut'], 'Gelatin mencegah kristal es tumbuh besar.'),
      q('Kuning telur pada pembuatan mayones berfungsi sebagai…', ['Emulgator', 'Koagulan', 'Katalis', 'Pelarut'], 'Lesitin menyatukan minyak dan air (cuka).'),
      q('Delta di muara sungai terbentuk karena…', ['Lumpur koloid menggumpal oleh ion garam laut', 'Efek Tyndall', 'Gerak Brown', 'Dialisis'], 'Muatan partikel lumpur dinetralkan oleh ion garam.'),
      q('Pada buih sabun, fase terdispersi dan medium pendispersinya adalah…', ['Gas dalam cair', 'Cair dalam gas', 'Padat dalam cair', 'Cair dalam cair'], 'Gelembung udara tersebar dalam cairan sabun.'),
      q('Keju dan mentega termasuk koloid jenis…', ['Emulsi padat', 'Sol', 'Aerosol', 'Buih'], 'Cairan (air atau lemak cair) tersebar dalam padatan.'),
      q('Sabun dapat membersihkan lemak karena…', ['Molekulnya punya ujung suka air dan ujung suka minyak', 'Sabun melarutkan semua zat', 'Sabun bersifat asam kuat', 'Sabun menguapkan lemak'], 'Sabun membentuk misel yang membungkus lemak.'),
      q('Kabut termasuk koloid jenis…', ['Aerosol cair', 'Aerosol padat', 'Buih', 'Sol'], 'Titik-titik air tersebar di udara.'),
      q('Ukuran partikel koloid adalah…', ['1–1000 nm', 'Kurang dari 1 nm', 'Lebih dari 1 mm', 'Tepat 1 nm'], 'Lebih besar dari partikel larutan, lebih kecil dari suspensi.'),
      q('Gerak Brown terjadi karena…', ['Tumbukan molekul medium yang tidak seimbang', 'Gaya gravitasi', 'Muatan listrik partikel', 'Cahaya yang mengenai partikel'], 'Molekul medium menumbuk partikel dari segala arah secara acak.'),
    ],
  },
}
