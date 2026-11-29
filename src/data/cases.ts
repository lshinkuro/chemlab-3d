// "Detektif Kimia": mysteries solved by choosing which tests to run on which samples.
// Every sample has a result for every test; `budget` caps how many tests may be run, `par` is the fewest a careful detective needs.

export type Result = { text: string; color?: string; solid?: string; gas?: boolean }
export type Case = {
  id: string
  emoji: string
  title: string
  place: string
  level: 1 | 2 | 3
  story: string[]
  samples: { id: string; name: string; color: string }[]
  tests: { id: string; name: string; icon: string; note?: string }[]
  results: Record<string, Record<string, Result>> // results[sample][test]
  budget: number
  par: number
  question: string
  options: string[]
  answer: number
  hint: string
  explanation: string[]
  ce?: string
  lesson: string
}

export const CASES: Case[] = [
  {
    id: 'tahu',
    emoji: '🧈',
    title: 'Tahu yang Terlalu Awet',
    place: 'Pasar Kebon Sayur',
    level: 1,
    story: [
      'Bu Sari, pelanggan setia pasar, curiga. Salah satu pedagang menjual tahu yang tetap segar berhari-hari tanpa kulkas, bahkan lalat pun tidak mau hinggap.',
      'Kamu membawa pulang tahu dari tiga pedagang. Tugasmu: buktikan tahu mana yang diawetkan dengan formalin, zat yang dilarang untuk makanan.',
    ],
    samples: [
      { id: 'a', name: 'Tahu Pak Joko', color: '#fff9db' },
      { id: 'b', name: 'Tahu Bu Ani', color: '#fff9db' },
      { id: 'c', name: 'Tahu kuning pabrik', color: '#ffe066' },
    ],
    tests: [
      { id: 'amati', name: 'Amati & tekan', icon: '👀' },
      { id: 'kmno4', name: 'Tetes KMnO₄', icon: '🟣', note: 'Ungu memudar jika ada zat pereduksi seperti aldehid.' },
      { id: 'schiff', name: 'Pereaksi Schiff (test kit formalin)', icon: '🧪', note: 'Khusus aldehid: berubah ungu-merah muda.' },
    ],
    results: {
      a: {
        amati: { text: 'Lembut, mudah hancur, mulai berbau asam setelah 2 hari di suhu ruang.' },
        kmno4: { text: 'Warna ungu tetap.', color: '#9c36b5' },
        schiff: { text: 'Tidak berwarna: negatif.', color: '#f8f9fa' },
      },
      b: {
        amati: { text: 'Sangat kenyal dan padat, tidak dihinggapi lalat, masih segar setelah 4 hari tanpa kulkas.' },
        kmno4: { text: 'Ungu cepat memudar menjadi hampir tak berwarna!', color: '#f3d9fa' },
        schiff: { text: 'Berubah ungu-merah muda: positif aldehid!', color: '#e64980' },
      },
      c: {
        amati: { text: 'Agak padat, kuning karena kunyit. Kunyit adalah pengawet alami, awet sekitar 2 hari.' },
        kmno4: { text: 'Warna ungu tetap.', color: '#9c36b5' },
        schiff: { text: 'Tidak berwarna: negatif.', color: '#f8f9fa' },
      },
    },
    budget: 6,
    par: 3,
    question: 'Tahu mana yang mengandung formalin?',
    options: ['Tahu Bu Ani', 'Tahu Pak Joko', 'Tahu kuning pabrik', 'Ketiganya aman'],
    answer: 0,
    hint: 'Pengamatan fisik hanya petunjuk awal. Uji yang khusus untuk aldehid memberi bukti paling kuat.',
    explanation: [
      'Formalin adalah larutan formaldehida (HCHO), sebuah aldehid. Pereaksi Schiff berubah ungu-merah muda hanya jika ada aldehid, jadi ini bukti terkuat.',
      'Formaldehida membuat ikatan silang antar protein, sehingga tahu menjadi kenyal dan bakteri tidak bisa tumbuh. Zat ini beracun dan bisa memicu kanker, sehingga dilarang untuk makanan oleh BPOM.',
      'Tahu kuning tidak bersalah: warnanya dari kunyit, pengawet alami yang aman.',
    ],
    ce: 'HCHO',
    lesson: 'organik',
  },
  {
    id: 'madu',
    emoji: '🍯',
    title: 'Madu Asli atau Oplosan?',
    place: 'Toko oleh-oleh',
    level: 1,
    story: [
      'Kakek ingin membeli madu untuk kesehatan. Ada tiga pilihan, semuanya mengaku "100% murni", tetapi harganya jauh berbeda.',
      'Madu asli kaya gula pereduksi (glukosa dan fruktosa) dan sangat kental. Oplosan biasanya dicampur sirup gula pasir, air, atau tepung. Temukan madu yang benar-benar asli.',
    ],
    samples: [
      { id: 'm1', name: 'Madu hutan Pak Udin', color: '#e8590c' },
      { id: 'm2', name: 'Madu "murni" online', color: '#f59f00' },
      { id: 'm3', name: 'Madu kemasan murah', color: '#fcc419' },
    ],
    tests: [
      { id: 'iodin', name: 'Tetes iodin', icon: '🟤', note: 'Biru kehitaman jika ada amilum (pati/tepung).' },
      { id: 'fehling', name: 'Uji Fehling (dipanaskan)', icon: '🔥', note: 'Endapan merah bata jika ada gula pereduksi.' },
      { id: 'rapat', name: 'Ukur massa jenis', icon: '⚖️', note: 'Madu asli sekitar 1,4 g/mL.' },
    ],
    results: {
      m1: {
        iodin: { text: 'Tetap cokelat (warna iodin): tidak ada pati.', color: '#c2410c' },
        fehling: { text: 'Endapan merah bata yang banyak: kaya glukosa dan fruktosa.', color: '#4dabf7', solid: '#c0392b' },
        rapat: { text: '1,42 g/mL: normal untuk madu.' },
      },
      m2: {
        iodin: { text: 'Berubah biru kehitaman! Ada pati (tepung) di dalamnya.', color: '#1c1c3c' },
        fehling: { text: 'Endapan merah bata sedang.', color: '#4dabf7', solid: '#d9480f' },
        rapat: { text: '1,38 g/mL: sedikit di bawah normal.' },
      },
      m3: {
        iodin: { text: 'Tetap cokelat: tidak ada pati.', color: '#c2410c' },
        fehling: { text: 'Tetap biru, hampir tanpa endapan: gulanya kebanyakan bukan gula pereduksi.', color: '#4dabf7' },
        rapat: { text: '1,25 g/mL: terlalu encer, kemungkinan ditambah air.' },
      },
    },
    budget: 6,
    par: 4,
    question: 'Madu mana yang asli?',
    options: ['Madu hutan Pak Udin', 'Madu "murni" online', 'Madu kemasan murah', 'Tidak ada yang asli'],
    answer: 0,
    hint: 'Madu asli harus lolos semua uji: tanpa pati, kaya gula pereduksi, dan kental.',
    explanation: [
      'Madu online dicampur tepung: amilum membentuk kompleks biru kehitaman dengan iodin.',
      'Madu murah dicampur sirup gula pasir dan air. Gula pasir (sukrosa) bukan gula pereduksi, jadi uji Fehling hampir negatif, dan massa jenisnya terlalu rendah.',
      'Madu hutan lolos semua uji: tanpa pati, endapan Cu₂O merah bata yang banyak, dan massa jenis normal.',
    ],
    ce: 'C6H12O6 + 2Cu^2+ -> Cu2O + produk',
    lesson: 'makromolekul',
  },
  {
    id: 'sungai',
    emoji: '🐟',
    title: 'Ikan Mati di Kali Bening',
    place: 'Desa Sukamaju',
    level: 2,
    story: [
      'Pagi ini warga menemukan ratusan ikan mati mengapung di Kali Bening. Ada tiga dugaan: air dari hutan di hulu, saluran pembuangan pabrik tekstil, atau saluran dari sawah yang baru dipupuk.',
      'Kepala desa meminta bantuanmu. Ambil sampel dari ketiga saluran dan temukan penyebab utamanya.',
    ],
    samples: [
      { id: 'hulu', name: 'Air hulu (hutan)', color: '#d0ebff' },
      { id: 'pabrik', name: 'Saluran pabrik tekstil', color: '#9775fa' },
      { id: 'sawah', name: 'Saluran sawah', color: '#c0eb75' },
    ],
    tests: [
      { id: 'ph', name: 'Indikator universal (pH)', icon: '🌈' },
      { id: 'na2s', name: 'Tetes Na₂S (uji logam berat)', icon: '⚫', note: 'Endapan hitam jika ada ion logam berat seperti Pb²⁺ atau Hg²⁺.' },
      { id: 'fosfat', name: 'Uji fosfat (amonium molibdat)', icon: '🟡' },
      { id: 'do', name: 'Ukur oksigen terlarut (DO)', icon: '🫧', note: 'Ikan butuh minimal sekitar 4 mg/L.' },
    ],
    results: {
      hulu: {
        ph: { text: 'pH 7: netral.', color: '#51cf66' },
        na2s: { text: 'Tidak ada endapan.', color: '#e7f5ff' },
        fosfat: { text: 'Negatif.', color: '#e7f5ff' },
        do: { text: '8 mg/L: sehat.' },
      },
      pabrik: {
        ph: { text: 'pH 3: sangat asam!', color: '#fa5252' },
        na2s: { text: 'Endapan hitam! Ada ion logam berat (misalnya Pb²⁺ menjadi PbS).', color: '#9775fa', solid: '#212529' },
        fosfat: { text: 'Negatif.', color: '#9775fa' },
        do: { text: '2 mg/L: ikan tidak bisa bernapas.' },
      },
      sawah: {
        ph: { text: 'pH 7,5: netral.', color: '#69db7c' },
        na2s: { text: 'Tidak ada endapan.', color: '#c0eb75' },
        fosfat: { text: 'Kuning pekat: fosfat tinggi dari pupuk.', color: '#fcc419' },
        do: { text: '5 mg/L: agak rendah karena alga tumbuh subur.' },
      },
    },
    budget: 7,
    par: 4,
    question: 'Apa penyebab utama ikan mati mendadak?',
    options: ['Limbah pabrik: asam dan logam berat', 'Pupuk dari sawah', 'Air dari hutan di hulu', 'Air sungai terlalu dingin'],
    answer: 0,
    hint: 'Cari saluran yang airnya paling mematikan sekarang juga, bukan yang berbahaya dalam jangka panjang.',
    explanation: [
      'Limbah pabrik sangat asam (pH 3), mengandung logam berat (endapan hitam sulfida), dan oksigen terlarutnya hanya 2 mg/L. Kombinasi ini mematikan ikan dalam hitungan jam.',
      'Pupuk dari sawah juga masalah: fosfat menyuburkan alga (eutrofikasi) dan pelan-pelan menurunkan oksigen. Tetapi oksigennya masih 5 mg/L, jadi bukan penyebab kematian mendadak.',
      'Limbah seperti ini harus dinetralkan dengan kapur dan logam beratnya diendapkan sebelum dibuang ke sungai.',
    ],
    ce: 'Pb^2+ + S^2- -> PbS v',
    lesson: 'kimia-lingkungan',
  },
  {
    id: 'kamar-mandi',
    emoji: '🚽',
    title: 'Pingsan di Kamar Mandi',
    place: 'Rumah Pak RT',
    level: 2,
    story: [
      'Pak RT batuk-batuk dan hampir pingsan saat menyikat kamar mandi yang tertutup. Ia ingat mencampur dua cairan pembersih supaya "lebih ampuh", tetapi label ketiga botolnya sudah hilang.',
      'Uji ketiga botol dengan aman (jangan dicium langsung!) dan tentukan dua cairan mana yang dicampur sehingga keluar gas beracun.',
    ],
    samples: [
      { id: 'a', name: 'Botol A', color: '#f1f3f5' },
      { id: 'b', name: 'Botol B', color: '#ffc9c9' },
      { id: 'c', name: 'Botol C', color: '#d3f9d8' },
    ],
    tests: [
      { id: 'ph', name: 'Indikator universal (pH)', icon: '🌈' },
      { id: 'ki', name: 'Kertas KI-amilum (uji oksidator)', icon: '📄', note: 'Biru kehitaman jika ada oksidator kuat.' },
      { id: 'agno3', name: 'Tetes AgNO₃ (uji ion klorida)', icon: '⚪', note: 'Endapan putih AgCl jika ada Cl⁻.' },
    ],
    results: {
      a: {
        ph: { text: 'pH 12: basa kuat.', color: '#7048e8' },
        ki: { text: 'Biru kehitaman: oksidator kuat (hipoklorit, pemutih)!', color: '#364fc7' },
        agno3: { text: 'Endapan putih sedikit.', color: '#f1f3f5', solid: '#ffffff' },
      },
      b: {
        ph: { text: 'pH 1: asam kuat.', color: '#e03131' },
        ki: { text: 'Tidak berubah.', color: '#ffc9c9' },
        agno3: { text: 'Endapan putih banyak: ion Cl⁻ dari asam klorida.', color: '#ffc9c9', solid: '#ffffff' },
      },
      c: {
        ph: { text: 'pH 7: netral (pewangi lantai).', color: '#51cf66' },
        ki: { text: 'Tidak berubah.', color: '#d3f9d8' },
        agno3: { text: 'Tetap jernih.', color: '#d3f9d8' },
      },
    },
    budget: 6,
    par: 4,
    question: 'Dua botol mana yang dicampur Pak RT?',
    options: ['A dan B: pemutih + pembersih toilet asam', 'A dan C', 'B dan C', 'Hanya botol B'],
    answer: 0,
    hint: 'Gas beracun keluar saat oksidator bertemu asam kuat. Cari botol mana yang oksidator dan mana yang asam.',
    explanation: [
      'Botol A adalah pemutih (NaOCl): basa kuat dan oksidator. Botol B adalah pembersih toilet berbahan HCl: asam kuat dengan banyak Cl⁻.',
      'Jika dicampur, hipoklorit mengoksidasi klorida menjadi gas klorin (Cl₂) yang merusak paru-paru. Inilah yang terhirup Pak RT.',
      'Jangan pernah mencampur pembersih. Pakai satu per satu, bilas, dan buka ventilasi.',
    ],
    ce: 'NaOCl + 2HCl -> NaCl + H2O + Cl2 ^',
    lesson: 'redoks',
  },
  {
    id: 'emas',
    emoji: '💍',
    title: 'Emas dari Pedagang Keliling',
    place: 'Rumah Bu Rina',
    level: 3,
    story: [
      'Bu Rina membeli gelang, cincin, dan kalung "emas 24 karat" dari pedagang keliling dengan harga miring. Ketiganya sama-sama kuning mengilap.',
      'Bawa ke lab toko emas dan buktikan mana yang asli. Ingat: emas adalah logam mulia yang sangat berat dan hampir tidak bereaksi.',
    ],
    samples: [
      { id: 'gelang', name: 'Gelang', color: '#fcc419' },
      { id: 'cincin', name: 'Cincin', color: '#fab005' },
      { id: 'kalung', name: 'Kalung', color: '#ffd43b' },
    ],
    tests: [
      { id: 'rapat', name: 'Ukur massa jenis', icon: '⚖️', note: 'Emas murni 19,3 g/cm³.' },
      { id: 'magnet', name: 'Dekatkan magnet', icon: '🧲' },
      { id: 'hno3', name: 'Gores lalu tetes HNO₃ pekat', icon: '💧', note: 'Hanya dilakukan di lab: asam nitrat sangat korosif.' },
    ],
    results: {
      gelang: {
        rapat: { text: '19,3 g/cm³: sama dengan emas murni.' },
        magnet: { text: 'Tidak tertarik.' },
        hno3: { text: 'Tidak bereaksi sama sekali.', color: '#f8f9fa' },
      },
      cincin: {
        rapat: { text: '8,5 g/cm³: seperti kuningan (tembaga + seng).' },
        magnet: { text: 'Tidak tertarik.' },
        hno3: { text: 'Berbuih dan larutan menjadi hijau kebiruan: tembaga bereaksi!', color: '#20c997', gas: true },
      },
      kalung: {
        rapat: { text: '7,9 g/cm³: seperti besi atau baja.' },
        magnet: { text: 'Tertarik kuat: intinya besi yang dilapisi emas tipis!' },
        hno3: { text: 'Berbuih kecokelatan di bekas goresan.', color: '#a0522d', gas: true },
      },
    },
    budget: 5,
    par: 3,
    question: 'Perhiasan mana yang emas asli?',
    options: ['Gelang', 'Cincin', 'Kalung', 'Ketiganya palsu'],
    answer: 0,
    hint: 'Massa jenis adalah sidik jari logam. Emas jauh lebih berat daripada logam murah lain.',
    explanation: [
      'Gelang asli: massa jenisnya 19,3 g/cm³ dan tidak bereaksi dengan asam nitrat. Emas hanya larut dalam air raja (campuran HNO₃ dan HCl).',
      'Cincin terbuat dari kuningan. Tembaga di dalamnya dioksidasi asam nitrat menjadi Cu²⁺ yang hijau kebiruan, disertai gas NO₂ cokelat.',
      'Kalung adalah besi berlapis emas tipis: tertarik magnet dan massa jenisnya hanya 7,9 g/cm³.',
    ],
    ce: 'Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 ^ + 2H2O',
    lesson: 'kimia-unsur',
  },
]

// Fewer tests and no wrong accusations earn more stars.
export const starsFor = (c: Case, used: number, wrong: number) => (wrong ? 1 : used <= c.par ? 3 : 2)
