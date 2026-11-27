export type Look = {
  hair: 'wild' | 'neat' | 'bald' | 'long' | 'bun' | 'curly'
  hairColor: string
  skin: string
  beard?: 'full' | 'long'
  mustache?: boolean
  glasses?: boolean
  shirt: string
  coat?: string // lab coat colour, default white
}

export type Scientist = { id: string; name: string; years: string; look: Look; fact: string }

const SKIN = '#f6c9a0'
const WHITE = '#f4f4f7'
const GREY = '#b9bcc6'
const BROWN = '#6b4a2f'
const DARK = '#3a2c25'

export const scientists: Record<string, Scientist> = {
  prof: {
    id: 'prof',
    name: 'Prof. Atom',
    years: 'Asisten lab kamu',
    look: { hair: 'wild', hairColor: WHITE, skin: SKIN, mustache: true, glasses: true, shirt: '#7b5cff' },
    fact: 'Aku akan menemanimu bereksperimen. Salah itu boleh, di sini tidak ada yang benar-benar meledak!',
  },
  democritus: {
    id: 'democritus', name: 'Demokritus', years: '± 460–370 SM',
    look: { hair: 'curly', hairColor: GREY, skin: '#e9b48a', beard: 'full', shirt: '#e0c48a', coat: '#efe2c0' },
    fact: 'Filsuf Yunani yang pertama menyebut partikel tak terbagi sebagai "atomos".',
  },
  lavoisier: {
    id: 'lavoisier', name: 'Antoine Lavoisier', years: '1743–1794',
    look: { hair: 'long', hairColor: WHITE, skin: SKIN, shirt: '#3a5bd9', coat: '#2a3f9e' },
    fact: 'Merumuskan hukum kekekalan massa dan memberi nama oksigen serta hidrogen.',
  },
  dalton: {
    id: 'dalton', name: 'John Dalton', years: '1766–1844',
    look: { hair: 'neat', hairColor: WHITE, skin: SKIN, shirt: '#2f2f3a', coat: '#4b4b5c' },
    fact: 'Membayangkan atom sebagai bola pejal. Ia juga buta warna, dan kondisi itu dulu disebut "daltonisme".',
  },
  avogadro: {
    id: 'avogadro', name: 'Amedeo Avogadro', years: '1776–1856',
    look: { hair: 'curly', hairColor: DARK, skin: SKIN, shirt: '#8a2be2', coat: '#5c2a91' },
    fact: 'Hipotesisnya: gas bervolume sama (suhu & tekanan sama) memiliki jumlah molekul sama.',
  },
  volta: {
    id: 'volta', name: 'Alessandro Volta', years: '1745–1827',
    look: { hair: 'curly', hairColor: GREY, skin: SKIN, shirt: '#c0392b', coat: '#7a2318' },
    fact: 'Membuat baterai pertama (tumpukan volta). Satuan "volt" diambil dari namanya.',
  },
  faraday: {
    id: 'faraday', name: 'Michael Faraday', years: '1791–1867',
    look: { hair: 'curly', hairColor: BROWN, skin: SKIN, shirt: '#1f7a5c' },
    fact: 'Menemukan hukum elektrolisis dan memperkenalkan istilah anode, katode, dan ion.',
  },
  hess: {
    id: 'hess', name: 'Germain Hess', years: '1802–1850',
    look: { hair: 'neat', hairColor: BROWN, skin: SKIN, mustache: true, shirt: '#d35400' },
    fact: 'Hukum Hess: perubahan entalpi reaksi tidak bergantung pada jalannya reaksi.',
  },
  wohler: {
    id: 'wohler', name: 'Friedrich Wöhler', years: '1800–1882',
    look: { hair: 'neat', hairColor: GREY, skin: SKIN, shirt: '#16a085' },
    fact: 'Membuat urea dari zat anorganik (1828), membuka jalan bagi kimia organik modern.',
  },
  tyndall: {
    id: 'tyndall', name: 'John Tyndall', years: '1820–1893',
    look: { hair: 'neat', hairColor: GREY, skin: SKIN, beard: 'full', shirt: '#2c3e50' },
    fact: 'Menjelaskan kenapa berkas cahaya terlihat di koloid. Fenomenanya disebut efek Tyndall.',
  },
  kekule: {
    id: 'kekule', name: 'August Kekulé', years: '1829–1896',
    look: { hair: 'neat', hairColor: DARK, skin: SKIN, beard: 'full', shirt: '#9b59b6' },
    fact: 'Mengusulkan struktur cincin benzena. Konon idenya datang dari mimpi ular menggigit ekornya.',
  },
  mendeleev: {
    id: 'mendeleev', name: 'Dmitri Mendeleev', years: '1834–1907',
    look: { hair: 'wild', hairColor: GREY, skin: SKIN, beard: 'long', shirt: '#34495e', coat: '#5d6d7e' },
    fact: 'Menyusun tabel periodik (1869) dan berani mengosongkan tempat untuk unsur yang belum ditemukan.',
  },
  lechatelier: {
    id: 'lechatelier', name: 'Henri Le Chatelier', years: '1850–1936',
    look: { hair: 'bald', hairColor: GREY, skin: SKIN, beard: 'full', glasses: true, shirt: '#2980b9' },
    fact: 'Asasnya: sistem setimbang yang diganggu akan bergeser untuk mengurangi gangguan itu.',
  },
  vanthoff: {
    id: 'vanthoff', name: "Jacobus van 't Hoff", years: '1852–1911',
    look: { hair: 'neat', hairColor: BROWN, skin: SKIN, mustache: true, shirt: '#27ae60' },
    fact: 'Peraih Nobel Kimia pertama (1901) untuk kajian laju reaksi dan tekanan osmotik.',
  },
  becquerel: {
    id: 'becquerel', name: 'Henri Becquerel', years: '1852–1908',
    look: { hair: 'neat', hairColor: DARK, skin: SKIN, beard: 'full', shirt: '#8e44ad' },
    fact: 'Menemukan radioaktivitas secara tak sengaja dari garam uranium yang menghitamkan pelat foto.',
  },
  thomson: {
    id: 'thomson', name: 'J. J. Thomson', years: '1856–1940',
    look: { hair: 'neat', hairColor: DARK, skin: SKIN, mustache: true, glasses: true, shirt: '#e67e22' },
    fact: 'Menemukan elektron (1897) lewat tabung sinar katode, lalu mengusulkan model "roti kismis".',
  },
  arrhenius: {
    id: 'arrhenius', name: 'Svante Arrhenius', years: '1859–1927',
    look: { hair: 'neat', hairColor: '#d9b46a', skin: SKIN, mustache: true, shirt: '#c0392b' },
    fact: 'Asam menghasilkan H⁺ dan basa menghasilkan OH⁻ di dalam air. Itulah teori asam-basa Arrhenius.',
  },
  curie: {
    id: 'curie', name: 'Marie Curie', years: '1867–1934',
    look: { hair: 'bun', hairColor: BROWN, skin: SKIN, shirt: '#2c3e50', coat: '#3d4f63' },
    fact: 'Satu-satunya orang yang meraih Nobel di dua bidang sains berbeda (Fisika & Kimia). Penemu polonium dan radium.',
  },
  rutherford: {
    id: 'rutherford', name: 'Ernest Rutherford', years: '1871–1937',
    look: { hair: 'bald', hairColor: GREY, skin: SKIN, mustache: true, shirt: '#16a085' },
    fact: 'Menembakkan partikel alfa ke lempeng emas tipis dan menemukan inti atom (1911).',
  },
  lewis: {
    id: 'lewis', name: 'Gilbert N. Lewis', years: '1875–1946',
    look: { hair: 'neat', hairColor: DARK, skin: SKIN, glasses: true, shirt: '#2471a3' },
    fact: 'Mencetuskan ikatan kovalen sebagai pasangan elektron bersama dan struktur titik Lewis.',
  },
  bohr: {
    id: 'bohr', name: 'Niels Bohr', years: '1885–1962',
    look: { hair: 'neat', hairColor: BROWN, skin: SKIN, shirt: '#f39c12' },
    fact: 'Elektron mengorbit inti pada kulit berenergi tertentu. Model ini menjelaskan spektrum hidrogen.',
  },
  schrodinger: {
    id: 'schrodinger', name: 'Erwin Schrödinger', years: '1887–1961',
    look: { hair: 'neat', hairColor: DARK, skin: SKIN, glasses: true, shirt: '#1abc9c' },
    fact: 'Persamaan gelombangnya melahirkan model atom mekanika kuantum dengan orbital.',
  },
}
