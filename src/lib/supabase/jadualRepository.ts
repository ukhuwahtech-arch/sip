// src/lib/supabase/jadualRepository.ts
'use client';

import { z } from 'zod';
import { getSupabaseBrowserClient } from './client';
import type {
  ClassRptItemRow,
  Database,
  KelasJadualRow,
  MuridRow,
  TeacherClassRow,
} from './types';

const MAX_JADUAL_CLASSES = 100;
const MAX_JADUAL_SLOTS = 3000;
const MAX_JADUAL_MURID = 20000;
const MAX_JADUAL_RPT_ITEMS = 500;

export const JADUAL_RPM_SYNC_EVENT = 'sip:rpm-sync';

export type JadualRpmStatusValue = 'Progress' | 'Done';

type Tables = Database['public']['Tables'];

export interface JadualSlotView {
  id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan: string;
}

export interface JadualMuridView {
  id: string;
  nama: string;
  markah: number | null;
  tahapPenguasaan: string;
  catatan: string;
}

export interface JadualRpmItemView {
  id: string;
  rptId: string;
  minggu: string;
  weekNumber: number;
  tema: string;
  unit: string;
  tajuk: string;
  standardKandungan: string;
  standardPembelajaran: string;
  rujukan: string;
  fokus: string;
  isDone: boolean;
  status: JadualRpmStatusValue;
}

export interface JadualClassOverviewView {
  id: string;
  userId: string;
  namaKelas: string;
  tahun: string;
  subjek: string;
  schoolLevel: string;
  academicYear: number;
  jadual: JadualSlotView[];
  muridList: JadualMuridView[];
  rpmList: JadualRpmItemView[];
}

const TEACHER_CLASS_COLUMNS =
  'id, teacher_id, class_name, subject, cohort_label, school_level, academic_year, created_at, updated_at';

const KELAS_JADUAL_COLUMNS =
  'id, kelas_id, user_id, hari, masa, start_minutes, end_minutes, subjek, catatan, sort_order, created_at';

const MURID_COLUMNS =
  'id, kelas_id, user_id, nama, markah, tahap_penguasaan, catatan, sort_order, created_at, updated_at';

const CLASS_RPT_ITEM_COLUMNS =
  'id, class_id, teacher_id, subject, cohort_label, week, theme, topic, content_standard, learning_standard, rujukan, status, sort_order, created_at, updated_at';

const fetchJadualInputSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  weekNumber: z.number().int().positive().optional(),
});

const fetchClassRpmInputSchema = z.object({
  classId: z.string().trim().min(1, 'Class ID is required'),
  teacherId: z.string().trim().min(1).optional(),
  weekNumber: z.number().int().positive().optional(),
});

const updateRpmStatusInputSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  classId: z.string().trim().min(1, 'Class ID is required'),
  rptItemId: z.string().trim().min(1, 'RPT item ID is required'),
  isDone: z.boolean(),
  namaKelas: z.string().trim().optional(),
  tahun: z.union([z.string().trim(), z.number().int()]).optional(),
  subjek: z.string().trim().optional(),
  weekNumber: z.number().int().positive().optional(),
});

function mapRptRowToView(row: ClassRptItemRow): JadualRpmItemView {
  const normalizedStatus = row.status.trim().toLowerCase();
  const isDone = normalizedStatus === 'done' || normalizedStatus === 'selesai';
  const status: JadualRpmStatusValue = isDone ? 'Done' : 'Progress';
  const fokus =
    row.learning_standard.trim() ||
    row.content_standard.trim() ||
    row.theme.trim() ||
    row.rujukan.trim() ||
    '-';

  return {
    id: row.id,
    rptId: row.id,
    minggu: `Minggu ${String(row.week)}`,
    weekNumber: row.week,
    tema: row.theme,
    unit: row.cohort_label,
    tajuk: row.topic,
    standardKandungan: row.content_standard,
    standardPembelajaran: row.learning_standard,
    rujukan: row.rujukan,
    fokus,
    isDone,
    status,
  };
}

export async function fetchJadualClassRpmList(rawInput: {
  classId: string;
  teacherId?: string;
  weekNumber?: number;
}): Promise<JadualRpmItemView[]> {
  const parsed = fetchClassRpmInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid class RPM query: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();

  let query = supabase
    .from('class_rpt_items')
    .select(CLASS_RPT_ITEM_COLUMNS)
    .eq('class_id', input.classId)
    .order('week', { ascending: true })
    .order('sort_order', { ascending: true })
    .range(0, MAX_JADUAL_RPT_ITEMS - 1);

  if (input.teacherId) {
    query = query.eq('teacher_id', input.teacherId);
  }

  if (typeof input.weekNumber === 'number') {
    query = query.eq('week', input.weekNumber);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Failed to fetch class_rpt_items: ${error.message}`);
  }

  return ((data ?? []) as ClassRptItemRow[]).map((row) => mapRptRowToView(row));
}

export async function fetchJadualOverviewList(rawInput: {
  userId: string;
  weekNumber?: number;
}): Promise<JadualClassOverviewView[]> {
  const parsed = fetchJadualInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid jadual query: ${message}`);
  }

  const { userId, weekNumber } = parsed.data;
  const supabase = getSupabaseBrowserClient();

  const { data: kelasData, error: kelasError } = await supabase
    .from('teacher_classes')
    .select(TEACHER_CLASS_COLUMNS)
    .eq('teacher_id', userId)
    .order('created_at', { ascending: true })
    .range(0, MAX_JADUAL_CLASSES - 1);

  if (kelasError) {
    throw new Error(`Failed to fetch teacher_classes: ${kelasError.message}`);
  }

  const classes = (kelasData ?? []) as TeacherClassRow[];
  if (classes.length === 0) {
    return [];
  }

  const classIds = classes.map((item) => item.id);

  let rptQuery = supabase
    .from('class_rpt_items')
    .select(CLASS_RPT_ITEM_COLUMNS)
    .in('class_id', classIds)
    .order('week', { ascending: true })
    .order('sort_order', { ascending: true })
    .range(0, MAX_JADUAL_RPT_ITEMS - 1);

  if (typeof weekNumber === 'number') {
    rptQuery = rptQuery.eq('week', weekNumber);
  }

  const [jadualRes, muridRes, rptRes] = await Promise.all([
    supabase
      .from('kelas_jadual')
      .select(KELAS_JADUAL_COLUMNS)
      .eq('user_id', userId)
      .in('kelas_id', classIds)
      .order('sort_order', { ascending: true })
      .range(0, MAX_JADUAL_SLOTS - 1),
    supabase
      .from('murid')
      .select(MURID_COLUMNS)
      .eq('user_id', userId)
      .in('kelas_id', classIds)
      .order('sort_order', { ascending: true })
      .range(0, MAX_JADUAL_MURID - 1),
    rptQuery,
  ]);

  if (jadualRes.error) {
    throw new Error(`Failed to fetch kelas_jadual: ${jadualRes.error.message}`);
  }
  if (muridRes.error) {
    throw new Error(`Failed to fetch murid: ${muridRes.error.message}`);
  }
  if (rptRes.error) {
    throw new Error(`Failed to fetch class_rpt_items: ${rptRes.error.message}`);
  }

  const jadualByClass = new Map<string, KelasJadualRow[]>();
  for (const row of (jadualRes.data ?? []) as KelasJadualRow[]) {
    const list = jadualByClass.get(row.kelas_id) ?? [];
    list.push(row);
    jadualByClass.set(row.kelas_id, list);
  }

  const muridByClass = new Map<string, MuridRow[]>();
  for (const row of (muridRes.data ?? []) as MuridRow[]) {
    const list = muridByClass.get(row.kelas_id) ?? [];
    list.push(row);
    muridByClass.set(row.kelas_id, list);
  }

  const rpmByClass = new Map<string, JadualRpmItemView[]>();
  for (const row of (rptRes.data ?? []) as ClassRptItemRow[]) {
    const list = rpmByClass.get(row.class_id) ?? [];
    list.push(mapRptRowToView(row));
    rpmByClass.set(row.class_id, list);
  }

  return classes.map((cls) => ({
    id: cls.id,
    userId: cls.teacher_id,
    namaKelas: cls.class_name,
    tahun: cls.cohort_label,
    subjek: cls.subject,
    schoolLevel: cls.school_level,
    academicYear: cls.academic_year,
    jadual: (jadualByClass.get(cls.id) ?? []).map((slot) => ({
      id: slot.id,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek,
      catatan: slot.catatan,
    })),
    muridList: (muridByClass.get(cls.id) ?? []).map((student) => ({
      id: student.id,
      nama: student.nama,
      markah: student.markah,
      tahapPenguasaan: student.tahap_penguasaan,
      catatan: student.catatan,
    })),
    rpmList: rpmByClass.get(cls.id) ?? [],
  }));
}

export async function updateJadualRpmStatus(rawInput: {
  userId: string;
  classId: string;
  rptItemId: string;
  isDone: boolean;
  namaKelas?: string;
  tahun?: string | number;
  subjek?: string;
  weekNumber?: number;
}): Promise<void> {
  const parsed = updateRpmStatusInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid RPM status payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();
  const nextStatus: JadualRpmStatusValue = input.isDone ? 'Done' : 'Progress';

  const updatePayload: Tables['class_rpt_items']['Update'] = {
    status: nextStatus,
  };

  const { error } = await supabase
    .from('class_rpt_items')
    .update(updatePayload as never)
    .eq('id', input.rptItemId)
    .eq('class_id', input.classId)
    .eq('teacher_id', input.userId);

  if (error) {
    throw new Error(`Failed to update class_rpt_items status: ${error.message}`);
  }

  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(JADUAL_RPM_SYNC_EVENT));
  }
}