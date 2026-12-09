import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  DoorOpen,
  Play,
  UserCheck,
} from 'lucide-react';
import type {
  AppLanguage,
  Appointment,
  Clinic,
  Expense,
  Invoice,
  Patient,
  Professional,
  Room,
} from '../types/clinic.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import {
  formatCurrency,
  formatMonthShort,
  formatNumber,
  formatTimeLocalized,
  getTodayYMD,
} from '../i18n/formatters.ts';

interface DashboardViewProps {
  clinic: Clinic;
  language: AppLanguage;
  patients: Patient[];
  professionals: Professional[];
  rooms: Room[];
  appointments: Appointment[];
  invoices: Invoice[];
  expenses: Expense[];
  onQuickStatusChange: (appointmentId: number, status: string) => Promise<void>;
  onNavigate: (tab: string) => void;
}

function getMonthKeys(count: number): string[] {
  const now = new Date();
  const keys: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    keys.push(`${y}-${m}`);
  }
  return keys;
}

export function DashboardView({
  clinic,
  language,
  patients,
  professionals,
  rooms,
  appointments,
  invoices,
  expenses,
  onQuickStatusChange,
  onNavigate,
}: DashboardViewProps) {
  const t = TRANSLATIONS[language];
  const todayStr = getTodayYMD();
  const currentMonthKey = todayStr.slice(0, 7);
  const monthKeys = useMemo(() => getMonthKeys(6), []);
  const previousMonthKey = monthKeys[monthKeys.length - 2];

  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);
  const [busyAppId, setBusyAppId] = useState<number | null>(null);

  const metrics = useMemo(() => {
    const todayApps = appointments.filter((a) => a.appointmentDate === todayStr);
    const pendingApps = appointments.filter((a) => a.status === 'scheduled').length;
    const waitingPatients = appointments.filter((a) => a.status === 'waiting');
    const completedApps = appointments.filter((a) => a.status === 'completed').length;
    const cancellationsNoShows = appointments.filter(
      (a) => a.status === 'cancelled' || a.status === 'no_show',
    ).length;

    const availablePros = professionals.filter((p) => p.status === 'available').length;
    const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
    const occupancyPct = rooms.length > 0 ? Math.round((occupiedRooms / rooms.length) * 100) : 0;

    const dailyRevenue = invoices
      .filter((inv) => inv.status === 'paid' && (inv.paidDate || inv.dueDate) === todayStr)
      .reduce((acc, inv) => acc + inv.amount, 0);

    const monthlyRevenue = invoices
      .filter(
        (inv) =>
          inv.status === 'paid' && (inv.paidDate || inv.dueDate).startsWith(currentMonthKey),
      )
      .reduce((acc, inv) => acc + inv.amount, 0);

    const prevMonthRevenue = invoices
      .filter(
        (inv) =>
          inv.status === 'paid' && (inv.paidDate || inv.dueDate).startsWith(previousMonthKey),
      )
      .reduce((acc, inv) => acc + inv.amount, 0);

    const monthlyExpenses = expenses
      .filter((e) => e.expenseDate.startsWith(currentMonthKey))
      .reduce((acc, e) => acc + e.amount, 0);

    const prevMonthExpenses = expenses
      .filter((e) => e.expenseDate.startsWith(previousMonthKey))
      .reduce((acc, e) => acc + e.amount, 0);

    const pendingReceivables = invoices
      .filter((inv) => inv.status === 'pending' || inv.status === 'overdue')
      .reduce((acc, inv) => acc + inv.amount, 0);

    const overdueInvoices = invoices.filter((inv) => inv.status === 'overdue');

    const revenueDeltaPct =
      prevMonthRevenue > 0
        ? Math.round(((monthlyRevenue - prevMonthRevenue) / prevMonthRevenue) * 100)
        : 0;

    const expensesDeltaPct =
      prevMonthExpenses > 0
        ? Math.round(((monthlyExpenses - prevMonthExpenses) / prevMonthExpenses) * 100)
        : 0;

    const series = monthKeys.map((ym) => {
      const rev = invoices
        .filter((inv) => inv.status === 'paid' && (inv.paidDate || inv.dueDate).startsWith(ym))
        .reduce((acc, inv) => acc + inv.amount, 0);
      const exp = expenses
        .filter((e) => e.expenseDate.startsWith(ym))
        .reduce((acc, e) => acc + e.amount, 0);
      return {
        ym,
        label: formatMonthShort(ym, language, clinic.country),
        revenue: rev,
        expenses: exp,
        net: rev - exp,
      };
    });

    const maxSeriesValue = Math.max(
      100,
      ...series.flatMap((s) => [s.revenue, s.expenses]),
    );

    return {
      todayApps,
      pendingApps,
      waitingPatients,
      completedApps,
      cancellationsNoShows,
      availablePros,
      occupiedRooms,
      occupancyPct,
      dailyRevenue,
      monthlyRevenue,
      prevMonthRevenue,
      monthlyExpenses,
      prevMonthExpenses,
      netMargin: monthlyRevenue - monthlyExpenses,
      pendingReceivables,
      overdueInvoices,
      revenueDeltaPct,
      expensesDeltaPct,
      series,
      maxSeriesValue,
    };
  }, [appointments, clinic.country, currentMonthKey, expenses, invoices, language, monthKeys, previousMonthKey, professionals, rooms, todayStr]);

  const patientMap = useMemo(() => {
    const map = new Map<number, Patient>();
    patients.forEach((p) => map.set(p.id, p));
    return map;
  }, [patients]);

  const proMap = useMemo(() => {
    const map = new Map<number, Professional>();
    professionals.forEach((p) => map.set(p.id, p));
    return map;
  }, [professionals]);

  const roomMap = useMemo(() => {
    const map = new Map<number, Room>();
    rooms.forEach((r) => map.set(r.id, r));
    return map;
  }, [rooms]);

  const alerts = useMemo(() => {
    const items: Array<{ id: string; severity: 'critical' | 'warning' | 'info'; title: string; desc: string; count: number; target: string }> = [];
    if (metrics.overdueInvoices.length > 0) {
      items.push({
        id: 'overdue',
        severity: 'critical',
        title: t.dashboard.alertOverdueTitle,
        desc: t.dashboard.alertOverdueDesc,
        count: metrics.overdueInvoices.length,
        target: 'finance',
      });
    }
    if (metrics.waitingPatients.length > 0) {
      items.push({
        id: 'waiting',
        severity: 'info',
        title: t.dashboard.alertWaitingTitle,
        desc: t.dashboard.alertWaitingDesc,
        count: metrics.waitingPatients.length,
        target: 'schedule',
      });
    }
    if (metrics.cancellationsNoShows > 0) {
      items.push({
        id: 'noshow',
        severity: 'warning',
        title: t.dashboard.alertNoShowTitle,
        desc: t.dashboard.alertNoShowDesc,
        count: metrics.cancellationsNoShows,
        target: 'schedule',
      });
    }
    if (metrics.occupancyPct >= 75) {
      items.push({
        id: 'occupancy',
        severity: 'warning',
        title: t.dashboard.alertOccupancyTitle,
        desc: t.dashboard.alertOccupancyDesc,
        count: metrics.occupancyPct,
        target: 'teamRooms',
      });
    }
    return items;
  }, [metrics, t]);

  const activeQueue = useMemo(() => {
    return [...metrics.todayApps].sort((a, b) => {
      const order: Record<string, number> = {
        in_consultation: 0,
        waiting: 1,
        scheduled: 2,
        completed: 3,
        cancelled: 4,
        no_show: 5,
      };
      return (order[a.status] ?? 9) - (order[b.status] ?? 9) || a.startTime.localeCompare(b.startTime);
    });
  }, [metrics.todayApps]);

  const handleStatusUpdate = async (appointmentId: number, nextStatus: string) => {
    setBusyAppId(appointmentId);
    try {
      await onQuickStatusChange(appointmentId, nextStatus);
    } finally {
      setBusyAppId(null);
    }
  };

  const activeHoverPoint =
    metrics.series.find((s) => s.ym === hoveredMonth) ||
    metrics.series[metrics.series.length - 1];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {t.dashboard.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.dashboard.subtitle}
          </p>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <span>{clinic.name}</span>
          <span aria-hidden="true">·</span>
          <span>{clinic.currency}</span>
        </div>
      </div>

      {/* Primary Financial & Capacity KPIs (4 columns) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.dashboard.monthlyRevenue}</span>
            <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400 flex items-center gap-0.5">
              {metrics.revenueDeltaPct >= 0 ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              )}
              {metrics.revenueDeltaPct >= 0 ? `+${metrics.revenueDeltaPct}%` : `${metrics.revenueDeltaPct}%`}
            </span>
          </div>
          <div className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(metrics.monthlyRevenue, language, clinic.currency, clinic.country)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
            <span>{t.dashboard.dailyRevenue}</span>
            <span className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
              {formatCurrency(metrics.dailyRevenue, language, clinic.currency, clinic.country)}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.dashboard.monthlyExpenses}</span>
            <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
              {metrics.expensesDeltaPct >= 0 ? `+${metrics.expensesDeltaPct}%` : `${metrics.expensesDeltaPct}%`} {t.dashboard.vsLastMonth}
            </span>
          </div>
          <div className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(metrics.monthlyExpenses, language, clinic.currency, clinic.country)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
            <span>{t.dashboard.netMargin}</span>
            <span
              className={`font-mono tabular-nums font-medium ${
                metrics.netMargin >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {formatCurrency(metrics.netMargin, language, clinic.currency, clinic.country)}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.dashboard.pendingReceivables}</span>
            <span className="text-amber-700 dark:text-amber-400 font-medium tabular-nums">
              {metrics.overdueInvoices.length} {t.finance.invoiceStatuses.overdue.toLowerCase()}
            </span>
          </div>
          <div className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {formatCurrency(metrics.pendingReceivables, language, clinic.currency, clinic.country)}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onNavigate('finance')}
              className="text-[#0A4D68] dark:text-emerald-400 hover:underline font-medium cursor-pointer"
            >
              {t.nav.finance}
            </button>
            <span className="font-mono tabular-nums">
              {formatNumber(
                invoices.filter((i) => i.status !== 'paid').length,
                language,
                clinic.country,
              )}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.dashboard.roomOccupancy}</span>
            <span className="font-mono tabular-nums text-[#0A4D68] dark:text-emerald-400 font-semibold">
              {metrics.occupancyPct}%
            </span>
          </div>
          <div className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
            {metrics.occupiedRooms} {t.dashboard.ofTotal} {rooms.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800">
            <span>{t.dashboard.availableProfessionals}</span>
            <span className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
              {metrics.availablePros} {t.dashboard.ofTotal} {professionals.length}
            </span>
          </div>
        </div>
      </section>

      {/* Clinical Volume Strip (6 metrics in clean single-elevation row) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
        {[
          { label: t.dashboard.registeredPatients, value: patients.length, accent: 'text-slate-900 dark:text-slate-50' },
          { label: t.dashboard.todayAppointments, value: metrics.todayApps.length, accent: 'text-[#0A4D68] dark:text-sky-400' },
          { label: t.dashboard.pendingAppointments, value: metrics.pendingApps, accent: 'text-slate-900 dark:text-slate-50' },
          { label: t.dashboard.waitingRoom, value: metrics.waitingPatients.length, accent: 'text-amber-600 dark:text-amber-400' },
          { label: t.dashboard.completedConsultations, value: metrics.completedApps, accent: 'text-emerald-700 dark:text-emerald-400' },
          { label: t.dashboard.cancellationsNoShows, value: metrics.cancellationsNoShows, accent: 'text-rose-600 dark:text-rose-400' },
        ].map((stat) => (
          <div key={stat.label} className="p-4 flex flex-col justify-between gap-1">
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {stat.label}
            </span>
            <span className={`font-mono text-xl font-semibold tabular-nums ${stat.accent}`}>
              {formatNumber(stat.value, language, clinic.country)}
            </span>
          </div>
        ))}
      </section>

      {/* Economic Evolution + Month Comparison & Administrative Alerts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Chart (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                {t.dashboard.economicEvolution}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.dashboard.economicEvolutionSub}
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 shrink-0">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#0A4D68] dark:bg-sky-500 inline-block" />
                {t.dashboard.revenueSeries}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                {t.dashboard.expensesSeries}
              </span>
            </div>
          </div>

          {/* Hover summary strip */}
          {activeHoverPoint && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-2.5 px-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-100 uppercase">
                {activeHoverPoint.label}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {t.dashboard.revenueSeries}:{' '}
                <strong className="font-mono tabular-nums text-[#0A4D68] dark:text-sky-400">
                  {formatCurrency(activeHoverPoint.revenue, language, clinic.currency, clinic.country)}
                </strong>
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {t.dashboard.expensesSeries}:{' '}
                <strong className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                  {formatCurrency(activeHoverPoint.expenses, language, clinic.currency, clinic.country)}
                </strong>
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                {t.dashboard.netMargin}:{' '}
                <strong className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                  {formatCurrency(activeHoverPoint.net, language, clinic.currency, clinic.country)}
                </strong>
              </span>
            </div>
          )}

          {/* SVG Bar Chart */}
          <div className="w-full h-56 flex items-end gap-3 sm:gap-5 pt-4">
            {metrics.series.map((item) => {
              const revH = Math.max(4, Math.round((item.revenue / metrics.maxSeriesValue) * 100));
              const expH = Math.max(4, Math.round((item.expenses / metrics.maxSeriesValue) * 100));
              const isHovered = hoveredMonth === item.ym;

              return (
                <button
                  key={item.ym}
                  type="button"
                  onMouseEnter={() => setHoveredMonth(item.ym)}
                  onFocus={() => setHoveredMonth(item.ym)}
                  onClick={() => setHoveredMonth(item.ym)}
                  className={`flex-1 h-full flex flex-col justify-end items-center gap-2 rounded-lg p-1.5 transition-colors cursor-pointer ${
                    isHovered
                      ? 'bg-slate-100/80 dark:bg-slate-800/70'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="w-full flex-1 flex items-end justify-center gap-1.5">
                    <div
                      style={{ height: `${revH}%` }}
                      className="w-1/2 max-w-[26px] rounded-t-md bg-[#0A4D68] dark:bg-sky-500 transition-all duration-200"
                    />
                    <div
                      style={{ height: `${expH}%` }}
                      className="w-1/2 max-w-[26px] rounded-t-md bg-emerald-500/85 dark:bg-emerald-400 transition-all duration-200"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Month-over-month comparison footer */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">
                {t.dashboard.previousMonth}
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {formatCurrency(metrics.prevMonthRevenue, language, clinic.currency, clinic.country)}
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">
                {t.dashboard.currentMonth}
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#0A4D68] dark:text-sky-400">
                {formatCurrency(metrics.monthlyRevenue, language, clinic.currency, clinic.country)}
              </span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block">
                {t.dashboard.monthComparison}
              </span>
              <span
                className={`font-mono text-sm font-semibold tabular-nums ${
                  metrics.revenueDeltaPct >= 0
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {metrics.revenueDeltaPct >= 0 ? `+${metrics.revenueDeltaPct}%` : `${metrics.revenueDeltaPct}%`} {t.dashboard.vsLastMonth}
              </span>
            </div>
          </div>
        </div>

        {/* Administrative Alerts (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
              {t.dashboard.adminAlerts}
            </h2>
            <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              {alerts.length}
            </span>
          </div>

          {alerts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t.dashboard.noAlerts}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {alerts.map((al) => (
                <button
                  key={al.id}
                  type="button"
                  onClick={() => onNavigate(al.target)}
                  className="w-full text-left py-3.5 first:pt-1 last:pb-1 flex items-start gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg px-2 -mx-2 transition-colors cursor-pointer"
                >
                  <AlertTriangle
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      al.severity === 'critical'
                        ? 'text-rose-600 dark:text-rose-400'
                        : al.severity === 'warning'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-[#0A4D68] dark:text-sky-400'
                    }`}
                  />
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {al.title}
                      </span>
                      <span className="font-mono text-xs tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                        {al.id === 'occupancy' ? `${al.count}%` : al.count}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {al.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Row: Waiting Room & Daily Flow + Consultation Room Status */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
              {t.dashboard.waitingQueueTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="text-xs font-medium text-[#0A4D68] dark:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              {t.nav.schedule}
            </button>
          </div>

          {activeQueue.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
              {t.dashboard.waitingQueueEmpty}
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {activeQueue.slice(0, 6).map((app) => {
                const patient = patientMap.get(app.patientId);
                const pro = proMap.get(app.professionalId);
                const room = app.roomId ? roomMap.get(app.roomId) : undefined;
                const statusLabel =
                  t.schedule.statuses[app.status as keyof typeof t.schedule.statuses] ||
                  app.status;

                return (
                  <div
                    key={app.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                          {formatTimeLocalized(app.startTime, language, clinic.country)}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                          {patient?.fullName || '—'}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                        <span>{pro?.fullName || '—'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{room?.name || t.schedule.unassignedRoom}</span>
                        {app.arrivedAt && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {t.dashboard.arrivedAt}: {app.arrivedAt}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-xs font-medium ${
                          app.status === 'in_consultation'
                            ? 'text-[#0A4D68] dark:text-sky-400'
                            : app.status === 'waiting'
                              ? 'text-amber-700 dark:text-amber-400'
                              : app.status === 'completed'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : app.status === 'cancelled' || app.status === 'no_show'
                                  ? 'text-rose-600 dark:text-rose-400'
                                  : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {statusLabel}
                      </span>

                      {app.status === 'scheduled' && (
                        <button
                          type="button"
                          disabled={busyAppId === app.id}
                          onClick={() => handleStatusUpdate(app.id, 'waiting')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>{t.dashboard.checkIn}</span>
                        </button>
                      )}

                      {app.status === 'waiting' && (
                        <button
                          type="button"
                          disabled={busyAppId === app.id}
                          onClick={() => handleStatusUpdate(app.id, 'in_consultation')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>{t.dashboard.startConsultation}</span>
                        </button>
                      )}

                      {app.status === 'in_consultation' && (
                        <button
                          type="button"
                          disabled={busyAppId === app.id}
                          onClick={() => handleStatusUpdate(app.id, 'completed')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t.dashboard.completeVisit}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Room Status Monitor */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
              {t.dashboard.roomStatusTitle}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('teamRooms')}
              className="text-xs font-medium text-[#0A4D68] dark:text-emerald-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              {t.teamRooms.roomsTab}
            </button>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {rooms.map((room) => {
              const roomStatusLabel =
                t.teamRooms.roomStatuses[
                  room.status as keyof typeof t.teamRooms.roomStatuses
                ] || room.status;
              return (
                <div
                  key={room.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <DoorOpen className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {room.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.teamRooms.floor} {room.floor}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-medium whitespace-nowrap ${
                      room.status === 'available'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : room.status === 'occupied'
                          ? 'text-[#0A4D68] dark:text-sky-400'
                          : 'text-amber-700 dark:text-amber-400'
                    }`}
                  >
                    {roomStatusLabel}
                  </span>
                </div>
              );
            })}
            {rooms.length === 0 && (
              <div className="py-6 text-center text-sm text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{t.teamRooms.emptyRooms}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
