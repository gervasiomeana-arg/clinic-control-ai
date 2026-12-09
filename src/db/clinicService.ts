import { and, desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import {
  appointments,
  clinics,
  expenses,
  invoices,
  patients,
  professionals,
  rooms,
  users,
} from './schema.ts';

function formatDateYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(base: Date, days: number): Date {
  const copy = new Date(base);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function addMonths(base: Date, months: number, dayOverride?: number): Date {
  const copy = new Date(base.getFullYear(), base.getMonth() + months, dayOverride ?? Math.min(base.getDate(), 28));
  return copy;
}

import { getTrialPolicy, logAccessEvent } from './adminService.ts';

export async function getOrCreateUser(
  uid: string,
  email: string,
  displayName?: string,
  options?: { recordAccess?: boolean; userAgent?: string; clinicName?: string },
) {
  try {
    const policy = await getTrialPolicy();
    const now = new Date();
    const defaultExpiresAt = new Date(
      now.getTime() + Math.max(1, policy.defaultTrialDays) * 86400000,
    );

    const existingRows = await db
      .select()
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);

    let user = existingRows[0];
    let isNew = false;

    if (!user) {
      isNew = true;
      const inserted = await db
        .insert(users)
        .values({
          uid,
          email,
          displayName: displayName ?? '',
          trialStartedAt: now,
          trialExpiresAt: defaultExpiresAt,
          trialStatus: 'active',
          lastAccessAt: now,
          accessCount: 1,
        })
        .onConflictDoUpdate({
          target: users.uid,
          set: {
            email,
            ...(displayName ? { displayName } : {}),
          },
        })
        .returning();
      user = inserted[0];
    } else {
      const updates: Record<string, unknown> = {
        email,
        ...(displayName ? { displayName } : {}),
      };
      // Heal rows created before trial columns existed
      if (user.trialExpiresAt.getTime() <= user.trialStartedAt.getTime() && user.trialStatus === 'active') {
        updates.trialExpiresAt = new Date(
          user.trialStartedAt.getTime() + Math.max(1, policy.defaultTrialDays) * 86400000,
        );
      }

      const minutesSinceLast = (now.getTime() - user.lastAccessAt.getTime()) / 60000;
      const shouldIncrement = Boolean(options?.recordAccess && minutesSinceLast >= 10);

      if (shouldIncrement) {
        updates.lastAccessAt = now;
        updates.accessCount = user.accessCount + 1;
      }

      const updated = await db
        .update(users)
        .set(updates)
        .where(eq(users.id, user.id))
        .returning();
      user = updated[0];

      if (shouldIncrement) {
        await logAccessEvent({
          userId: user.id,
          userEmail: user.email,
          userName: user.displayName,
          clinicName: options?.clinicName,
          action: 'app_access',
          userAgent: options?.userAgent,
        });
      }
    }

    if (isNew) {
      await logAccessEvent({
        userId: user.id,
        userEmail: user.email,
        userName: user.displayName,
        clinicName: options?.clinicName,
        action: 'trial_started',
        userAgent: options?.userAgent,
      });
    }

    const expiresMs = user.trialExpiresAt.getTime();
    const remainingMs = Math.max(0, expiresMs - now.getTime());
    const isAllowed =
      user.trialStatus === 'revoked'
        ? false
        : user.trialStatus === 'exempt'
          ? true
          : !policy.enforceTrialLimit
            ? true
            : expiresMs > now.getTime();

    const trial = {
      startedAt: user.trialStartedAt.toISOString(),
      expiresAt: user.trialExpiresAt.toISOString(),
      status: user.trialStatus,
      enforceTrialLimit: policy.enforceTrialLimit,
      defaultTrialDays: policy.defaultTrialDays,
      isAllowed,
      remainingMs,
    };

    return { user, trial };
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function seedClinicRecords(clinicId: number) {
  const now = new Date();
  const today = formatDateYMD(now);
  const yesterday = formatDateYMD(addDays(now, -1));
  const tomorrow = formatDateYMD(addDays(now, 1));

  await db.transaction(async (tx) => {
    await tx.delete(appointments).where(eq(appointments.clinicId, clinicId));
    await tx.delete(invoices).where(eq(invoices.clinicId, clinicId));
    await tx.delete(expenses).where(eq(expenses.clinicId, clinicId));
    await tx.delete(patients).where(eq(patients.clinicId, clinicId));
    await tx.delete(professionals).where(eq(professionals.clinicId, clinicId));
    await tx.delete(rooms).where(eq(rooms.clinicId, clinicId));

    const insertedPros = await tx
      .insert(professionals)
      .values([
        {
          clinicId,
          fullName: 'Dra. Elena Mendoza',
          specialty: 'Medicina Interna',
          licenseNumber: 'MED-48210',
          email: 'e.mendoza@cliniccontrol.ai',
          phone: '+34 612 440 192',
          status: 'in_session',
          consultationFee: 95,
        },
        {
          clinicId,
          fullName: 'Dr. Mateo Silva',
          specialty: 'Odontología Integral',
          licenseNumber: 'ODO-19384',
          email: 'm.silva@cliniccontrol.ai',
          phone: '+34 612 440 315',
          status: 'available',
          consultationFee: 120,
        },
        {
          clinicId,
          fullName: 'Lic. Sofía Laurent',
          specialty: 'Kinesiología y Rehabilitación',
          licenseNumber: 'KIN-77402',
          email: 's.laurent@cliniccontrol.ai',
          phone: '+34 612 440 508',
          status: 'available',
          consultationFee: 75,
        },
        {
          clinicId,
          fullName: 'Dr. Lucas Rossi',
          specialty: 'Psicología Clínica',
          licenseNumber: 'PSI-33915',
          email: 'l.rossi@cliniccontrol.ai',
          phone: '+34 612 440 774',
          status: 'available',
          consultationFee: 85,
        },
        {
          clinicId,
          fullName: 'Dra. Clara Weber',
          specialty: 'Diagnóstico por Imagen',
          licenseNumber: 'IMG-60128',
          email: 'c.weber@cliniccontrol.ai',
          phone: '+34 612 440 889',
          status: 'off_duty',
          consultationFee: 140,
        },
      ])
      .returning();

    const insertedRooms = await tx
      .insert(rooms)
      .values([
        {
          clinicId,
          name: 'Consultorio 101',
          roomType: 'consultation',
          floor: '1',
          status: 'occupied',
        },
        {
          clinicId,
          name: 'Suite Odontológica 102',
          roomType: 'dental',
          floor: '1',
          status: 'available',
        },
        {
          clinicId,
          name: 'Box Kinesiología A',
          roomType: 'rehabilitation',
          floor: '2',
          status: 'occupied',
        },
        {
          clinicId,
          name: 'Sala Psicología 201',
          roomType: 'psychology',
          floor: '2',
          status: 'available',
        },
        {
          clinicId,
          name: 'Sala Diagnóstico Eco',
          roomType: 'diagnostics',
          floor: '1',
          status: 'available',
        },
      ])
      .returning();

    const insertedPatients = await tx
      .insert(patients)
      .values([
        {
          clinicId,
          fullName: 'Valeria Navarro',
          documentId: '45892310K',
          email: 'valeria.navarro@mail.com',
          phone: '+34 644 129 881',
          birthDate: '1989-04-14',
          insurance: 'Sanitas Premium',
          allergies: 'Penicilina',
          clinicalNotes: 'Control trimestral de hipertensión leve y seguimiento metabólico.',
        },
        {
          clinicId,
          fullName: 'Carlos Domínguez',
          documentId: '31049281M',
          email: 'c.dominguez@mail.com',
          phone: '+34 655 883 014',
          birthDate: '1976-11-02',
          insurance: 'Adeslas Salud',
          allergies: 'Ninguna conocida',
          clinicalNotes: 'Rehabilitación post-operatoria de ligamento cruzado anterior.',
        },
        {
          clinicId,
          fullName: 'Lucía Fernández',
          documentId: '52910443P',
          email: 'lucia.f@mail.com',
          phone: '+34 677 321 904',
          birthDate: '1994-07-23',
          insurance: 'Particular',
          allergies: 'Látex',
          clinicalNotes: 'Limpieza dental semestral y evaluación ortodóncica.',
        },
        {
          clinicId,
          fullName: 'Andrés Morales',
          documentId: '28471902L',
          email: 'amorales@mail.com',
          phone: '+34 699 412 530',
          birthDate: '1982-02-19',
          insurance: 'AXA Salud',
          allergies: 'Ibuprofeno',
          clinicalNotes: 'Seguimiento terapéutico quincenal por estrés laboral.',
        },
        {
          clinicId,
          fullName: 'Beatriz Salgado',
          documentId: '49102837R',
          email: 'beatriz.salgado@mail.com',
          phone: '+34 633 704 218',
          birthDate: '1968-09-08',
          insurance: 'Mapfre Salud',
          allergies: 'Ninguna conocida',
          clinicalNotes: 'Ecografía abdominal programada y chequeo anual.',
        },
        {
          clinicId,
          fullName: 'Tomás Herrera',
          documentId: '50182934T',
          email: 'tomas.herrera@mail.com',
          phone: '+34 611 902 441',
          birthDate: '1991-12-30',
          insurance: 'Particular',
          allergies: 'Sulfamidas',
          clinicalNotes: 'Contractura cervical recurrente, plan de 8 sesiones.',
        },
      ])
      .returning();

    const p = insertedPatients;
    const pr = insertedPros;
    const r = insertedRooms;

    const insertedAppointments = await tx
      .insert(appointments)
      .values([
        {
          clinicId,
          patientId: p[0].id,
          professionalId: pr[0].id,
          roomId: r[0].id,
          appointmentDate: today,
          startTime: '09:00',
          durationMinutes: 30,
          reason: 'Control metabólico y presión arterial',
          status: 'completed',
          arrivedAt: '08:52',
          notes: 'Evolución favorable. Mantener pauta actual.',
        },
        {
          clinicId,
          patientId: p[2].id,
          professionalId: pr[1].id,
          roomId: r[1].id,
          appointmentDate: today,
          startTime: '10:00',
          durationMinutes: 45,
          reason: 'Profilaxis dental y radiografía de control',
          status: 'completed',
          arrivedAt: '09:55',
          notes: 'Sin caries activas. Próxima revisión en 6 meses.',
        },
        {
          clinicId,
          patientId: p[1].id,
          professionalId: pr[0].id,
          roomId: r[0].id,
          appointmentDate: today,
          startTime: '11:30',
          durationMinutes: 30,
          reason: 'Evaluación médica pre-alta kinesiológica',
          status: 'in_consultation',
          arrivedAt: '11:21',
          notes: 'En curso en Consultorio 101.',
        },
        {
          clinicId,
          patientId: p[5].id,
          professionalId: pr[2].id,
          roomId: r[2].id,
          appointmentDate: today,
          startTime: '12:00',
          durationMinutes: 45,
          reason: 'Sesión 4 de rehabilitación cervical',
          status: 'waiting',
          arrivedAt: '11:48',
          notes: 'Paciente registrado en recepción.',
        },
        {
          clinicId,
          patientId: p[3].id,
          professionalId: pr[3].id,
          roomId: r[3].id,
          appointmentDate: today,
          startTime: '12:30',
          durationMinutes: 50,
          reason: 'Sesión de psicoterapia cognitiva',
          status: 'waiting',
          arrivedAt: '12:12',
          notes: 'En sala de espera.',
        },
        {
          clinicId,
          patientId: p[4].id,
          professionalId: pr[1].id,
          roomId: r[1].id,
          appointmentDate: today,
          startTime: '15:30',
          durationMinutes: 30,
          reason: 'Revisión de prótesis dental',
          status: 'scheduled',
          notes: 'Confirmado por recordatorio.',
        },
        {
          clinicId,
          patientId: p[0].id,
          professionalId: pr[2].id,
          roomId: r[2].id,
          appointmentDate: today,
          startTime: '16:30',
          durationMinutes: 40,
          reason: 'Evaluación postural',
          status: 'scheduled',
          notes: '',
        },
        {
          clinicId,
          patientId: p[3].id,
          professionalId: pr[0].id,
          roomId: r[0].id,
          appointmentDate: today,
          startTime: '08:30',
          durationMinutes: 30,
          reason: 'Consulta general',
          status: 'no_show',
          notes: 'No se presentó al turno de las 08:30.',
        },
        {
          clinicId,
          patientId: p[4].id,
          professionalId: pr[4].id,
          roomId: r[4].id,
          appointmentDate: yesterday,
          startTime: '17:00',
          durationMinutes: 30,
          reason: 'Ecografía abdominal',
          status: 'cancelled',
          notes: 'Reprogramado por el paciente.',
        },
        {
          clinicId,
          patientId: p[1].id,
          professionalId: pr[2].id,
          roomId: r[2].id,
          appointmentDate: tomorrow,
          startTime: '10:30',
          durationMinutes: 45,
          reason: 'Rehabilitación de rodilla',
          status: 'scheduled',
          notes: '',
        },
      ])
      .returning();

    const invoiceRows = [
      // Today's paid & pending
      {
        clinicId,
        patientId: p[0].id,
        appointmentId: insertedAppointments[0].id,
        concept: 'Consulta Medicina Interna',
        amount: 95,
        status: 'paid',
        dueDate: today,
        paidDate: today,
        paymentMethod: 'card',
      },
      {
        clinicId,
        patientId: p[2].id,
        appointmentId: insertedAppointments[1].id,
        concept: 'Profilaxis y Radiografía Dental',
        amount: 145,
        status: 'paid',
        dueDate: today,
        paidDate: today,
        paymentMethod: 'transfer',
      },
      {
        clinicId,
        patientId: p[5].id,
        appointmentId: insertedAppointments[3].id,
        concept: 'Bono 4 Sesiones Kinesiología',
        amount: 260,
        status: 'pending',
        dueDate: tomorrow,
        paidDate: '',
        paymentMethod: 'card',
      },
      {
        clinicId,
        patientId: p[4].id,
        appointmentId: null,
        concept: 'Estudio Diagnóstico Especializado',
        amount: 320,
        status: 'overdue',
        dueDate: formatDateYMD(addDays(now, -9)),
        paidDate: '',
        paymentMethod: 'transfer',
      },
      {
        clinicId,
        patientId: p[3].id,
        appointmentId: null,
        concept: 'Sesiones Psicología Clínica (x3)',
        amount: 255,
        status: 'overdue',
        dueDate: formatDateYMD(addDays(now, -5)),
        paidDate: '',
        paymentMethod: 'card',
      },
    ];

    // Add 6-month historical paid revenue so Economic Evolution & MoM Comparison are rich and real
    const monthlyRevenueTargets = [
      { monthsAgo: 5, items: [1850, 2100, 1640] },
      { monthsAgo: 4, items: [2200, 2450, 1520] },
      { monthsAgo: 3, items: [2400, 2380, 1890] },
      { monthsAgo: 2, items: [2650, 2800, 1740] },
      { monthsAgo: 1, items: [2950, 3100, 1980] },
      { monthsAgo: 0, items: [3150, 2900, 1820] },
    ];

    for (const m of monthlyRevenueTargets) {
      m.items.forEach((amt, idx) => {
        const dt = formatDateYMD(addMonths(now, -m.monthsAgo, Math.min(4 + idx * 6, 26)));
        // Ensure current month historical items don't overwrite today's date if same day
        const safeDate = m.monthsAgo === 0 && dt === today ? formatDateYMD(addDays(now, -2)) : dt;
        invoiceRows.push({
          clinicId,
          patientId: p[(idx + m.monthsAgo) % p.length].id,
          appointmentId: null,
          concept: idx === 0 ? 'Facturación Obras Sociales / Seguros' : idx === 1 ? 'Consultas y Procedimientos Clínicos' : 'Estudios y Rehabilitación',
          amount: amt,
          status: 'paid',
          dueDate: safeDate,
          paidDate: safeDate,
          paymentMethod: idx % 2 === 0 ? 'transfer' : 'card',
        });
      });
    }

    await tx.insert(invoices).values(invoiceRows);

    const expenseRows = [
      {
        clinicId,
        category: 'supplies',
        description: 'Insumos médicos descartables y esterilización',
        amount: 680,
        expenseDate: formatDateYMD(addMonths(now, 0, 3)),
        vendor: 'MedSupply Ibérica',
      },
      {
        clinicId,
        category: 'payroll',
        description: 'Honorarios y nómina administrativa',
        amount: 3400,
        expenseDate: formatDateYMD(addMonths(now, 0, 5)),
        vendor: 'Nómina Interna',
      },
      {
        clinicId,
        category: 'utilities',
        description: 'Energía, fibra clínica y software',
        amount: 420,
        expenseDate: formatDateYMD(addMonths(now, 0, 7)),
        vendor: 'Servicios Generales',
      },
    ];

    const monthlyExpenseTargets = [
      { monthsAgo: 5, amount: 3950, desc: 'Operación mensual e insumos' },
      { monthsAgo: 4, amount: 4120, desc: 'Operación mensual y equipamiento' },
      { monthsAgo: 3, amount: 4280, desc: 'Operación mensual e insumos' },
      { monthsAgo: 2, amount: 4190, desc: 'Operación mensual y nómina' },
      { monthsAgo: 1, amount: 4410, desc: 'Operación mensual e insumos' },
    ];

    for (const me of monthlyExpenseTargets) {
      expenseRows.push({
        clinicId,
        category: 'payroll',
        description: me.desc,
        amount: me.amount,
        expenseDate: formatDateYMD(addMonths(now, -me.monthsAgo, 10)),
        vendor: 'Administración Central',
      });
    }

    await tx.insert(expenses).values(expenseRows);
    await tx.update(clinics).set({ seeded: true }).where(eq(clinics.id, clinicId));
  });
}

export async function getOrCreateClinicForUser(userId: number) {
  try {
    const existing = await db
      .select()
      .from(clinics)
      .where(eq(clinics.ownerUserId, userId))
      .limit(1);

    if (existing.length > 0) {
      const clinic = existing[0];
      if (!clinic.seeded) {
        await seedClinicRecords(clinic.id);
        const refreshed = await db
          .select()
          .from(clinics)
          .where(eq(clinics.id, clinic.id))
          .limit(1);
        return refreshed[0];
      }
      return clinic;
    }

    const created = await db
      .insert(clinics)
      .values({
        ownerUserId: userId,
        name: 'Clínica Médica Integral',
        facilityType: 'medical_center',
        language: 'es',
        currency: 'USD',
        country: 'ES',
        openingHour: '08:00',
        closingHour: '20:00',
        seeded: false,
      })
      .returning();

    const clinic = created[0];
    await seedClinicRecords(clinic.id);
    const refreshed = await db
      .select()
      .from(clinics)
      .where(eq(clinics.id, clinic.id))
      .limit(1);
    return refreshed[0];
  } catch (error) {
    console.error('Failed to get or create clinic:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function getWorkspaceData(clinicId: number) {
  try {
    const [
      clinicRows,
      professionalRows,
      roomRows,
      patientRows,
      appointmentRows,
      invoiceRows,
      expenseRows,
    ] = await Promise.all([
      db.select().from(clinics).where(eq(clinics.id, clinicId)).limit(1),
      db
        .select()
        .from(professionals)
        .where(eq(professionals.clinicId, clinicId))
        .orderBy(professionals.id),
      db
        .select()
        .from(rooms)
        .where(eq(rooms.clinicId, clinicId))
        .orderBy(rooms.id),
      db
        .select()
        .from(patients)
        .where(eq(patients.clinicId, clinicId))
        .orderBy(desc(patients.id)),
      db
        .select()
        .from(appointments)
        .where(eq(appointments.clinicId, clinicId))
        .orderBy(desc(appointments.appointmentDate), appointments.startTime),
      db
        .select()
        .from(invoices)
        .where(eq(invoices.clinicId, clinicId))
        .orderBy(desc(invoices.id)),
      db
        .select()
        .from(expenses)
        .where(eq(expenses.clinicId, clinicId))
        .orderBy(desc(expenses.expenseDate), desc(expenses.id)),
    ]);

    return {
      clinic: clinicRows[0],
      professionals: professionalRows,
      rooms: roomRows,
      patients: patientRows,
      appointments: appointmentRows,
      invoices: invoiceRows,
      expenses: expenseRows,
    };
  } catch (error) {
    console.error('Failed to load workspace data:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function clearClinicRecords(clinicId: number) {
  try {
    await db.transaction(async (tx) => {
      await tx.delete(appointments).where(eq(appointments.clinicId, clinicId));
      await tx.delete(invoices).where(eq(invoices.clinicId, clinicId));
      await tx.delete(expenses).where(eq(expenses.clinicId, clinicId));
      await tx.delete(patients).where(eq(patients.clinicId, clinicId));
      await tx.delete(professionals).where(eq(professionals.clinicId, clinicId));
      await tx.delete(rooms).where(eq(rooms.clinicId, clinicId));
    });
  } catch (error) {
    console.error('Failed to clear clinic records:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function updateClinicConfig(
  clinicId: number,
  data: {
    name?: string;
    facilityType?: string;
    language?: string;
    currency?: string;
    country?: string;
    openingHour?: string;
    closingHour?: string;
  },
) {
  try {
    const result = await db
      .update(clinics)
      .set(data)
      .where(eq(clinics.id, clinicId))
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to update clinic config:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function createPatient(
  clinicId: number,
  data: {
    fullName: string;
    documentId?: string;
    email?: string;
    phone?: string;
    birthDate?: string;
    insurance?: string;
    allergies?: string;
    clinicalNotes?: string;
  },
) {
  try {
    const result = await db
      .insert(patients)
      .values({ clinicId, ...data })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create patient:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function updatePatient(
  clinicId: number,
  patientId: number,
  data: Partial<{
    fullName: string;
    documentId: string;
    email: string;
    phone: string;
    birthDate: string;
    insurance: string;
    allergies: string;
    clinicalNotes: string;
  }>,
) {
  try {
    const result = await db
      .update(patients)
      .set(data)
      .where(and(eq(patients.id, patientId), eq(patients.clinicId, clinicId)))
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to update patient:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function deletePatient(clinicId: number, patientId: number) {
  try {
    await db
      .delete(patients)
      .where(and(eq(patients.id, patientId), eq(patients.clinicId, clinicId)));
  } catch (error) {
    console.error('Failed to delete patient:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function createProfessional(
  clinicId: number,
  data: {
    fullName: string;
    specialty: string;
    licenseNumber?: string;
    email?: string;
    phone?: string;
    status?: string;
    consultationFee?: number;
  },
) {
  try {
    const result = await db
      .insert(professionals)
      .values({ clinicId, ...data })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create professional:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function updateProfessional(
  clinicId: number,
  professionalId: number,
  data: Partial<{
    fullName: string;
    specialty: string;
    licenseNumber: string;
    email: string;
    phone: string;
    status: string;
    consultationFee: number;
  }>,
) {
  try {
    const result = await db
      .update(professionals)
      .set(data)
      .where(
        and(
          eq(professionals.id, professionalId),
          eq(professionals.clinicId, clinicId),
        ),
      )
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to update professional:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function deleteProfessional(
  clinicId: number,
  professionalId: number,
) {
  try {
    await db
      .delete(professionals)
      .where(
        and(
          eq(professionals.id, professionalId),
          eq(professionals.clinicId, clinicId),
        ),
      );
  } catch (error) {
    console.error('Failed to delete professional:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function createRoom(
  clinicId: number,
  data: {
    name: string;
    roomType: string;
    floor?: string;
    status?: string;
  },
) {
  try {
    const result = await db
      .insert(rooms)
      .values({ clinicId, ...data })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create room:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function updateRoom(
  clinicId: number,
  roomId: number,
  data: Partial<{
    name: string;
    roomType: string;
    floor: string;
    status: string;
  }>,
) {
  try {
    const result = await db
      .update(rooms)
      .set(data)
      .where(and(eq(rooms.id, roomId), eq(rooms.clinicId, clinicId)))
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to update room:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function deleteRoom(clinicId: number, roomId: number) {
  try {
    await db
      .delete(rooms)
      .where(and(eq(rooms.id, roomId), eq(rooms.clinicId, clinicId)));
  } catch (error) {
    console.error('Failed to delete room:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function createAppointment(
  clinicId: number,
  data: {
    patientId: number;
    professionalId: number;
    roomId?: number | null;
    appointmentDate: string;
    startTime: string;
    durationMinutes?: number;
    reason: string;
    status?: string;
    notes?: string;
  },
) {
  try {
    const result = await db
      .insert(appointments)
      .values({
        clinicId,
        patientId: data.patientId,
        professionalId: data.professionalId,
        roomId: data.roomId ?? null,
        appointmentDate: data.appointmentDate,
        startTime: data.startTime,
        durationMinutes: data.durationMinutes ?? 30,
        reason: data.reason,
        status: data.status ?? 'scheduled',
        notes: data.notes ?? '',
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create appointment:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function updateAppointment(
  clinicId: number,
  appointmentId: number,
  data: Partial<{
    patientId: number;
    professionalId: number;
    roomId: number | null;
    appointmentDate: string;
    startTime: string;
    durationMinutes: number;
    reason: string;
    status: string;
    arrivedAt: string;
    notes: string;
  }>,
) {
  try {
    const updated = await db.transaction(async (tx) => {
      const existingRows = await tx
        .select()
        .from(appointments)
        .where(
          and(
            eq(appointments.id, appointmentId),
            eq(appointments.clinicId, clinicId),
          ),
        )
        .limit(1);

      if (existingRows.length === 0) return null;
      const existing = existingRows[0];

      const result = await tx
        .update(appointments)
        .set(data)
        .where(
          and(
            eq(appointments.id, appointmentId),
            eq(appointments.clinicId, clinicId),
          ),
        )
        .returning();

      const nextApp = result[0];

      // Sync room occupancy automatically when entering or leaving consultation
      const effectiveRoomId = nextApp.roomId ?? existing.roomId;
      if (effectiveRoomId && data.status) {
        if (data.status === 'in_consultation') {
          await tx
            .update(rooms)
            .set({ status: 'occupied' })
            .where(
              and(eq(rooms.id, effectiveRoomId), eq(rooms.clinicId, clinicId)),
            );
          await tx
            .update(professionals)
            .set({ status: 'in_session' })
            .where(
              and(
                eq(professionals.id, nextApp.professionalId),
                eq(professionals.clinicId, clinicId),
              ),
            );
        } else if (
          existing.status === 'in_consultation' &&
          (data.status === 'completed' ||
            data.status === 'cancelled' ||
            data.status === 'no_show')
        ) {
          await tx
            .update(rooms)
            .set({ status: 'available' })
            .where(
              and(eq(rooms.id, effectiveRoomId), eq(rooms.clinicId, clinicId)),
            );
          await tx
            .update(professionals)
            .set({ status: 'available' })
            .where(
              and(
                eq(professionals.id, nextApp.professionalId),
                eq(professionals.clinicId, clinicId),
              ),
            );
        }
      }

      // Auto-generate pending invoice when completing a consultation if none exists
      if (data.status === 'completed' && existing.status !== 'completed') {
        const linkedInvoices = await tx
          .select()
          .from(invoices)
          .where(
            and(
              eq(invoices.appointmentId, appointmentId),
              eq(invoices.clinicId, clinicId),
            ),
          )
          .limit(1);

        if (linkedInvoices.length === 0) {
          const proRows = await tx
            .select()
            .from(professionals)
            .where(eq(professionals.id, nextApp.professionalId))
            .limit(1);
          const fee = proRows[0]?.consultationFee ?? 75;
          await tx.insert(invoices).values({
            clinicId,
            patientId: nextApp.patientId,
            appointmentId: nextApp.id,
            concept: nextApp.reason,
            amount: fee,
            status: 'pending',
            dueDate: nextApp.appointmentDate,
            paidDate: '',
            paymentMethod: 'card',
          });
        }
      }

      return nextApp;
    });

    return updated;
  } catch (error) {
    console.error('Failed to update appointment:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function deleteAppointment(
  clinicId: number,
  appointmentId: number,
) {
  try {
    await db
      .delete(appointments)
      .where(
        and(
          eq(appointments.id, appointmentId),
          eq(appointments.clinicId, clinicId),
        ),
      );
  } catch (error) {
    console.error('Failed to delete appointment:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function createInvoice(
  clinicId: number,
  data: {
    patientId: number;
    appointmentId?: number | null;
    concept: string;
    amount: number;
    status?: string;
    dueDate: string;
    paidDate?: string;
    paymentMethod?: string;
  },
) {
  try {
    const result = await db
      .insert(invoices)
      .values({ clinicId, ...data })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create invoice:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function updateInvoice(
  clinicId: number,
  invoiceId: number,
  data: Partial<{
    concept: string;
    amount: number;
    status: string;
    dueDate: string;
    paidDate: string;
    paymentMethod: string;
  }>,
) {
  try {
    const result = await db
      .update(invoices)
      .set(data)
      .where(and(eq(invoices.id, invoiceId), eq(invoices.clinicId, clinicId)))
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to update invoice:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function deleteInvoice(clinicId: number, invoiceId: number) {
  try {
    await db
      .delete(invoices)
      .where(and(eq(invoices.id, invoiceId), eq(invoices.clinicId, clinicId)));
  } catch (error) {
    console.error('Failed to delete invoice:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function createExpense(
  clinicId: number,
  data: {
    category: string;
    description: string;
    amount: number;
    expenseDate: string;
    vendor?: string;
  },
) {
  try {
    const result = await db
      .insert(expenses)
      .values({ clinicId, ...data })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create expense:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}

export async function deleteExpense(clinicId: number, expenseId: number) {
  try {
    await db
      .delete(expenses)
      .where(and(eq(expenses.id, expenseId), eq(expenses.clinicId, clinicId)));
  } catch (error) {
    console.error('Failed to delete expense:', error);
    throw new Error('Database operation failed. Please try again later.', {
      cause: error,
    });
  }
}
