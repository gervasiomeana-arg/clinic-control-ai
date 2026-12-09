import { useState } from 'react';
import { Moon, Sun, ShieldCheck, Globe } from 'lucide-react';
import type { AppLanguage } from '../types/clinic.ts';
import { LANGUAGE_META, TRANSLATIONS } from '../i18n/translations.ts';
import { BrandLogo } from './BrandLogo.tsx';
import { signInWithGoogle } from '../lib/firebase.ts';

interface AuthGateProps {
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function AuthGate({
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
}: AuthGateProps) {
  const t = TRANSLATIONS[language];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error('Sign in failed:', err);
      setError(t.auth.authError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <BrandLogo />
          <div className="flex items-center gap-3 shrink-0">
            <label className="sr-only" htmlFor="auth-lang-select">
              {t.topbar.language}
            </label>
            <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800">
              <Globe className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <select
                id="auth-lang-select"
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
                className="bg-transparent text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                {Object.values(LANGUAGE_META).map((lang) => (
                  <option
                    key={lang.code}
                    value={lang.code}
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                  >
                    {lang.nativeName}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.topbar.lightMode : t.topbar.darkMode}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#0A4D68] dark:text-emerald-400">
              {t.brandSlogan}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance leading-tight">
              {t.auth.welcomeTitle}
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {t.auth.welcomeSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleLogin}
              disabled={loading}
              className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] dark:bg-[#0E6A8E] dark:hover:bg-[#0A5370] text-white font-medium text-sm transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              <span>{loading ? t.auth.signingIn : t.auth.signInGoogle}</span>
            </button>
            {error && (
              <p className="text-sm text-rose-600 dark:text-rose-400" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.auth.facilityCoverageTitle}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
              {t.auth.facilityCoverageList.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{t.auth.securityNote}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative w-full h-80 lg:h-full min-h-[380px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-900">
            {!imgFailed ? (
              <img
                src="/src/assets/images/clinic_interior_banner_1796847450011.jpg"
                alt="CLINIC CONTROL AI"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0A4D68] to-emerald-800 flex items-center justify-center p-8">
                <BrandLogo />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <p className="font-display text-lg font-semibold">{t.brandName}</p>
                <p className="text-sm text-slate-200">{t.brandSlogan}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
