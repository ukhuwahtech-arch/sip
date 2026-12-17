// src/lib/mail/resend.ts
import { getServerEnv } from '@/lib/env';

export interface SendTransactionalEmailInput {
  to: string;
  subject: string;
  html: string;
}

export async function sendTransactionalEmail(
  input: SendTransactionalEmailInput
): Promise<{ sent: boolean; id?: string }> {
  const env = getServerEnv();

  if (!env.RESEND_API_KEY) {
    // Allow local practice/dev when Resend API key is not configured yet.
    return { sent: false };
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: [input.to],
      subject: input.subject,
      html: input.html,
    }),
  });

  if (!response.ok) {
    throw new Error('EMAIL_DELIVERY_FAILED');
  }

  const payload = (await response.json()) as { id?: string };
  return payload.id ? { sent: true, id: payload.id } : { sent: true };
}