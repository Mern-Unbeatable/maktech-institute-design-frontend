const EMAIL_KEY = "maktech_password_reset_email";
const OTP_KEY = "maktech_password_reset_otp";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

export function savePasswordResetEmail(email: string): void {
  if (!canUseStorage()) return;
  sessionStorage.setItem(EMAIL_KEY, email);
  sessionStorage.removeItem(OTP_KEY);
}

export function readPasswordResetEmail(): string | null {
  if (!canUseStorage()) return null;
  return sessionStorage.getItem(EMAIL_KEY);
}

export function savePasswordResetOtp(otp: string): void {
  if (!canUseStorage()) return;
  sessionStorage.setItem(OTP_KEY, otp);
}

export function readPasswordResetOtp(): string | null {
  if (!canUseStorage()) return null;
  return sessionStorage.getItem(OTP_KEY);
}

export function clearPasswordResetSession(): void {
  if (!canUseStorage()) return;
  sessionStorage.removeItem(EMAIL_KEY);
  sessionStorage.removeItem(OTP_KEY);
}
