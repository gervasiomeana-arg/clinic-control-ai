import { useState } from 'react';
import { DoorOpen, Edit3, Plus, Stethoscope, Trash2, X } from 'lucide-react';
import type {
  AppLanguage,
  Clinic,
  Professional,
  Room,
} from '../types/clinic.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import { formatCurrency } from '../i18n/formatters.ts';

interface TeamRoomsViewProps {
  clinic: Clinic;
  language: AppLanguage;
  professionals: Professional[];
  rooms: Room[];
  onCreateProfessional: (payload: Record<string, unknown>) => Promise<void>;
  onUpdateProfessional: (id: number, payload: Record<string, unknown>) => Promise<void>;
  onDeleteProfessional: (id: number) => Promise<void>;
  onCreateRoom: (payload: Record<string, unknown>) => Promise<void>;
  onUpdateRoom: (id: number, payload: Record<string, unknown>) => Promise<void>;
  onDeleteRoom: (id: number) => Promise<void>;
}

export function TeamRoomsView({
  clinic,
  language,
  professionals,
  rooms,
  onCreateProfessional,
  onUpdateProfessional,
  onDeleteProfessional,
  onCreateRoom,
  onUpdateRoom,
  onDeleteRoom,
}: TeamRoomsViewProps) {
  const t = TRANSLATIONS[language];
  const [tab, setTab] = useState<'professionals' | 'rooms'>('professionals');

  const [proModal, setProModal] = useState(false);
  const [editingPro, setEditingPro] = useState<Professional | null>(null);
  const [proForm, setProForm] = useState({
    fullName: '',
    specialty: '',
    licenseNumber: '',
    email: '',
    phone: '',
    status: 'available',
    consultationFee: '85',
  });

  const [roomModal, setRoomModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [roomForm, setRoomForm] = useState({
    name: '',
    roomType: 'consultation',
    floor: '1',
    status: 'available',
  });

  const openNewPro = () => {
    setEditingPro(null);
    setProForm({
      fullName: '',
      specialty: '',
      licenseNumber: '',
      email: '',
      phone: '',
      status: 'available',
      consultationFee: '85',
    });
    setProModal(true);
  };

  const openEditPro = (p: Professional) => {
    setEditingPro(p);
    setProForm({
      fullName: p.fullName,
      specialty: p.specialty,
      licenseNumber: p.licenseNumber || '',
      email: p.email || '',
      phone: p.phone || '',
      status: p.status,
      consultationFee: String(p.consultationFee),
    });
    setProModal(true);
  };

  const submitPro = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proForm.fullName.trim() || !proForm.specialty.trim()) return;
    const payload = {
      ...proForm,
      consultationFee: Number(proForm.consultationFee) || 75,
    };
    if (editingPro) {
      await onUpdateProfessional(editingPro.id, payload);
    } else {
      await onCreateProfessional(payload);
    }
    setProModal(false);
  };

  const openNewRoom = () => {
    setEditingRoom(null);
    setRoomForm({
      name: '',
      roomType: 'consultation',
      floor: '1',
      status: 'available',
    });
    setRoomModal(true);
  };

  const openEditRoom = (r: Room) => {
    setEditingRoom(r);
    setRoomForm({
      name: r.name,
      roomType: r.roomType,
      floor: r.floor,
      status: r.status,
    });
    setRoomModal(true);
  };

  const submitRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomForm.name.trim()) return;
    if (editingRoom) {
      await onUpdateRoom(editingRoom.id, roomForm);
    } else {
      await onCreateRoom(roomForm);
    }
    setRoomModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {t.teamRooms.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.teamRooms.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={tab === 'professionals' ? openNewPro : openNewRoom}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>
            {tab === 'professionals'
              ? t.teamRooms.addProfessional
              : t.teamRooms.addRoom}
          </span>
        </button>
      </div>

      {/* Segmented Tab */}
      <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
        <button
          type="button"
          onClick={() => setTab('professionals')}
          className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'professionals'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.teamRooms.professionalsTab} ({professionals.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('rooms')}
          className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'rooms'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.teamRooms.roomsTab} ({rooms.length})
        </button>
      </div>

      {tab === 'professionals' ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {professionals.length === 0 ? (
            <div className="p-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <Stethoscope className="w-8 h-8 mx-auto text-slate-400" />
              <p className="text-sm">{t.teamRooms.emptyPros}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">{t.teamRooms.fullName}</th>
                    <th className="py-3 px-4">{t.teamRooms.specialty}</th>
                    <th className="py-3 px-4">{t.teamRooms.licenseNumber}</th>
                    <th className="py-3 px-4 text-right">{t.teamRooms.consultationFee}</th>
                    <th className="py-3 px-4">{t.teamRooms.status}</th>
                    <th className="py-3 px-4 text-right">{t.schedule.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {professionals.map((pro) => (
                    <tr key={pro.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-900 dark:text-slate-100">
                          {pro.fullName}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {pro.email || pro.phone || '—'}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                        {pro.specialty}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                        {pro.licenseNumber || '—'}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                        {formatCurrency(pro.consultationFee, language, clinic.currency, clinic.country)}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          aria-label={t.teamRooms.status}
                          value={pro.status}
                          onChange={(e) => onUpdateProfessional(pro.id, { status: e.target.value })}
                          className="text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-2.5 py-1.5 cursor-pointer"
                        >
                          {Object.entries(t.teamRooms.proStatuses).map(([key, label]) => (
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
                            onClick={() => openEditPro(pro)}
                            aria-label={t.common.edit}
                            className="p-2 rounded-lg text-slate-500 hover:text-[#0A4D68] dark:text-slate-400 dark:hover:text-sky-400 cursor-pointer"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProfessional(pro.id)}
                            aria-label={t.common.delete}
                            className="p-2 rounded-lg text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {rooms.length === 0 ? (
            <div className="col-span-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <DoorOpen className="w-8 h-8 mx-auto text-slate-400" />
              <p className="text-sm">{t.teamRooms.emptyRooms}</p>
            </div>
          ) : (
            rooms.map((room) => {
              const typeLabel =
                t.teamRooms.roomTypes[room.roomType as keyof typeof t.teamRooms.roomTypes] ||
                room.roomType;
              return (
                <div
                  key={room.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                        {room.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {typeLabel} · {t.teamRooms.floor} {room.floor}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditRoom(room)}
                        aria-label={t.common.edit}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#0A4D68] dark:hover:text-sky-400 cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRoom(room.id)}
                        aria-label={t.common.delete}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {t.teamRooms.status}
                    </span>
                    <select
                      aria-label={t.teamRooms.status}
                      value={room.status}
                      onChange={(e) => onUpdateRoom(room.id, { status: e.target.value })}
                      className="text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-2.5 py-1.5 cursor-pointer"
                    >
                      {Object.entries(t.teamRooms.roomStatuses).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Professional Modal */}
      {proModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                {editingPro ? t.teamRooms.editProfessional : t.teamRooms.addProfessional}
              </h2>
              <button
                type="button"
                onClick={() => setProModal(false)}
                aria-label={t.common.close}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitPro} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.teamRooms.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={proForm.fullName}
                  onChange={(e) => setProForm({ ...proForm, fullName: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.teamRooms.specialty}
                </label>
                <input
                  type="text"
                  required
                  value={proForm.specialty}
                  onChange={(e) => setProForm({ ...proForm, specialty: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.teamRooms.licenseNumber}
                  </label>
                  <input
                    type="text"
                    value={proForm.licenseNumber}
                    onChange={(e) => setProForm({ ...proForm, licenseNumber: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.teamRooms.consultationFee} ({clinic.currency})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    value={proForm.consultationFee}
                    onChange={(e) => setProForm({ ...proForm, consultationFee: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.patients.email}
                  </label>
                  <input
                    type="email"
                    value={proForm.email}
                    onChange={(e) => setProForm({ ...proForm, email: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.teamRooms.status}
                  </label>
                  <select
                    value={proForm.status}
                    onChange={(e) => setProForm({ ...proForm, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {Object.entries(t.teamRooms.proStatuses).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProModal(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white cursor-pointer"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Room Modal */}
      {roomModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                {editingRoom ? t.teamRooms.editRoom : t.teamRooms.addRoom}
              </h2>
              <button
                type="button"
                onClick={() => setRoomModal(false)}
                aria-label={t.common.close}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitRoom} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.teamRooms.roomName}
                </label>
                <input
                  type="text"
                  required
                  value={roomForm.name}
                  onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.teamRooms.roomType}
                </label>
                <select
                  value={roomForm.roomType}
                  onChange={(e) => setRoomForm({ ...roomForm, roomType: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                >
                  {Object.entries(t.teamRooms.roomTypes).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.teamRooms.floor}
                  </label>
                  <input
                    type="text"
                    value={roomForm.floor}
                    onChange={(e) => setRoomForm({ ...roomForm, floor: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.teamRooms.status}
                  </label>
                  <select
                    value={roomForm.status}
                    onChange={(e) => setRoomForm({ ...roomForm, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {Object.entries(t.teamRooms.roomStatuses).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setRoomModal(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white cursor-pointer"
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
