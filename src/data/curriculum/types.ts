//C:\Users\dxiau\sip-main\src\data\curriculum\types.ts

export type SchoolLevel = 'sekolah-rendah' | 'sekolah-menengah';

export interface RptUnitItem {
  week: number;
  theme: string;
  topic: string;
  contentStandard: string;
  learningStandard: string;
}

export interface RptCurriculumDataset {
  level: SchoolLevel;
  subject: string;
  cohortLabel: string;
  items: RptUnitItem[];
}

export interface PresetOption {
  id: string;
  label: string;
  text: string;
}

export interface ErphDraft {
  teacherName: string;
  schoolName: string;
  date: string;
  timeRange: string;
  className: string;
  subject: string;
  theme: string;
  topic: string;
  learningObjective: string;
  inductionActivity: string;
  mainActivity: string;
  closureActivity: string;
  reflection: string;
}