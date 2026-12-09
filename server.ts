import express, { type NextFunction, type Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import {
  claimInitialAdminPasscode,
  getAdminOverview,
  getAdminPasscodeStatus,
  issueAdminToken,
  logAccessEvent,
  updateAdminConfig,
  updateUserTrialControl,
  verifyAdminPasscode,
  verifyAdminToken,
} from './src/db/adminService.ts';
import {
  clearClinicRecords,
  createAppointment,
  createExpense,
  createInvoice,
  createPatient,
  createProfessional,
  createRoom,
  deleteAppointment,
  deleteExpense,
  deleteInvoice,
  deletePatient,
  deleteProfessional,
  deleteRoom,
  getOrCreateClinicForUser,
  getOrCreateUser,
  getWorkspaceData,
  seedClinicRecords,
  updateAppointment,
  updateClinicConfig,
  updateInvoice,
  updatePatient,
  updateProfessional,
  updateRoom,
} from './src/db/clinicService.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const app = express();
app.use(express.json({ limit: '1mb' }));

class TrialBlockedError extends Error {
  trial: unknown;
  user: unknown;
  constructor(user: unknown, trial: unknown) {
    super('TRIAL_EXPIRED');
    this.user = user;
    this.trial = trial;
  }
}

async function resolveClinicContext(
  req: AuthRequest,
  options?: { recordAccess?: boolean },
) {
  const uid = req.user!.uid;
  const email = req.user!.email ?? '';
  const name = typeof req.user!.name === 'string' ? req.user!.name : '';
  const userAgent =
    typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : '';
  const { user, trial } = await getOrCreateUser(uid, email, name, {
    recordAccess: options?.recordAccess,
    userAgent,
  });
  if (!trial.isAllowed) {
    throw new TrialBlockedError(user, trial);
  }
  const clinic = await getOrCreateClinicForUser(user.id);
  return { user, trial, clinic };
}

const requireAdminToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const token = req.headers['x-admin-token'];
  if (typeof token !== 'string' || !verifyAdminToken(token, req.user!.uid)) {
    res.status(403).json({ error: 'Admin access locked or expired' });
    return;
  }
  next();
};

function parsePositiveId(raw: string | string[]): number | null {
  const val = Array.isArray(raw) ? raw[0] : raw;
  const parsed = Number(val);
  if (!Number.isInteger(parsed) || parsed <= 0) return null;
  return parsed;
}

// Health endpoint
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// Workspace bootstrap & full sync (records session access & enforces 2-day trial)
app.get('/api/workspace', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { user, trial, clinic } = await resolveClinicContext(req, {
      recordAccess: true,
    });
    const data = await getWorkspaceData(clinic.id);
    res.json({ user, trial, ...data });
  } catch (error) {
    if (error instanceof TrialBlockedError) {
      res.status(403).json({
        error: 'TRIAL_EXPIRED',
        user: error.user,
        trial: error.trial,
      });
      return;
    }
    console.error('Failed to load workspace:', error);
    res.status(500).json({ error: 'Failed to load workspace data' });
  }
});

// Clinic settings
app.patch('/api/clinic', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { clinic } = await resolveClinicContext(req);
    const body = req.body as Record<string, unknown>;
    const updates: Record<string, string> = {};
    const allowedFields = [
      'name',
      'facilityType',
      'language',
      'currency',
      'country',
      'openingHour',
      'closingHour',
    ];
    for (const key of allowedFields) {
      if (typeof body[key] === 'string' && body[key].trim().length > 0) {
        updates[key] = body[key].trim().slice(0, 120);
      }
    }
    const updated = await updateClinicConfig(clinic.id, updates);
    res.json({ clinic: updated });
  } catch (error) {
    console.error('Failed to update clinic:', error);
    res.status(500).json({ error: 'Failed to update clinic settings' });
  }
});

app.post('/api/clinic/reset-demo', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { user, clinic } = await resolveClinicContext(req);
    await seedClinicRecords(clinic.id);
    const data = await getWorkspaceData(clinic.id);
    res.json({ user, ...data });
  } catch (error) {
    console.error('Failed to reset demo data:', error);
    res.status(500).json({ error: 'Failed to reset demo data' });
  }
});

app.post('/api/clinic/clear-data', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { user, clinic } = await resolveClinicContext(req);
    await clearClinicRecords(clinic.id);
    const data = await getWorkspaceData(clinic.id);
    res.json({ user, ...data });
  } catch (error) {
    console.error('Failed to clear clinic data:', error);
    res.status(500).json({ error: 'Failed to clear clinic records' });
  }
});

// Patients CRUD
app.post('/api/patients', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { clinic } = await resolveClinicContext(req);
    const { fullName, documentId, email, phone, birthDate, insurance, allergies, clinicalNotes } =
      req.body as Record<string, unknown>;
    if (typeof fullName !== 'string' || !fullName.trim()) {
      res.status(400).json({ error: 'Patient full name is required' });
      return;
    }
    const patient = await createPatient(clinic.id, {
      fullName: fullName.trim().slice(0, 140),
      documentId: typeof documentId === 'string' ? documentId.trim().slice(0, 60) : '',
      email: typeof email === 'string' ? email.trim().slice(0, 120) : '',
      phone: typeof phone === 'string' ? phone.trim().slice(0, 60) : '',
      birthDate: typeof birthDate === 'string' ? birthDate.trim().slice(0, 20) : '',
      insurance: typeof insurance === 'string' ? insurance.trim().slice(0, 100) : '',
      allergies: typeof allergies === 'string' ? allergies.trim().slice(0, 250) : '',
      clinicalNotes: typeof clinicalNotes === 'string' ? clinicalNotes.trim().slice(0, 1000) : '',
    });
    res.status(201).json({ patient });
  } catch (error) {
    console.error('Failed to create patient:', error);
    res.status(500).json({ error: 'Failed to create patient' });
  }
});

app.patch('/api/patients/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid patient ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    const body = req.body as Record<string, unknown>;
    const updates: Record<string, string> = {};
    for (const k of [
      'fullName',
      'documentId',
      'email',
      'phone',
      'birthDate',
      'insurance',
      'allergies',
      'clinicalNotes',
    ]) {
      if (typeof body[k] === 'string') {
        updates[k] = body[k].trim().slice(0, 1000);
      }
    }
    const patient = await updatePatient(clinic.id, id, updates);
    if (!patient) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }
    res.json({ patient });
  } catch (error) {
    console.error('Failed to update patient:', error);
    res.status(500).json({ error: 'Failed to update patient' });
  }
});

app.delete('/api/patients/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid patient ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    await deletePatient(clinic.id, id);
    res.json({ deleted: true });
  } catch (error) {
    console.error('Failed to delete patient:', error);
    res.status(500).json({ error: 'Failed to delete patient' });
  }
});

// Professionals CRUD
app.post('/api/professionals', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { clinic } = await resolveClinicContext(req);
    const { fullName, specialty, licenseNumber, email, phone, status, consultationFee } =
      req.body as Record<string, unknown>;
    if (typeof fullName !== 'string' || !fullName.trim() || typeof specialty !== 'string' || !specialty.trim()) {
      res.status(400).json({ error: 'Name and specialty are required' });
      return;
    }
    const feeNum = Number(consultationFee);
    const professional = await createProfessional(clinic.id, {
      fullName: fullName.trim().slice(0, 140),
      specialty: specialty.trim().slice(0, 120),
      licenseNumber: typeof licenseNumber === 'string' ? licenseNumber.trim().slice(0, 60) : '',
      email: typeof email === 'string' ? email.trim().slice(0, 120) : '',
      phone: typeof phone === 'string' ? phone.trim().slice(0, 60) : '',
      status: typeof status === 'string' ? status.trim() : 'available',
      consultationFee: Number.isFinite(feeNum) && feeNum >= 0 ? feeNum : 75,
    });
    res.status(201).json({ professional });
  } catch (error) {
    console.error('Failed to create professional:', error);
    res.status(500).json({ error: 'Failed to create professional' });
  }
});

app.patch('/api/professionals/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid professional ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    const body = req.body as Record<string, unknown>;
    const updates: Record<string, string | number> = {};
    for (const k of ['fullName', 'specialty', 'licenseNumber', 'email', 'phone', 'status']) {
      if (typeof body[k] === 'string') {
        updates[k] = body[k].trim().slice(0, 140);
      }
    }
    if (body.consultationFee !== undefined) {
      const feeNum = Number(body.consultationFee);
      if (Number.isFinite(feeNum) && feeNum >= 0) {
        updates.consultationFee = feeNum;
      }
    }
    const professional = await updateProfessional(clinic.id, id, updates);
    if (!professional) {
      res.status(404).json({ error: 'Professional not found' });
      return;
    }
    res.json({ professional });
  } catch (error) {
    console.error('Failed to update professional:', error);
    res.status(500).json({ error: 'Failed to update professional' });
  }
});

app.delete('/api/professionals/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid professional ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    await deleteProfessional(clinic.id, id);
    res.json({ deleted: true });
  } catch (error) {
    console.error('Failed to delete professional:', error);
    res.status(500).json({ error: 'Failed to delete professional' });
  }
});

// Rooms CRUD
app.post('/api/rooms', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { clinic } = await resolveClinicContext(req);
    const { name, roomType, floor, status } = req.body as Record<string, unknown>;
    if (typeof name !== 'string' || !name.trim()) {
      res.status(400).json({ error: 'Room name is required' });
      return;
    }
    const room = await createRoom(clinic.id, {
      name: name.trim().slice(0, 100),
      roomType: typeof roomType === 'string' ? roomType.trim() : 'consultation',
      floor: typeof floor === 'string' ? floor.trim().slice(0, 20) : '1',
      status: typeof status === 'string' ? status.trim() : 'available',
    });
    res.status(201).json({ room });
  } catch (error) {
    console.error('Failed to create room:', error);
    res.status(500).json({ error: 'Failed to create room' });
  }
});

app.patch('/api/rooms/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid room ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    const body = req.body as Record<string, unknown>;
    const updates: Record<string, string> = {};
    for (const k of ['name', 'roomType', 'floor', 'status']) {
      if (typeof body[k] === 'string') {
        updates[k] = body[k].trim().slice(0, 100);
      }
    }
    const room = await updateRoom(clinic.id, id, updates);
    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }
    res.json({ room });
  } catch (error) {
    console.error('Failed to update room:', error);
    res.status(500).json({ error: 'Failed to update room' });
  }
});

app.delete('/api/rooms/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid room ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    await deleteRoom(clinic.id, id);
    res.json({ deleted: true });
  } catch (error) {
    console.error('Failed to delete room:', error);
    res.status(500).json({ error: 'Failed to delete room' });
  }
});

// Appointments CRUD
app.post('/api/appointments', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { clinic } = await resolveClinicContext(req);
    const {
      patientId,
      professionalId,
      roomId,
      appointmentDate,
      startTime,
      durationMinutes,
      reason,
      status,
      notes,
    } = req.body as Record<string, unknown>;

    const pId = Number(patientId);
    const prId = Number(professionalId);
    const rId = roomId ? Number(roomId) : null;
    if (
      !Number.isInteger(pId) ||
      !Number.isInteger(prId) ||
      typeof appointmentDate !== 'string' ||
      typeof startTime !== 'string' ||
      typeof reason !== 'string' ||
      !reason.trim()
    ) {
      res.status(400).json({ error: 'Missing required appointment fields' });
      return;
    }
    const dur = Number(durationMinutes);
    const appointment = await createAppointment(clinic.id, {
      patientId: pId,
      professionalId: prId,
      roomId: rId && Number.isInteger(rId) ? rId : null,
      appointmentDate: appointmentDate.trim().slice(0, 20),
      startTime: startTime.trim().slice(0, 10),
      durationMinutes: Number.isInteger(dur) && dur > 0 ? dur : 30,
      reason: reason.trim().slice(0, 200),
      status: typeof status === 'string' ? status.trim() : 'scheduled',
      notes: typeof notes === 'string' ? notes.trim().slice(0, 500) : '',
    });
    res.status(201).json({ appointment });
  } catch (error) {
    console.error('Failed to create appointment:', error);
    res.status(500).json({ error: 'Failed to create appointment' });
  }
});

app.patch('/api/appointments/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid appointment ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    const body = req.body as Record<string, unknown>;
    const updates: Record<string, unknown> = {};

    if (body.patientId !== undefined) updates.patientId = Number(body.patientId);
    if (body.professionalId !== undefined) updates.professionalId = Number(body.professionalId);
    if (body.roomId !== undefined) updates.roomId = body.roomId ? Number(body.roomId) : null;
    if (typeof body.appointmentDate === 'string') updates.appointmentDate = body.appointmentDate.trim();
    if (typeof body.startTime === 'string') updates.startTime = body.startTime.trim();
    if (body.durationMinutes !== undefined) updates.durationMinutes = Number(body.durationMinutes);
    if (typeof body.reason === 'string') updates.reason = body.reason.trim().slice(0, 200);
    if (typeof body.status === 'string') updates.status = body.status.trim();
    if (typeof body.arrivedAt === 'string') updates.arrivedAt = body.arrivedAt.trim();
    if (typeof body.notes === 'string') updates.notes = body.notes.trim().slice(0, 500);

    const appointment = await updateAppointment(clinic.id, id, updates);
    if (!appointment) {
      res.status(404).json({ error: 'Appointment not found' });
      return;
    }
    const data = await getWorkspaceData(clinic.id);
    res.json({ appointment, ...data });
  } catch (error) {
    console.error('Failed to update appointment:', error);
    res.status(500).json({ error: 'Failed to update appointment' });
  }
});

app.delete('/api/appointments/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid appointment ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    await deleteAppointment(clinic.id, id);
    res.json({ deleted: true });
  } catch (error) {
    console.error('Failed to delete appointment:', error);
    res.status(500).json({ error: 'Failed to delete appointment' });
  }
});

// Invoices CRUD
app.post('/api/invoices', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { clinic } = await resolveClinicContext(req);
    const { patientId, appointmentId, concept, amount, status, dueDate, paidDate, paymentMethod } =
      req.body as Record<string, unknown>;
    const pId = Number(patientId);
    const amt = Number(amount);
    if (!Number.isInteger(pId) || typeof concept !== 'string' || !concept.trim() || !Number.isFinite(amt) || amt <= 0) {
      res.status(400).json({ error: 'Valid patient, concept, and positive amount are required' });
      return;
    }
    const invoice = await createInvoice(clinic.id, {
      patientId: pId,
      appointmentId: appointmentId ? Number(appointmentId) : null,
      concept: concept.trim().slice(0, 200),
      amount: amt,
      status: typeof status === 'string' ? status.trim() : 'pending',
      dueDate: typeof dueDate === 'string' && dueDate ? dueDate.trim() : new Date().toISOString().slice(0, 10),
      paidDate: typeof paidDate === 'string' ? paidDate.trim() : '',
      paymentMethod: typeof paymentMethod === 'string' ? paymentMethod.trim() : 'card',
    });
    res.status(201).json({ invoice });
  } catch (error) {
    console.error('Failed to create invoice:', error);
    res.status(500).json({ error: 'Failed to create invoice' });
  }
});

app.patch('/api/invoices/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid invoice ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    const body = req.body as Record<string, unknown>;
    const updates: Record<string, string | number> = {};
    if (typeof body.concept === 'string') updates.concept = body.concept.trim().slice(0, 200);
    if (body.amount !== undefined && Number.isFinite(Number(body.amount))) {
      updates.amount = Number(body.amount);
    }
    if (typeof body.status === 'string') updates.status = body.status.trim();
    if (typeof body.dueDate === 'string') updates.dueDate = body.dueDate.trim();
    if (typeof body.paidDate === 'string') updates.paidDate = body.paidDate.trim();
    if (typeof body.paymentMethod === 'string') updates.paymentMethod = body.paymentMethod.trim();

    const invoice = await updateInvoice(clinic.id, id, updates);
    if (!invoice) {
      res.status(404).json({ error: 'Invoice not found' });
      return;
    }
    res.json({ invoice });
  } catch (error) {
    console.error('Failed to update invoice:', error);
    res.status(500).json({ error: 'Failed to update invoice' });
  }
});

app.delete('/api/invoices/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid invoice ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    await deleteInvoice(clinic.id, id);
    res.json({ deleted: true });
  } catch (error) {
    console.error('Failed to delete invoice:', error);
    res.status(500).json({ error: 'Failed to delete invoice' });
  }
});

// Expenses CRUD
app.post('/api/expenses', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { clinic } = await resolveClinicContext(req);
    const { category, description, amount, expenseDate, vendor } = req.body as Record<string, unknown>;
    const amt = Number(amount);
    if (typeof description !== 'string' || !description.trim() || !Number.isFinite(amt) || amt <= 0) {
      res.status(400).json({ error: 'Description and positive amount are required' });
      return;
    }
    const expense = await createExpense(clinic.id, {
      category: typeof category === 'string' ? category.trim() : 'supplies',
      description: description.trim().slice(0, 200),
      amount: amt,
      expenseDate: typeof expenseDate === 'string' && expenseDate ? expenseDate.trim() : new Date().toISOString().slice(0, 10),
      vendor: typeof vendor === 'string' ? vendor.trim().slice(0, 120) : '',
    });
    res.status(201).json({ expense });
  } catch (error) {
    console.error('Failed to create expense:', error);
    res.status(500).json({ error: 'Failed to create expense' });
  }
});

app.delete('/api/expenses/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid expense ID' });
      return;
    }
    const { clinic } = await resolveClinicContext(req);
    await deleteExpense(clinic.id, id);
    res.json({ deleted: true });
  } catch (error) {
    console.error('Failed to delete expense:', error);
    res.status(500).json({ error: 'Failed to delete expense' });
  }
});

// Server-side Gemini Clinical & Administrative AI Assistant
const LANGUAGE_NAMES: Record<string, string> = {
  es: 'Spanish (Español)',
  en: 'English',
  fr: 'French (Français)',
  pt: 'Portuguese (Português)',
  it: 'Italian (Italiano)',
  de: 'German (Deutsch)',
};

app.post('/api/ai/assistant', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({ error: 'AI service key is not configured on the server.' });
      return;
    }

    const { clinic } = await resolveClinicContext(req);
    const data = await getWorkspaceData(clinic.id);
    const { message, history, language } = req.body as {
      message?: string;
      history?: Array<{ role: string; content: string }>;
      language?: string;
    };

    if (typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    const activeLang = LANGUAGE_NAMES[language || clinic.language] || 'Spanish (Español)';
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);
    const monthPrefix = todayStr.slice(0, 7);

    const todayAppointments = data.appointments.filter((a) => a.appointmentDate === todayStr);
    const waitingCount = todayAppointments.filter((a) => a.status === 'waiting').length;
    const pendingCount = todayAppointments.filter((a) => a.status === 'scheduled').length;
    const completedToday = todayAppointments.filter((a) => a.status === 'completed').length;
    const cancelledOrNoShow = data.appointments.filter(
      (a) => a.status === 'cancelled' || a.status === 'no_show',
    ).length;

    const monthlyIncome = data.invoices
      .filter((inv) => inv.status === 'paid' && (inv.paidDate || inv.dueDate).startsWith(monthPrefix))
      .reduce((acc, inv) => acc + inv.amount, 0);
    const dailyIncome = data.invoices
      .filter((inv) => inv.status === 'paid' && (inv.paidDate || inv.dueDate) === todayStr)
      .reduce((acc, inv) => acc + inv.amount, 0);
    const pendingReceivables = data.invoices
      .filter((inv) => inv.status === 'pending' || inv.status === 'overdue')
      .reduce((acc, inv) => acc + inv.amount, 0);
    const overdueInvoices = data.invoices.filter((inv) => inv.status === 'overdue');
    const monthlyExpenses = data.expenses
      .filter((e) => e.expenseDate.startsWith(monthPrefix))
      .reduce((acc, e) => acc + e.amount, 0);
    const occupiedRooms = data.rooms.filter((r) => r.status === 'occupied').length;
    const availablePros = data.professionals.filter((p) => p.status === 'available').length;

    const clinicSnapshot = {
      clinicName: data.clinic.name,
      facilityType: data.clinic.facilityType,
      currency: data.clinic.currency,
      date: todayStr,
      registeredPatients: data.patients.length,
      todayAppointments: todayAppointments.length,
      waitingRoomPatients: waitingCount,
      pendingToday: pendingCount,
      completedToday,
      cancellationsAndNoShows: cancelledOrNoShow,
      availableProfessionals: `${availablePros}/${data.professionals.length}`,
      roomOccupancy: `${occupiedRooms}/${data.rooms.length}`,
      dailyRevenue: dailyIncome,
      monthlyRevenue: monthlyIncome,
      monthlyExpenses,
      netMonthlyMargin: monthlyIncome - monthlyExpenses,
      pendingReceivables,
      overdueInvoicesCount: overdueInvoices.length,
      overdueDetails: overdueInvoices.map((inv) => ({
        concept: inv.concept,
        amount: inv.amount,
        dueDate: inv.dueDate,
      })),
    };

    const systemInstruction = [
      `You are the intelligent healthcare operations and financial advisor inside CLINIC CONTROL AI.`,
      `CRITICAL LANGUAGE RULE: You MUST respond strictly and entirely in ${activeLang}. Never mix other languages into your response.`,
      `Use the clinic's currency (${data.clinic.currency}) when mentioning money.`,
      `Keep answers concise, structured, actionable, and executive-grade for clinic directors, doctors, and administrators.`,
      `Do not diagnose medical conditions; focus on clinic workflow optimization, scheduling, waiting-room flow, occupancy, revenue collection, cost control, and patient retention.`,
      `Live Clinic Telemetry Snapshot: ${JSON.stringify(clinicSnapshot)}`,
    ].join('\n');

    const safeHistory = Array.isArray(history)
      ? history.slice(-6).map((h) => ({
          role: h.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: String(h.content || '').slice(0, 1500) }],
        }))
      : [];

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: [
        ...safeHistory,
        { role: 'user', parts: [{ text: message.trim().slice(0, 2000) }] },
      ],
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const reply = response.text?.trim() || '';
    if (!reply) {
      res.status(502).json({ error: 'Empty response from AI assistant' });
      return;
    }

    res.json({ reply });
  } catch (error) {
    console.error('AI assistant error:', error);
    const errMsg = error instanceof Error ? error.message : 'AI assistant error';
    res.status(500).json({ error: errMsg });
  }
});

// Administration Module Routes (Passcode-protected + Firebase Auth)
app.get('/api/admin/status', requireAuth, async (req: AuthRequest, res) => {
  try {
    const status = await getAdminPasscodeStatus();
    const token = req.headers['x-admin-token'];
    const unlocked =
      typeof token === 'string' && verifyAdminToken(token, req.user!.uid);
    res.json({ ...status, unlocked });
  } catch (error) {
    console.error('Failed to read admin status:', error);
    res.status(500).json({ error: 'Failed to check admin status' });
  }
});

app.post('/api/admin/claim', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { passcode } = req.body as { passcode?: unknown };
    if (typeof passcode !== 'string' || passcode.trim().length < 4) {
      res.status(400).json({ error: 'Passcode must be at least 4 characters' });
      return;
    }
    const claimed = await claimInitialAdminPasscode(passcode.trim());
    if (!claimed) {
      res.status(409).json({ error: 'Admin passcode is already configured' });
      return;
    }
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    const name = typeof req.user!.name === 'string' ? req.user!.name : '';
    const { user } = await getOrCreateUser(uid, email, name);
    await logAccessEvent({
      userId: user.id,
      userEmail: user.email,
      userName: user.displayName,
      action: 'admin_unlock',
      userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : '',
    });
    const token = issueAdminToken(uid);
    res.json({ token });
  } catch (error) {
    console.error('Failed to claim admin passcode:', error);
    res.status(500).json({ error: 'Failed to configure admin passcode' });
  }
});

app.post('/api/admin/unlock', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { passcode } = req.body as { passcode?: unknown };
    if (typeof passcode !== 'string' || !passcode.trim()) {
      res.status(400).json({ error: 'Passcode is required' });
      return;
    }
    const valid = await verifyAdminPasscode(passcode.trim());
    if (!valid) {
      res.status(401).json({ error: 'Invalid admin passcode' });
      return;
    }
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    const name = typeof req.user!.name === 'string' ? req.user!.name : '';
    const { user } = await getOrCreateUser(uid, email, name);
    await logAccessEvent({
      userId: user.id,
      userEmail: user.email,
      userName: user.displayName,
      action: 'admin_unlock',
      userAgent: typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : '',
    });
    const token = issueAdminToken(uid);
    res.json({ token });
  } catch (error) {
    console.error('Failed to unlock admin:', error);
    res.status(500).json({ error: 'Failed to verify admin passcode' });
  }
});

app.get(
  '/api/admin/overview',
  requireAuth,
  requireAdminToken,
  async (_req: AuthRequest, res) => {
    try {
      const overview = await getAdminOverview();
      res.json(overview);
    } catch (error) {
      console.error('Failed to load admin overview:', error);
      res.status(500).json({ error: 'Failed to load administration data' });
    }
  },
);

app.patch(
  '/api/admin/settings',
  requireAuth,
  requireAdminToken,
  async (req: AuthRequest, res) => {
    try {
      const { enforceTrialLimit, defaultTrialDays, newPasscode } = req.body as {
        enforceTrialLimit?: unknown;
        defaultTrialDays?: unknown;
        newPasscode?: unknown;
      };
      await updateAdminConfig({
        enforceTrialLimit:
          typeof enforceTrialLimit === 'boolean' ? enforceTrialLimit : undefined,
        defaultTrialDays:
          typeof defaultTrialDays === 'number' ? defaultTrialDays : undefined,
        newPasscode:
          typeof newPasscode === 'string' && newPasscode.trim().length >= 4
            ? newPasscode.trim()
            : undefined,
      });
      const overview = await getAdminOverview();
      res.json(overview);
    } catch (error) {
      console.error('Failed to update admin settings:', error);
      res.status(500).json({ error: 'Failed to update admin settings' });
    }
  },
);

app.patch(
  '/api/admin/users/:id/trial',
  requireAuth,
  requireAdminToken,
  async (req: AuthRequest, res) => {
    try {
      const targetId = parsePositiveId(req.params.id);
      if (!targetId) {
        res.status(400).json({ error: 'Invalid user ID' });
        return;
      }
      const { mode, days } = req.body as { mode?: unknown; days?: unknown };
      if (
        mode !== 'extend_2d' &&
        mode !== 'exempt' &&
        mode !== 'revoke' &&
        mode !== 'activate'
      ) {
        res.status(400).json({ error: 'Invalid trial mode' });
        return;
      }
      const updated = await updateUserTrialControl(
        targetId,
        mode,
        typeof days === 'number' ? days : 2,
      );
      if (!updated) {
        res.status(404).json({ error: 'User not found' });
        return;
      }
      const overview = await getAdminOverview();
      res.json(overview);
    } catch (error) {
      console.error('Failed to update user trial:', error);
      res.status(500).json({ error: 'Failed to update user trial' });
    }
  },
);

async function startServer() {
  const port = Number(process.env.PORT || 3000);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`CLINIC CONTROL AI server running on http://0.0.0.0:${port}`);
  });
}

startServer();
