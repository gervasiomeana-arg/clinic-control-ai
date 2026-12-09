export type AppLanguage = 'es' | 'en' | 'fr' | 'pt' | 'it' | 'de';

export type CurrencyCode =
  | 'USD'
  | 'EUR'
  | 'ARS'
  | 'MXN'
  | 'BRL'
  | 'COP'
  | 'CLP'
  | 'GBP'
  | 'CHF';

export type FacilityType =
  | 'private_practice'
  | 'medical_center'
  | 'small_clinic'
  | 'dental_center'
  | 'rehab_kinesiology'
  | 'diagnostic_center'
  | 'psychology_practice'
  | 'specialty_center';

export type AppointmentStatus =
  | 'scheduled'
  | 'waiting'
  | 'in_consultation'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export type ProfessionalStatus = 'available' | 'in_session' | 'off_duty';

export type RoomStatus = 'available' | 'occupied' | 'maintenance';

export type InvoiceStatus = 'paid' | 'pending' | 'overdue';

export type ExpenseCategory =
  | 'supplies'
  | 'payroll'
  | 'rent'
  | 'equipment'
  | 'utilities'
  | 'services';

export type TrialStatus = 'active' | 'exempt' | 'revoked';

export interface TrialInfo {
  startedAt: string;
  expiresAt: string;
  status: TrialStatus | string;
  enforceTrialLimit: boolean;
  defaultTrialDays: number;
  isAllowed: boolean;
  remainingMs: number;
}

export interface AdminUserRecord {
  id: number;
  uid: string;
  email: string;
  displayName: string | null;
  trialStartedAt: string;
  trialExpiresAt: string;
  trialStatus: TrialStatus | string;
  lastAccessAt: string;
  accessCount: number;
  clinicName: string | null;
}

export interface AccessLogRecord {
  id: number;
  userId: number;
  userEmail: string;
  userName: string | null;
  clinicName: string | null;
  action: string;
  userAgent: string | null;
  accessedAt: string;
}

export interface AdminOverviewPayload {
  enforceTrialLimit: boolean;
  defaultTrialDays: number;
  hasEnvPasscode: boolean;
  users: AdminUserRecord[];
  accessLogs: AccessLogRecord[];
}

export interface Clinic {
  id: number;
  ownerUserId: number;
  name: string;
  facilityType: FacilityType | string;
  language: AppLanguage;
  currency: CurrencyCode | string;
  country: string;
  openingHour: string;
  closingHour: string;
  seeded: boolean;
}

export interface Professional {
  id: number;
  clinicId: number;
  fullName: string;
  specialty: string;
  licenseNumber: string | null;
  email: string | null;
  phone: string | null;
  status: ProfessionalStatus | string;
  consultationFee: number;
}

export interface Room {
  id: number;
  clinicId: number;
  name: string;
  roomType: string;
  floor: string;
  status: RoomStatus | string;
}

export interface Patient {
  id: number;
  clinicId: number;
  fullName: string;
  documentId: string | null;
  email: string | null;
  phone: string | null;
  birthDate: string | null;
  insurance: string | null;
  allergies: string | null;
  clinicalNotes: string | null;
  createdAt?: string | null;
}

export interface Appointment {
  id: number;
  clinicId: number;
  patientId: number;
  professionalId: number;
  roomId: number | null;
  appointmentDate: string;
  startTime: string;
  durationMinutes: number;
  reason: string;
  status: AppointmentStatus | string;
  arrivedAt: string | null;
  notes: string | null;
}

export interface Invoice {
  id: number;
  clinicId: number;
  patientId: number;
  appointmentId: number | null;
  concept: string;
  amount: number;
  status: InvoiceStatus | string;
  dueDate: string;
  paidDate: string | null;
  paymentMethod: string | null;
}

export interface Expense {
  id: number;
  clinicId: number;
  category: ExpenseCategory | string;
  description: string;
  amount: number;
  expenseDate: string;
  vendor: string | null;
}

export interface WorkspacePayload {
  user: {
    id: number;
    uid: string;
    email: string;
    displayName: string | null;
  };
  trial: TrialInfo;
  clinic: Clinic;
  professionals: Professional[];
  rooms: Room[];
  patients: Patient[];
  appointments: Appointment[];
  invoices: Invoice[];
  expenses: Expense[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
