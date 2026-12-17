// src/features/authentication/helpers/authenticationErrors.ts
export function resolveAuthErrorMessage(
  errorCode: string | null | undefined
): string | null {
  if (!errorCode) {
    return null;
  }

  switch (errorCode) {
    case 'account_not_found':
      return 'Akaun profil tidak ditemui. Sila daftar akaun baharu atau hubungi pentadbir.';
    case 'email_not_verified':
      return 'Emel anda belum disahkan. Sila semak peti masuk emel (termasuk folder Spam) dan klik pautan pengesahan sebelum log masuk.';
    case 'invalid_credentials':
      return 'Emel tidak ditemui dalam pangkalan data. Sila daftar akaun baharu terlebih dahulu.';
    case 'unauthenticated':
      return 'Sila log masuk terlebih dahulu untuk mengakses Dashboard.';
    case 'callback_failed':
      return 'Pautan pengesahan tidak sah atau telah tamat tempoh. Sila log masuk atau hantar semula emel pengesahan.';
    default:
      return 'Log masuk gagal. Sila semak maklumat anda dan cuba semula.';
  }
}