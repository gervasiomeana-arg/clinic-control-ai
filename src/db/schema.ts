import { relations } from 'drizzle-orm';
import {
  boolean,
  doublePrecision,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').default(''),
  createdAt: timestamp('created_at').defaultNow(),
});

export const clinics = pgTable('clinics', {
  id: serial('id').primaryKey(),
  ownerUserId: integer('owner_user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  facilityType: text('facility_type').notNull().default('medical_center'),
  language: text('language').notNull().default('es'),
  currency: text('currency').notNull().default('USD'),
  country: text('country').notNull().default('ES'),
  openingHour: text('opening_hour').notNull().default('08:00'),
  closingHour: text('closing_hour').notNull().default('20:00'),
  seeded: boolean('seeded').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow(),
});

export const professionals = pgTable('professionals', {
  id: serial('id').primaryKey(),
  clinicId: integer('clinic_id')
    .references(() => clinics.id, { onDelete: 'cascade' })
    .notNull(),
  fullName: text('full_name').notNull(),
  specialty: text('specialty').notNull(),
  licenseNumber: text('license_number').default(''),
  email: text('email').default(''),
  phone: text('phone').default(''),
  status: text('status').notNull().default('available'), // available | in_session | off_duty
  consultationFee: doublePrecision('consultation_fee').notNull().default(65),
  createdAt: timestamp('created_at').defaultNow(),
});

export const rooms = pgTable('rooms', {
  id: serial('id').primaryKey(),
  clinicId: integer('clinic_id')
    .references(() => clinics.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  roomType: text('room_type').notNull().default('consultation'),
  floor: text('floor').notNull().default('1'),
  status: text('status').notNull().default('available'), // available | occupied | maintenance
  createdAt: timestamp('created_at').defaultNow(),
});

export const patients = pgTable('patients', {
  id: serial('id').primaryKey(),
  clinicId: integer('clinic_id')
    .references(() => clinics.id, { onDelete: 'cascade' })
    .notNull(),
  fullName: text('full_name').notNull(),
  documentId: text('document_id').default(''),
  email: text('email').default(''),
  phone: text('phone').default(''),
  birthDate: text('birth_date').default(''),
  insurance: text('insurance').default(''),
  allergies: text('allergies').default(''),
  clinicalNotes: text('clinical_notes').default(''),
  createdAt: timestamp('created_at').defaultNow(),
});

export const appointments = pgTable('appointments', {
  id: serial('id').primaryKey(),
  clinicId: integer('clinic_id')
    .references(() => clinics.id, { onDelete: 'cascade' })
    .notNull(),
  patientId: integer('patient_id')
    .references(() => patients.id, { onDelete: 'cascade' })
    .notNull(),
  professionalId: integer('professional_id')
    .references(() => professionals.id, { onDelete: 'cascade' })
    .notNull(),
  roomId: integer('room_id').references(() => rooms.id, {
    onDelete: 'set null',
  }),
  appointmentDate: text('appointment_date').notNull(), // YYYY-MM-DD
  startTime: text('start_time').notNull(), // HH:mm
  durationMinutes: integer('duration_minutes').notNull().default(30),
  reason: text('reason').notNull(),
  status: text('status').notNull().default('scheduled'), // scheduled | waiting | in_consultation | completed | cancelled | no_show
  arrivedAt: text('arrived_at').default(''),
  notes: text('notes').default(''),
  createdAt: timestamp('created_at').defaultNow(),
});

export const invoices = pgTable('invoices', {
  id: serial('id').primaryKey(),
  clinicId: integer('clinic_id')
    .references(() => clinics.id, { onDelete: 'cascade' })
    .notNull(),
  patientId: integer('patient_id')
    .references(() => patients.id, { onDelete: 'cascade' })
    .notNull(),
  appointmentId: integer('appointment_id').references(() => appointments.id, {
    onDelete: 'set null',
  }),
  concept: text('concept').notNull(),
  amount: doublePrecision('amount').notNull(),
  status: text('status').notNull().default('pending'), // paid | pending | overdue
  dueDate: text('due_date').notNull(), // YYYY-MM-DD
  paidDate: text('paid_date').default(''),
  paymentMethod: text('payment_method').default('card'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const expenses = pgTable('expenses', {
  id: serial('id').primaryKey(),
  clinicId: integer('clinic_id')
    .references(() => clinics.id, { onDelete: 'cascade' })
    .notNull(),
  category: text('category').notNull(), // supplies | payroll | rent | equipment | utilities | services
  description: text('description').notNull(),
  amount: doublePrecision('amount').notNull(),
  expenseDate: text('expense_date').notNull(), // YYYY-MM-DD
  vendor: text('vendor').default(''),
  createdAt: timestamp('created_at').defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  clinics: many(clinics),
}));

export const clinicsRelations = relations(clinics, ({ one, many }) => ({
  owner: one(users, {
    fields: [clinics.ownerUserId],
    references: [users.id],
  }),
  professionals: many(professionals),
  rooms: many(rooms),
  patients: many(patients),
  appointments: many(appointments),
  invoices: many(invoices),
  expenses: many(expenses),
}));
