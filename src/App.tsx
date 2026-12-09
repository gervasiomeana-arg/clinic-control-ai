import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import {
  Bot,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  RefreshCw,
  Settings,
  Shield,
  Stethoscope,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { auth, authFetch, logOut } from './lib/firebase.ts';
import type {
  AppLanguage,
  Clinic,
  TrialInfo,
  WorkspacePayload,
} from './types/clinic.ts';
import { LANGUAGE_META, TRANSLATIONS } from './i18n/translations.ts';
import { ADMIN_TRANSLATIONS } from './i18n/adminTranslations.ts';
import {
  CURRENCIES,
  formatDateTimeLocalized,
  formatRemainingDuration,
} from './i18n/formatters.ts';
import { BrandLogo } from './components/BrandLogo.tsx';
import { AuthGate } from './components/AuthGate.tsx';
import { DashboardView } from './components/DashboardView.tsx';
import { ScheduleView } from './components/ScheduleView.tsx';
import { PatientsView } from './components/PatientsView.tsx';
import { TeamRoomsView } from './components/TeamRoomsView.tsx';
import { FinanceView } from './components/FinanceView.tsx';
import { AiAssistantView } from './components/AiAssistantView.tsx';
import { SettingsView } from './components/SettingsView.tsx';
import { AdminView } from './components/AdminView.tsx';

type NavTab =
  | 'dashboard'
  | 'schedule'
  | 'patients'
  | 'teamRooms'
  | 'finance'
  | 'aiAssistant'
  | 'settings'
  | 'administration';

export default function App() {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('clinic_control_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  const [language, setLanguage] = useState<AppLanguage>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('clinic_control_lang') as AppLanguage | null;
      if (saved && saved in TRANSLATIONS) return saved;
    }
    return 'es';
  });

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [workspace, setWorkspace] = useState<WorkspacePayload | null>(null);
  const [trialBlocked, setTrialBlocked] = useState<TrialInfo | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [loadingWorkspace, setLoadingWorkspace] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('clinic_control_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('clinic_control_lang', language);
  }, [language]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) {
        setWorkspace(null);
        setTrialBlocked(null);
        setAdminToken(null);
      }
    });
    return unsub;
  }, []);

  const fetchWorkspace = useCallback(async () => {
    if (!auth.currentUser) return;
    setLoadingWorkspace(true);
    setErrorBanner(null);
    try {
      const res = await authFetch('/api/workspace');
      if (res.status === 403) {
        const errBody = (await res.json().catch(() => ({}))) as {
          error?: string;
          trial?: TrialInfo;
        };
        if (errBody.error === 'TRIAL_EXPIRED' && errBody.trial) {
          setWorkspace(null);
          setTrialBlocked(errBody.trial);
          return;
        }
      }
      if (!res.ok) {
        throw new Error('Failed to load workspace');
      }
      const data = (await res.json()) as WorkspacePayload;
      setTrialBlocked(null);
      setWorkspace(data);
      if (data.clinic?.language && data.clinic.language in TRANSLATIONS) {
        setLanguage(data.clinic.language as AppLanguage);
      }
    } catch (err) {
      console.error(err);
      setErrorBanner(TRANSLATIONS[language].common.errorTitle);
    } finally {
      setLoadingWorkspace(false);
    }
  }, [language]);

  useEffect(() => {
    if (authReady && firebaseUser) {
      fetchWorkspace();
    }
  }, [authReady, firebaseUser, fetchWorkspace]);

  const t = TRANSLATIONS[language];
  const at = ADMIN_TRANSLATIONS[language];

  const handleLanguageSwitch = async (nextLang: AppLanguage) => {
    setLanguage(nextLang);
    if (workspace) {
      try {
        const res = await authFetch('/api/clinic', {
          method: 'PATCH',
          body: JSON.stringify({ language: nextLang }),
        });
        if (res.ok) {
          const { clinic } = (await res.json()) as { clinic: Clinic };
          setWorkspace((prev) => (prev ? { ...prev, clinic } : prev));
        }
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleCurrencySwitch = async (nextCurrency: string) => {
    if (!workspace) return;
    try {
      const res = await authFetch('/api/clinic', {
        method: 'PATCH',
        body: JSON.stringify({ currency: nextCurrency }),
      });
      if (res.ok) {
        const { clinic } = (await res.json()) as { clinic: Clinic };
        setWorkspace((prev) => (prev ? { ...prev, clinic } : prev));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const apiMutate = async (url: string, method: string, body?: unknown) => {
    setErrorBanner(null);
    const res = await authFetch(url, {
      method,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    if (!res.ok) {
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      setErrorBanner(errData.error || t.common.errorTitle);
      throw new Error(errData.error || t.common.errorTitle);
    }
    await fetchWorkspace();
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-sm text-slate-600 dark:text-slate-300">
        {t.common.loading}
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <AuthGate
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
    );
  }

  if (!workspace && loadingWorkspace) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-sm text-slate-600 dark:text-slate-300">
        {t.common.loading}
      </div>
    );
  }

  const navItems: Array<{ id: NavTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'schedule', label: t.nav.schedule, icon: CalendarDays },
    { id: 'patients', label: t.nav.patients, icon: Users },
    { id: 'teamRooms', label: t.nav.teamRooms, icon: Stethoscope },
    { id: 'finance', label: t.nav.finance, icon: CircleDollarSign },
    { id: 'aiAssistant', label: t.nav.aiAssistant, icon: Bot },
    { id: 'settings', label: t.nav.settings, icon: Settings },
    { id: 'administration', label: at.navLabel, icon: Shield },
  ];

  const clinic = workspace?.clinic;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Collapsible Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-all duration-200 ${
          sidebarCollapsed ? 'lg:w-[76px]' : 'lg:w-64'
        } ${
          mobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col min-h-0">
          {/* Logo Header */}
          <div className="h-16 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <BrandLogo collapsed={sidebarCollapsed} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={t.common.close}
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0A4D68] text-white dark:bg-[#0E6A8E]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  } ${sidebarCollapsed ? 'lg:justify-center lg:px-0' : ''}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className={sidebarCollapsed ? 'lg:hidden' : ''}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Collapse */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <div
            className={`flex items-center gap-3 p-2 rounded-lg ${
              sidebarCollapsed ? 'lg:justify-center' : ''
            }`}
          >
            <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-700">
              {!avatarFailed ? (
                <img
                  src="/src/assets/images/avatar_medical_director_1796847449235.jpg"
                  alt={firebaseUser.displayName || firebaseUser.email || 'User'}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-[#0A4D68] dark:text-sky-400">
                  {(firebaseUser.email || 'CC').slice(0, 2).toUpperCase()}
                </div>
              )}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {firebaseUser.displayName || clinic?.name || t.brandName}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {firebaseUser.email}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => logOut()}
              title={t.auth.signOut}
              className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap ${
                sidebarCollapsed ? 'lg:justify-center lg:px-0' : ''
              }`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span className={sidebarCollapsed ? 'lg:hidden' : ''}>
                {t.auth.signOut}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={
                sidebarCollapsed ? t.nav.expandSidebar : t.nav.collapseSidebar
              }
              className="hidden lg:inline-flex p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.nav.expandSidebar}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {clinic?.name || t.brandName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800">
              <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <select
                aria-label={t.topbar.language}
                value={language}
                onChange={(e) => handleLanguageSwitch(e.target.value as AppLanguage)}
                className="bg-transparent text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                {Object.values(LANGUAGE_META).map((l) => (
                  <option
                    key={l.code}
                    value={l.code}
                    className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                  >
                    {l.nativeName}
                  </option>
                ))}
              </select>
            </div>

            {/* Currency Switcher */}
            {clinic && (
              <select
                aria-label={t.topbar.currency}
                value={clinic.currency}
                onChange={(e) => handleCurrencySwitch(e.target.value)}
                className="hidden sm:block border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-medium text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                {CURRENCIES.map((cur) => (
                  <option key={cur.code} value={cur.code}>
                    {cur.code}
                  </option>
                ))}
              </select>
            )}

            {/* Refresh */}
            <button
              type="button"
              onClick={() => fetchWorkspace()}
              aria-label={t.topbar.refresh}
              title={t.topbar.refresh}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingWorkspace ? 'animate-spin' : ''}`} />
            </button>

            {/* Light / Dark Toggle */}
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? t.topbar.lightMode : t.topbar.darkMode}
              title={theme === 'dark' ? t.topbar.lightMode : t.topbar.darkMode}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto space-y-6">
          {errorBanner && (
            <div
              role="alert"
              className="p-3.5 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 text-sm text-rose-700 dark:text-rose-300 flex items-center justify-between gap-4"
            >
              <span>{errorBanner}</span>
              <button
                type="button"
                onClick={() => setErrorBanner(null)}
                className="text-xs font-medium underline cursor-pointer"
              >
                {t.common.close}
              </button>
            </div>
          )}

          {workspace?.trial &&
            workspace.trial.enforceTrialLimit &&
            workspace.trial.status === 'active' &&
            activeTab !== 'administration' && (
              <div className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-4">
                <span>
                  {at.trialBannerPrefix}{' '}
                  <strong className="font-mono tabular-nums text-[#0A4D68] dark:text-emerald-400">
                    {formatRemainingDuration(workspace.trial.remainingMs, {
                      days: at.daysUnit,
                      hours: at.hoursUnit,
                      minutes: at.minutesUnit,
                    })}
                  </strong>
                </span>
                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 hidden sm:inline">
                  {at.expiresCol}:{' '}
                  {formatDateTimeLocalized(
                    workspace.trial.expiresAt,
                    language,
                    workspace.clinic.country,
                  )}
                </span>
              </div>
            )}

          {trialBlocked && activeTab !== 'administration' && (
            <div className="max-w-lg mx-auto py-12">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="space-y-2">
                  <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {at.trialExpiredTitle}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {at.trialExpiredSubtitle}
                  </p>
                </div>
                <div className="border-t border-b border-slate-200 dark:border-slate-800 py-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">
                      {at.trialStartedLabel}
                    </span>
                    <span className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
                      {formatDateTimeLocalized(trialBlocked.startedAt, language)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">
                      {at.trialExpiredLabel}
                    </span>
                    <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                      {formatDateTimeLocalized(trialBlocked.expiresAt, language)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => logOut()}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    {t.auth.signOut}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('administration')}
                    className="px-4 py-2 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-xs font-medium cursor-pointer"
                  >
                    {at.trialGoToAdmin}
                  </button>
                </div>
              </div>
            </div>
          )}

          {workspace && activeTab === 'dashboard' && (
            <DashboardView
              clinic={workspace.clinic}
              language={language}
              patients={workspace.patients}
              professionals={workspace.professionals}
              rooms={workspace.rooms}
              appointments={workspace.appointments}
              invoices={workspace.invoices}
              expenses={workspace.expenses}
              onQuickStatusChange={(id, status) =>
                apiMutate(`/api/appointments/${id}`, 'PATCH', {
                  status,
                  ...(status === 'waiting'
                    ? { arrivedAt: new Date().toTimeString().slice(0, 5) }
                    : {}),
                })
              }
              onNavigate={(tab) => setActiveTab(tab as NavTab)}
            />
          )}

          {workspace && activeTab === 'schedule' && (
            <ScheduleView
              clinic={workspace.clinic}
              language={language}
              appointments={workspace.appointments}
              patients={workspace.patients}
              professionals={workspace.professionals}
              rooms={workspace.rooms}
              onCreateAppointment={(payload) =>
                apiMutate('/api/appointments', 'POST', payload)
              }
              onUpdateAppointment={(id, payload) =>
                apiMutate(`/api/appointments/${id}`, 'PATCH', payload)
              }
              onDeleteAppointment={(id) =>
                apiMutate(`/api/appointments/${id}`, 'DELETE')
              }
            />
          )}

          {workspace && activeTab === 'patients' && (
            <PatientsView
              clinic={workspace.clinic}
              language={language}
              patients={workspace.patients}
              appointments={workspace.appointments}
              onCreatePatient={(payload) =>
                apiMutate('/api/patients', 'POST', payload)
              }
              onUpdatePatient={(id, payload) =>
                apiMutate(`/api/patients/${id}`, 'PATCH', payload)
              }
              onDeletePatient={(id) =>
                apiMutate(`/api/patients/${id}`, 'DELETE')
              }
            />
          )}

          {workspace && activeTab === 'teamRooms' && (
            <TeamRoomsView
              clinic={workspace.clinic}
              language={language}
              professionals={workspace.professionals}
              rooms={workspace.rooms}
              onCreateProfessional={(payload) =>
                apiMutate('/api/professionals', 'POST', payload)
              }
              onUpdateProfessional={(id, payload) =>
                apiMutate(`/api/professionals/${id}`, 'PATCH', payload)
              }
              onDeleteProfessional={(id) =>
                apiMutate(`/api/professionals/${id}`, 'DELETE')
              }
              onCreateRoom={(payload) => apiMutate('/api/rooms', 'POST', payload)}
              onUpdateRoom={(id, payload) =>
                apiMutate(`/api/rooms/${id}`, 'PATCH', payload)
              }
              onDeleteRoom={(id) => apiMutate(`/api/rooms/${id}`, 'DELETE')}
            />
          )}

          {workspace && activeTab === 'finance' && (
            <FinanceView
              clinic={workspace.clinic}
              language={language}
              invoices={workspace.invoices}
              expenses={workspace.expenses}
              patients={workspace.patients}
              onCreateInvoice={(payload) =>
                apiMutate('/api/invoices', 'POST', payload)
              }
              onUpdateInvoice={(id, payload) =>
                apiMutate(`/api/invoices/${id}`, 'PATCH', payload)
              }
              onDeleteInvoice={(id) =>
                apiMutate(`/api/invoices/${id}`, 'DELETE')
              }
              onCreateExpense={(payload) =>
                apiMutate('/api/expenses', 'POST', payload)
              }
              onDeleteExpense={(id) =>
                apiMutate(`/api/expenses/${id}`, 'DELETE')
              }
            />
          )}

          {workspace && activeTab === 'aiAssistant' && (
            <AiAssistantView clinic={workspace.clinic} language={language} />
          )}

          {workspace && activeTab === 'settings' && (
            <SettingsView
              clinic={workspace.clinic}
              language={language}
              onSaveSettings={async (updates) => {
                await apiMutate('/api/clinic', 'PATCH', updates);
                if (updates.language && updates.language in TRANSLATIONS) {
                  setLanguage(updates.language as AppLanguage);
                }
              }}
              onResetDemo={() => apiMutate('/api/clinic/reset-demo', 'POST')}
              onClearData={() => apiMutate('/api/clinic/clear-data', 'POST')}
            />
          )}

          {activeTab === 'administration' && (
            <AdminView
              language={language}
              country={workspace?.clinic.country}
              adminToken={adminToken}
              onAdminTokenChange={setAdminToken}
              onTrialsUpdated={() => fetchWorkspace()}
            />
          )}
        </main>
      </div>
    </div>
  );
}
