// src/features/authentication/components/LogoutButton.tsx
'use client';

import React, { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { signOutAction } from '@/features/authentication/actions/authenticationSessionActions';

export interface LogoutButtonProps {
  className?: string | undefined;
  label?: string | undefined;
}

export function LogoutButton({
  className = '',
  label = 'Log Keluar',
}: LogoutButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      const result = await signOutAction();
      router.push(result.ok ? (result.redirectTo ?? '/login') : '/login');
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={handleLogout}
      className={`neu-button neu-button-danger font-normal ${className}`.trim()}
    >
      {isPending ? 'Keluar...' : label}
    </button>
  );
}

export default LogoutButton;