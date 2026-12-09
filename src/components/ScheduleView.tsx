import { useMemo, useState } from 'react';
import { Calendar, Plus, Search, Trash2, Edit3, X } from 'lucide-react';
import type {
  AppLanguage,
  Appointment,
  Clinic,
  Patient,
  Professional,
  Room,
} from '../types/clinic.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import {
  formatDateLocalized,
  formatTimeLocalized,
  getTodayYMD,
} from '../i18n/formatters.ts';

interface ScheduleViewProps {
  clinic: Clinic;
  language: AppLanguage;
  appointments: Appointment[];
  patients: Patient[];
  professionals: Professional[];
  rooms: Room[];
  onCreateAppointment: (payload: Record<string, unknown>) => Promise<void>;
  onUpdateAppointment: (id: number, payload: Record<string, unknown>) => Promise<void>;
  onDeleteAppointment: (id: number) => Promise<void>;
  openModalTrigger?: number;
}

export function ScheduleView({
  clinic,
  language,
  appointments,
  patients,
  professionals,
  rooms,
  onCreateAppointment,
  onUpdateAppointment,
  onDeleteAppointment,
}: ScheduleViewProps) {
  const t = TRANSLATIONS[language];
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Appointment | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    patientId: '',
    professionalId: '',
    roomId: '',
    appointmentDate: getTodayYMD(),
    startTime: '10:00',
    durationMinutes: '30',
    reason: '',
    status: 'scheduled',
    notes: '',
  });

  const patientMap = useMemo(() => new Map(patients.map((p) => [p.id, p])), [patients]);
  const proMap = useMemo(() => new Map(professionals.map((p) => [p.id, p])), [professionals]);
  const roomMap = useMemo(() => new Map(rooms.map((r) => [r.id, r])), [rooms]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments.filter((app) => {
      if (statusFilter !== 'all' && app.status !== statusFilter) return false;
      if (dateFilter && app.appointmentDate !== dateFilter) return false;
      if (!q) return true;
      const pName = patientMap.get(app.patientId)?.fullName.toLowerCase() || '';
      const prName = proMap.get(app.professionalId)?.fullName.toLowerCase() || '';
      return (
        pName.includes(q) ||
        prName.includes(q) ||
        app.reason.toLowerCase().includes(q)
      );
    });
  }, [appointments, dateFilter, patientMap, proMap, search, statusFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      patientId: patients[0] ? String(patients[0].id) : '',
      professionalId: professionals[0] ? String(professionals[0].id) : '',
      roomId: rooms[0] ? String(rooms[0].id) : '',
      appointmentDate: dateFilter || getTodayYMD(),
      startTime: '10:00',
      durationMinutes: '30',
      reason: '',
      status: 'scheduled',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (app: Appointment) => {
    setEditing(app);
    setForm({
      patientId: String(app.patientId),
      professionalId: String(app.professionalId),
      roomId: app.roomId ? String(app.roomId) : '',
      appointmentDate: app.appointmentDate,
      startTime: app.startTime,
      durationMinutes: String(app.durationMinutes),
      reason: app.reason,
      status: app.status,
      notes: app.notes || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.patientId || !form.professionalId || !form.reason.trim()) return;
    setSaving(true);
    try {
      const payload = {
        patientId: Number(form.patientId),
        professionalId: Number(form.professionalId),
        roomId: form.roomId ? Number(form.roomId) : null,
        appointmentDate: form.appointmentDate,
        startTime: form.startTime,
        durationMinutes: Number(form.durationMinutes) || 30,
        reason: form.reason.trim(),
        status: form.status,
        notes: form.notes.trim(),
      };
      if (editing) {
        await onUpdateAppointment(editing.id, payload);
      } else {
        await onCreateAppointment(payload);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleInlineStatus = async (app: Appointment, nextStatus: string) => {
    const arrivedAt =
      nextStatus === 'waiting' && !app.arrivedAt
        ? new Date().toTimeString().slice(0, 5)
        : app.arrivedAt || '';
    await onUpdateAppointment(app.id, { status: nextStatus, arrivedAt });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {t.schedule.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.schedule.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          disabled={patients.length === 0 || professionals.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-sm font-medium transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.schedule.newAppointment}</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          {(
            ['all', 'scheduled', 'waiting', 'in_consultation', 'completed', 'cancelled', 'no_show'] as const
          ).map((key) => {
            const label =
              key === 'all'
                ? t.schedule.filterAll
                : t.schedule.statuses[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === key
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.schedule.searchPlaceholder}
              className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0A4D68]"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label={t.schedule.filterDate}
              className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0A4D68]"
            />
            {dateFilter && (
              <button
                type="button"
                onClick={() => setDateFilter('')}
                className="text-xs text-[#0A4D68] dark:text-emerald-400 hover:underline whitespace-nowrap cursor-pointer"
              >
                {t.schedule.showAllDates}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              {t.schedule.emptyTitle}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {t.schedule.emptyDesc}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">{t.schedule.date} / {t.schedule.time}</th>
                  <th className="py-3 px-4">{t.schedule.patient}</th>
                  <th className="py-3 px-4">{t.schedule.professional}</th>
                  <th className="py-3 px-4">{t.schedule.room}</th>
                  <th className="py-3 px-4">{t.schedule.reason}</th>
                  <th className="py-3 px-4">{t.schedule.status}</th>
                  <th className="py-3 px-4 text-right">{t.schedule.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {filtered.map((app) => {
                  const patient = patientMap.get(app.patientId);
                  const pro = proMap.get(app.professionalId);
                  const room = app.roomId ? roomMap.get(app.roomId) : undefined;
                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                          {formatDateLocalized(app.appointmentDate, language, clinic.country)}
                        </div>
                        <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {formatTimeLocalized(app.startTime, language, clinic.country)} · {app.durationMinutes} {t.schedule.minutes}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                        {patient?.fullName || '—'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        <div>{pro?.fullName || '—'}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {pro?.specialty}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {room?.name || t.schedule.unassignedRoom}
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 max-w-xs truncate">
                        {app.reason}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          aria-label={t.schedule.status}
                          value={app.status}
                          onChange={(e) => handleInlineStatus(app, e.target.value)}
                          className="text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0A4D68] cursor-pointer"
                        >
                          {Object.entries(t.schedule.statuses).map(([key, label]) => (
                            <option key={key} value={key}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(app)}
                            aria-label={t.common.edit}
                            className="p-2 rounded-lg text-slate-500 hover:text-[#0A4D68] dark:text-slate-400 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteAppointment(app.id)}
                            aria-label={t.common.delete}
                            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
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

      {/* Create / Edit Appointment Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-lg shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                {editing ? t.schedule.editAppointment : t.schedule.newAppointment}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={t.common.close}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.schedule.patient}
                  </label>
                  <select
                    required
                    value={form.patientId}
                    onChange={(e) => setForm({ ...form, patientId: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.schedule.professional}
                  </label>
                  <select
                    required
                    value={form.professionalId}
                    onChange={(e) => setForm({ ...form, professionalId: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {professionals.map((pr) => (
                      <option key={pr.id} value={pr.id}>
                        {pr.fullName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.schedule.date}
                  </label>
                  <input
                    type="date"
                    required
                    value={form.appointmentDate}
                    onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.schedule.time}
                  </label>
                  <input
                    type="time"
                    required
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.schedule.duration} ({t.schedule.minutes})
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={240}
                    value={form.durationMinutes}
                    onChange={(e) => setForm({ ...form, durationMinutes: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.schedule.room}
                  </label>
                  <select
                    value={form.roomId}
                    onChange={(e) => setForm({ ...form, roomId: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="">{t.schedule.unassignedRoom}</option>
                    {rooms.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.schedule.status}
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {Object.entries(t.schedule.statuses).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.schedule.reason}
                </label>
                <input
                  type="text"
                  required
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.schedule.notes}
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-sm font-medium rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white disabled:opacity-60 cursor-pointer"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
