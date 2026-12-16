import type { WaitlistPersonaValue } from '@/content/home';

// Called straight from the browser: the backend rate-limits per visitor IP,
// so proxying through our server would make every visitor share one limit.
const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? '').replace(/\/+$/, '');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const FIRST_NAME_MAX_LENGTH = 50;
export const EMAIL_MAX_LENGTH = 254;

export type WaitlistSignup = {
  firstName: string;
  email: string;
  persona: WaitlistPersonaValue | '';
};

export type WaitlistResult = {
  // 409 from the API: the email is already registered, which is fine for the visitor.
  alreadyJoined: boolean;
  message: string;
};

type WaitlistResponse = {
  success: boolean;
  statusCode: number;
  message?: string;
};

// Codes rather than sentences, so the page can show them in the visitor's language.
export type WaitlistErrorCode = 'generic' | 'rateLimit';

export type WaitlistValidationError =
  | 'firstNameRequired'
  | 'firstNameTooLong'
  | 'emailRequired'
  | 'emailTooLong'
  | 'emailInvalid'
  | 'personaRequired';

export class WaitlistError extends Error {
  constructor(
    readonly code: WaitlistErrorCode,
    // The API's own explanation, in English, when it gave one.
    readonly serverMessage?: string
  ) {
    super(serverMessage || code);
  }
}

// Mirrors the API's rules so obvious mistakes never cost a request; the API re-validates.
export function validateWaitlistSignup(signup: WaitlistSignup): WaitlistValidationError | null {
  if (!signup.firstName) return 'firstNameRequired';
  if (signup.firstName.length > FIRST_NAME_MAX_LENGTH) return 'firstNameTooLong';
  if (!signup.email) return 'emailRequired';
  if (signup.email.length > EMAIL_MAX_LENGTH) return 'emailTooLong';
  if (!EMAIL_PATTERN.test(signup.email)) return 'emailInvalid';
  if (!signup.persona) return 'personaRequired';
  return null;
}

export async function unsubscribeFromWaitlist(token: string): Promise<void> {
  if (!API_BASE_URL) {
    console.error('[waitlist] NEXT_PUBLIC_API_BASE_URL is not set.');
    throw new WaitlistError('generic');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/waitlist/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });
  } catch {
    throw new WaitlistError('generic');
  }

  if (response.status === 429) {
    throw new WaitlistError('rateLimit');
  }

  const result = (await response.json().catch(() => null)) as WaitlistResponse | null;

  if (!response.ok || !result?.success) {
    throw new WaitlistError('generic', result?.message);
  }
}

export async function joinWaitlist(signup: WaitlistSignup): Promise<WaitlistResult> {
  if (!API_BASE_URL) {
    console.error('[waitlist] NEXT_PUBLIC_API_BASE_URL is not set.');
    throw new WaitlistError('generic');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/api/waitlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(signup),
    });
  } catch {
    throw new WaitlistError('generic');
  }

  const result = (await response.json().catch(() => null)) as WaitlistResponse | null;

  if (response.status === 409) {
    return { alreadyJoined: true, message: result?.message || '' };
  }

  if (response.status === 429) {
    throw new WaitlistError('rateLimit');
  }

  if (!response.ok || !result?.success) {
    throw new WaitlistError('generic', result?.message);
  }

  return { alreadyJoined: false, message: result.message || '' };
}
