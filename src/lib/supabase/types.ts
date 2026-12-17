// src/lib/supabase/types.ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface ProfileRow {
  id: string;
  full_name: string;
  school_name: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface TeacherClassRow {
  id: string;
  teacher_id: string;
  class_name: string;
  subject: string;
  cohort_label: string;
  school_level: string;
  academic_year: number;
  created_at: string;
  updated_at: string;
}

export interface ClassRptItemRow {
  id: string;
  class_id: string;
  teacher_id: string;
  subject: string;
  cohort_label: string;
  week: number;
  theme: string;
  topic: string;
  content_standard: string;
  learning_standard: string;
  rujukan: string;
  status: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface KelasJadualRow {
  id: string;
  kelas_id: string;
  user_id: string;
  hari: string;
  masa: string;
  start_minutes: number | null;
  end_minutes: number | null;
  subjek: string;
  catatan: string;
  sort_order: number;
  created_at: string;
}

export interface MuridRow {
  id: string;
  kelas_id: string;
  user_id: string;
  nama: string;
  markah: number | null;
  tahap_penguasaan: string;
  catatan: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: Partial<ProfileRow> & Pick<ProfileRow, 'id'>;
        Update: Partial<ProfileRow>;
        Relationships: [];
      };
      teacher_classes: {
        Row: TeacherClassRow;
        Insert: Partial<TeacherClassRow> &
          Pick<
            TeacherClassRow,
            | 'teacher_id'
            | 'class_name'
            | 'subject'
            | 'cohort_label'
            | 'school_level'
            | 'academic_year'
          >;
        Update: Partial<TeacherClassRow>;
        Relationships: [];
      };
      class_rpt_items: {
        Row: ClassRptItemRow;
        Insert: Partial<ClassRptItemRow> &
          Pick<
            ClassRptItemRow,
            | 'class_id'
            | 'teacher_id'
            | 'subject'
            | 'cohort_label'
            | 'week'
            | 'sort_order'
          >;
        Update: Partial<ClassRptItemRow>;
        Relationships: [];
      };
      kelas_jadual: {
        Row: KelasJadualRow;
        Insert: Partial<KelasJadualRow> &
          Pick<KelasJadualRow, 'kelas_id' | 'user_id' | 'hari' | 'masa' | 'subjek'>;
        Update: Partial<KelasJadualRow>;
        Relationships: [];
      };
      murid: {
        Row: MuridRow;
        Insert: Partial<MuridRow> & Pick<MuridRow, 'kelas_id' | 'user_id' | 'nama'>;
        Update: Partial<MuridRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}