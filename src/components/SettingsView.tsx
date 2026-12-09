import { useEffect, useState } from 'react';
import { Check, RefreshCw, Trash2 } from 'lucide-react';
import type { AppLanguage, Clinic, CurrencyCode } from '../types/clinic.ts';
import { LANGUAGE_META, TRANSLATIONS } from '../i18n/translations.ts';
import { COUNTRIES, CURRENCIES } from '../i18n/formatters.ts';

interface SettingsViewProps {
  clinic: Clinic;
  language: AppLanguage;
  onSaveSettings: (updates: Partial<Clinic>) => Promise<void>;
  onResetDemo: () => Promise<void>;
  onClearData: () => Promise<void>;
}

export function SettingsView({
  clinic,
  language,
  onSaveSettings,
  onResetDemo,
  onClearData,
}: SettingsViewProps) {
  const t = TRANSLATIONS[language];
  const [form, setForm] = useState({
    name: clinic.name,
    facilityType: clinic.facilityType,
    language: clinic.language,
    currency: clinic.currency,
    country: clinic.country,
    openingHour: clinic.openingHour,
    closingHour: clinic.closingHour,
  });
  const [saving, setSaving] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);
  const [confirmMode, setConfirmMode] = useState<'reset' | 'clear' | null>(null);
  const [dataBusy, setDataBusy] = useState(false);

  useEffect(() => {
    setForm({
      name: clinic.name,
      facilityType: clinic.facilityType,
      language: clinic.language,
      currency: clinic.currency,
      country: clinic.country,
      openingHour: clinic.openingHour,
      closingHour: clinic.closingHour,
    });
  }, [clinic]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedBanner(false);
    try {
      await onSaveSettings(form);
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleCountryChange = (countryCode: string) => {
    const match = COUNTRIES.find((c) => c.code === countryCode);
    setForm((prev) => ({
      ...prev,
      country: countryCode,
      currency: match ? match.defaultCurrency : (prev.currency as CurrencyCode),
    }));
  };

  const executeDataAction = async () => {
    if (!confirmMode) return;
    setDataBusy(true);
    try {
      if (confirmMode === 'reset') {
        await onResetDemo();
      } else {
        await onClearData();
      }
      setConfirmMode(null);
    } finally {
      setDataBusy(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {t.settings.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t.settings.subtitle}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.settings.clinicName}
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.settings.facilityType}
            </label>
            <select
              value={form.facilityType}
              onChange={(e) => setForm({ ...form, facilityType: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              {Object.entries(t.settings.facilityTypes).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.settings.language}
            </label>
            <select
              value={form.language}
              onChange={(e) =>
                setForm({ ...form, language: e.target.value as AppLanguage })
              }
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              {Object.values(LANGUAGE_META).map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.settings.country}
            </label>
            <select
              value={form.country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.settings.currency}
            </label>
            <select
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            >
              {CURRENCIES.map((cur) => (
                <option key={cur.code} value={cur.code}>
                  {cur.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.settings.openingHour}
            </label>
            <input
              type="time"
              value={form.openingHour}
              onChange={(e) => setForm({ ...form, openingHour: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {t.settings.closingHour}
            </label>
            <input
              type="time"
              value={form.closingHour}
              onChange={(e) => setForm({ ...form, closingHour: e.target.value })}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800">
          <div>
            {savedBanner && (
              <span className="inline-flex items-center gap-1.5 text-sm text-emerald-700 dark:text-emerald-400 font-medium">
                <Check className="w-4 h-4" />
                {t.settings.savedToast}
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
          >
            {t.settings.saveSettings}
          </button>
        </div>
      </form>

      {/* Data Management */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.settings.dataManagement}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t.settings.dataManagementDesc}
          </p>
        </div>

        {confirmMode ? (
          <div className="p-4 rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-amber-900 dark:text-amber-200">
              {confirmMode === 'reset'
                ? t.settings.confirmReset
                : t.settings.confirmClear}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={dataBusy}
                onClick={() => setConfirmMode(null)}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                disabled={dataBusy}
                onClick={executeDataAction}
                className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-rose-600 hover:bg-rose-700 text-white cursor-pointer"
              >
                {confirmMode === 'reset' ? t.settings.resetDemo : t.settings.clearData}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setConfirmMode('reset')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.settings.resetDemo}</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmMode('clear')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-rose-200 dark:border-rose-900/60 text-sm font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t.settings.clearData}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
