// src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx
"use client";

import React from "react";

export interface RphFormDeleteProps {
  onDelete?: (() => void) | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

export function RphFormDelete({
  onDelete,
  disabled = false,
  label = "Padam",
  className = "",
}: RphFormDeleteProps) {
  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={disabled}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-danger font-normal ${className}`.trim()}
    >
      {label}
    </button>
  );
}

export default RphFormDelete;