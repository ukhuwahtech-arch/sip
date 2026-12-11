import type { PresetOption } from '@/data/curriculum/types';

export const LANGKAH_1_PRESETS: readonly PresetOption[] = [
  {
    id: 'langkah1-opt-1',
    label: 'Pilihan 1 (2 Kumpulan)',
    text: [
      'Guru menerangkan dan membimbing murid berkaitan tajuk pelajaran pada sesi ini, iaitu [tajuk] menggunakan [bahan] sebagai rujukan utama.',
      'Kumpulan 1: Murid menerangkan dan memperkenalkan isi [OP] merujuk [bahan] dengan bantuan guru.',
      'Kumpulan 2: Murid menerangkan dan membincangkan isi [OP] merujuk [bahan] dengan bimbingan guru.',
    ].join('\n'),
  },
  {
    id: 'langkah1-opt-2',
    label: 'Pilihan 2 (2 Kumpulan)',
    text: [
      'Guru menerangkan dan membimbing murid untuk memahami fokus pelajaran kali ini, iaitu [tajuk] menggunakan [bahan] sebagai rujukan utama.',
      'Kumpulan 1: Murid menerangkan dan memperkenalkan isi [OP] merujuk [bahan] dengan bantuan guru.',
      'Kumpulan 2: Murid menerangkan dan membincangkan isi [OP] merujuk [bahan] dengan bimbingan guru.',
    ].join('\n'),
  },
  {
    id: 'langkah1-opt-3',
    label: 'Pilihan 3 (3 Kumpulan)',
    text: [
      'Guru menerangkan dan membimbing murid memahami tajuk pembelajaran kali ini, iaitu [tajuk] menggunakan [bahan] sebagai rujukan utama.',
      'Kumpulan 1: Murid menerangkan dan memperkenalkan isi [OP] merujuk [bahan] dengan bantuan guru.',
      'Kumpulan 2: Murid menerangkan dan membincangkan isi [OP] merujuk [bahan] dengan bimbingan guru.',
      'Kumpulan 3: Murid meneliti dan meneroka isi [OP] merujuk [bahan] tanpa bantuan guru.',
    ].join('\n'),
  },
];

export const PDPC_ACTIVITY_PRESETS: readonly PresetOption[] = [
  {
    id: 'pak21-kom-01',
    label: 'Think-Pair-Share (PAK21 - Komunikasi)',
    text: 'Secara berpasangan, murid berfikir secara individu dan berbincang bersama rakan untuk [op] sebelum berkongsi idea dengan kelas.',
  },
  {
    id: 'pak21-kol-01',
    label: 'Gallery Walk (PAK21 - Kolaboratif)',
    text: 'Dalam kumpulan kecil, murid berbincang dan menghasilkan bahan paparan berkaitan [op] di sudut kelas.',
  },
  {
    id: 'pak21-kri-01',
    label: 'Six Thinking Hats (PAK21 - Pemikiran Kritis)',
    text: 'Secara berkumpulan, murid menganalisis situasi tugasan daripada pelbagai sudut pandangan untuk [op].',
  },
  {
    id: 'pak21-kre-01',
    label: 'Brainstorming / Sumbang Saran (PAK21 - Kreativiti)',
    text: 'Secara berkumpulan, murid menjalankan sesi sumbang saran bagi menjana pelbagai idea untuk [op].',
  },
  {
    id: 'kbat-ithink-06',
    label: 'Peta Alir / Flow Map (KBAT - i-THINK)',
    text: 'Secara berkumpulan, murid menyusun urutan langkah yang betul dalam Peta Alir untuk [op].',
  },
  {
    id: 'kbat-str-03',
    label: 'Pembelajaran Berasaskan Masalah (KBAT - Strategi)',
    text: 'Secara berkumpulan, murid menganalisis situasi masalah harian dan merancang strategi untuk [op].',
  },
];

export const LANGKAH_4_PRESETS: readonly PresetOption[] = [
  {
    id: 'langkah4-opt-1',
    label: 'Latihan Buku Aktiviti (Mandiri)',
    text: 'Latihan Buku Aktiviti — Murid melengkapkan latihan dalam buku aktiviti [subject].',
  },
  {
    id: 'langkah4-opt-2',
    label: 'Latihan Buku Aktiviti (Bimbingan Guru)',
    text: 'Latihan Buku Aktiviti — Guru membimbing murid melengkapkan latihan dalam buku aktiviti [subject].',
  },
  {
    id: 'langkah4-opt-3',
    label: 'Latihan Buku Aktiviti (Menyiapkan Dengan Bimbingan)',
    text: 'Latihan Buku Aktiviti — Murid menyiapkan latihan dalam buku aktiviti [subject] dengan bimbingan guru.',
  },
];
