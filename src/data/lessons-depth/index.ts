import type { Lesson, Question, Section } from '../lessons'
import { KELAS_10_A } from './kelas10a'
import { KELAS_10_B } from './kelas10b'
import { KELAS_10_C } from './kelas10c'
import { NEW_KELAS_10 } from './kelas10-baru'
import { KELAS_11 } from './kelas11'
import { KELAS_12 } from './kelas12'
import { KIMIA_DASAR_A } from './kimia-dasar-a'
import { KIMIA_DASAR_B } from './kimia-dasar-b'
import { KIMIA_ORGANIK_A } from './kimia-organik-a'
import { KIMIA_ORGANIK_B } from './kimia-organik-b'
import { KIMIA_ANALITIK_A } from './kimia-analitik-a'
import { KIMIA_ANALITIK_B } from './kimia-analitik-b'
import { KIMIA_FISIK } from './kimia-fisik'
import { KIMIA_ANORGANIK } from './kimia-anorganik'
import { BIOKIMIA } from './biokimia'

export type Depth = Record<string, { sections?: Section[]; quiz: Question[] }>

// Deeper material per chapter (concepts, worked examples, summary, glossary, more questions), one file per batch.
export const DEPTH: Depth = { ...KELAS_10_A, ...KELAS_10_B, ...KELAS_10_C, ...KELAS_11, ...KELAS_12 }

// Chapters added for Kurikulum Merdeka topics that the original 26 did not cover.
// Plus the university courses (see COURSES in ../lessons).
export const NEW_CHAPTERS: Lesson[] = [...NEW_KELAS_10, ...KIMIA_DASAR_A, ...KIMIA_DASAR_B, ...KIMIA_ORGANIK_A, ...KIMIA_ORGANIK_B, ...KIMIA_ANALITIK_A, ...KIMIA_ANALITIK_B, ...KIMIA_FISIK, ...KIMIA_ANORGANIK, ...BIOKIMIA]
