import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Ban,
  Check,
  Clock,
  Download,
  Eye,
  EyeOff,
  History,
  Infinity as InfinityIcon,
  KeyRound,
  Lock,
  Plus,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type {
  AdminOverviewPayload,
  AdminUserRecord,
  AppLanguage,
} from '../types/clinic.ts';
import { ADMIN_TRANSLATIONS } from '../i18n/adminTranslations.ts';
import {
  formatDateTimeLocalized,
  formatNumber,
  formatRemainingDuration,
  getTodayYMD,
} from '../i18n/formatters.ts';
import { authFetch } from '../lib/firebase.ts';

interface AdminViewProps {
  language: AppLanguage;
  country?: string;
  adminToken: string | null;
  onAdminTokenChange: (token: string | null) => void;
  onTrialsUpdated?: () => void;
}

export function AdminView({
  language,
  country,
  adminToken,
  onAdminTokenChange,
  onTrialsUpdated,
}: AdminViewProps) {
  const at = ADMIN_TRANSLATIONS[language];

  const [checkingStatus, setCheckingStatus] = useState(true);
  const [configured, setConfigured] = useState<boolean>(true);
  const [unlocked, setUnlocked] = useState<boolean>(false);

  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [overview, setOverview] = useState<AdminOverviewPayload | null>(null);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [tab, setTab] = useState<'users' | 'history'>('users');
  const [search, setSearch] = useState('');

  const [policyForm, setPolicyForm] = useState({
    enforceTrialLimit: true,
    defaultTrialDays: '2',
    newPasscode: '',
  });
  const [policySaved, setPolicySaved] = useState(false);
  const [savingPolicy, setSavingPolicy] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState<number | null>(null);

  const loadStatus = useCallback(async () => {
    setCheckingStatus(true);
    try {
      const res = await authFetch('/api/admin/status', {
        headers: adminToken ? { 'x-admin-token': adminToken } : {},
      });
      if (!res.ok) throw new Error('Status check failed');
      const data = (await res.json()) as {
        configured: boolean;
        unlocked: boolean;
      };
      setConfigured(data.configured);
      setUnlocked(data.unlocked);
      if (!data.unlocked && adminToken) {
        onAdminTokenChange(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCheckingStatus(false);
    }
  }, [adminToken, onAdminTokenChange]);

  const loadOverview = useCallback(async (tokenToUse: string) => {
    setLoadingOverview(true);
    try {
      const res = await authFetch('/api/admin/overview', {
        headers: { 'x-admin-token': tokenToUse },
      });
      if (res.status === 403) {
        onAdminTokenChange(null);
        setUnlocked(false);
        return;
      }
      if (!res.ok) throw new Error('Overview fetch failed');
      const data = (await res.json()) as AdminOverviewPayload;
      setOverview(data);
      setPolicyForm({
        enforceTrialLimit: data.enforceTrialLimit,
        defaultTrialDays: String(data.defaultTrialDays),
        newPasscode: '',
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOverview(false);
    }
  }, [onAdminTokenChange]);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  useEffect(() => {
    if (unlocked && adminToken) {
      loadOverview(adminToken);
    }
  }, [unlocked, adminToken, loadOverview]);

  const handleClaimSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcodeInput.trim().length < 4) {
      setAuthError(at.claimMinLength);
      return;
    }
    if (passcodeInput !== confirmInput) {
      setAuthError(at.claimMismatch);
      return;
    }
    setAuthBusy(true);
    try {
      const res = await authFetch('/api/admin/claim', {
        method: 'POST',
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || at.invalidPasscode);
        return;
      }
      setPasscodeInput('');
      setConfirmInput('');
      onAdminTokenChange(data.token);
      setConfigured(true);
      setUnlocked(true);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passcodeInput.trim()) return;
    setAuthBusy(true);
    try {
      const res = await authFetch('/api/admin/unlock', {
        method: 'POST',
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(at.invalidPasscode);
        return;
      }
      setPasscodeInput('');
      onAdminTokenChange(data.token);
      setUnlocked(true);
    } finally {
      setAuthBusy(false);
    }
  };

  const handlePolicySave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setSavingPolicy(true);
    setPolicySaved(false);
    try {
      const res = await authFetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'x-admin-token': adminToken },
        body: JSON.stringify({
          enforceTrialLimit: policyForm.enforceTrialLimit,
          defaultTrialDays: Number(policyForm.defaultTrialDays) || 2,
          ...(policyForm.newPasscode.trim().length >= 4
            ? { newPasscode: policyForm.newPasscode.trim() }
            : {}),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as AdminOverviewPayload;
        setOverview(data);
        setPolicyForm((prev) => ({ ...prev, newPasscode: '' }));
        setPolicySaved(true);
        setTimeout(() => setPolicySaved(false), 3000);
        onTrialsUpdated?.();
      }
    } finally {
      setSavingPolicy(false);
    }
  };

  const handleUserTrialAction = async (
    userId: number,
    mode: 'extend_2d' | 'exempt' | 'revoke',
  ) => {
    if (!adminToken) return;
    setUpdatingUserId(userId);
    try {
      const res = await authFetch(`/api/admin/users/${userId}/trial`, {
        method: 'PATCH',
        headers: { 'x-admin-token': adminToken },
        body: JSON.stringify({
          mode,
          days: Number(policyForm.defaultTrialDays) || 2,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as AdminOverviewPayload;
        setOverview(data);
        onTrialsUpdated?.();
      }
    } finally {
      setUpdatingUserId(null);
    }
  };

  const getUserComputedState = (u: AdminUserRecord) => {
    const now = Date.now();
    const expMs = new Date(u.trialExpiresAt).getTime();
    const remMs = Math.max(0, expMs - now);
    if (u.trialStatus === 'revoked') return { state: 'revoked' as const, remMs: 0 };
    if (u.trialStatus === 'exempt') return { state: 'exempt' as const, remMs };
    if (expMs <= now) return { state: 'expired' as const, remMs: 0 };
    return { state: 'active' as const, remMs };
  };

  const stats = useMemo(() => {
    if (!overview) {
      return { total: 0, active: 0, blockedOrExpired: 0, totalAccesses: 0 };
    }
    let active = 0;
    let blockedOrExpired = 0;
    let totalAccesses = 0;
    overview.users.forEach((u) => {
      totalAccesses += u.accessCount;
      const st = getUserComputedState(u).state;
      if (st === 'active' || st === 'exempt') active += 1;
      else blockedOrExpired += 1;
    });
    return {
      total: overview.users.length,
      active,
      blockedOrExpired,
      totalAccesses,
    };
  }, [overview]);

  const filteredUsers = useMemo(() => {
    if (!overview) return [];
    const q = search.trim().toLowerCase();
    if (!q) return overview.users;
    return overview.users.filter(
      (u) =>
        u.email.toLowerCase().includes(q) ||
        (u.displayName || '').toLowerCase().includes(q) ||
        (u.clinicName || '').toLowerCase().includes(q),
    );
  }, [overview, search]);

  const filteredLogs = useMemo(() => {
    if (!overview) return [];
    const q = search.trim().toLowerCase();
    if (!q) return overview.accessLogs;
    return overview.accessLogs.filter(
      (l) =>
        l.userEmail.toLowerCase().includes(q) ||
        (l.userName || '').toLowerCase().includes(q) ||
        (l.clinicName || '').toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q),
    );
  }, [overview, search]);

  const handleExportHistoryCsv = () => {
    if (!overview) return;
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const header = [
      at.dateCol,
      at.userCol,
      'Email',
      at.clinicCol,
      at.actionCol,
    ]
      .map(esc)
      .join(',');
    const lines = filteredLogs.map((l) =>
      [
        formatDateTimeLocalized(l.accessedAt, language, country),
        l.userName || '',
        l.userEmail,
        l.clinicName || '',
        at.actions[l.action as keyof typeof at.actions] || l.action,
      ]
        .map(esc)
        .join(','),
    );
    const blob = new Blob(['\uFEFF' + [header, ...lines].join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clinic-control-access-history-${getTodayYMD()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (checkingStatus) {
    return (
      <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
        ...
      </div>
    );
  }

  // First-Run Passcode Claim Form (if env var not set and DB has no passcode yet)
  if (!configured) {
    return (
      <div className="max-w-md mx-auto py-10">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0A4D68]/10 dark:bg-sky-500/15 text-[#0A4D68] dark:text-sky-400 flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {at.claimTitle}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {at.claimSubtitle}
              </p>
            </div>
          </div>

          <form onSubmit={handleClaimSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {at.claimPasscodeLabel}
              </label>
              <div className="relative">
                <input
                  type={showPasscode ? 'text' : 'password'}
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full px-3.5 py-2 pr-10 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((s) => !s)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {at.claimConfirmLabel}
              </label>
              <input
                type={showPasscode ? 'text' : 'password'}
                required
                value={confirmInput}
                onChange={(e) => setConfirmInput(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>

            {authError && (
              <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-2.5 px-4 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
            >
              {at.claimSubmit}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Passcode Lock Screen
  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto py-10">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0A4D68]/10 dark:bg-sky-500/15 text-[#0A4D68] dark:text-sky-400 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {at.unlockTitle}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {at.unlockSubtitle}
              </p>
            </div>
          </div>

          <form onSubmit={handleUnlockSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {at.passcodeLabel}
              </label>
              <div className="relative">
                <input
                  type={showPasscode ? 'text' : 'password'}
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full px-3.5 py-2 pr-10 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((s) => !s)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-2.5 px-4 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
            >
              {at.unlockSubmit}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {at.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {at.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onAdminTokenChange(null);
            setUnlocked(false);
            setOverview(null);
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap self-start sm:self-auto"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>{at.lockButton}</span>
        </button>
      </div>

      {/* KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">{at.kpiTesters}</span>
          <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {formatNumber(stats.total, language, country)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">{at.kpiActiveTrials}</span>
          <p className="font-mono text-2xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {formatNumber(stats.active, language, country)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {at.kpiExpiredOrRevoked}
          </span>
          <p className="font-mono text-2xl font-semibold tabular-nums text-rose-600 dark:text-rose-400">
            {formatNumber(stats.blockedOrExpired, language, country)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {at.kpiTotalAccesses}
          </span>
          <p className="font-mono text-2xl font-semibold tabular-nums text-[#0A4D68] dark:text-sky-400">
            {formatNumber(stats.totalAccesses, language, country)}
          </p>
        </div>
      </section>

      {/* Global 2-Day Trial Policy Control */}
      <form
        onSubmit={handlePolicySave}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0A4D68] dark:text-emerald-400" />
              <span>{at.policyTitle}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {at.policySubtitle}
            </p>
          </div>
          {policySaved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <Check className="w-4 h-4" />
              {at.policySaved}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <label className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={policyForm.enforceTrialLimit}
              onChange={(e) =>
                setPolicyForm((prev) => ({
                  ...prev,
                  enforceTrialLimit: e.target.checked,
                }))
              }
              className="w-4 h-4 accent-[#0A4D68]"
            />
            <span className="text-xs font-medium text-slate-800 dark:text-slate-100">
              {at.enforceLabel}
            </span>
          </label>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              {at.trialDaysLabel}
            </label>
            <input
              type="number"
              min={1}
              max={365}
              value={policyForm.defaultTrialDays}
              onChange={(e) =>
                setPolicyForm((prev) => ({
                  ...prev,
                  defaultTrialDays: e.target.value,
                }))
              }
              className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>

          {overview?.hasEnvPasscode ? (
            <div className="text-xs text-slate-500 dark:text-slate-400 py-2">
              {at.envManagedHint}
            </div>
          ) : (
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {at.newPasscodeLabel}
              </label>
              <input
                type="password"
                placeholder={at.newPasscodeHint}
                value={policyForm.newPasscode}
                onChange={(e) =>
                  setPolicyForm((prev) => ({
                    ...prev,
                    newPasscode: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
              />
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingPolicy}
            className="px-4 py-2 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-xs font-medium transition-colors disabled:opacity-60 cursor-pointer"
          >
            {at.savePolicy}
          </button>
        </div>
      </form>

      {/* Tabs + Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setTab('users')}
            className={`inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'users'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{at.tabUsers}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'history'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>{at.tabHistory}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={at.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>
          {tab === 'history' && (
            <button
              type="button"
              onClick={handleExportHistoryCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{at.exportHistoryCsv}</span>
            </button>
          )}
        </div>
      </div>

      {/* Content Table */}
      {loadingOverview ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          ...
        </div>
      ) : tab === 'users' ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {filteredUsers.length === 0 ? (
            <p className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {at.emptyUsers}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">{at.userCol}</th>
                    <th className="py-3 px-4">{at.clinicCol}</th>
                    <th className="py-3 px-4">{at.firstAccessCol}</th>
                    <th className="py-3 px-4">{at.expiresCol}</th>
                    <th className="py-3 px-4">{at.remainingCol}</th>
                    <th className="py-3 px-4 text-right">{at.accessCountCol}</th>
                    <th className="py-3 px-4">{at.statusCol}</th>
                    <th className="py-3 px-4 text-right">{at.actionsCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {filteredUsers.map((u) => {
                    const computed = getUserComputedState(u);
                    const statusLabel = at.statuses[computed.state];
                    const remLabel =
                      computed.state === 'exempt'
                        ? at.unlimitedLabel
                        : computed.state === 'expired' || computed.state === 'revoked'
                          ? at.expiredLabel
                          : formatRemainingDuration(computed.remMs, {
                              days: at.daysUnit,
                              hours: at.hoursUnit,
                              minutes: at.minutesUnit,
                            });

                    return (
                      <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-900 dark:text-slate-100">
                            {u.displayName || u.email}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {u.email}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                          {u.clinicName || '—'}
                        </td>
                        <td className="py-3 px-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {formatDateTimeLocalized(u.trialStartedAt, language, country)}
                        </td>
                        <td className="py-3 px-4 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {u.trialStatus === 'exempt'
                            ? '—'
                            : formatDateTimeLocalized(u.trialExpiresAt, language, country)}
                        </td>
                        <td className="py-3 px-4 text-xs font-mono tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                          {remLabel}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                          {u.accessCount}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span
                            className={`text-xs font-medium ${
                              computed.state === 'active' || computed.state === 'exempt'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={updatingUserId === u.id}
                              onClick={() => handleUserTrialAction(u.id, 'extend_2d')}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>{at.extend2Days}</span>
                            </button>
                            {u.trialStatus !== 'exempt' && (
                              <button
                                type="button"
                                disabled={updatingUserId === u.id}
                                onClick={() => handleUserTrialAction(u.id, 'exempt')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-900/60 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 cursor-pointer"
                              >
                                <InfinityIcon className="w-3 h-3" />
                                <span>{at.grantUnlimited}</span>
                              </button>
                            )}
                            {u.trialStatus !== 'revoked' && (
                              <button
                                type="button"
                                disabled={updatingUserId === u.id}
                                onClick={() => handleUserTrialAction(u.id, 'revoke')}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-rose-200 dark:border-rose-900/60 text-xs font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                              >
                                <Ban className="w-3 h-3" />
                                <span>{at.revokeAccess}</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {filteredLogs.length === 0 ? (
            <p className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {at.emptyHistory}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">{at.dateCol}</th>
                    <th className="py-3 px-4">{at.userCol}</th>
                    <th className="py-3 px-4">{at.clinicCol}</th>
                    <th className="py-3 px-4">{at.actionCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {formatDateTimeLocalized(log.accessedAt, language, country)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {log.userName || log.userEmail}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {log.userEmail}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300">
                        {log.clinicName || '—'}
                      </td>
                      <td className="py-3 px-4 text-xs font-medium text-slate-700 dark:text-slate-200">
                        {at.actions[log.action as keyof typeof at.actions] || log.action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
