// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatIsoDateLocal, getMalayDayFromDate } from "./rphWeekCalendar";
import {
  fetchClassRptItemsForWeek,
  formatNumberedSubItems,
  runTemaTraceFromRpt,
  type TraceRptItemRow,
} from "./rphFormHelperTemaTrace";
import {
  fetchClassStudentCount,
  fetchKelasJadualSlotsForDay,
  fetchTeacherClassesList,
  formatClassDisplayLabel,
  formatCompactMasa,
  formatInputValueForField,
  type DropdownOptionItem,
  type JadualTimeSlot,
  type TeacherClassOption,
} from "./rphFormHelperTimeAndClass";
import {
  buildTemaDropdownOptions,
  getMatchingRowsForTema,
  getSkDropdownOptions,
  getSpDropdownOptions,
  resolveMidCascadeUpdate,
} from "./rphFormHelperRptCascade";
import { useBotDraftSync } from "./rphFormHelperUseBotDraftSync";
import {
  MultiLineDropdownField,
  renderBotFieldInput,
  renderFieldError,
  renderMidFieldInput,
  renderTopFieldInput,
  RphBotFieldInput,
  RphMidFieldInput,
  RphTopFieldInput,
  SelectableOrManualField,
  type RphBotInputProps,
  type RphBotSlotProps,
  type RphFieldInputProps,
  type RphMidInputProps,
  type RphMidSlotProps,
  type RphTopInputProps,
  type RphTopSlotProps,
} from "./rphFormHelperFieldsUi";
import {
  RPH_TOP_FIELDS,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopValues,
} from "./top-helper/rphTopFields";
import {
  createRphTopSupabaseFetcher,
  type RphTopPullFetcher,
} from "./top-helper/rphTopPull";
import { useRphTopTable } from "./top-helper/useRphTopTable";
import {
  RPH_MID_FIELDS,
  type RphMidFieldKey,
  type RphMidFieldMeta,
  type RphMidValues,
} from "./mid-helper/rphMidFields";
import {
  createRphMidSupabaseFetcher,
  type RphMidPullFetcher,
} from "./mid-helper/rphMidPull";
import { useRphMidTable } from "./mid-helper/useRphMidTable";
import {
  RPH_BOT_FIELDS,
  type RphBotFieldKey,
  type RphBotFieldMeta,
  type RphBotValues,
} from "./bot-helper/rphBotFields";
import type { RphBotPullFetcher } from "./bot-helper/rphBotPull";
import { useRphBotTable } from "./bot-helper/useRphBotTable";

export const NO_LESSON_TODAY_MESSAGE =
  "Tiada pengajaran dijumpai pada hari ini";

const DB_LOCKED_TOP_KEYS = new Set<RphTopFieldKey>([
  "nama",
  "subjek",
  "hari",
  "masa",
  "hingga",
]);

export type {
  RphFieldInputProps,
  RphTopInputProps,
  RphMidInputProps,
  RphBotInputProps,
  RphTopSlotProps,
  RphMidSlotProps,
  RphBotSlotProps,
  RphTopFieldKey,
  RphTopFieldMeta,
  RphTopValues,
  RphMidFieldKey,
  RphMidFieldMeta,
  RphMidValues,
  RphBotFieldKey,
  RphBotFieldMeta,
  RphBotValues,
};

export {
  RPH_TOP_FIELDS,
  RPH_MID_FIELDS,
  RPH_BOT_FIELDS,
  RphTopFieldInput,
  RphMidFieldInput,
  RphBotFieldInput,
  renderTopFieldInput,
  renderMidFieldInput,
  renderBotFieldInput,
};

export type RphTableFieldKey =
  | RphTopFieldKey
  | RphMidFieldKey
  | RphBotFieldKey;

export type RphTableFieldMeta =
  | RphTopFieldMeta
  | RphMidFieldMeta
  | RphBotFieldMeta;

export interface RphTableSlotProps {
  field: RphTableFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphFormMainContainProps {
  className?: string;
  headerColor?: string;
  showErrors?: boolean;
  isGuest?: boolean | undefined;
  teacherName?: string | null | undefined;
  selectedClassId?: string;
  minggu?: number | string;
  onMingguChange?: (nextMinggu: number) => void;
  onWeekDateJump?: (payload: {
    week: number;
    date: string;
    day: string;
  }) => void;
  tarikh?: string;
  onTarikhChange?: (nextTarikh: string) => void;
  midTableName?: string;
  autoPullTopOnMount?: boolean;
  autoPullMidOnMount?: boolean;
  initialTopValues?: Partial<RphTopValues>;
  initialMidValues?: Partial<RphMidValues>;
  initialBotValues?: Partial<RphBotValues>;
  topFetcher?: RphTopPullFetcher;
  midFetcher?: RphMidPullFetcher;
  botFetcher?: RphBotPullFetcher;
  renderFieldSlot?: (props: RphTableSlotProps) => React.ReactNode;
  renderTopSlot?: (props: RphTopSlotProps) => React.ReactNode;
  renderMidSlot?: (props: RphMidSlotProps) => React.ReactNode;
  renderBotSlot?: (props: RphBotSlotProps) => React.ReactNode;
}

export const RPH_TABLE_FIELDS: readonly RphTableFieldMeta[] = [
  ...RPH_TOP_FIELDS,
  ...RPH_MID_FIELDS,
  ...RPH_BOT_FIELDS,
] as const;

export function RphFormMainContain({
  className = "",
  headerColor = "#dcfce7",
  showErrors = true,
  isGuest = false,
  teacherName,
  selectedClassId,
  minggu,
  onMingguChange,
  onWeekDateJump,
  tarikh,
  onTarikhChange,
  autoPullTopOnMount = true,
  autoPullMidOnMount = false,
  initialTopValues,
  initialMidValues,
  initialBotValues,
  topFetcher,
  midFetcher,
  botFetcher,
  renderFieldSlot,
  renderTopSlot,
  renderMidSlot,
  renderBotSlot,
}: RphFormMainContainProps) {
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);
  const [classOptions, setClassOptions] = useState<TeacherClassOption[]>([]);
  const [hasLoadedClasses, setHasLoadedClasses] = useState<boolean>(false);
  const [resolvedClassId, setResolvedClassId] = useState<string | undefined>(
    selectedClassId,
  );
  const [, setDaySlots] = useState<JadualTimeSlot[]>([]);
  const [rptItems, setRptItems] = useState<TraceRptItemRow[]>([]);
  const [allRptItems, setAllRptItems] = useState<TraceRptItemRow[]>([]);
  const [studentCount, setStudentCount] = useState<number | null>(null);
  const [isTracingTema, setIsTracingTema] = useState<boolean>(false);
  const [temaTraceError, setTemaTraceError] = useState<string | null>(null);

  const lockedTopKeys = useMemo<Set<RphTopFieldKey>>(
    () => (isGuest ? new Set<RphTopFieldKey>() : DB_LOCKED_TOP_KEYS),
    [isGuest],
  );

  useEffect(() => {
    if (selectedClassId !== undefined) {
      setResolvedClassId(selectedClassId);
    }
  }, [selectedClassId]);

  useEffect(() => {
    if (isGuest) {
      setClassOptions([]);
      setHasLoadedClasses(true);
      return;
    }

    let active = true;
    void fetchTeacherClassesList().then((list) => {
      if (!active) return;
      setClassOptions(list);
      setHasLoadedClasses(true);
    });
    return () => {
      active = false;
    };
  }, [isGuest]);

  const trimmedTeacherName =
    typeof teacherName === "string" && teacherName.trim().length > 0
      ? teacherName.trim()
      : undefined;

  const effectiveInitialTopValues = useMemo<Partial<RphTopValues>>(
    () => ({
      tarikh: tarikh ?? initialTopValues?.tarikh ?? todayIso,
      hari: getMalayDayFromDate(tarikh ?? initialTopValues?.tarikh ?? todayIso),
      ...initialTopValues,
      ...(trimmedTeacherName ? { nama: trimmedTeacherName } : {}),
      kelas: initialTopValues?.kelas ?? "",
    }),
    [tarikh, initialTopValues, todayIso, trimmedTeacherName],
  );

  const effectiveInitialMidValues = useMemo<Partial<RphMidValues>>(
    () => ({
      temaBidangTajuk: "",
      standardKandungan: "",
      standardPembelajaran: "",
      ...initialMidValues,
    }),
    [initialMidValues],
  );

  const activeClassId = resolvedClassId ?? selectedClassId;

  useEffect(() => {
    if (isGuest) {
      setStudentCount(null);
      return;
    }

    let active = true;
    void fetchClassStudentCount(activeClassId).then((count) => {
      if (!active) return;
      setStudentCount(count);
    });
    return () => {
      active = false;
    };
  }, [activeClassId, isGuest]);

  const activeTarikh = useMemo(() => {
    const raw =
      initialTopValues?.tarikh !== undefined && initialTopValues.tarikh !== ""
        ? initialTopValues.tarikh
        : tarikh;
    return raw || todayIso;
  }, [initialTopValues?.tarikh, tarikh, todayIso]);

  const derivedHari = useMemo(
    () => getMalayDayFromDate(activeTarikh),
    [activeTarikh],
  );

  const effectiveTopFetcher = useMemo<RphTopPullFetcher>(
    () =>
      topFetcher ??
      createRphTopSupabaseFetcher({
        ...(activeClassId !== undefined ? { classId: activeClassId } : {}),
        hari: derivedHari,
        tarikh: activeTarikh,
      }),
    [topFetcher, activeClassId, derivedHari, activeTarikh],
  );

  const topTable = useRphTopTable({
    initialValues: effectiveInitialTopValues,
    defaultFetcher: effectiveTopFetcher,
  });

  const currentTarikh = topTable.values.tarikh || activeTarikh;
  const currentHari = useMemo(
    () => getMalayDayFromDate(currentTarikh),
    [currentTarikh],
  );

  const setTopFieldRef = useRef(topTable.setFieldValue);
  setTopFieldRef.current = topTable.setFieldValue;

  const pullTopDataRef = useRef(topTable.pullTopData);
  pullTopDataRef.current = topTable.pullTopData;

  const selectedKelasRef = useRef<string>(initialTopValues?.kelas ?? "");
  const selectedSubjekRef = useRef<string>(initialTopValues?.subjek ?? "");

  const currentSubjekRef = useRef(topTable.values.subjek);
  currentSubjekRef.current = topTable.values.subjek;

  const setMidFieldRef = useRef<
    ((key: RphMidFieldKey, nextValue: string) => void) | null
  >(null);
  const currentTemaRef = useRef<string>("");

  const didAutoPullTopRef = useRef(false);
  const lastClassPullIdRef = useRef<string | undefined>(selectedClassId);
  const lastJadualSyncKeyRef = useRef<string | null>(null);
  const jadualRequestSeqRef = useRef(0);
  const lastMidSyncKeyRef = useRef<string | null>(null);
  const midRequestSeqRef = useRef(0);
  const rptRequestSeqRef = useRef(0);
  const jumpingToWeekRef = useRef<boolean>(false);

  useEffect(() => {
    if (tarikh && tarikh !== topTable.values.tarikh) {
      setTopFieldRef.current("tarikh", tarikh);
      setTopFieldRef.current("hari", getMalayDayFromDate(tarikh));
    }
  }, [tarikh, topTable.values.tarikh]);

  useEffect(() => {
    if (trimmedTeacherName && topTable.values.nama !== trimmedTeacherName) {
      setTopFieldRef.current("nama", trimmedTeacherName);
    }
  }, [trimmedTeacherName, topTable.values.nama]);

  const syncMasaAndHinggaFromSlots = useCallback(
    (slots: JadualTimeSlot[], preferredMasa?: string) => {
      if (slots.length === 0) {
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
        return;
      }

      const targetMasa = preferredMasa ? formatCompactMasa(preferredMasa) : "";
      const matchedSlot =
        (targetMasa
          ? slots.find((s) => formatCompactMasa(s.masa) === targetMasa)
          : undefined) ?? slots[0]!;

      setTopFieldRef.current("masa", formatCompactMasa(matchedSlot.masa));
      setTopFieldRef.current("hingga", matchedSlot.hingga);
    },
    [],
  );

  const handleSelectClassOption = useCallback((cls: TeacherClassOption) => {
    const label = formatClassDisplayLabel(cls);
    selectedKelasRef.current = label;
    selectedSubjekRef.current = cls.subject ?? "";
    setResolvedClassId(cls.id);
    setTemaTraceError(null);
    lastJadualSyncKeyRef.current = null;
    setTopFieldRef.current("kelas", label);
    if (cls.subject) {
      setTopFieldRef.current("subjek", cls.subject);
    }
  }, []);

  const handleTopFieldChange = useCallback(
    (key: RphTopFieldKey, nextVal: string) => {
      if (lockedTopKeys.has(key)) {
        return;
      }

      setTopFieldRef.current(key, nextVal);
      if (key === "tarikh") {
        setTopFieldRef.current("hari", getMalayDayFromDate(nextVal));
        if (!jumpingToWeekRef.current) {
          onTarikhChange?.(nextVal);
        }
      } else if (key === "kelas") {
        selectedKelasRef.current = nextVal;
        if (nextVal.trim()) {
          setTemaTraceError(null);
        }
        const lower = nextVal.trim().toLowerCase();
        const matched = classOptions.find(
          (c) =>
            formatClassDisplayLabel(c).toLowerCase() === lower ||
            c.class_name.toLowerCase() === lower,
        );
        setResolvedClassId(matched ? matched.id : undefined);
        lastJadualSyncKeyRef.current = null;
        if (matched?.subject) {
          selectedSubjekRef.current = matched.subject;
          setTopFieldRef.current("subjek", matched.subject);
        } else if (!isGuest) {
          selectedSubjekRef.current = "";
          setTopFieldRef.current("subjek", "");
          setTopFieldRef.current("masa", "");
          setTopFieldRef.current("hingga", "");
        }
      }
    },
    [lockedTopKeys, onTarikhChange, classOptions, isGuest],
  );

  useEffect(() => {
    setTopFieldRef.current("hari", currentHari);
  }, [currentHari]);

  const effectiveMidFetcher = useMemo<RphMidPullFetcher>(
    () =>
      midFetcher ??
      createRphMidSupabaseFetcher({
        ...(activeClassId !== undefined ? { classId: activeClassId } : {}),
        ...(topTable.values.subjek ? { subject: topTable.values.subjek } : {}),
        ...(minggu !== undefined ? { week: minggu } : {}),
        date: currentTarikh,
      }),
    [
      midFetcher,
      activeClassId,
      topTable.values.subjek,
      minggu,
      currentTarikh,
    ],
  );

  const midTable = useRphMidTable({
    initialValues: effectiveInitialMidValues,
    defaultFetcher: effectiveMidFetcher,
  });

  setMidFieldRef.current = midTable.setFieldValue;
  currentTemaRef.current = midTable.values.temaBidangTajuk;

  const pullMidDataRef = useRef(midTable.pullMidData);
  pullMidDataRef.current = midTable.pullMidData;

  const botTable = useRphBotTable({
    ...(initialBotValues !== undefined ? { initialValues: initialBotValues } : {}),
    ...(botFetcher !== undefined ? { defaultFetcher: botFetcher } : {}),
  });

  const { syncBotFromSp } = useBotDraftSync({
    standardPembelajaran: midTable.values.standardPembelajaran,
    temaBidangTajuk: midTable.values.temaBidangTajuk,
    objektifPembelajaran: botTable.values.objektifPembelajaran,
    aktivitiPdpc: botTable.values.aktivitiPdpc,
    refleksi: botTable.values.refleksi,
    studentCount,
    setBotFieldValue: botTable.setFieldValue,
  });

  useEffect(() => {
    if (isGuest || !autoPullTopOnMount || didAutoPullTopRef.current) {
      return;
    }
    didAutoPullTopRef.current = true;
    void pullTopDataRef.current(effectiveTopFetcher).then(() => {
      if (trimmedTeacherName) {
        setTopFieldRef.current("nama", trimmedTeacherName);
      }
      if (!selectedClassId && !(initialTopValues?.kelas ?? "").trim()) {
        setTopFieldRef.current("kelas", selectedKelasRef.current || "");
        setTopFieldRef.current("subjek", selectedSubjekRef.current || "");
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
      }
      setTopFieldRef.current("hari", getMalayDayFromDate(currentTarikh));
    });
  }, [
    isGuest,
    autoPullTopOnMount,
    effectiveTopFetcher,
    currentTarikh,
    selectedClassId,
    initialTopValues?.kelas,
    trimmedTeacherName,
  ]);

  useEffect(() => {
    if (
      !isGuest &&
      activeClassId &&
      activeClassId !== lastClassPullIdRef.current &&
      didAutoPullTopRef.current
    ) {
      lastClassPullIdRef.current = activeClassId;
      const preservedKelas = selectedKelasRef.current;
      const preservedSubjek = selectedSubjekRef.current;
      void pullTopDataRef.current(effectiveTopFetcher).then(() => {
        if (trimmedTeacherName) {
          setTopFieldRef.current("nama", trimmedTeacherName);
        }
        if (preservedKelas) {
          setTopFieldRef.current("kelas", preservedKelas);
        }
        if (preservedSubjek) {
          setTopFieldRef.current("subjek", preservedSubjek);
        }
        setTopFieldRef.current("hari", getMalayDayFromDate(currentTarikh));
      });
    }
  }, [
    isGuest,
    activeClassId,
    effectiveTopFetcher,
    currentTarikh,
    trimmedTeacherName,
  ]);

  useEffect(() => {
    if (isGuest) {
      setDaySlots([]);
      return;
    }

    const jadualKey = `${activeClassId ?? ""}::${currentHari}::${currentTarikh}`;
    if (lastJadualSyncKeyRef.current === jadualKey) {
      return;
    }
    lastJadualSyncKeyRef.current = jadualKey;

    const seq = ++jadualRequestSeqRef.current;
    void fetchKelasJadualSlotsForDay({
      kelasId: activeClassId,
      subjek: currentSubjekRef.current,
      hari: currentHari,
    }).then((slots) => {
      if (jadualRequestSeqRef.current !== seq) {
        return;
      }

      setDaySlots(slots);

      if (slots.length > 0) {
        const firstSlot = slots[0]!;
        syncMasaAndHinggaFromSlots(slots, firstSlot.masa);
        if (firstSlot.subjek && !currentSubjekRef.current.trim()) {
          setTopFieldRef.current("subjek", firstSlot.subjek);
        }
        if (currentTemaRef.current === NO_LESSON_TODAY_MESSAGE) {
          setMidFieldRef.current?.("temaBidangTajuk", "");
        }
      } else {
        setTopFieldRef.current("masa", "");
        setTopFieldRef.current("hingga", "");
      }
    });
  }, [isGuest, activeClassId, currentHari, currentTarikh, syncMasaAndHinggaFromSlots]);

  useEffect(() => {
    if (isGuest) {
      setRptItems([]);
      setAllRptItems([]);
      return;
    }

    const seq = ++rptRequestSeqRef.current;
    void Promise.all([
      fetchClassRptItemsForWeek({
        classId: activeClassId,
        week: minggu,
        subject: topTable.values.subjek,
      }),
      fetchClassRptItemsForWeek({
        classId: activeClassId,
        subject: topTable.values.subjek,
        ignoreWeek: true,
      }),
    ]).then(([weekItems, fullItems]) => {
      if (rptRequestSeqRef.current !== seq) return;
      setRptItems(weekItems);
      setAllRptItems(fullItems.length > 0 ? fullItems : weekItems);
    });
  }, [isGuest, activeClassId, minggu, topTable.values.subjek]);

  const effectiveRptSource = useMemo<TraceRptItemRow[]>(
    () => (allRptItems.length > 0 ? allRptItems : rptItems),
    [allRptItems, rptItems],
  );

  const temaDropdownOptions = useMemo<DropdownOptionItem[]>(
    () => buildTemaDropdownOptions(effectiveRptSource, NO_LESSON_TODAY_MESSAGE),
    [effectiveRptSource],
  );

  const matchingRowsForSelectedTema = useMemo<TraceRptItemRow[]>(
    () =>
      getMatchingRowsForTema(
        effectiveRptSource,
        midTable.values.temaBidangTajuk,
        NO_LESSON_TODAY_MESSAGE,
      ),
    [effectiveRptSource, midTable.values.temaBidangTajuk],
  );

  const skDropdownOptions = useMemo<DropdownOptionItem[]>(
    () => getSkDropdownOptions(matchingRowsForSelectedTema),
    [matchingRowsForSelectedTema],
  );

  const spDropdownOptions = useMemo<DropdownOptionItem[]>(
    () =>
      getSpDropdownOptions(
        matchingRowsForSelectedTema,
        midTable.values.standardKandungan,
      ),
    [matchingRowsForSelectedTema, midTable.values.standardKandungan],
  );

  const handleMidFieldChange = useCallback(
    (key: RphMidFieldKey, nextVal: string) => {
      if (key === "temaBidangTajuk") {
        setTemaTraceError(null);
      }

      const prevVal = midTable.values[key];
      const { normalizedValue, patch, botDraftTrigger } =
        resolveMidCascadeUpdate({
          key,
          nextVal,
          prevVal,
          effectiveRptSource,
          matchingRowsForSelectedTema,
          currentTema: midTable.values.temaBidangTajuk,
        });

      midTable.setFieldValue(key, normalizedValue);

      if (patch.standardKandungan !== undefined) {
        midTable.setFieldValue("standardKandungan", patch.standardKandungan);
      }
      if (patch.standardPembelajaran !== undefined) {
        midTable.setFieldValue(
          "standardPembelajaran",
          patch.standardPembelajaran,
        );
      }
      if (botDraftTrigger) {
        syncBotFromSp(
          botDraftTrigger.spText,
          botDraftTrigger.temaText,
          studentCount,
        );
      }
    },
    [
      midTable,
      effectiveRptSource,
      matchingRowsForSelectedTema,
      syncBotFromSp,
      studentCount,
    ],
  );

  const handleTraceTemaFromRpt = useCallback(async () => {
    if (isTracingTema) return;
    setIsTracingTema(true);

    try {
      const kelasText =
        selectedKelasRef.current.trim() || topTable.values.kelas.trim();
      const result = await runTemaTraceFromRpt({
        classId: activeClassId,
        kelasText,
        subject: topTable.values.subjek,
        currentTema: midTable.values.temaBidangTajuk,
        minggu,
        currentTarikh,
        effectiveRptSource,
        onAllRptItemsLoaded: setAllRptItems,
        onJumpWeekDate: ({ week, date, day }) => {
          jumpingToWeekRef.current = true;
          setTopFieldRef.current("tarikh", date);
          setTopFieldRef.current("hari", day);
          onMingguChange?.(week);
          onTarikhChange?.(date);
          onWeekDateJump?.({ week, date, day });

          requestAnimationFrame(() => {
            jumpingToWeekRef.current = false;
          });
        },
        onSelectTema: (targetLabel) => {
          handleMidFieldChange("temaBidangTajuk", targetLabel);
        },
      });

      if (!result.ok) {
        setTemaTraceError(result.errorMessage);
        return;
      }

      setTemaTraceError(null);
    } finally {
      setIsTracingTema(false);
    }
  }, [
    isTracingTema,
    activeClassId,
    topTable.values.kelas,
    topTable.values.subjek,
    midTable.values.temaBidangTajuk,
    minggu,
    currentTarikh,
    effectiveRptSource,
    onMingguChange,
    onTarikhChange,
    onWeekDateJump,
    handleMidFieldChange,
  ]);

  useEffect(() => {
    if (isGuest || !autoPullMidOnMount) {
      return;
    }

    const syncKey = `${activeClassId ?? ""}::${topTable.values.subjek}::${minggu ?? ""}::${currentTarikh}::${currentHari}`;
    if (lastMidSyncKeyRef.current === syncKey) {
      return;
    }
    lastMidSyncKeyRef.current = syncKey;

    const seq = ++midRequestSeqRef.current;
    void pullMidDataRef.current(effectiveMidFetcher).then((nextVals) => {
      if (midRequestSeqRef.current !== seq || !nextVals) {
        return;
      }
      if (
        currentTemaRef.current === NO_LESSON_TODAY_MESSAGE &&
        nextVals.temaBidangTajuk
      ) {
        setMidFieldRef.current?.("temaBidangTajuk", nextVals.temaBidangTajuk);
      }
    });
  }, [
    isGuest,
    autoPullMidOnMount,
    effectiveMidFetcher,
    activeClassId,
    topTable.values.subjek,
    minggu,
    currentTarikh,
    currentHari,
  ]);

  const namaField = RPH_TOP_FIELDS[0]!;
  const subjekField = RPH_TOP_FIELDS[1]!;
  const kelasField = RPH_TOP_FIELDS[2]!;
  const hariField = RPH_TOP_FIELDS[3]!;
  const tarikhField = RPH_TOP_FIELDS[4]!;
  const masaField = RPH_TOP_FIELDS[5]!;
  const hinggaField = RPH_TOP_FIELDS[6]!;

  const temaBidangTajukField = RPH_MID_FIELDS[0]!;
  const standardKandunganField = RPH_MID_FIELDS[1]!;
  const standardPembelajaranField = RPH_MID_FIELDS[2]!;

  const objektifPembelajaranField = RPH_BOT_FIELDS[0]!;
  const aktivitiPdpcField = RPH_BOT_FIELDS[1]!;
  const refleksiField = RPH_BOT_FIELDS[2]!;

  const resolveTopSlot: ((props: RphTopSlotProps) => React.ReactNode) | undefined =
    renderTopSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange, disabled }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
            ...(disabled !== undefined ? { disabled } : {}),
          })
      : undefined);

  const resolveMidSlot: ((props: RphMidSlotProps) => React.ReactNode) | undefined =
    renderMidSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveBotSlot: ((props: RphBotSlotProps) => React.ReactNode) | undefined =
    renderBotSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const rowClass = "h-auto";

  const buildLabelCellClass = (minHeightClass = ""): string =>
    `w-[8.1em] min-w-0 max-w-full overflow-hidden border border-slate-300 p-0 text-left align-top font-normal text-slate-900 transition-colors duration-150 ${minHeightClass}`.trim();

  const buildValueCellClass = (minHeightClass = ""): string =>
    `min-w-0 max-w-full border border-slate-300 bg-white p-0 align-top font-normal text-slate-900 ${minHeightClass}`.trim();

  const topLabelClass = buildLabelCellClass("min-h-[2em]");
  const topValueClass = buildValueCellClass("min-h-[2em]");
  const midLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const midValueClass = buildValueCellClass("min-h-[3.5em]");
  const objLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const objValueClass = buildValueCellClass("min-h-[3.5em]");
  const aktivitiLabelClass = buildLabelCellClass("min-h-[8em]");
  const aktivitiValueClass = buildValueCellClass("min-h-[8em]");
  const refleksiLabelClass = buildLabelCellClass("min-h-[5em]");
  const refleksiValueClass = buildValueCellClass("min-h-[5em]");

  const labelInnerClass =
    "flex w-full min-w-0 max-w-full items-start justify-start whitespace-pre-line break-words px-[0.35rem] py-[0.25rem] text-left font-normal leading-snug sm:px-[0.5rem] sm:py-[0.3rem]";
  const valueInnerClass =
    "flex w-full min-w-0 max-w-full flex-col items-stretch justify-start p-[0.125rem] sm:p-0 [&>*:first-child]:w-full [&>*:first-child]:min-w-0 [&>*:first-child]:max-w-full";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };

  const classDropdownItems = useMemo<DropdownOptionItem[]>(
    () =>
      isGuest
        ? []
        : classOptions.map((c) => {
            const displayLabel = formatClassDisplayLabel(c);
            return {
              value: displayLabel,
              label: displayLabel,
            };
          }),
    [isGuest, classOptions],
  );

  const renderTopCell = (field: RphTopFieldMeta) => {
    const isAutoFetchedDisabled = lockedTopKeys.has(field.key);
    const rawFieldValue =
      field.key === "nama"
        ? trimmedTeacherName ?? topTable.values.nama
        : field.key === "tarikh"
          ? topTable.values.tarikh || tarikh || todayIso
          : field.key === "hari"
            ? topTable.values.hari || currentHari
            : topTable.values[field.key];
    const fieldValue = formatInputValueForField(field, rawFieldValue);

    if (field.key === "kelas" && !isGuest && !resolveTopSlot) {
      const hasNoRegisteredClasses =
        hasLoadedClasses && classDropdownItems.length === 0;

      return (
        <div className={valueInnerClass}>
          <SelectableOrManualField
            name={field.key}
            label={field.label}
            placeholder={field.placeholder}
            value={fieldValue}
            allowManual={false}
            {...(topTable.errors[field.key] !== undefined
              ? { error: topTable.errors[field.key] }
              : {})}
            options={classDropdownItems}
            emptyPlaceholder="Pilih Kelas"
            onChange={(nextVal) => handleTopFieldChange(field.key, nextVal)}
            onSelectOption={(opt) => {
              const matched = classOptions.find(
                (c) => formatClassDisplayLabel(c) === opt.value,
              );
              if (matched) handleSelectClassOption(matched);
            }}
          />
          {hasNoRegisteredClasses && (
            <span
              role="status"
              className="mt-0.5 block max-w-full break-words px-[0.25rem] font-normal leading-tight text-red-600"
            >
              Tiada kelas didaftarkan
            </span>
          )}
          {renderFieldError(topTable.errors[field.key], showErrors)}
        </div>
      );
    }

    return (
      <div className={valueInnerClass}>
        {renderTopFieldInput(field, {
          value: fieldValue,
          disabled: isAutoFetchedDisabled,
          ...(topTable.errors[field.key] !== undefined
            ? { error: topTable.errors[field.key] }
            : {}),
          onChange: (nextVal) => handleTopFieldChange(field.key, nextVal),
          ...(resolveTopSlot !== undefined ? { renderSlot: resolveTopSlot } : {}),
        })}
        {renderFieldError(topTable.errors[field.key], showErrors)}
      </div>
    );
  };

  const renderMidCell = (field: RphMidFieldMeta) => {
    const midValue =
      field.key === "standardKandungan" || field.key === "standardPembelajaran"
        ? formatNumberedSubItems(midTable.values[field.key])
        : midTable.values[field.key];

    if (!resolveMidSlot) {
      if (field.key === "temaBidangTajuk") {
        const combinedTemaError = temaTraceError ?? midTable.errors[field.key];
        return (
          <div className={valueInnerClass}>
            <MultiLineDropdownField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              hasTraceError={Boolean(temaTraceError)}
              {...(combinedTemaError !== undefined
                ? { error: combinedTemaError }
                : {})}
              options={temaDropdownOptions}
              emptyPlaceholder="-- Pilih Tema / Tajuk --"
              onChange={(nextVal) => handleMidFieldChange(field.key, nextVal)}
              onTrace={handleTraceTemaFromRpt}
              isTracing={isTracingTema}
            />
            {renderFieldError(combinedTemaError, showErrors)}
          </div>
        );
      }

      if (field.key === "standardKandungan" && skDropdownOptions.length > 0) {
        return (
          <div className={valueInnerClass}>
            <SelectableOrManualField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midTable.errors[field.key] !== undefined
                ? { error: midTable.errors[field.key] }
                : {})}
              options={skDropdownOptions}
              emptyPlaceholder="-- Pilih Standard Kandungan --"
              minHeightClass="min-h-[2.25em]"
              onChange={(nextVal) => handleMidFieldChange(field.key, nextVal)}
            />
            {renderFieldError(midTable.errors[field.key], showErrors)}
          </div>
        );
      }

      if (
        field.key === "standardPembelajaran" &&
        spDropdownOptions.length > 0
      ) {
        return (
          <div className={valueInnerClass}>
            <SelectableOrManualField
              name={field.key}
              label={field.label}
              placeholder={field.placeholder}
              value={midValue}
              {...(midTable.errors[field.key] !== undefined
                ? { error: midTable.errors[field.key] }
                : {})}
              options={spDropdownOptions}
              emptyPlaceholder="-- Pilih Standard Pembelajaran --"
              minHeightClass="min-h-[2.25em]"
              onChange={(nextVal) => handleMidFieldChange(field.key, nextVal)}
            />
            {renderFieldError(midTable.errors[field.key], showErrors)}
          </div>
        );
      }
    }

    return (
      <div className={valueInnerClass}>
        {renderMidFieldInput(field, {
          value: midValue,
          ...(midTable.errors[field.key] !== undefined
            ? { error: midTable.errors[field.key] }
            : {}),
          onChange: (nextVal) => handleMidFieldChange(field.key, nextVal),
          ...(resolveMidSlot !== undefined ? { renderSlot: resolveMidSlot } : {}),
        })}
        {renderFieldError(midTable.errors[field.key], showErrors)}
      </div>
    );
  };

  const renderBotCell = (field: RphBotFieldMeta) => (
    <div className={valueInnerClass}>
      {renderBotFieldInput(field, {
        value: botTable.values[field.key],
        ...(botTable.errors[field.key] !== undefined
          ? { error: botTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => botTable.setFieldValue(field.key, nextVal),
        ...(resolveBotSlot !== undefined ? { renderSlot: resolveBotSlot } : {}),
      })}
      {renderFieldError(botTable.errors[field.key], showErrors)}
    </div>
  );

  const pullErrors = [
    topTable.pullError,
    midTable.pullError,
    botTable.pullError,
  ].filter((msg): msg is string => Boolean(msg));

  const isAnyPulling =
    topTable.isPulling || midTable.isPulling || botTable.isPulling;

  const handlePullAll = async () => {
    await Promise.all([
      topTable.pullTopData(),
      midTable.pullMidData(),
      botTable.pullBotData(),
    ]);
  };

  const handleValidateAll = () => {
    const topRes = topTable.validateTopData();
    const midRes = midTable.validateMidData();
    const botRes = botTable.validateBotData();
    return {
      ok: topRes.ok && midRes.ok && botRes.ok,
      top: topRes.data,
      mid: midRes.data,
      bot: botRes.data,
    };
  };

  return (
    <div
      data-pulling={isAnyPulling ? "true" : "false"}
      data-pull-count={String(pullErrors.length)}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope w-full min-w-0 max-w-full overflow-hidden font-normal ${className}`.trim()}
    >
      {showErrors && !isGuest && pullErrors.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-red-300 bg-red-50 px-[0.5rem] py-[0.25rem] font-normal text-red-700"
        >
          {pullErrors.map((msg, idx) => (
            <div key={`${msg}-${idx}`}>{msg}</div>
          ))}
        </div>
      )}

      <div className="w-full min-w-0 max-w-full overflow-x-auto">
        <table
          aria-label="Jadual Rancangan Pengajaran Harian"
          data-has-pull-handler={Boolean(handlePullAll)}
          data-has-validate-handler={Boolean(handleValidateAll)}
          className="w-full min-w-0 max-w-full table-fixed border-collapse border border-slate-300 bg-white font-normal text-slate-900"
        >
          <colgroup>
            <col className="w-[8.1em]" />
            <col className="min-w-0" />
            <col className="w-[3.75rem] sm:w-[8rem]" />
            <col className="min-w-0" />
          </colgroup>
          <tbody>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{namaField.label}</div>
              </th>
              <td colSpan={3} className={topValueClass}>
                {renderTopCell(namaField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{subjekField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(subjekField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{kelasField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(kelasField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hariField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hariField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{tarikhField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(tarikhField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{masaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(masaField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hinggaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hinggaField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {temaBidangTajukField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(temaBidangTajukField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardKandunganField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardKandunganField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={objLabelClass}>
                <div className={labelInnerClass}>
                  {objektifPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={objValueClass}>
                {renderBotCell(objektifPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={aktivitiLabelClass}>
                <div className={labelInnerClass}>
                  {aktivitiPdpcField.label}
                </div>
              </th>
              <td colSpan={3} className={aktivitiValueClass}>
                {renderBotCell(aktivitiPdpcField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={refleksiLabelClass}>
                <div className={labelInnerClass}>{refleksiField.label}</div>
              </th>
              <td colSpan={3} className={refleksiValueClass}>
                {renderBotCell(refleksiField)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RphFormMainContain;