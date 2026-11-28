// Where each chapter sits in other curricula, so teachers abroad can map it.
// igcse = Cambridge IGCSE Chemistry 0620 syllabus topic numbers; 'A' = beyond IGCSE (A Level content).
// ngss = Next Generation Science Standards, high-school physical science performance expectations.
export type Curriculum = { igcse: (number | 'A')[]; ngss: string[] }

export const CURRICULUM: Record<string, Curriculum> = {
  'hakikat-kimia': { igcse: [12], ngss: [] },
  materi: { igcse: [1, 12], ngss: ['HS-PS1-3'] },
  'atom-unsur': { igcse: [2], ngss: ['HS-PS1-1'] },
  'konfigurasi-elektron': { igcse: [2], ngss: ['HS-PS1-1'] },
  'sistem-periodik': { igcse: [8], ngss: ['HS-PS1-1', 'HS-PS1-2'] },
  'ikatan-kimia': { igcse: [2], ngss: ['HS-PS1-1', 'HS-PS1-3'] },
  'bentuk-molekul': { igcse: [2, 'A'], ngss: ['HS-PS1-3'] },
  'gaya-antarmolekul': { igcse: [1, 2], ngss: ['HS-PS1-3'] },
  'tata-nama': { igcse: [3], ngss: ['HS-PS1-2', 'HS-PS1-7'] },
  'hukum-dasar': { igcse: [3], ngss: ['HS-PS1-7'] },
  stoikiometri: { igcse: [3], ngss: ['HS-PS1-7'] },
  elektrolit: { igcse: [4], ngss: ['HS-PS1-3'] },
  redoks: { igcse: [6], ngss: ['HS-PS1-2'] },
  termokimia: { igcse: [5], ngss: ['HS-PS1-4'] },
  'laju-reaksi': { igcse: [6], ngss: ['HS-PS1-5'] },
  kesetimbangan: { igcse: [6], ngss: ['HS-PS1-6'] },
  'asam-basa': { igcse: [7], ngss: ['HS-PS1-2'] },
  'penyangga-hidrolisis': { igcse: ['A'], ngss: [] },
  'kelarutan-ksp': { igcse: [7, 'A'], ngss: [] },
  koloid: { igcse: ['A'], ngss: [] },
  koligatif: { igcse: ['A'], ngss: [] },
  elektrokimia: { igcse: [4], ngss: [] },
  'kimia-unsur': { igcse: [8, 9], ngss: ['HS-PS1-1'] },
  organik: { igcse: [11], ngss: [] },
  makromolekul: { igcse: [11], ngss: [] },
  'kimia-inti': { igcse: ['A'], ngss: ['HS-PS1-8'] },
  'kimia-hijau': { igcse: [10], ngss: [] },
  'kimia-lingkungan': { igcse: [10], ngss: [] },
  nanoteknologi: { igcse: [], ngss: [] },
}

export const IGCSE_TOPICS: Record<number, string> = {
  1: 'States of matter', 2: 'Atoms, elements and compounds', 3: 'Stoichiometry', 4: 'Electrochemistry',
  5: 'Chemical energetics', 6: 'Chemical reactions', 7: 'Acids, bases and salts', 8: 'The Periodic Table',
  9: 'Metals', 10: 'Chemistry of the environment', 11: 'Organic chemistry', 12: 'Experimental techniques and chemical analysis',
}

export const fase = (kelas: number) => (kelas === 10 ? 'Fase E' : 'Fase F')
