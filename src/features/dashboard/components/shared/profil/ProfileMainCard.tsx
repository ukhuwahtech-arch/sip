// src/features/dashboard/components/shared/profil/ProfileMainCard.tsx
'use client';

import React, { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { updateSchoolProfileAction } from './profileActions';
import type { ProfileRecordView } from './ProfilMainContainer';

export interface ProfileFullRecordView extends ProfileRecordView {
  email?: string | null;
  isVerified?: boolean | null;
  verifiedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface ProfileUpdatedPayload {
  fullName: string;
  schoolName: string | null;
  alamatSekolah: string | null;
  avatarUrl: string | null;
}

export interface ProfileMainCardProps {
  profile: ProfileFullRecordView | null;
  email?: string | null;
  isLoading?: boolean;
  className?: string;
  onProfileUpdated?: (updated: ProfileUpdatedPayload) => void;
}

const MAX_AVATAR_BYTES = 250 * 1024;
const ALLOWED_AVATAR_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

function formatRoleLabel(role?: string | null): string {
  if (!role) {
    return '-';
  }

  const normalized = role.trim().toLowerCase();
  if (normalized === 'teacher') {
    return 'Guru';
  }
  if (normalized === 'admin') {
    return 'Pengurusan';
  }

  return role;
}

export function ProfileMainCard({
  profile,
  email,
  isLoading = false,
  className = '',
  onProfileUpdated,
}: ProfileMainCardProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [fullNameDraft, setFullNameDraft] = useState(
    profile?.fullName?.trim() ?? ''
  );
  const [schoolNameDraft, setSchoolNameDraft] = useState(
    profile?.schoolName?.trim() ?? ''
  );
  const [alamatSekolahDraft, setAlamatSekolahDraft] = useState(
    profile?.alamatSekolah?.trim() ?? ''
  );
  const [avatarDraft, setAvatarDraft] = useState<string | null>(
    profile?.avatarUrl ?? null
  );
  const [localFullName, setLocalFullName] = useState<string | null>(
    profile?.fullName ?? null
  );
  const [localSchoolName, setLocalSchoolName] = useState<string | null>(
    profile?.schoolName ?? null
  );
  const [localAlamatSekolah, setLocalAlamatSekolah] = useState<string | null>(
    profile?.alamatSekolah ?? null
  );
  const [localAvatarUrl, setLocalAvatarUrl] = useState<string | null>(
    profile?.avatarUrl ?? null
  );
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [isSaving, startTransition] = useTransition();
  const menuRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const addressTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing) {
      return;
    }
    const nextFullName = profile?.fullName?.trim() ?? '';
    const nextSchool = profile?.schoolName?.trim() ?? '';
    const nextAddress = profile?.alamatSekolah?.trim() ?? '';
    const nextAvatar = profile?.avatarUrl ?? null;
    setLocalFullName(profile?.fullName ?? null);
    setLocalSchoolName(profile?.schoolName ?? null);
    setLocalAlamatSekolah(profile?.alamatSekolah ?? null);
    setLocalAvatarUrl(nextAvatar);
    setFullNameDraft(nextFullName);
    setSchoolNameDraft(nextSchool);
    setAlamatSekolahDraft(nextAddress);
    setAvatarDraft(nextAvatar);
  }, [
    profile?.fullName,
    profile?.schoolName,
    profile?.alamatSekolah,
    profile?.avatarUrl,
    isEditing,
  ]);

  useEffect(() => {
    if (!isEditing) {
      return;
    }
    const el = addressTextareaRef.current;
    if (!el) {
      return;
    }
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [isEditing, alamatSekolahDraft]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  if (isLoading) {
    return (
      <section
        aria-label="Kad Profil Pengguna"
        style={{ fontFamily: 'var(--neu-font-family)' }}
        className={`uni-font-scope neu-card w-full p-6 text-center text-sm font-normal text-slate-500 ${className}`.trim()}
      >
        Memuatkan maklumat profil...
      </section>
    );
  }

  const trimmedUsername = profile?.username?.trim() || '';
  const trimmedFullName = localFullName?.trim() || '';
  const trimmedSchoolName = localSchoolName?.trim() || '';
  const trimmedAlamatSekolah = localAlamatSekolah?.trim() || '';
  const resolvedEmail = email?.trim() || profile?.email?.trim() || '';

  const headerTitle =
    trimmedFullName || trimmedUsername || resolvedEmail || 'Pengguna';
  const activeAvatarUrl = isEditing ? avatarDraft : localAvatarUrl;
  const avatarInitial = headerTitle.charAt(0).toUpperCase();

  const verifiedStatus =
    profile?.isVerified === true
      ? 'Disahkan'
      : profile?.isVerified === false
        ? 'Belum Disahkan'
        : '-';

  function openEditMode() {
    setMenuOpen(false);
    setFeedback(null);
    setFullNameDraft(trimmedFullName);
    setSchoolNameDraft(trimmedSchoolName);
    setAlamatSekolahDraft(trimmedAlamatSekolah);
    setAvatarDraft(localAvatarUrl);
    setIsEditing(true);
  }

  function cancelEditMode() {
    setFeedback(null);
    setFullNameDraft(trimmedFullName);
    setSchoolNameDraft(trimmedSchoolName);
    setAlamatSekolahDraft(trimmedAlamatSekolah);
    setAvatarDraft(localAvatarUrl);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setIsEditing(false);
  }

  function handleAvatarFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    if (!ALLOWED_AVATAR_TYPES.has(file.type)) {
      setFeedback({
        type: 'error',
        text: 'Sila pilih fail gambar JPG, PNG atau WebP.',
      });
      event.target.value = '';
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      setFeedback({
        type: 'error',
        text: 'Saiz gambar avatar mesti 250KB atau ke bawah.',
      });
      event.target.value = '';
      return;
    }

    setFeedback(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarDraft(reader.result);
      }
    };
    reader.onerror = () => {
      setFeedback({
        type: 'error',
        text: 'Gagal membaca fail gambar avatar.',
      });
    };
    reader.readAsDataURL(file);
  }

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const prevFullName = localFullName;
    const prevSchoolName = localSchoolName;
    const prevAlamatSekolah = localAlamatSekolah;
    const prevAvatarUrl = localAvatarUrl;

    const optimisticFullName = fullNameDraft.trim() || trimmedFullName;
    const optimisticSchoolName =
      schoolNameDraft.trim().length > 0 ? schoolNameDraft.trim() : null;
    const optimisticAlamatSekolah =
      alamatSekolahDraft.trim().length > 0 ? alamatSekolahDraft.trim() : null;
    const optimisticAvatarUrl = avatarDraft;

    // Update UI immediately on Simpan click
    setLocalFullName(optimisticFullName);
    setLocalSchoolName(optimisticSchoolName);
    setLocalAlamatSekolah(optimisticAlamatSekolah);
    setLocalAvatarUrl(optimisticAvatarUrl);
    setIsEditing(false);

    startTransition(async () => {
      const result = await updateSchoolProfileAction({
        fullName: fullNameDraft,
        schoolName: schoolNameDraft,
        alamatSekolah: alamatSekolahDraft,
        avatarUrl: avatarDraft,
      });

      if (!result.ok) {
        // Roll back on failure and reopen edit mode with error
        setLocalFullName(prevFullName);
        setLocalSchoolName(prevSchoolName);
        setLocalAlamatSekolah(prevAlamatSekolah);
        setLocalAvatarUrl(prevAvatarUrl);
        setIsEditing(true);
        setFeedback({ type: 'error', text: result.message });
        return;
      }

      const savedFullName = result.data?.fullName?.trim() || optimisticFullName;
      const savedSchool =
        result.data?.schoolName !== undefined
          ? result.data.schoolName
          : optimisticSchoolName;
      const savedAddress =
        result.data?.alamatSekolah !== undefined
          ? result.data.alamatSekolah
          : optimisticAlamatSekolah;
      const savedAvatar =
        result.data?.avatarUrl !== undefined
          ? result.data.avatarUrl
          : optimisticAvatarUrl;

      setLocalFullName(savedFullName);
      setLocalSchoolName(savedSchool);
      setLocalAlamatSekolah(savedAddress);
      setLocalAvatarUrl(savedAvatar);
      setFullNameDraft(savedFullName);
      setSchoolNameDraft(savedSchool?.trim() ?? '');
      setAlamatSekolahDraft(savedAddress?.trim() ?? '');
      setAvatarDraft(savedAvatar);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setFeedback({ type: 'success', text: result.message });

      onProfileUpdated?.({
        fullName: savedFullName,
        schoolName: savedSchool,
        alamatSekolah: savedAddress,
        avatarUrl: savedAvatar,
      });

      router.refresh();
    });
  }

  return (
    <section
      aria-label="Kad Profil Pengguna"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card relative w-full space-y-6 p-6 font-normal ${className}`.trim()}
    >
      <div className="flex items-start justify-between gap-3 border-b border-black/5 pb-5">
        <div className="flex min-w-0 items-center gap-4">
          {activeAvatarUrl ? (
            <img
              src={activeAvatarUrl}
              alt={`Avatar ${headerTitle}`}
              className="h-20 w-20 shrink-0 rounded-full border border-slate-200 object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="neu-deboss flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-2xl font-normal text-slate-700"
            >
              {avatarInitial}
            </div>
          )}

          <div className="min-w-0 space-y-1">
            <h2 className="m-0 truncate text-lg font-medium text-slate-900">
              {headerTitle}
            </h2>
            <p className="m-0 truncate text-xs text-slate-500">
              {formatRoleLabel(profile?.role)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`inline-flex w-fit items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-normal ${
              profile?.isVerified
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            {verifiedStatus}
          </span>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              aria-label="Pilihan profil"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="neu-deboss flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:text-slate-900"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="8" cy="3" r="1.4" />
                <circle cx="8" cy="8" r="1.4" />
                <circle cx="8" cy="13" r="1.4" />
              </svg>
            </button>

            {menuOpen ? (
              <div
                role="menu"
                className="neu-card absolute right-0 z-20 mt-2 w-40 rounded-[var(--neu-border-radius-sm)] border border-black/5 p-1.5 shadow-lg"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={openEditMode}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs font-normal text-slate-800 transition hover:bg-black/5"
                >
                  Edit Profil
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {feedback ? (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`neu-deboss rounded-xl px-4 py-2.5 text-xs ${
            feedback.type === 'error' ? 'text-red-600' : 'text-emerald-700'
          }`}
        >
          {feedback.text}
        </div>
      ) : null}

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <span className="block text-xs text-slate-500">Gambar Avatar</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                ref={fileInputRef}
                id="edit-avatar-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleAvatarFileChange}
                disabled={isSaving}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isSaving}
                className="neu-button !h-auto !min-h-0 whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.95em] !py-[0.55em] text-xs font-normal leading-none text-slate-700 transition disabled:opacity-50"
              >
                Pilih Gambar
              </button>
              {avatarDraft ? (
                <button
                  type="button"
                  onClick={() => {
                    setAvatarDraft(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = '';
                    }
                  }}
                  disabled={isSaving}
                  className="neu-deboss rounded-[var(--neu-border-radius-sm)] px-3 py-1.5 text-xs font-normal text-red-600 transition hover:text-red-700 disabled:opacity-50"
                >
                  Buang Avatar
                </button>
              ) : null}
              <span className="text-xs text-slate-500">
                JPG, PNG, WebP (maks. 250KB)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="edit-full-name"
                className="block text-xs text-slate-500"
              >
                Nama Penuh
              </label>
              <input
                id="edit-full-name"
                type="text"
                value={fullNameDraft}
                onChange={(e) => setFullNameDraft(e.target.value)}
                placeholder="Masukkan nama penuh"
                disabled={isSaving}
                className="neu-input w-full text-sm font-normal text-slate-900"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="edit-school-name"
                className="block text-xs text-slate-500"
              >
                Nama Sekolah
              </label>
              <input
                id="edit-school-name"
                type="text"
                value={schoolNameDraft}
                onChange={(e) => setSchoolNameDraft(e.target.value)}
                placeholder="Contoh: SK Taman Melawati"
                disabled={isSaving}
                className="neu-input w-full text-sm font-normal text-slate-900"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="edit-alamat-sekolah"
                className="block text-xs text-slate-500"
              >
                Alamat Sekolah
              </label>
              <textarea
                ref={addressTextareaRef}
                id="edit-alamat-sekolah"
                rows={2}
                value={alamatSekolahDraft}
                onChange={(e) => setAlamatSekolahDraft(e.target.value)}
                placeholder="Masukkan alamat penuh sekolah"
                disabled={isSaving}
                className="neu-input w-full overflow-hidden text-sm font-normal text-slate-900 [&::-webkit-resizer]:hidden"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={cancelEditMode}
              disabled={isSaving}
              className="neu-button !h-auto !min-h-0 min-w-[5.25rem] whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.95em] !py-[0.55em] text-xs font-normal leading-none text-slate-700 transition disabled:opacity-50 sm:min-w-0 sm:!px-[1.25em] sm:!py-[0.65em] sm:text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="neu-button neu-button-primary !h-auto !min-h-0 min-w-[5.25rem] whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.95em] !py-[0.55em] text-xs font-normal leading-none transition disabled:opacity-50 sm:min-w-0 sm:!px-[1.25em] sm:!py-[0.65em] sm:text-sm"
            >
              {isSaving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </form>
      ) : (
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <dt className="text-xs text-slate-500">Nama Sekolah</dt>
            <dd className="neu-deboss m-0 break-words rounded-xl p-3.5 text-sm">
              {trimmedSchoolName ? (
                <span className="text-slate-900">{trimmedSchoolName}</span>
              ) : (
                <span className="text-red-600">
                  Nama sekolah belum dikemaskini
                </span>
              )}
            </dd>
          </div>

          <div className="space-y-1.5">
            <dt className="text-xs text-slate-500">Alamat Sekolah</dt>
            <dd className="neu-deboss m-0 break-words rounded-xl p-3.5 text-sm">
              {trimmedAlamatSekolah ? (
                <span className="text-slate-900">{trimmedAlamatSekolah}</span>
              ) : (
                <span className="text-red-600">
                  Alamat sekolah belum dikemaskini
                </span>
              )}
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
}

export default ProfileMainCard;