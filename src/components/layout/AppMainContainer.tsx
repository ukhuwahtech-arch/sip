// src/components/layout/AppMainContainer.tsx
'use client';

import type { ReactNode } from 'react';

export interface AppMainContainerProps {
  children: ReactNode;
  className?: string;
}

export function AppMainContainer({
  children,
  className = '',
}: AppMainContainerProps) {
  return (
    <div className={`w-full max-w-6xl rounded-none ${className}`.trim()}>
      {children}
    </div>
  );
}

export default AppMainContainer;