const EMAIL_KEY = "maktech_password_reset_email";
const TOKEN_KEY = "maktech_password_reset_token";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

export function savePasswordResetEmail(email: string): void {
  if (!canUseStorage()) return;
  sessionStorage.setItem(EMAIL_KEY, email);
  sessionStorage.removeItem(TOKEN_KEY);
}

export function readPasswordResetEmail(): string | null {
  if (!canUseStorage()) return null;
  return sessionStorage.getItem(EMAIL_KEY);
}

export function savePasswordResetToken(token: string): void {
  if (!canUseStorage()) return;
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function readPasswordResetToken(): string | null {
  if (!canUseStorage()) return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function clearPasswordResetSession(): void {
  if (!canUseStorage()) return;
  sessionStorage.removeItem(EMAIL_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
}
