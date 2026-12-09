import type { AppLanguage, CurrencyCode } from '../types/clinic.ts';
import { LANGUAGE_META } from './translations.ts';

export const CURRENCIES: Array<{ code: CurrencyCode; label: string }> = [
  { code: 'USD', label: 'USD ($)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'ARS', label: 'ARS ($)' },
  { code: 'MXN', label: 'MXN ($)' },
  { code: 'BRL', label: 'BRL (R$)' },
  { code: 'COP', label: 'COP ($)' },
  { code: 'CLP', label: 'CLP ($)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'CHF', label: 'CHF (Fr.)' },
];

export const COUNTRIES: Array<{ code: string; label: string; defaultCurrency: CurrencyCode }> = [
  { code: 'ES', label: 'España', defaultCurrency: 'EUR' },
  { code: 'US', label: 'United States', defaultCurrency: 'USD' },
  { code: 'AR', label: 'Argentina', defaultCurrency: 'ARS' },
  { code: 'MX', label: 'México', defaultCurrency: 'MXN' },
  { code: 'CO', label: 'Colombia', defaultCurrency: 'COP' },
  { code: 'CL', label: 'Chile', defaultCurrency: 'CLP' },
  { code: 'BR', label: 'Brasil', defaultCurrency: 'BRL' },
  { code: 'FR', label: 'France', defaultCurrency: 'EUR' },
  { code: 'PT', label: 'Portugal', defaultCurrency: 'EUR' },
  { code: 'IT', label: 'Italia', defaultCurrency: 'EUR' },
  { code: 'DE', label: 'Deutschland', defaultCurrency: 'EUR' },
  { code: 'CH', label: 'Schweiz / Suisse', defaultCurrency: 'CHF' },
  { code: 'GB', label: 'United Kingdom', defaultCurrency: 'GBP' },
];

export function resolveLocale(language: AppLanguage, country?: string): string {
  if (country && /^[A-Z]{2}$/.test(country)) {
    return `${language}-${country}`;
  }
  return LANGUAGE_META[language]?.defaultLocale || 'es-ES';
}

export function formatCurrency(
  amount: number,
  language: AppLanguage,
  currency: string,
  country?: string,
): string {
  const locale = resolveLocale(language, country);
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function formatNumber(
  value: number,
  language: AppLanguage,
  country?: string,
): string {
  const locale = resolveLocale(language, country);
  return new Intl.NumberFormat(locale).format(value);
}

export function formatDateLocalized(
  ymd: string,
  language: AppLanguage,
  country?: string,
): string {
  if (!ymd) return '—';
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return ymd;
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  const locale = resolveLocale(language, country);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(dt);
}

export function formatTimeLocalized(
  hm: string,
  language: AppLanguage,
  country?: string,
): string {
  if (!hm) return '—';
  const [h, m] = hm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hm;
  const dt = new Date(2026, 0, 1, h, m);
  const locale = resolveLocale(language, country);
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(dt);
}

export function formatMonthShort(
  ym: string,
  language: AppLanguage,
  country?: string,
): string {
  const [y, m] = ym.split('-').map(Number);
  if (Number.isNaN(y) || Number.isNaN(m)) return ym;
  const dt = new Date(y, m - 1, 1);
  const locale = resolveLocale(language, country);
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: '2-digit',
  }).format(dt);
}

export function getTodayYMD(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateTimeLocalized(
  isoString: string,
  language: AppLanguage,
  country?: string,
): string {
  if (!isoString) return '—';
  const dt = new Date(isoString);
  if (Number.isNaN(dt.getTime())) return isoString;
  const locale = resolveLocale(language, country);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dt);
}

export function formatRemainingDuration(
  ms: number,
  units: { days: string; hours: string; minutes: string },
): string {
  if (ms <= 0) return `0${units.minutes}`;
  const totalMinutes = Math.floor(ms / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  if (days > 0) return `${days}${units.days} ${hours}${units.hours}`;
  if (hours > 0) return `${hours}${units.hours} ${mins}${units.minutes}`;
  return `${mins}${units.minutes}`;
}

