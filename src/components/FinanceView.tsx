import { useMemo, useState } from 'react';
import { CheckCircle2, Download, Plus, Receipt, Trash2, X } from 'lucide-react';
import type {
  AppLanguage,
  Clinic,
  Expense,
  Invoice,
  Patient,
} from '../types/clinic.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import {
  formatCurrency,
  formatDateLocalized,
  getTodayYMD,
} from '../i18n/formatters.ts';

interface FinanceViewProps {
  clinic: Clinic;
  language: AppLanguage;
  invoices: Invoice[];
  expenses: Expense[];
  patients: Patient[];
  onCreateInvoice: (payload: Record<string, unknown>) => Promise<void>;
  onUpdateInvoice: (id: number, payload: Record<string, unknown>) => Promise<void>;
  onDeleteInvoice: (id: number) => Promise<void>;
  onCreateExpense: (payload: Record<string, unknown>) => Promise<void>;
  onDeleteExpense: (id: number) => Promise<void>;
}

export function FinanceView({
  clinic,
  language,
  invoices,
  expenses,
  patients,
  onCreateInvoice,
  onUpdateInvoice,
  onDeleteInvoice,
  onCreateExpense,
  onDeleteExpense,
}: FinanceViewProps) {
  const t = TRANSLATIONS[language];
  const [tab, setTab] = useState<'invoices' | 'expenses'>('invoices');
  const [invoiceModal, setInvoiceModal] = useState(false);
  const [expenseModal, setExpenseModal] = useState(false);

  const [invForm, setInvForm] = useState({
    patientId: '',
    concept: '',
    amount: '',
    status: 'pending',
    dueDate: getTodayYMD(),
    paymentMethod: 'card',
  });

  const [expForm, setExpForm] = useState({
    category: 'supplies',
    description: '',
    amount: '',
    expenseDate: getTodayYMD(),
    vendor: '',
  });

  const patientMap = useMemo(() => new Map(patients.map((p) => [p.id, p])), [patients]);

  const summary = useMemo(() => {
    const collected = invoices
      .filter((i) => i.status === 'paid')
      .reduce((acc, i) => acc + i.amount, 0);
    const pending = invoices
      .filter((i) => i.status === 'pending' || i.status === 'overdue')
      .reduce((acc, i) => acc + i.amount, 0);
    const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);
    return { collected, pending, totalExpenses };
  }, [expenses, invoices]);

  const handleExportCsv = () => {
    const esc = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
    const rows: string[] = [];

    if (tab === 'invoices') {
      rows.push(
        [
          t.finance.patient,
          t.finance.concept,
          t.finance.amount,
          t.finance.status,
          t.finance.dueDate,
          t.finance.paidDate,
          t.finance.paymentMethod,
        ]
          .map(esc)
          .join(','),
      );
      invoices.forEach((inv) => {
        rows.push(
          [
            patientMap.get(inv.patientId)?.fullName || '',
            inv.concept,
            inv.amount,
            t.finance.invoiceStatuses[
              inv.status as keyof typeof t.finance.invoiceStatuses
            ] || inv.status,
            inv.dueDate,
            inv.paidDate || '',
            inv.paymentMethod || '',
          ]
            .map(esc)
            .join(','),
        );
      });
    } else {
      rows.push(
        [
          t.finance.expenseDate,
          t.finance.category,
          t.finance.description,
          t.finance.vendor,
          t.finance.amount,
        ]
          .map(esc)
          .join(','),
      );
      expenses.forEach((exp) => {
        rows.push(
          [
            exp.expenseDate,
            t.finance.expenseCategories[
              exp.category as keyof typeof t.finance.expenseCategories
            ] || exp.category,
            exp.description,
            exp.vendor || '',
            exp.amount,
          ]
            .map(esc)
            .join(','),
        );
      });
    }

    const blob = new Blob(['\uFEFF' + rows.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clinic-control-${tab}-${getTodayYMD()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openNewInvoice = () => {
    setInvForm({
      patientId: patients[0] ? String(patients[0].id) : '',
      concept: '',
      amount: '',
      status: 'pending',
      dueDate: getTodayYMD(),
      paymentMethod: 'card',
    });
    setInvoiceModal(true);
  };

  const openNewExpense = () => {
    setExpForm({
      category: 'supplies',
      description: '',
      amount: '',
      expenseDate: getTodayYMD(),
      vendor: '',
    });
    setExpenseModal(true);
  };

  const submitInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(invForm.amount);
    if (!invForm.patientId || !invForm.concept.trim() || !Number.isFinite(amt) || amt <= 0) return;
    await onCreateInvoice({
      patientId: Number(invForm.patientId),
      concept: invForm.concept.trim(),
      amount: amt,
      status: invForm.status,
      dueDate: invForm.dueDate,
      paidDate: invForm.status === 'paid' ? getTodayYMD() : '',
      paymentMethod: invForm.paymentMethod,
    });
    setInvoiceModal(false);
  };

  const submitExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(expForm.amount);
    if (!expForm.description.trim() || !Number.isFinite(amt) || amt <= 0) return;
    await onCreateExpense({
      category: expForm.category,
      description: expForm.description.trim(),
      amount: amt,
      expenseDate: expForm.expenseDate,
      vendor: expForm.vendor.trim(),
    });
    setExpenseModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {t.finance.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.finance.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>{t.finance.exportCsv}</span>
          </button>
          <button
            type="button"
            onClick={tab === 'invoices' ? openNewInvoice : openNewExpense}
            disabled={tab === 'invoices' && patients.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] text-white text-sm font-medium transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>
              {tab === 'invoices' ? t.finance.addInvoice : t.finance.addExpense}
            </span>
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t.dashboard.monthlyRevenue}
          </span>
          <p className="font-mono text-2xl font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {formatCurrency(summary.collected, language, clinic.currency, clinic.country)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t.dashboard.pendingReceivables}
          </span>
          <p className="font-mono text-2xl font-semibold tabular-nums text-amber-700 dark:text-amber-400">
            {formatCurrency(summary.pending, language, clinic.currency, clinic.country)}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t.dashboard.monthlyExpenses}
          </span>
          <p className="font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {formatCurrency(summary.totalExpenses, language, clinic.currency, clinic.country)}
          </p>
        </div>
      </div>

      {/* Segmented Control */}
      <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
        <button
          type="button"
          onClick={() => setTab('invoices')}
          className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'invoices'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.finance.invoicesTab} ({invoices.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('expenses')}
          className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'expenses'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          {t.finance.expensesTab} ({expenses.length})
        </button>
      </div>

      {tab === 'invoices' ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {invoices.length === 0 ? (
            <div className="p-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <Receipt className="w-8 h-8 mx-auto text-slate-400" />
              <p className="text-sm">{t.finance.emptyInvoices}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">{t.finance.dueDate}</th>
                    <th className="py-3 px-4">{t.finance.patient}</th>
                    <th className="py-3 px-4">{t.finance.concept}</th>
                    <th className="py-3 px-4">{t.finance.paymentMethod}</th>
                    <th className="py-3 px-4 text-right">{t.finance.amount}</th>
                    <th className="py-3 px-4">{t.finance.status}</th>
                    <th className="py-3 px-4 text-right">{t.schedule.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {invoices.map((inv) => {
                    const patient = patientMap.get(inv.patientId);
                    const statusLabel =
                      t.finance.invoiceStatuses[
                        inv.status as keyof typeof t.finance.invoiceStatuses
                      ] || inv.status;
                    const methodLabel =
                      t.finance.paymentMethods[
                        (inv.paymentMethod || 'card') as keyof typeof t.finance.paymentMethods
                      ] || inv.paymentMethod;

                    return (
                      <tr key={inv.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                          {formatDateLocalized(inv.dueDate, language, clinic.country)}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                          {patient?.fullName || '—'}
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300 max-w-xs truncate">
                          {inv.concept}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">
                          {methodLabel}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                          {formatCurrency(inv.amount, language, clinic.currency, clinic.country)}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-xs font-medium ${
                              inv.status === 'paid'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : inv.status === 'overdue'
                                  ? 'text-rose-600 dark:text-rose-400'
                                  : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            {inv.status !== 'paid' && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateInvoice(inv.id, {
                                    status: 'paid',
                                    paidDate: getTodayYMD(),
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{t.finance.markPaid}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onDeleteInvoice(inv.id)}
                              aria-label={t.common.delete}
                              className="p-2 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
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
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {expenses.length === 0 ? (
            <div className="p-12 text-center space-y-2 text-slate-500 dark:text-slate-400">
              <Receipt className="w-8 h-8 mx-auto text-slate-400" />
              <p className="text-sm">{t.finance.emptyExpenses}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-4">{t.finance.expenseDate}</th>
                    <th className="py-3 px-4">{t.finance.category}</th>
                    <th className="py-3 px-4">{t.finance.description}</th>
                    <th className="py-3 px-4">{t.finance.vendor}</th>
                    <th className="py-3 px-4 text-right">{t.finance.amount}</th>
                    <th className="py-3 px-4 text-right">{t.schedule.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {expenses.map((exp) => {
                    const catLabel =
                      t.finance.expenseCategories[
                        exp.category as keyof typeof t.finance.expenseCategories
                      ] || exp.category;
                    return (
                      <tr key={exp.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                        <td className="py-3 px-4 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                          {formatDateLocalized(exp.expenseDate, language, clinic.country)}
                        </td>
                        <td className="py-3 px-4 text-xs font-medium text-slate-700 dark:text-slate-300">
                          {catLabel}
                        </td>
                        <td className="py-3 px-4 text-slate-900 dark:text-slate-100">
                          {exp.description}
                        </td>
                        <td className="py-3 px-4 text-slate-500 dark:text-slate-400">
                          {exp.vendor || '—'}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                          {formatCurrency(exp.amount, language, clinic.currency, clinic.country)}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteExpense(exp.id)}
                            aria-label={t.common.delete}
                            className="p-2 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Invoice Modal */}
      {invoiceModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                {t.finance.addInvoice}
              </h2>
              <button
                type="button"
                onClick={() => setInvoiceModal(false)}
                aria-label={t.common.close}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitInvoice} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.finance.patient}
                </label>
                <select
                  required
                  value={invForm.patientId}
                  onChange={(e) => setInvForm({ ...invForm, patientId: e.target.value })}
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
                  {t.finance.concept}
                </label>
                <input
                  type="text"
                  required
                  value={invForm.concept}
                  onChange={(e) => setInvForm({ ...invForm, concept: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.finance.amount} ({clinic.currency})
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    step="0.01"
                    value={invForm.amount}
                    onChange={(e) => setInvForm({ ...invForm, amount: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.finance.dueDate}
                  </label>
                  <input
                    type="date"
                    required
                    value={invForm.dueDate}
                    onChange={(e) => setInvForm({ ...invForm, dueDate: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.finance.paymentMethod}
                  </label>
                  <select
                    value={invForm.paymentMethod}
                    onChange={(e) => setInvForm({ ...invForm, paymentMethod: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {Object.entries(t.finance.paymentMethods).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.finance.status}
                  </label>
                  <select
                    value={invForm.status}
                    onChange={(e) => setInvForm({ ...invForm, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    {Object.entries(t.finance.invoiceStatuses).map(([key, label]) => (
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
                  onClick={() => setInvoiceModal(false)}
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

      {/* Expense Modal */}
      {expenseModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                {t.finance.addExpense}
              </h2>
              <button
                type="button"
                onClick={() => setExpenseModal(false)}
                aria-label={t.common.close}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submitExpense} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.finance.category}
                </label>
                <select
                  value={expForm.category}
                  onChange={(e) => setExpForm({ ...expForm, category: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                >
                  {Object.entries(t.finance.expenseCategories).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.finance.description}
                </label>
                <input
                  type="text"
                  required
                  value={expForm.description}
                  onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.finance.amount} ({clinic.currency})
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    step="0.01"
                    value={expForm.amount}
                    onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                    {t.finance.expenseDate}
                  </label>
                  <input
                    type="date"
                    required
                    value={expForm.expenseDate}
                    onChange={(e) => setExpForm({ ...expForm, expenseDate: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {t.finance.vendor}
                </label>
                <input
                  type="text"
                  value={expForm.vendor}
                  onChange={(e) => setExpForm({ ...expForm, vendor: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setExpenseModal(false)}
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
