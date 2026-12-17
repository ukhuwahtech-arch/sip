// src/lib/security/errorNormalization.ts
export interface NormalizedAppError {
  code: string;
  message: string;
  status: number;
}

function readStringField(obj: object, key: string): string {
  const record = obj as Record<string, unknown>;
  const val = record[key];
  if (typeof val === 'string') {
    return val;
  }
  if (typeof val === 'number' || typeof val === 'boolean') {
    return String(val);
  }
  return '';
}

export function normalizeAppError(error: unknown): NormalizedAppError {
  const messageText =
    error instanceof Error
      ? error.message
      : typeof error === 'object' && error !== null
        ? readStringField(error, 'message')
        : typeof error === 'string'
          ? error
          : '';

  const codeText =
    typeof error === 'object' && error !== null
      ? readStringField(error, 'code')
      : '';

  const lower = `${messageText} ${codeText}`.toLowerCase();

  if (messageText === 'UNAUTHENTICATED' || codeText === 'UNAUTHENTICATED') {
    return {
      code: 'UNAUTHENTICATED',
      message: 'Sila log masuk untuk meneruskan.',
      status: 401,
    };
  }

  if (
    messageText === 'FORBIDDEN_ACTION' ||
    messageText === 'FORBIDDEN_RESOURCE' ||
    codeText === 'FORBIDDEN_ACTION' ||
    codeText === 'FORBIDDEN_RESOURCE'
  ) {
    return {
      code: codeText || messageText,
      message: 'Anda tidak mempunyai kebenaran untuk tindakan ini.',
      status: 403,
    };
  }

  if (messageText === 'RATE_LIMITED' || codeText === 'RATE_LIMITED') {
    return {
      code: 'RATE_LIMITED',
      message: 'Terlalu banyak percubaan. Sila cuba sebentar lagi.',
      status: 429,
    };
  }

  if (
    lower.includes('email not confirmed') ||
    lower.includes('not confirmed') ||
    lower.includes('email_not_confirmed')
  ) {
    return {
      code: 'EMAIL_NOT_VERIFIED',
      message:
        'Emel anda belum disahkan. Sila semak peti masuk emel (termasuk folder Spam) dan klik pautan pengesahan sebelum log masuk.',
      status: 403,
    };
  }

  if (lower.includes('invalid login credentials')) {
    return {
      code: 'INVALID_CREDENTIALS',
      message:
        'Emel atau kata laluan tidak sah. Sila semak semula kata laluan anda atau klik "Lupa kata laluan?".',
      status: 401,
    };
  }

  if (lower.includes('user already registered')) {
    return {
      code: 'USER_ALREADY_EXISTS',
      message: 'Emel ini telah didaftarkan. Sila log masuk atau sahkan emel anda.',
      status: 409,
    };
  }

  return {
    code: 'INTERNAL_ERROR',
    message: 'Ralat berlaku semasa memproses permintaan anda. Sila cuba lagi.',
    status: 500,
  };
}