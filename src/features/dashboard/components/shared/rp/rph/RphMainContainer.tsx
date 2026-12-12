// src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx
'use client';

import React from 'react';
import {
  RphForm,
  type RphFormProps,
} from '@/features/dashboard/components/shared/rp/rph/form/RphForm';

export interface RphMainContainerProps {
  className?: string | undefined;
  minggu?: RphFormProps['minggu'];
  data?: RphFormProps['data'];
  pdfOptions?: RphFormProps['pdfOptions'];
  onDelete?: RphFormProps['onDelete'];
  deleteDisabled?: RphFormProps['deleteDisabled'];
  downloadDisabled?: RphFormProps['downloadDisabled'];
}

export function RphMainContainer({
  className = '',
  minggu,
  data,
  pdfOptions,
  onDelete,
  deleteDisabled,
  downloadDisabled,
}: RphMainContainerProps) {
  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope m-0 w-full min-w-0 p-0 font-normal sm:flex sm:min-w-full sm:justify-center ${className}`.trim()}
    >
      <RphForm
        {...(minggu !== undefined ? { minggu } : {})}
        {...(data !== undefined ? { data } : {})}
        {...(pdfOptions !== undefined ? { pdfOptions } : {})}
        {...(onDelete !== undefined ? { onDelete } : {})}
        {...(deleteDisabled !== undefined ? { deleteDisabled } : {})}
        {...(downloadDisabled !== undefined ? { downloadDisabled } : {})}
      />
    </div>
  );
}

export default RphMainContainer;
