// src/app/(dashboard)/dashboard/layout.tsx
import React from 'react';
import { DashboardAuthGuard } from '@/features/authentication/components/DashboardAuthGuard';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps): React.ReactElement {
  return <DashboardAuthGuard>{children}</DashboardAuthGuard>;
}