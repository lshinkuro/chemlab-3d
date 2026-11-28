import type { Depth } from './index'
import { contoh, glosarium, q, rangkuman } from './q'

// Kelas 10, bab 1–4.
export const KELAS_10_A: Depth = {
  'hakikat-kimia': {
    sections: [
      { title: 'Cabang-cabang ilmu kimia', text: [
        'Kimia analitik menentukan zat apa yang ada dan berapa banyak, misalnya uji kadar gula darah atau uji formalin pada makanan.',
        'Kimia organik mempelajari senyawa karbon seperti bahan bakar, plastik, dan obat. Kimia anorganik mempelajari logam, mineral, dan garam.',
        'Biokimia mempelajari reaksi di dalam makhluk hidup. Kimia fisik menjelaskan energi, laju, dan kesetimbangan reaksi. Kimia lingkungan memantau polusi udara, air, dan tanah.',
      ] },
      { title: 'Variabel dalam percobaan', text: [
        'Variabel bebas adalah faktor yang sengaja diubah, misalnya suhu air. Variabel terikat adalah hasil yang diukur, misalnya waktu gula larut.',
        'Variabel kontrol dibuat tetap supaya percobaan adil, misalnya jumlah gula, volume air, dan cara mengaduk.',
        'Hasil percobaan harus bisa diulang. Karena itu percobaan dilakukan beberapa kali lalu diambil rata-ratanya.',
      ] },
      { title: 'Data, ketelitian & angka penting', text: [
        'Data kuantitatif berupa angka (massa 12,5 g). Data kualitatif berupa pengamatan (larutan berubah biru).',
        'Ketelitian alat menentukan banyaknya angka yang ditulis. Gelas ukur 10 mL dibaca sampai 0,1 mL, sedangkan buret sampai 0,05 mL.',
        'Angka penting: semua angka bukan nol termasuk angka penting. Nol di antara angka bukan nol juga penting (2,05 punya 3 angka penting). Nol di depan tidak penting (0,0042 punya 2 angka penting).',
        'Hasil perkalian atau pembagian ditulis mengikuti jumlah angka penting yang paling sedikit.',
      ] },
      { title: 'Kimia & pembangunan berkelanjutan', text: [
        'Kimia membantu mencapai Tujuan Pembangunan Berkelanjutan (SDGs): air bersih (penjernihan air), energi bersih (sel surya, baterai, hidrogen hijau), dan pangan (pupuk yang efisien).',
        'Kimia juga bisa menimbulkan masalah jika tidak bijak, misalnya sampah plastik, limbah logam berat, dan emisi gas rumah kaca. Lihat bab Kimia Hijau.',
      ] },
      contoh('Contoh soal 1: Menentukan variabel', 'Siswa menguji pengaruh suhu terhadap kecepatan larut tablet vitamin C. Ia memakai air 20 °C, 40 °C, dan 60 °C sebanyak 100 mL, satu tablet yang sama, dan mencatat waktu larut. Tentukan variabel bebas, terikat, dan kontrolnya.', [
        'Variabel bebas adalah yang sengaja diubah, yaitu suhu air.',
        'Variabel terikat adalah yang diukur sebagai hasil, yaitu waktu larut tablet.',
        'Variabel kontrol adalah yang dibuat sama, yaitu volume air (100 mL) dan jenis/ukuran tablet.',
      ]),
      contoh('Contoh soal 2: Angka penting', 'Hasil pengukuran panjang 12,0 cm dan lebar 3,5 cm. Berapa luasnya jika ditulis dengan angka penting yang benar?', [
        '12,0 punya 3 angka penting, sedangkan 3,5 punya 2 angka penting.',
        'Luas = 12,0 × 3,5 = 42 cm².',
        'Hasil perkalian mengikuti angka penting paling sedikit (2), jadi luasnya ditulis 42 cm².',
      ]),
      contoh('Contoh soal 3: Tindakan keselamatan', 'Saat praktikum, botol HCl pekat tumpah sedikit di meja dan mengenai tangan temanmu. Urutkan tindakan yang benar.', [
        'Bilas tangan teman dengan air mengalir yang banyak selama ±15 menit.',
        'Laporkan kepada guru atau laboran.',
        'Netralkan tumpahan di meja dengan serbuk NaHCO₃ (soda kue), lalu bersihkan dengan lap dan sarung tangan.',
        'Jangan menetralkan kulit dengan basa kuat, karena justru melukai kulit.',
      ]),
      rangkuman([
        'Kimia mempelajari susunan, struktur, sifat, perubahan materi, dan energi yang menyertainya.',
        'Metode ilmiah: masalah → hipotesis → eksperimen (variabel bebas, terikat, kontrol) → analisis data → kesimpulan.',
        'Tulis hasil pengukuran sesuai ketelitian alat dan aturan angka penting.',
        'Keselamatan: kacamata, jas lab, lemari asam, asam dituang ke air, dan kenali simbol GHS.',
      ]),
      glosarium([
        ['Hipotesis', 'dugaan sementara yang dapat diuji dengan percobaan'],
        ['Variabel kontrol', 'faktor yang dibuat tetap agar percobaan adil'],
        ['Data kuantitatif', 'data berupa angka hasil pengukuran'],
        ['Angka penting', 'angka hasil pengukuran yang bermakna sesuai ketelitian alat'],
        ['GHS', 'sistem global penandaan bahaya bahan kimia'],
        ['Lemari asam', 'lemari berpenghisap untuk bekerja dengan gas berbahaya'],
      ]),
    ],
    quiz: [
      q('Variabel yang sengaja diubah dalam percobaan disebut variabel…', ['Bebas', 'Terikat', 'Kontrol', 'Acak'], 'Contohnya suhu yang divariasikan.'),
      q('Jumlah angka penting pada 0,00450 adalah…', ['3', '2', '5', '6'], 'Nol di depan tidak penting, sedangkan nol di belakang setelah koma penting: 4, 5, 0.'),
      q('Cabang kimia yang menentukan kadar suatu zat dalam sampel adalah…', ['Kimia analitik', 'Kimia organik', 'Kimia inti', 'Kimia fisik'], 'Kimia analitik menjawab "ada apa dan berapa banyak".'),
      q('Alat yang paling teliti untuk mengambil 10,00 mL larutan adalah…', ['Pipet volume', 'Gelas kimia', 'Erlenmeyer', 'Gelas ukur 100 mL'], 'Pipet volume punya satu garis tanda yang sangat teliti.'),
      q('Data "larutan berubah warna menjadi biru" termasuk data…', ['Kualitatif', 'Kuantitatif', 'Numerik', 'Statistik'], 'Data kualitatif berupa pengamatan sifat, bukan angka.'),
      q('Hasil 4,0 × 2,25 ditulis dengan angka penting yang benar menjadi…', ['9,0', '9', '9,00', '9,000'], '4,0 punya 2 angka penting, jadi hasilnya ditulis dengan 2 angka penting.'),
      q('Tumpahan asam di meja paling aman dinetralkan dengan…', ['Serbuk NaHCO₃', 'NaOH pekat', 'Air panas', 'Alkohol'], 'Soda kue adalah basa lemah, sehingga aman dan tidak terlalu eksoterm.'),
      q('Pemanfaatan kimia untuk energi bersih misalnya…', ['Baterai dan sel surya', 'Pembakaran batu bara', 'Pembuangan limbah ke sungai', 'Penggunaan freon'], 'Ini mendukung SDGs poin energi bersih.'),
      q('Percobaan perlu diulang beberapa kali agar…', ['Hasilnya dapat dipercaya', 'Bahan cepat habis', 'Waktu lebih lama', 'Variabel berubah'], 'Pengulangan mengurangi pengaruh kesalahan acak.'),
      q('Simbol GHS berupa tabung gas berarti…', ['Gas bertekanan', 'Mudah terbakar', 'Beracun', 'Korosif'], 'Tabung gas bisa meledak jika dipanaskan.'),
    ],
  },
  materi: {
    sections: [
      { title: 'Massa jenis', text: [
        'Massa jenis (ρ) adalah massa per satuan volume: ρ = m / V, dengan satuan g/cm³ atau kg/m³.',
        'Massa jenis air 1 g/cm³. Zat yang massa jenisnya lebih kecil dari air akan mengapung (minyak 0,9 g/cm³), sedangkan yang lebih besar akan tenggelam (besi 7,9 g/cm³).',
      ] },
      { title: 'Kalor & perubahan wujud', text: [
        'Saat es dipanaskan, suhunya naik sampai 0 °C lalu tetap selama es mencair, meskipun pemanasan terus berlangsung. Kalor dipakai untuk memutus gaya antarpartikel (kalor lebur), bukan menaikkan suhu.',
        'Hal yang sama terjadi saat air mendidih pada 100 °C (kalor uap). Grafik suhu terhadap waktu karena itu berbentuk tangga.',
        'Perubahan yang menyerap kalor: mencair, menguap, menyublim. Perubahan yang melepas kalor: membeku, mengembun, mengkristal.',
      ] },
      { title: 'Komposisi campuran', text: [
        'Kadar zat dalam campuran dinyatakan dengan persen massa (% m/m), persen volume (% v/v), atau bagian per juta (bpj/ppm).',
        '% massa = (massa zat / massa campuran) × 100%. Contohnya alkohol 70% (v/v) berarti 70 mL alkohol dalam 100 mL campuran.',
        'bpj dipakai untuk kadar yang sangat kecil, misalnya logam berat dalam air minum: 1 bpj = 1 mg zat per 1 kg (≈ 1 L) air.',
      ] },
      contoh('Contoh soal 1: Massa jenis', 'Sebuah balok bermassa 54 g dan volumenya 20 cm³. Hitung massa jenisnya. Apakah balok ini mengapung di air?', [
        'ρ = m / V = 54 g / 20 cm³ = 2,7 g/cm³.',
        'Massa jenis air 1 g/cm³ < 2,7 g/cm³, jadi balok tenggelam.',
        'Nilai 2,7 g/cm³ cocok dengan aluminium.',
      ]),
      contoh('Contoh soal 2: Persen massa', 'Sebanyak 15 g garam dilarutkan dalam 135 g air. Berapa persen massa garam?', [
        'Massa larutan = 15 + 135 = 150 g.',
        '% massa garam = 15 / 150 × 100% = 10%.',
      ]),
      contoh('Contoh soal 3: bpj', 'Dalam 2 kg sampel air sungai terdapat 0,006 g raksa. Nyatakan kadarnya dalam bpj.', [
        '0,006 g = 6 mg.',
        'bpj = mg zat / kg sampel = 6 mg / 2 kg = 3 bpj.',
        'Batas raksa dalam air minum menurut WHO adalah 0,006 mg/L (0,006 bpj), jadi air ini sangat tercemar.',
      ]),
      rangkuman([
        'Materi memiliki massa dan volume. Wujudnya padat, cair, atau gas, ditentukan oleh jarak dan gerak partikel.',
        'Perubahan fisika tidak membentuk zat baru, sedangkan perubahan kimia membentuk zat baru.',
        'Massa jenis ρ = m/V menentukan zat mengapung atau tenggelam.',
        'Selama perubahan wujud, suhu tetap karena kalor dipakai untuk memutus gaya antarpartikel.',
        'Kadar campuran dinyatakan dalam % massa, % volume, atau bpj.',
      ]),
      glosarium([
        ['Massa jenis', 'massa per satuan volume suatu zat'],
        ['Kalor lebur', 'kalor yang diperlukan untuk mencairkan zat padat pada titik leburnya'],
        ['Campuran homogen', 'campuran yang komposisinya sama di setiap bagian'],
        ['Distilasi', 'pemisahan berdasarkan perbedaan titik didih'],
        ['bpj (ppm)', 'bagian per juta, satuan kadar zat yang sangat kecil'],
      ]),
    ],
    quiz: [
      q('Massa jenis benda bermassa 30 g dengan volume 12 cm³ adalah…', ['2,5 g/cm³', '0,4 g/cm³', '360 g/cm³', '42 g/cm³'], 'ρ = 30/12 = 2,5 g/cm³.'),
      q('Saat es mencair pada 0 °C, suhunya tetap karena kalor dipakai untuk…', ['Memutus gaya antarpartikel', 'Menaikkan suhu', 'Membentuk zat baru', 'Menguapkan air'], 'Kalor ini disebut kalor lebur.'),
      q('Perubahan wujud yang melepas kalor adalah…', ['Membeku', 'Mencair', 'Menguap', 'Menyublim'], 'Membeku, mengembun, dan mengkristal melepas kalor.'),
      q('Kadar 20 g gula dalam 80 g air adalah…', ['20%', '25%', '80%', '16%'], '20 / (20 + 80) × 100% = 20%.'),
      q('Alkohol 70% (v/v) berarti…', ['70 mL alkohol dalam 100 mL campuran', '70 g alkohol dalam 100 g air', '70 mL alkohol dalam 100 mL air', '70 mol alkohol'], 'Persen volume dihitung terhadap volume campuran.'),
      q('Minyak mengapung di atas air karena…', ['Massa jenisnya lebih kecil daripada air', 'Minyak lebih kental', 'Minyak bermuatan', 'Minyak lebih panas'], 'ρ minyak ±0,9 g/cm³.'),
      q('Satuan yang tepat untuk kadar logam berat dalam air minum adalah…', ['bpj (ppm)', 'persen', 'g/cm³', 'mol'], 'Kadarnya sangat kecil.'),
      q('Pemisahan campuran pasir dan garam yang paling tepat adalah…', ['Pelarutan, penyaringan, lalu penguapan', 'Distilasi langsung', 'Sublimasi', 'Kromatografi'], 'Garam larut dalam air, pasir tidak.'),
      q('Contoh perubahan fisika adalah…', ['Lilin meleleh', 'Lilin terbakar', 'Susu basi', 'Fotosintesis'], 'Lelehan lilin masih berupa lilin.'),
      q('Gas mengisi seluruh ruang karena partikelnya…', ['Bergerak bebas dan berjauhan', 'Rapat dan teratur', 'Diam', 'Saling terikat kuat'], 'Gaya tarik antarpartikel gas sangat lemah.'),
    ],
  },
  'atom-unsur': {
    sections: [
      { title: 'Massa atom relatif (Ar)', text: [
        'Massa atom sangat kecil, sehingga dibandingkan terhadap 1/12 massa atom C-12, yang disebut 1 satuan massa atom (sma).',
        'Ar suatu unsur adalah rata-rata massa isotop-isotopnya berdasarkan kelimpahan di alam: Ar = Σ (massa isotop × % kelimpahan) / 100.',
        'Itulah sebabnya Ar klorin 35,5 dan bukan bilangan bulat: ada ³⁵Cl (75%) dan ³⁷Cl (25%).',
      ] },
      { title: 'Nanoteknologi: dunia seukuran atom', text: [
        'Satu nanometer (nm) sama dengan 10⁻⁹ m, kira-kira selebar 5–10 atom. Material berukuran 1–100 nm disebut nanomaterial.',
        'Pada ukuran nano, sifat zat berubah. Emas nano berwarna merah, perak nano membunuh bakteri, dan TiO₂ nano dipakai pada tabir surya transparan.',
        'Contoh penerapan: grafena, fulerena, chip komputer, dan penghantaran obat ke sel kanker. Lihat juga bab Nanoteknologi.',
      ] },
      contoh('Contoh soal 1: Menghitung p, n, e', 'Tentukan jumlah proton, neutron, dan elektron pada ion ⁵⁶₂₆Fe³⁺.', [
        'Proton = nomor atom = 26.',
        'Neutron = A − Z = 56 − 26 = 30.',
        'Muatan 3+ berarti melepas 3 elektron, jadi elektron = 26 − 3 = 23.',
      ]),
      contoh('Contoh soal 2: Ar dari kelimpahan isotop', 'Klorin di alam terdiri dari 75% ³⁵Cl dan 25% ³⁷Cl. Hitung Ar klorin.', [
        'Ar = (35 × 75 + 37 × 25) / 100.',
        '= (2625 + 925) / 100 = 3550 / 100.',
        'Ar Cl = 35,5.',
      ]),
      contoh('Contoh soal 3: Menentukan kelimpahan', 'Tembaga punya isotop ⁶³Cu dan ⁶⁵Cu, dengan Ar Cu = 63,5. Berapa persen kelimpahan ⁶³Cu?', [
        'Misalkan kelimpahan ⁶³Cu = x %, maka ⁶⁵Cu = (100 − x) %.',
        '63,5 = (63x + 65(100 − x)) / 100, sehingga 6350 = 63x + 6500 − 65x.',
        '2x = 150, jadi x = 75. Kelimpahan ⁶³Cu = 75%.',
      ]),
      rangkuman([
        'Atom tersusun atas proton (+) dan neutron (0) di inti, serta elektron (−) di kulit.',
        'Nomor atom (Z) = jumlah proton, dan menentukan jenis unsur. Nomor massa (A) = proton + neutron.',
        'Isotop: Z sama, A beda. Isobar: A sama, Z beda. Isoton: jumlah neutron sama.',
        'Kation terbentuk saat atom melepas elektron, anion saat atom menerima elektron.',
        'Model atom berkembang: Dalton → Thomson → Rutherford → Bohr → mekanika kuantum.',
        'Ar adalah rata-rata massa isotop berdasarkan kelimpahannya.',
      ]),
      glosarium([
        ['Nomor atom', 'jumlah proton dalam inti atom'],
        ['Nomor massa', 'jumlah proton dan neutron dalam inti'],
        ['Isotop', 'atom-atom unsur yang sama dengan jumlah neutron berbeda'],
        ['Kation', 'ion bermuatan positif'],
        ['Anion', 'ion bermuatan negatif'],
        ['sma', 'satuan massa atom, 1/12 massa atom C-12'],
        ['Nanomaterial', 'material berukuran 1–100 nanometer'],
      ]),
    ],
    quiz: [
      q('Jumlah elektron ion ⁵⁶₂₆Fe³⁺ adalah…', ['23', '26', '29', '30'], '26 − 3 = 23.'),
      q('Ar klorin 35,5 karena…', ['Merupakan rata-rata isotop ³⁵Cl dan ³⁷Cl', 'Atom klorin terbelah', 'Klorin berupa molekul Cl₂', 'Ada setengah neutron'], 'Ar adalah rata-rata berbobot kelimpahan.'),
      q('Satu satuan massa atom didefinisikan sebagai…', ['1/12 massa atom C-12', 'Massa satu proton', 'Massa atom H', '1/16 massa atom O'], 'Standar internasional sejak 1961.'),
      q('Atom ³⁹₁₉K memiliki neutron sebanyak…', ['20', '19', '39', '58'], '39 − 19 = 20.'),
      q('Ion X²⁻ memiliki 18 elektron. Nomor atom X adalah…', ['16', '18', '20', '14'], 'Menerima 2 elektron: Z = 18 − 2 = 16 (belerang).'),
      q('Partikel yang massanya paling kecil adalah…', ['Elektron', 'Proton', 'Neutron', 'Inti He'], 'Massanya ±1/1836 massa proton.'),
      q('Satu nanometer sama dengan…', ['10⁻⁹ m', '10⁻⁶ m', '10⁻³ m', '10⁻¹² m'], 'Nano berarti sepermiliar.'),
      q('Elektron ditemukan melalui percobaan…', ['Tabung sinar katode', 'Hamburan partikel alfa', 'Spektrum hidrogen', 'Tetes minyak saja'], 'Thomson, 1897.'),
    ],
  },
  'konfigurasi-elektron': {
    sections: [
      { title: 'Diagram orbital', text: [
        'Setiap orbital digambar sebagai kotak, dan elektron sebagai panah ↑ (spin +½) atau ↓ (spin −½).',
        'Contoh ₇N: 1s² 2s² 2p³, digambar [↑↓] [↑↓] [↑][↑][↑]. Ketiga elektron 2p tidak berpasangan (aturan Hund).',
        'Jumlah elektron tidak berpasangan menentukan sifat magnet. Atom atau ion dengan elektron tak berpasangan bersifat paramagnetik (tertarik magnet).',
      ] },
      { title: 'Konfigurasi ion', text: [
        'Untuk anion, tambahkan elektron ke subkulit berikutnya: ₁₇Cl⁻ = [Ne] 3s² 3p⁶.',
        'Untuk kation logam transisi, elektron dilepas dari kulit terluar (n terbesar) lebih dulu, yaitu 4s sebelum 3d: ₂₆Fe²⁺ = [Ar] 3d⁶, bukan [Ar] 3d⁴ 4s².',
      ] },
      { title: 'Menentukan letak unsur dari konfigurasi', text: [
        'Periode = nilai n terbesar.',
        'Blok s (ns¹–²): golongan IA–IIA. Blok p (ns² np¹–⁶): golongan IIIA–VIIIA, dengan nomor golongan = 2 + jumlah elektron p.',
        'Blok d ((n−1)d¹–¹⁰ ns²): golongan IIIB–IIB. Contoh: ₂₆Fe [Ar] 3d⁶ 4s² → periode 4, golongan VIIIB (golongan 8 IUPAC).',
      ] },
      contoh('Contoh soal 1: Konfigurasi & elektron tak berpasangan', 'Tuliskan konfigurasi elektron ₁₆S dan tentukan jumlah elektron tak berpasangannya.', [
        '16 elektron: 1s² 2s² 2p⁶ 3s² 3p⁴, atau [Ne] 3s² 3p⁴.',
        'Diagram 3p⁴: [↑↓][↑][↑] menurut aturan Hund.',
        'Jadi ada 2 elektron tak berpasangan.',
      ]),
      contoh('Contoh soal 2: Bilangan kuantum elektron terakhir', 'Tentukan empat bilangan kuantum elektron terakhir atom ₁₇Cl.', [
        'Konfigurasi: [Ne] 3s² 3p⁵. Elektron terakhir masuk 3p, jadi n = 3 dan l = 1.',
        'Diagram 3p⁵: [↑↓][↑↓][↑]. Orbital p diberi nilai m = −1, 0, +1, dan elektron ke-5 masuk orbital m = 0 sebagai elektron kedua (↓).',
        'Jadi n = 3, l = 1, m = 0, s = −½.',
      ]),
      contoh('Contoh soal 3: Letak unsur', 'Unsur X memiliki konfigurasi [Ar] 3d¹⁰ 4s² 4p⁵. Tentukan periode dan golongannya.', [
        'n terbesar = 4, jadi periode 4.',
        'Elektron terakhir di subkulit p (blok p), dengan elektron valensi 4s² 4p⁵ = 7.',
        'Jadi golongan VIIA (halogen). Unsur ini adalah brom (Z = 35).',
      ]),
      rangkuman([
        'Elektron mengisi orbital mengikuti asas Aufbau, larangan Pauli, dan aturan Hund.',
        'Empat bilangan kuantum: n (kulit), l (subkulit), m (orbital), dan s (spin).',
        'Kapasitas subkulit: s = 2, p = 6, d = 10, f = 14.',
        'Cr dan Cu adalah pengecualian karena d⁵ dan d¹⁰ lebih stabil.',
        'Kation logam transisi melepas elektron 4s lebih dulu daripada 3d.',
        'Konfigurasi menentukan periode (n terbesar) dan golongan (elektron valensi).',
      ]),
      glosarium([
        ['Orbital', 'daerah dengan peluang terbesar menemukan elektron'],
        ['Asas Aufbau', 'elektron mengisi orbital dari energi terendah'],
        ['Larangan Pauli', 'tidak ada dua elektron dengan keempat bilangan kuantum yang sama'],
        ['Aturan Hund', 'orbital setingkat diisi satu per satu dengan spin searah'],
        ['Elektron valensi', 'elektron di kulit terluar yang berperan dalam reaksi'],
        ['Paramagnetik', 'tertarik medan magnet karena ada elektron tak berpasangan'],
      ]),
    ],
    quiz: [
      q('Konfigurasi elektron ion ₂₆Fe²⁺ adalah…', ['[Ar] 3d⁶', '[Ar] 3d⁴ 4s²', '[Ar] 3d⁵ 4s¹', '[Ar] 4s² 3d⁴'], 'Elektron 4s dilepas lebih dulu.'),
      q('Jumlah elektron tak berpasangan pada ₇N adalah…', ['3', '1', '2', '5'], '2p³: [↑][↑][↑].'),
      q('Konfigurasi [Ar] 3d¹⁰ 4s² 4p⁵ menunjukkan unsur golongan…', ['VIIA periode 4', 'VIIB periode 4', 'VA periode 3', 'IIB periode 4'], 'Elektron valensi 7 di blok p.'),
      q('Bilangan kuantum yang menyatakan arah putaran elektron adalah…', ['Spin (s)', 'Utama (n)', 'Azimut (l)', 'Magnetik (m)'], 'Nilainya +½ atau −½.'),
      q('Elektron dengan n = 3 dan l = 2 berada di subkulit…', ['3d', '3p', '2d', '3s'], 'l = 2 berarti d.'),
      q('Jumlah maksimum elektron pada kulit n = 3 adalah…', ['18', '8', '32', '9'], '2n² = 18.'),
      q('Konfigurasi ₁₉K adalah…', ['[Ar] 4s¹', '[Ar] 3d¹', '[Ne] 3s¹', '[Ar] 4p¹'], '4s terisi sebelum 3d.'),
      q('Ion yang isoelektronik dengan gas Ne adalah…', ['Na⁺', 'K⁺', 'Cl⁻', 'Ca²⁺'], 'Na⁺ punya 10 elektron, sama dengan Ne.'),
      q('Atom ₂₄Cr memiliki elektron tak berpasangan sebanyak…', ['6', '4', '5', '2'], '[Ar] 3d⁵ 4s¹: 5 + 1 = 6.'),
      q('Subkulit yang terisi setelah 4s adalah…', ['3d', '4p', '4d', '5s'], 'Urutan Aufbau: 4s → 3d → 4p.'),
    ],
  },
}
