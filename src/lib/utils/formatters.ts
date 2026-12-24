const BANGLA_DIGITS: readonly string[] = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/**
 * Converts Western digits (0-9) to standard Bengali digits (০-৯).
 */
export function toBanglaDigits(input: number | string): string {
  return String(input).replace(/[0-9]/g, (digit) => {
    const index = parseInt(digit, 10);
    return BANGLA_DIGITS[index] ?? digit;
  });
}

/**
 * Formats a number with locale-appropriate grouping and numeral representation.
 */
export function formatNumber(value: number, locale: string): string {
  if (locale === "bn") {
    try {
      return new Intl.NumberFormat("bn-BD").format(value);
    } catch {
      return toBanglaDigits(new Intl.NumberFormat("en-US").format(value));
    }
  }
  return new Intl.NumberFormat("en-US").format(value);
}

/**
 * Formats monetary amounts with locale and currency symbols.
 */
export function formatCurrency(amount: number, locale: string, currency = "BDT"): string {
  if (locale === "bn") {
    try {
      return new Intl.NumberFormat("bn-BD", {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }).format(amount);
    } catch {
      return `৳ ${toBanglaDigits(new Intl.NumberFormat("en-US").format(amount))}`;
    }
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats timestamps or dates into human-readable strings according to active locale.
 */
export function formatDate(
  date: Date | string,
  locale: string,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  },
): string {
  const targetDate = typeof date === "string" ? new Date(date) : date;
  const targetLocale = locale === "bn" ? "bn-BD" : "en-US";

  try {
    return new Intl.DateTimeFormat(targetLocale, options).format(targetDate);
  } catch {
    return targetDate.toLocaleDateString(targetLocale);
  }
}
