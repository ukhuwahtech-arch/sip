import type { PresetOption } from '@/data/curriculum/types';

export const REFLEKSI_PRESETS: readonly PresetOption[] = [
  {
    id: 'refleksi-1',
    label: 'Objektif, Latihan & Pemulihan Kelas',
    text: '___ / ___ orang murid dapat mencapai objektif pembelajaran yang ditetapkan.\n___ / ___ orang murid boleh melengkapkan latihan yang diberikan.\n\nIntervensi: ___ orang murid diberi latihan pemulihan di dalam kelas.',
  },
  {
    id: 'refleksi-2',
    label: 'Objektif, Latihan & Bimbingan Berfokus',
    text: '___ / ___ orang murid dapat mencapai objektif pembelajaran yang ditetapkan.\n___ / ___ orang murid boleh melengkapkan latihan yang diberikan.\n\nIntervensi: ___ orang murid dibimbing secara berfokus oleh guru di dalam kelas.',
  },
  {
    id: 'refleksi-3',
    label: 'Objektif, Latihan & Pengayaan / Susulan',
    text: '___ / ___ orang murid dapat mencapai objektif pembelajaran yang ditetapkan.\n___ / ___ orang murid boleh melengkapkan latihan yang diberikan.\n\nIntervensi: ___ orang murid diberi latihan pengayaan manakala ___ orang murid diberi bimbingan susulan.',
  },
  {
    id: 'refleksi-4',
    label: 'PdPc Ditangguhkan & Intervensi',
    text: 'Aktiviti PdPc tidak dapat dijalankan seperti yang dirancang.\n\nIntervensi: ____________________________________ dan akan diteruskan pada sesi pembelajaran berikutnya.',
  },
  {
    id: 'refleksi-5',
    label: 'Tiada Pengajaran Berjadual',
    text: 'Tiada pengajaran berjadual.',
  },
];