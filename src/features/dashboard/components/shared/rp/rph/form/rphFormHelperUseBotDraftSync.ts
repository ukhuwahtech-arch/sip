// src/features/dashboard/components/shared/rp/rph/form/rphFormHelperUseBotDraftSync.ts
"use client";

import { useCallback, useEffect, useRef } from "react";
import type { RphBotFieldKey } from "./bot-helper/rphBotFields";
import {
  buildAktivitiPdpcFromContext,
  buildObjektifFromStandardPembelajaran,
  buildRefleksiFromContext,
} from "./rphFormHelperBotDraft";

interface UseBotDraftSyncParams {
  standardPembelajaran: string;
  temaBidangTajuk: string;
  objektifPembelajaran: string;
  aktivitiPdpc: string;
  refleksi: string;
  studentCount: number | null;
  setBotFieldValue: (key: RphBotFieldKey, nextValue: string) => void;
}

export function useBotDraftSync({
  standardPembelajaran,
  temaBidangTajuk,
  objektifPembelajaran,
  aktivitiPdpc,
  refleksi,
  studentCount,
  setBotFieldValue,
}: UseBotDraftSyncParams) {
  const setBotFieldRef = useRef(setBotFieldValue);
  setBotFieldRef.current = setBotFieldValue;

  const currentTemaRef = useRef(temaBidangTajuk);
  currentTemaRef.current = temaBidangTajuk;

  const currentObjektifRef = useRef(objektifPembelajaran);
  currentObjektifRef.current = objektifPembelajaran;

  const currentAktivitiRef = useRef(aktivitiPdpc);
  currentAktivitiRef.current = aktivitiPdpc;

  const currentRefleksiRef = useRef(refleksi);
  currentRefleksiRef.current = refleksi;

  const lastAutoDraftObjektifRef = useRef<string>("");
  const lastAutoDraftAktivitiRef = useRef<string>("");
  const lastAutoDraftRefleksiRef = useRef<string>("");

  const syncBotFromSp = useCallback(
    (
      nextSp: string,
      temaOverride?: string,
      countOverride?: number | null,
      objektifOverride?: string,
    ) => {
      const effectiveTema = temaOverride ?? currentTemaRef.current;
      const effectiveCount =
        countOverride !== undefined ? countOverride : studentCount;

      let effectiveObjektif =
        objektifOverride !== undefined
          ? objektifOverride
          : currentObjektifRef.current;

      const draftedObj = buildObjektifFromStandardPembelajaran(nextSp);
      if (draftedObj) {
        const currentObj = currentObjektifRef.current.trim();
        const isEmpty = currentObj.length === 0;
        const isPlaceholder =
          currentObj.toLowerCase() === "pada akhir pdpc, murid dapat..." ||
          currentObj.toLowerCase() === "pada akhir pdpc, murid dapat..";
        const matchesPreviousAutoDraft =
          lastAutoDraftObjektifRef.current.length > 0 &&
          currentObj === lastAutoDraftObjektifRef.current.trim();

        if (isEmpty || isPlaceholder || matchesPreviousAutoDraft) {
          lastAutoDraftObjektifRef.current = draftedObj;
          effectiveObjektif = draftedObj;
          setBotFieldRef.current("objektifPembelajaran", draftedObj);
        }
      }

      const draftedAkt = buildAktivitiPdpcFromContext({
        rawSp: nextSp,
        rawTema: effectiveTema,
      });
      if (draftedAkt) {
        const currentAkt = currentAktivitiRef.current.trim();
        const isEmpty = currentAkt.length === 0;
        const isPlaceholder =
          currentAkt.toLowerCase() === "langkah-langkah pdpc / pak-21 / kbat";
        const matchesPreviousAutoDraft =
          lastAutoDraftAktivitiRef.current.length > 0 &&
          currentAkt === lastAutoDraftAktivitiRef.current.trim();

        if (isEmpty || isPlaceholder || matchesPreviousAutoDraft) {
          lastAutoDraftAktivitiRef.current = draftedAkt;
          setBotFieldRef.current("aktivitiPdpc", draftedAkt);
        }
      }

      const draftedRef = buildRefleksiFromContext({
        rawSp: nextSp,
        rawObjektif: effectiveObjektif,
        studentCount: effectiveCount,
      });
      if (draftedRef) {
        const currentRef = currentRefleksiRef.current.trim();
        const isEmpty = currentRef.length === 0;
        const matchesPreviousAutoDraft =
          lastAutoDraftRefleksiRef.current.length > 0 &&
          currentRef === lastAutoDraftRefleksiRef.current.trim();

        if (isEmpty || matchesPreviousAutoDraft) {
          lastAutoDraftRefleksiRef.current = draftedRef;
          setBotFieldRef.current("refleksi", draftedRef);
        }
      }
    },
    [studentCount],
  );

  useEffect(() => {
    if (
      standardPembelajaran.trim() ||
      objektifPembelajaran.trim()
    ) {
      syncBotFromSp(
        standardPembelajaran,
        temaBidangTajuk,
        studentCount,
        objektifPembelajaran,
      );
    }
  }, [
    standardPembelajaran,
    temaBidangTajuk,
    objektifPembelajaran,
    studentCount,
    syncBotFromSp,
  ]);

  return { syncBotFromSp };
}