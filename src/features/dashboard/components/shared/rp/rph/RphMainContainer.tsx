// src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatIsoDateLocal, getMalayDayFromDate } from "./form/rphWeekCalendar";
import {
  fetchClassRptItemsForWeek,
  parsePositiveWeek,
  runTemaTraceFromRpt,
  type TraceRptItemRow,
} from "./form/rphFormHelperTemaTrace";
import { loadGuestRptItems } from "./form/guestRptLoader";
import {
  fetchClassStudentCount,
  fetchKelasJadualSlotsForDay,
  fetchTeacherClassesList,
  formatClassDisplayLabel,
  formatCompactMasa,
  type DropdownOptionItem,
  type JadualTimeSlot,
  type TeacherClassOption,
} from "./form/rphFormHelperTimeAndClass";
import {
  buildTemaDropdownOptions,
  getMatchingRowsForTema,
  getSkDropdownOptions,
  getSpDropdownOptions,
  resolveMidCascadeUpdate,
} from "./form/rphFormHelperRptCascade";
import { useBotDraftSync } from "./form/rphFormHelperUseBotDraftSync";
import { RphFormTableView } from "./form/RphFormTableView";
import {
  renderBotFieldInput,
  renderMidFieldInput,
  renderTopFieldInput,
  RphBotFieldInput,
  RphMidFieldInput,
  RphTopFieldInput,
  type RphBotInputProps,
  type RphBotSlotProps,
  type RphFieldInputProps,
  type RphMidInputProps,
  type RphMidSlotProps,
  type RphTopInputProps,
  type RphTopSlotProps,
} from "./form/rphFormHelperFieldsUi";
import {
  RPH_TOP_FIELDS,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopValues,
} from "./form/top-helper/rphTopFields";
import {
  createRphTopSupabaseFetcher,
  type RphTopPullFetcher,
} from "./form/top-helper/rphTopPull";
import { useRphTopTable } from "./form/top-helper/useRphTopTable";
import {
  RPH_MID_FIELDS,
  type RphMidFieldKey,
  type RphMidFieldMeta,
  type RphMidValues,
} from "./form/mid-helper/rphMidFields";
import {
  createRphMidSupabaseFetcher,
  type RphMidPullFetcher,
} from "./form/mid-helper/rphMidPull";
import { useRphMidTable } from "./form/mid-helper/useRphMidTable";
import {
  RPH_BOT_FIELDS,
  type RphBotFieldKey,
  type RphBotFieldMeta,
  type RphBotValues,
} from "./form/bot-helper/rphBotFields";
import type { RphBotPullFetcher } from "./form/bot-helper/rphBotPull";
import { useRphBotTable } from "./form/bot-helper/useRphBotTable";
import type { RphExtendedExportData } from "./form/RphFormExportPdf";

export const NO_LESSON_TODAY_MESSAGE =
  "Tiada pengajaran dijumpai pada hari ini";

export const GUEST_AI_TRACE_MESSAGE = "Sila daftar akaun untuk guna";

const AUTO_FETCHED_TOP_KEYS = new Set<RphTopFieldKey>();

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

export interface RphMainContainerProps {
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
  onLiveValuesChange?: ((snapshot: RphExtendedExportData) => void) | undefined;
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

export type RphFormMainContainProps = RphMainContainerProps;

export const RPH_TABLE_FIELDS: readonly RphTableFieldMeta[] = [
  ...RPH_TOP_FIELDS,
  ...RPH_MID_FIELDS,
  ...RPH_BOT_FIELDS,
] as const;

export function RphMainContainer({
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
  onLiveValuesChange,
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
}: RphMainContainerProps) {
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

  const trimmedTeacherName = useMemo(() => {
    const raw =
      typeof teacherName === "string" && teacherName.trim().length > 0
        ? teacherName.trim()
        : undefined;
    return raw;
  }, [teacherName]);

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
      if (AUTO_FETCHED_TOP_KEYS.has(key)) {
        return;
      }

      setTopFieldRef.current(key, nextVal);
      if (key === "tarikh") {
        setTopFieldRef.current("hari", getMalayDayFromDate(nextVal));
        if (!jumpingToWeekRef.current) {
          onTarikhChange?.(nextVal);
        }
      } else if (key === "subjek") {
        selectedSubjekRef.current = nextVal;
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
        }
      }
    },
    [onTarikhChange, classOptions, isGuest],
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
    if (!onLiveValuesChange) {
      return;
    }
    onLiveValuesChange({
      ...(minggu !== undefined ? { minggu } : {}),
      nama: trimmedTeacherName ?? topTable.values.nama,
      subjek: topTable.values.subjek,
      kelas: topTable.values.kelas,
      hari: topTable.values.hari || currentHari,
      tarikh: currentTarikh,
      masa: topTable.values.masa,
      hingga: topTable.values.hingga,
      temaBidangTajuk: midTable.values.temaBidangTajuk,
      standardKandungan: midTable.values.standardKandungan,
      standardPembelajaran: midTable.values.standardPembelajaran,
      objektifPembelajaran: botTable.values.objektifPembelajaran,
      aktivitiPdpc: botTable.values.aktivitiPdpc,
      refleksi: botTable.values.refleksi,
      objektif: botTable.values.objektifPembelajaran,
      aktiviti: botTable.values.aktivitiPdpc,
      headerColor,
    });
  }, [
    onLiveValuesChange,
    minggu,
    trimmedTeacherName,
    topTable.values,
    midTable.values,
    botTable.values,
    currentHari,
    currentTarikh,
    headerColor,
  ]);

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
      }
    });
  }, [isGuest, activeClassId, currentHari, currentTarikh, syncMasaAndHinggaFromSlots]);

  useEffect(() => {
    if (isGuest) {
      const guestResult = loadGuestRptItems({
        subject: topTable.values.subjek,
        kelas: topTable.values.kelas,
        minggu,
      });
      setRptItems(guestResult.items);
      setAllRptItems(guestResult.items);
      setTemaTraceError(guestResult.errorMessage);
      return;
    }

    const seq = ++rptRequestSeqRef.current;
    void Promise.all([
      fetchClassRptItemsForWeek({
        classId: activeClassId,
        week: minggu,
        subject: topTable.values.subjek,
        strictWeek: true,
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
  }, [
    isGuest,
    activeClassId,
    minggu,
    topTable.values.subjek,
    topTable.values.kelas,
  ]);

  const activeWeekNum = useMemo(() => parsePositiveWeek(minggu), [minggu]);

  const effectiveRptSource = useMemo<TraceRptItemRow[]>(() => {
    if (isGuest) {
      return rptItems.length > 0 ? rptItems : allRptItems;
    }
    const strictWeekRows =
      activeWeekNum === null
        ? rptItems
        : rptItems.filter((row) => row.week === activeWeekNum);
    if (strictWeekRows.length > 0) {
      return strictWeekRows;
    }
    return allRptItems;
  }, [isGuest, activeWeekNum, rptItems, allRptItems]);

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
    if (isGuest) {
      setTemaTraceError(GUEST_AI_TRACE_MESSAGE);
      return;
    }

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
        effectiveRptSource: allRptItems.length > 0 ? allRptItems : rptItems,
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
    isGuest,
    isTracingTema,
    activeClassId,
    topTable.values.kelas,
    topTable.values.subjek,
    midTable.values.temaBidangTajuk,
    minggu,
    currentTarikh,
    allRptItems,
    rptItems,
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

  const pullErrors = [
    topTable.pullError,
    midTable.pullError,
    botTable.pullError,
  ].filter((msg): msg is string => Boolean(msg));

  const isAnyPulling =
    topTable.isPulling || midTable.isPulling || botTable.isPulling;

  const handlePullAll = useCallback(async () => {
    await Promise.all([
      topTable.pullTopData(),
      midTable.pullMidData(),
      botTable.pullBotData(),
    ]);
  }, [topTable, midTable, botTable]);

  const handlePullAllVoid = useCallback(() => {
    void handlePullAll();
  }, [handlePullAll]);

  const handleTraceTemaFromRptVoid = useCallback(() => {
    void handleTraceTemaFromRpt();
  }, [handleTraceTemaFromRpt]);

  const handleValidateAll = useCallback(() => {
    const topRes = topTable.validateTopData();
    const midRes = midTable.validateMidData();
    const botRes = botTable.validateBotData();
    return {
      ok: topRes.ok && midRes.ok && botRes.ok,
      top: topRes.data,
      mid: midRes.data,
      bot: botRes.data,
    };
  }, [topTable, midTable, botTable]);

  const handleResetAll = useCallback(() => {
    topTable.resetValues();
    midTable.resetValues();
    botTable.resetValues();
  }, [topTable, midTable, botTable]);

  const effectiveTopValues = useMemo<RphTopValues>(
    () => ({
      ...topTable.values,
      ...(trimmedTeacherName ? { nama: trimmedTeacherName } : {}),
    }),
    [topTable.values, trimmedTeacherName],
  );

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

      <RphFormTableView
        headerColor={headerColor}
        showErrors={showErrors}
        isGuest={isGuest}
        teacherName={trimmedTeacherName}
        todayIso={todayIso}
        {...(tarikh !== undefined ? { tarikh } : {})}
        currentHari={currentHari}
        autoFetchedTopKeys={AUTO_FETCHED_TOP_KEYS}
        topValues={effectiveTopValues}
        topErrors={topTable.errors}
        midValues={midTable.values}
        midErrors={midTable.errors}
        botValues={botTable.values}
        botErrors={botTable.errors}
        hasLoadedClasses={hasLoadedClasses}
        classOptions={isGuest ? [] : classOptions}
        classDropdownItems={classDropdownItems}
        temaDropdownOptions={temaDropdownOptions}
        skDropdownOptions={skDropdownOptions}
        spDropdownOptions={spDropdownOptions}
        temaTraceError={temaTraceError}
        isTracingTema={isTracingTema}
        {...(resolveTopSlot !== undefined ? { resolveTopSlot } : {})}
        {...(resolveMidSlot !== undefined ? { resolveMidSlot } : {})}
        {...(resolveBotSlot !== undefined ? { resolveBotSlot } : {})}
        onTopFieldChange={handleTopFieldChange}
        onSelectClassOption={handleSelectClassOption}
        onMidFieldChange={handleMidFieldChange}
        onTraceTemaFromRpt={handleTraceTemaFromRptVoid}
        onBotFieldChange={botTable.setFieldValue}
        onPullAll={handlePullAllVoid}
        onValidateAll={handleValidateAll}
        onResetAll={handleResetAll}
      />
    </div>
  );
}

export const RphFormMainContain = RphMainContainer;

export default RphMainContainer;