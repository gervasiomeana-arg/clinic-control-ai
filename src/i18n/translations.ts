import type { AppLanguage } from '../types/clinic.ts';

export const LANGUAGE_META: Record<
  AppLanguage,
  { code: AppLanguage; label: string; nativeName: string; defaultLocale: string }
> = {
  es: { code: 'es', label: 'Español', nativeName: 'Español', defaultLocale: 'es-ES' },
  en: { code: 'en', label: 'English', nativeName: 'English', defaultLocale: 'en-US' },
  fr: { code: 'fr', label: 'Français', nativeName: 'Français', defaultLocale: 'fr-FR' },
  pt: { code: 'pt', label: 'Português', nativeName: 'Português', defaultLocale: 'pt-BR' },
  it: { code: 'it', label: 'Italiano', nativeName: 'Italiano', defaultLocale: 'it-IT' },
  de: { code: 'de', label: 'Deutsch', nativeName: 'Deutsch', defaultLocale: 'de-DE' },
};

export interface TranslationDict {
  brandName: string;
  brandSlogan: string;
  auth: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    signInGoogle: string;
    signingIn: string;
    facilityCoverageTitle: string;
    facilityCoverageList: string[];
    securityNote: string;
    signOut: string;
    authError: string;
  };
  nav: {
    dashboard: string;
    schedule: string;
    patients: string;
    teamRooms: string;
    finance: string;
    aiAssistant: string;
    settings: string;
    collapseSidebar: string;
    expandSidebar: string;
  };
  topbar: {
    lightMode: string;
    darkMode: string;
    language: string;
    currency: string;
    newAppointment: string;
    refresh: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    registeredPatients: string;
    todayAppointments: string;
    pendingAppointments: string;
    waitingRoom: string;
    completedConsultations: string;
    cancellationsNoShows: string;
    availableProfessionals: string;
    dailyRevenue: string;
    monthlyRevenue: string;
    monthlyExpenses: string;
    pendingReceivables: string;
    roomOccupancy: string;
    netMargin: string;
    vsLastMonth: string;
    noChange: string;
    economicEvolution: string;
    economicEvolutionSub: string;
    revenueSeries: string;
    expensesSeries: string;
    monthComparison: string;
    previousMonth: string;
    currentMonth: string;
    adminAlerts: string;
    noAlerts: string;
    alertOverdueTitle: string;
    alertOverdueDesc: string;
    alertWaitingTitle: string;
    alertWaitingDesc: string;
    alertNoShowTitle: string;
    alertNoShowDesc: string;
    alertOccupancyTitle: string;
    alertOccupancyDesc: string;
    waitingQueueTitle: string;
    waitingQueueEmpty: string;
    arrivedAt: string;
    startConsultation: string;
    checkIn: string;
    completeVisit: string;
    roomStatusTitle: string;
    ofTotal: string;
  };
  schedule: {
    title: string;
    subtitle: string;
    newAppointment: string;
    editAppointment: string;
    filterAll: string;
    filterDate: string;
    showAllDates: string;
    searchPlaceholder: string;
    patient: string;
    professional: string;
    room: string;
    date: string;
    time: string;
    duration: string;
    minutes: string;
    reason: string;
    status: string;
    notes: string;
    actions: string;
    unassignedRoom: string;
    emptyTitle: string;
    emptyDesc: string;
    statuses: {
      scheduled: string;
      waiting: string;
      in_consultation: string;
      completed: string;
      cancelled: string;
      no_show: string;
    };
  };
  patients: {
    title: string;
    subtitle: string;
    addPatient: string;
    editPatient: string;
    searchPlaceholder: string;
    fullName: string;
    documentId: string;
    email: string;
    phone: string;
    birthDate: string;
    insurance: string;
    allergies: string;
    clinicalNotes: string;
    appointmentsCount: string;
    emptyTitle: string;
    emptyDesc: string;
    noAllergies: string;
    privatePay: string;
    historyTitle: string;
  };
  teamRooms: {
    title: string;
    subtitle: string;
    professionalsTab: string;
    roomsTab: string;
    addProfessional: string;
    editProfessional: string;
    addRoom: string;
    editRoom: string;
    fullName: string;
    specialty: string;
    licenseNumber: string;
    consultationFee: string;
    status: string;
    proStatuses: {
      available: string;
      in_session: string;
      off_duty: string;
    };
    roomName: string;
    roomType: string;
    floor: string;
    roomTypes: {
      consultation: string;
      dental: string;
      rehabilitation: string;
      psychology: string;
      diagnostics: string;
      procedure: string;
    };
    roomStatuses: {
      available: string;
      occupied: string;
      maintenance: string;
    };
    emptyPros: string;
    emptyRooms: string;
  };
  finance: {
    title: string;
    subtitle: string;
    addInvoice: string;
    addExpense: string;
    exportCsv: string;
    invoicesTab: string;
    expensesTab: string;
    concept: string;
    patient: string;
    amount: string;
    dueDate: string;
    paidDate: string;
    paymentMethod: string;
    status: string;
    markPaid: string;
    invoiceStatuses: {
      paid: string;
      pending: string;
      overdue: string;
    };
    paymentMethods: {
      card: string;
      cash: string;
      transfer: string;
      insurance: string;
    };
    category: string;
    description: string;
    expenseDate: string;
    vendor: string;
    expenseCategories: {
      supplies: string;
      payroll: string;
      rent: string;
      equipment: string;
      utilities: string;
      services: string;
    };
    emptyInvoices: string;
    emptyExpenses: string;
  };
  ai: {
    title: string;
    subtitle: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    send: string;
    thinking: string;
    quickPromptsTitle: string;
    quickPrompts: string[];
    errorResponse: string;
  };
  settings: {
    title: string;
    subtitle: string;
    clinicName: string;
    facilityType: string;
    language: string;
    currency: string;
    country: string;
    openingHour: string;
    closingHour: string;
    saveSettings: string;
    savedToast: string;
    dataManagement: string;
    dataManagementDesc: string;
    resetDemo: string;
    clearData: string;
    confirmReset: string;
    confirmClear: string;
    facilityTypes: {
      private_practice: string;
      medical_center: string;
      small_clinic: string;
      dental_center: string;
      rehab_kinesiology: string;
      diagnostic_center: string;
      psychology_practice: string;
      specialty_center: string;
    };
  };
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    create: string;
    close: string;
    loading: string;
    errorTitle: string;
    confirmDelete: string;
    all: string;
    today: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationDict> = {
  es: {
    brandName: 'CLINIC CONTROL AI',
    brandSlogan: 'Inteligencia que simplifica la gestión de tu centro de salud.',
    auth: {
      welcomeTitle: 'Gestión sanitaria inteligente en un solo lugar',
      welcomeSubtitle:
        'Centraliza agenda médica, sala de espera, historias clínicas, ocupación de consultorios y finanzas con soporte multilingüe e inteligencia operativa.',
      signInGoogle: 'Ingresar con Google',
      signingIn: 'Conectando...',
      facilityCoverageTitle: 'Diseñado para todo tipo de centros de salud',
      facilityCoverageList: [
        'Consultorios médicos particulares y especialidades',
        'Centros médicos y clínicas pequeñas o medianas',
        'Centros odontológicos, kinesiología y rehabilitación',
        'Centros de diagnóstico y consultorios psicológicos',
      ],
      securityNote: 'Datos aislados y verificados en base de datos PostgreSQL segura.',
      signOut: 'Cerrar sesión',
      authError: 'No se pudo completar el inicio de sesión.',
    },
    nav: {
      dashboard: 'Panel Principal',
      schedule: 'Agenda y Turnos',
      patients: 'Pacientes',
      teamRooms: 'Equipo y Salas',
      finance: 'Finanzas',
      aiAssistant: 'Asistente IA',
      settings: 'Configuración',
      collapseSidebar: 'Contraer menú',
      expandSidebar: 'Expandir menú',
    },
    topbar: {
      lightMode: 'Modo claro',
      darkMode: 'Modo oscuro',
      language: 'Idioma',
      currency: 'Moneda',
      newAppointment: 'Nuevo turno',
      refresh: 'Actualizar',
    },
    dashboard: {
      title: 'Panel Principal Inteligente',
      subtitle: 'Visión operativa y económica en tiempo real de tu centro de salud',
      registeredPatients: 'Pacientes registrados',
      todayAppointments: 'Turnos del día',
      pendingAppointments: 'Turnos pendientes',
      waitingRoom: 'En sala de espera',
      completedConsultations: 'Consultas realizadas',
      cancellationsNoShows: 'Cancelaciones y ausencias',
      availableProfessionals: 'Profesionales disponibles',
      dailyRevenue: 'Ingresos del día',
      monthlyRevenue: 'Ingresos del mes',
      monthlyExpenses: 'Gastos del mes',
      pendingReceivables: 'Pendiente de cobro',
      roomOccupancy: 'Ocupación de consultorios',
      netMargin: 'Resultado neto mensual',
      vsLastMonth: 'vs. mes anterior',
      noChange: 'Sin variación',
      economicEvolution: 'Evolución económica (últimos 6 meses)',
      economicEvolutionSub: 'Comparativa mensual de ingresos cobrados frente a gastos operativos',
      revenueSeries: 'Ingresos',
      expensesSeries: 'Gastos',
      monthComparison: 'Comparación con mes anterior',
      previousMonth: 'Mes anterior',
      currentMonth: 'Mes actual',
      adminAlerts: 'Alertas administrativas',
      noAlerts: 'Sin alertas críticas. Todos los indicadores operativos están bajo control.',
      alertOverdueTitle: 'Facturas vencidas por cobrar',
      alertOverdueDesc: 'Existen cuentas pendientes vencidas que requieren seguimiento de cobranza.',
      alertWaitingTitle: 'Pacientes aguardando atención',
      alertWaitingDesc: 'Hay pacientes en sala de espera listos para ingresar a consulta.',
      alertNoShowTitle: 'Ausencias y cancelaciones registradas',
      alertNoShowDesc: 'Se detectaron turnos cancelados o ausencias; considera activar recordatorios.',
      alertOccupancyTitle: 'Alta ocupación de consultorios',
      alertOccupancyDesc: 'La mayoría de las salas clínicas se encuentran ocupadas actualmente.',
      waitingQueueTitle: 'Sala de espera y flujo del día',
      waitingQueueEmpty: 'No hay pacientes en espera ni turnos programados para hoy.',
      arrivedAt: 'Llegada',
      startConsultation: 'Iniciar consulta',
      checkIn: 'Recepcionar',
      completeVisit: 'Finalizar',
      roomStatusTitle: 'Estado de consultorios',
      ofTotal: 'de',
    },
    schedule: {
      title: 'Agenda y Gestión de Turnos',
      subtitle: 'Organiza citas, recepción en sala de espera y asignación de consultorios',
      newAppointment: 'Nuevo turno',
      editAppointment: 'Editar turno',
      filterAll: 'Todos',
      filterDate: 'Fecha',
      showAllDates: 'Ver todas las fechas',
      searchPlaceholder: 'Buscar paciente, motivo o profesional...',
      patient: 'Paciente',
      professional: 'Profesional',
      room: 'Consultorio',
      date: 'Fecha',
      time: 'Hora',
      duration: 'Duración',
      minutes: 'min',
      reason: 'Motivo de consulta',
      status: 'Estado',
      notes: 'Observaciones',
      actions: 'Acciones',
      unassignedRoom: 'Sin asignar',
      emptyTitle: 'Sin turnos registrados',
      emptyDesc: 'Agenda el primer turno para comenzar a gestionar la sala de espera y los consultorios.',
      statuses: {
        scheduled: 'Programado',
        waiting: 'En sala de espera',
        in_consultation: 'En consulta',
        completed: 'Realizado',
        cancelled: 'Cancelado',
        no_show: 'Ausente',
      },
    },
    patients: {
      title: 'Directorio de Pacientes',
      subtitle: 'Fichas clínicas, coberturas médicas, alergias e historial de atención',
      addPatient: 'Nuevo paciente',
      editPatient: 'Editar paciente',
      searchPlaceholder: 'Buscar por nombre, documento o cobertura...',
      fullName: 'Nombre completo',
      documentId: 'Documento / DNI',
      email: 'Correo electrónico',
      phone: 'Teléfono',
      birthDate: 'Fecha de nacimiento',
      insurance: 'Obra social / Seguro',
      allergies: 'Alergias conocidas',
      clinicalNotes: 'Notas clínicas',
      appointmentsCount: 'Turnos',
      emptyTitle: 'Sin pacientes registrados',
      emptyDesc: 'Registra tu primer paciente para vincular turnos, historias y facturación.',
      noAllergies: 'Sin alergias registradas',
      privatePay: 'Particular',
      historyTitle: 'Actividad reciente',
    },
    teamRooms: {
      title: 'Profesionales y Consultorios',
      subtitle: 'Disponibilidad del equipo sanitario y ocupación en tiempo real de salas',
      professionalsTab: 'Profesionales',
      roomsTab: 'Consultorios y Salas',
      addProfessional: 'Nuevo profesional',
      editProfessional: 'Editar profesional',
      addRoom: 'Nuevo consultorio',
      editRoom: 'Editar consultorio',
      fullName: 'Nombre y título',
      specialty: 'Especialidad',
      licenseNumber: 'Matrícula / Colegiado',
      consultationFee: 'Valor consulta',
      status: 'Estado',
      proStatuses: {
        available: 'Disponible',
        in_session: 'En consulta',
        off_duty: 'Fuera de horario',
      },
      roomName: 'Nombre de sala',
      roomType: 'Tipo de consultorio',
      floor: 'Piso / Sector',
      roomTypes: {
        consultation: 'Consultorio Médico',
        dental: 'Suite Odontológica',
        rehabilitation: 'Box Kinesiología',
        psychology: 'Consultorio Psicológico',
        diagnostics: 'Sala de Diagnóstico',
        procedure: 'Sala de Procedimientos',
      },
      roomStatuses: {
        available: 'Disponible',
        occupied: 'Ocupado',
        maintenance: 'Mantenimiento',
      },
      emptyPros: 'No hay profesionales registrados.',
      emptyRooms: 'No hay consultorios configurados.',
    },
    finance: {
      title: 'Control Económico y Facturación',
      subtitle: 'Ingresos, cuentas por cobrar, gastos operativos y exportación contable',
      addInvoice: 'Registrar cobro / factura',
      addExpense: 'Registrar gasto',
      exportCsv: 'Exportar CSV',
      invoicesTab: 'Facturación y Cobros',
      expensesTab: 'Gastos Operativos',
      concept: 'Concepto',
      patient: 'Paciente',
      amount: 'Importe',
      dueDate: 'Vencimiento',
      paidDate: 'Fecha de cobro',
      paymentMethod: 'Medio de pago',
      status: 'Estado',
      markPaid: 'Marcar cobrado',
      invoiceStatuses: {
        paid: 'Cobrado',
        pending: 'Pendiente',
        overdue: 'Vencido',
      },
      paymentMethods: {
        card: 'Tarjeta',
        cash: 'Efectivo',
        transfer: 'Transferencia',
        insurance: 'Seguro / Obra social',
      },
      category: 'Categoría',
      description: 'Descripción',
      expenseDate: 'Fecha',
      vendor: 'Proveedor',
      expenseCategories: {
        supplies: 'Insumos médicos',
        payroll: 'Honorarios y personal',
        rent: 'Alquiler e infraestructura',
        equipment: 'Equipamiento',
        utilities: 'Servicios y software',
        services: 'Servicios externos',
      },
      emptyInvoices: 'No hay comprobantes registrados.',
      emptyExpenses: 'No hay gastos registrados.',
    },
    ai: {
      title: 'Asistente Inteligente de Gestión',
      subtitle: 'Análisis operativo y financiero conectado a los datos en vivo de tu clínica',
      welcomeMessage:
        'Hola. Analizo en tiempo real la agenda, sala de espera, ocupación de consultorios y finanzas de tu centro de salud. ¿En qué puedo ayudarte hoy?',
      inputPlaceholder: 'Pregunta sobre ingresos, cobranzas vencidas, ocupación o agenda...',
      send: 'Consultar',
      thinking: 'Analizando datos del centro...',
      quickPromptsTitle: 'Consultas rápidas',
      quickPrompts: [
        'Resume el estado operativo y económico de hoy',
        '¿Qué cuentas pendientes requieren cobro prioritario?',
        '¿Cómo optimizar la ocupación de consultorios y reducir ausencias?',
        'Redacta un recordatorio cordial para pacientes con turnos pendientes',
      ],
      errorResponse: 'No se pudo obtener respuesta del asistente en este momento.',
    },
    settings: {
      title: 'Configuración del Centro de Salud',
      subtitle: 'Personaliza tipo de establecimiento, idioma internacional, moneda y horarios',
      clinicName: 'Nombre del establecimiento',
      facilityType: 'Tipo de centro',
      language: 'Idioma de la plataforma',
      currency: 'Moneda principal',
      country: 'País / Región',
      openingHour: 'Hora de apertura',
      closingHour: 'Hora de cierre',
      saveSettings: 'Guardar configuración',
      savedToast: 'Configuración guardada correctamente.',
      dataManagement: 'Gestión de datos de demostración',
      dataManagementDesc:
        'Puedes restaurar el conjunto de datos clínicos de ejemplo o limpiar los registros para comenzar desde cero.',
      resetDemo: 'Restaurar datos de ejemplo',
      clearData: 'Vaciar registros',
      confirmReset: '¿Restaurar todos los datos de ejemplo? Se reemplazarán los registros actuales.',
      confirmClear: '¿Vaciar todos los pacientes, turnos y movimientos económicos?',
      facilityTypes: {
        private_practice: 'Consultorio médico particular',
        medical_center: 'Centro médico',
        small_clinic: 'Clínica pequeña / mediana',
        dental_center: 'Centro odontológico',
        rehab_kinesiology: 'Centro de rehabilitación y kinesiología',
        diagnostic_center: 'Centro de diagnóstico',
        psychology_practice: 'Consultorio psicológico',
        specialty_center: 'Centro de especialidades médicas',
      },
    },
    common: {
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      create: 'Crear',
      close: 'Cerrar',
      loading: 'Cargando datos clínicos...',
      errorTitle: 'Ocurrió un inconveniente',
      confirmDelete: '¿Confirmas eliminar este registro?',
      all: 'Todos',
      today: 'Hoy',
    },
  },
  en: {
    brandName: 'CLINIC CONTROL AI',
    brandSlogan: 'Intelligence that simplifies the management of your healthcare center.',
    auth: {
      welcomeTitle: 'Intelligent healthcare operations in one unified platform',
      welcomeSubtitle:
        'Centralize clinical scheduling, waiting room flow, patient records, room occupancy, and financial control with full multilingual support.',
      signInGoogle: 'Sign in with Google',
      signingIn: 'Connecting...',
      facilityCoverageTitle: 'Built for every type of healthcare facility',
      facilityCoverageList: [
        'Private medical practices and specialty clinics',
        'Medical centers and small-to-medium clinics',
        'Dental centers, physical therapy, and rehabilitation',
        'Diagnostic imaging centers and psychology practices',
      ],
      securityNote: 'Tenant-isolated data persisted in a secure PostgreSQL database.',
      signOut: 'Sign out',
      authError: 'Could not complete sign-in.',
    },
    nav: {
      dashboard: 'Dashboard',
      schedule: 'Schedule & Visits',
      patients: 'Patients',
      teamRooms: 'Team & Rooms',
      finance: 'Finance',
      aiAssistant: 'AI Assistant',
      settings: 'Settings',
      collapseSidebar: 'Collapse menu',
      expandSidebar: 'Expand menu',
    },
    topbar: {
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      language: 'Language',
      currency: 'Currency',
      newAppointment: 'New appointment',
      refresh: 'Refresh',
    },
    dashboard: {
      title: 'Intelligent Operations Dashboard',
      subtitle: 'Real-time clinical workflow and economic performance for your facility',
      registeredPatients: 'Registered patients',
      todayAppointments: "Today's appointments",
      pendingAppointments: 'Pending appointments',
      waitingRoom: 'In waiting room',
      completedConsultations: 'Completed consultations',
      cancellationsNoShows: 'Cancellations & no-shows',
      availableProfessionals: 'Available professionals',
      dailyRevenue: 'Daily revenue',
      monthlyRevenue: 'Monthly revenue',
      monthlyExpenses: 'Monthly expenses',
      pendingReceivables: 'Accounts receivable',
      roomOccupancy: 'Room occupancy',
      netMargin: 'Monthly net margin',
      vsLastMonth: 'vs. last month',
      noChange: 'No change',
      economicEvolution: 'Economic evolution (last 6 months)',
      economicEvolutionSub: 'Monthly comparison of collected revenue versus operating expenses',
      revenueSeries: 'Revenue',
      expensesSeries: 'Expenses',
      monthComparison: 'Month-over-month comparison',
      previousMonth: 'Previous month',
      currentMonth: 'Current month',
      adminAlerts: 'Administrative alerts',
      noAlerts: 'No critical alerts. All operational indicators are nominal.',
      alertOverdueTitle: 'Overdue accounts receivable',
      alertOverdueDesc: 'There are overdue patient invoices requiring billing follow-up.',
      alertWaitingTitle: 'Patients in waiting room',
      alertWaitingDesc: 'Patients are checked in and waiting to start their consultation.',
      alertNoShowTitle: 'Cancellations and no-shows detected',
      alertNoShowDesc: 'Review cancelled or missed slots and trigger automated reminders.',
      alertOccupancyTitle: 'High consultation room occupancy',
      alertOccupancyDesc: 'Most clinical suites are currently occupied.',
      waitingQueueTitle: 'Waiting room & daily flow',
      waitingQueueEmpty: 'No patients waiting or scheduled for today.',
      arrivedAt: 'Arrived',
      startConsultation: 'Start visit',
      checkIn: 'Check in',
      completeVisit: 'Complete',
      roomStatusTitle: 'Room status',
      ofTotal: 'of',
    },
    schedule: {
      title: 'Scheduling & Appointments',
      subtitle: 'Manage bookings, waiting room check-ins, and consultation room assignments',
      newAppointment: 'New appointment',
      editAppointment: 'Edit appointment',
      filterAll: 'All',
      filterDate: 'Date',
      showAllDates: 'Show all dates',
      searchPlaceholder: 'Search patient, reason, or specialist...',
      patient: 'Patient',
      professional: 'Professional',
      room: 'Room',
      date: 'Date',
      time: 'Time',
      duration: 'Duration',
      minutes: 'min',
      reason: 'Visit reason',
      status: 'Status',
      notes: 'Notes',
      actions: 'Actions',
      unassignedRoom: 'Unassigned',
      emptyTitle: 'No appointments found',
      emptyDesc: 'Schedule your first appointment to coordinate specialists and rooms.',
      statuses: {
        scheduled: 'Scheduled',
        waiting: 'Waiting room',
        in_consultation: 'In consultation',
        completed: 'Completed',
        cancelled: 'Cancelled',
        no_show: 'No-show',
      },
    },
    patients: {
      title: 'Patient Registry',
      subtitle: 'Clinical profiles, insurance coverage, allergies, and visit history',
      addPatient: 'New patient',
      editPatient: 'Edit patient',
      searchPlaceholder: 'Search by name, ID document, or insurer...',
      fullName: 'Full name',
      documentId: 'ID / National Number',
      email: 'Email',
      phone: 'Phone',
      birthDate: 'Date of birth',
      insurance: 'Insurance / Plan',
      allergies: 'Known allergies',
      clinicalNotes: 'Clinical notes',
      appointmentsCount: 'Visits',
      emptyTitle: 'No patients registered',
      emptyDesc: 'Add your first patient to link appointments, notes, and billing.',
      noAllergies: 'No known allergies',
      privatePay: 'Self-pay',
      historyTitle: 'Recent activity',
    },
    teamRooms: {
      title: 'Professionals & Rooms',
      subtitle: 'Medical staff availability and real-time consultation room occupancy',
      professionalsTab: 'Professionals',
      roomsTab: 'Consultation Rooms',
      addProfessional: 'New professional',
      editProfessional: 'Edit professional',
      addRoom: 'New room',
      editRoom: 'Edit room',
      fullName: 'Full name & title',
      specialty: 'Specialty',
      licenseNumber: 'License number',
      consultationFee: 'Consultation fee',
      status: 'Status',
      proStatuses: {
        available: 'Available',
        in_session: 'In consultation',
        off_duty: 'Off duty',
      },
      roomName: 'Room name',
      roomType: 'Room type',
      floor: 'Floor / Wing',
      roomTypes: {
        consultation: 'Medical Consultation',
        dental: 'Dental Suite',
        rehabilitation: 'Rehab / Kinesiology Box',
        psychology: 'Psychology Room',
        diagnostics: 'Diagnostic Suite',
        procedure: 'Procedure Room',
      },
      roomStatuses: {
        available: 'Available',
        occupied: 'Occupied',
        maintenance: 'Maintenance',
      },
      emptyPros: 'No professionals registered.',
      emptyRooms: 'No rooms configured.',
    },
    finance: {
      title: 'Financial Control & Billing',
      subtitle: 'Revenue, accounts receivable, operating expenses, and ledger CSV export',
      addInvoice: 'Record invoice / payment',
      addExpense: 'Record expense',
      exportCsv: 'Export CSV',
      invoicesTab: 'Invoices & Receivables',
      expensesTab: 'Operating Expenses',
      concept: 'Description',
      patient: 'Patient',
      amount: 'Amount',
      dueDate: 'Due date',
      paidDate: 'Paid date',
      paymentMethod: 'Payment method',
      status: 'Status',
      markPaid: 'Mark paid',
      invoiceStatuses: {
        paid: 'Paid',
        pending: 'Pending',
        overdue: 'Overdue',
      },
      paymentMethods: {
        card: 'Card',
        cash: 'Cash',
        transfer: 'Bank transfer',
        insurance: 'Insurance',
      },
      category: 'Category',
      description: 'Description',
      expenseDate: 'Date',
      vendor: 'Vendor',
      expenseCategories: {
        supplies: 'Medical supplies',
        payroll: 'Payroll & fees',
        rent: 'Rent & facilities',
        equipment: 'Equipment',
        utilities: 'Utilities & software',
        services: 'External services',
      },
      emptyInvoices: 'No invoices recorded.',
      emptyExpenses: 'No expenses recorded.',
    },
    ai: {
      title: 'AI Clinical Operations Assistant',
      subtitle: 'Operational and financial insights grounded in your live facility data',
      welcomeMessage:
        'Hello. I monitor your live schedule, waiting room flow, room utilization, and financials. How can I assist your clinic today?',
      inputPlaceholder: 'Ask about daily revenue, overdue receivables, room utilization, or schedule...',
      send: 'Ask AI',
      thinking: 'Analyzing clinic telemetry...',
      quickPromptsTitle: 'Quick prompts',
      quickPrompts: [
        "Summarize today's operational and financial status",
        'Which overdue receivables should we prioritize?',
        'How can we improve room occupancy and reduce no-shows?',
        'Draft a polite appointment reminder message for pending patients',
      ],
      errorResponse: 'Unable to reach the AI assistant right now.',
    },
    settings: {
      title: 'Facility Settings',
      subtitle: 'Configure establishment type, international language, currency, and hours',
      clinicName: 'Facility name',
      facilityType: 'Facility type',
      language: 'Interface language',
      currency: 'Primary currency',
      country: 'Country / Region',
      openingHour: 'Opening hour',
      closingHour: 'Closing hour',
      saveSettings: 'Save settings',
      savedToast: 'Settings saved successfully.',
      dataManagement: 'Sample data management',
      dataManagementDesc:
        'Restore realistic sample clinic records or clear all entries to start from a clean slate.',
      resetDemo: 'Restore sample data',
      clearData: 'Clear all records',
      confirmReset: 'Restore sample clinic data? Current records will be replaced.',
      confirmClear: 'Clear all patients, appointments, and financial records?',
      facilityTypes: {
        private_practice: 'Private medical practice',
        medical_center: 'Medical center',
        small_clinic: 'Small / medium clinic',
        dental_center: 'Dental center',
        rehab_kinesiology: 'Rehabilitation & kinesiology center',
        diagnostic_center: 'Diagnostic center',
        psychology_practice: 'Psychology practice',
        specialty_center: 'Medical specialties center',
      },
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create',
      close: 'Close',
      loading: 'Loading clinic workspace...',
      errorTitle: 'Something went wrong',
      confirmDelete: 'Confirm deleting this record?',
      all: 'All',
      today: 'Today',
    },
  },
  fr: {
    brandName: 'CLINIC CONTROL AI',
    brandSlogan: "L'intelligence qui simplifie la gestion de votre centre de santé.",
    auth: {
      welcomeTitle: 'Gestion sanitaire intelligente sur une plateforme unifiée',
      welcomeSubtitle:
        "Centralisez l'agenda médical, la salle d'attente, les dossiers patients, l'occupation des cabinets et le contrôle financier.",
      signInGoogle: 'Se connecter avec Google',
      signingIn: 'Connexion...',
      facilityCoverageTitle: 'Conçu pour tout type de structure de santé',
      facilityCoverageList: [
        'Cabinets médicaux privés et spécialités',
        'Centres médicaux et cliniques de taille petite ou moyenne',
        'Centres dentaires, kinésithérapie et rééducation',
        "Centres d'imagerie diagnostique et cabinets de psychologie",
      ],
      securityNote: 'Données isolées et persistées dans une base PostgreSQL sécurisée.',
      signOut: 'Déconnexion',
      authError: 'Impossible de finaliser la connexion.',
    },
    nav: {
      dashboard: 'Tableau de bord',
      schedule: 'Agenda & Rendez-vous',
      patients: 'Patients',
      teamRooms: 'Équipe & Salles',
      finance: 'Finances',
      aiAssistant: 'Assistant IA',
      settings: 'Paramètres',
      collapseSidebar: 'Réduire le menu',
      expandSidebar: 'Déplier le menu',
    },
    topbar: {
      lightMode: 'Mode clair',
      darkMode: 'Mode sombre',
      language: 'Langue',
      currency: 'Devise',
      newAppointment: 'Nouveau rendez-vous',
      refresh: 'Actualiser',
    },
    dashboard: {
      title: 'Tableau de Bord Intelligent',
      subtitle: 'Performance opérationnelle et économique en temps réel de votre établissement',
      registeredPatients: 'Patients enregistrés',
      todayAppointments: 'Rendez-vous du jour',
      pendingAppointments: 'Rendez-vous en attente',
      waitingRoom: "En salle d'attente",
      completedConsultations: 'Consultations réalisées',
      cancellationsNoShows: 'Annulations et absences',
      availableProfessionals: 'Praticiens disponibles',
      dailyRevenue: 'Revenus du jour',
      monthlyRevenue: 'Revenus du mois',
      monthlyExpenses: 'Dépenses du mois',
      pendingReceivables: 'Créances à encaisser',
      roomOccupancy: 'Occupation des cabinets',
      netMargin: 'Résultat net mensuel',
      vsLastMonth: 'vs mois dernier',
      noChange: 'Stable',
      economicEvolution: 'Évolution économique (6 derniers mois)',
      economicEvolutionSub: 'Comparaison mensuelle des recettes encaissées et des charges',
      revenueSeries: 'Recettes',
      expensesSeries: 'Dépenses',
      monthComparison: 'Comparaison mensuelle',
      previousMonth: 'Mois précédent',
      currentMonth: 'Mois en cours',
      adminAlerts: 'Alertes administratives',
      noAlerts: 'Aucune alerte critique. Tous les indicateurs sont nominaux.',
      alertOverdueTitle: 'Factures échues impayées',
      alertOverdueDesc: 'Des créances échues nécessitent une relance de facturation.',
      alertWaitingTitle: "Patients en salle d'attente",
      alertWaitingDesc: 'Des patients sont enregistrés et attendent leur consultation.',
      alertNoShowTitle: 'Absences et annulations signalées',
      alertNoShowDesc: 'Activez des rappels pour réduire le taux de rendez-vous manqués.',
      alertOccupancyTitle: 'Forte occupation des cabinets',
      alertOccupancyDesc: 'La majorité des salles de consultation sont actuellement occupées.',
      waitingQueueTitle: "Salle d'attente et flux du jour",
      waitingQueueEmpty: "Aucun patient en attente ni rendez-vous prévu aujourd'hui.",
      arrivedAt: 'Arrivée',
      startConsultation: 'Démarrer',
      checkIn: 'Enregistrer',
      completeVisit: 'Terminer',
      roomStatusTitle: 'État des salles',
      ofTotal: 'sur',
    },
    schedule: {
      title: 'Agenda et Rendez-vous',
      subtitle: "Planifiez les visites, l'accueil en salle d'attente et l'attribution des cabinets",
      newAppointment: 'Nouveau rendez-vous',
      editAppointment: 'Modifier le rendez-vous',
      filterAll: 'Tous',
      filterDate: 'Date',
      showAllDates: 'Toutes les dates',
      searchPlaceholder: 'Rechercher un patient, motif ou praticien...',
      patient: 'Patient',
      professional: 'Praticien',
      room: 'Cabinet',
      date: 'Date',
      time: 'Heure',
      duration: 'Durée',
      minutes: 'min',
      reason: 'Motif de visite',
      status: 'Statut',
      notes: 'Notes',
      actions: 'Actions',
      unassignedRoom: 'Non attribué',
      emptyTitle: 'Aucun rendez-vous',
      emptyDesc: 'Planifiez un premier rendez-vous pour coordonner votre équipe.',
      statuses: {
        scheduled: 'Planifié',
        waiting: "Salle d'attente",
        in_consultation: 'En consultation',
        completed: 'Terminé',
        cancelled: 'Annulé',
        no_show: 'Absent',
      },
    },
    patients: {
      title: 'Répertoire des Patients',
      subtitle: 'Dossiers administratifs, mutuelles, allergies et historique des visites',
      addPatient: 'Nouveau patient',
      editPatient: 'Modifier le patient',
      searchPlaceholder: 'Rechercher par nom, pièce d’identité ou mutuelle...',
      fullName: 'Nom complet',
      documentId: "Pièce d'identité",
      email: 'E-mail',
      phone: 'Téléphone',
      birthDate: 'Date de naissance',
      insurance: 'Mutuelle / Assurance',
      allergies: 'Allergies connues',
      clinicalNotes: 'Notes cliniques',
      appointmentsCount: 'Visites',
      emptyTitle: 'Aucun patient enregistré',
      emptyDesc: 'Ajoutez un premier patient pour relier rendez-vous et facturation.',
      noAllergies: 'Aucune allergie connue',
      privatePay: 'Paiement direct',
      historyTitle: 'Activité récente',
    },
    teamRooms: {
      title: 'Praticiens et Cabinets',
      subtitle: 'Disponibilité des professionnels et occupation des salles en temps réel',
      professionalsTab: 'Praticiens',
      roomsTab: 'Cabinets & Salles',
      addProfessional: 'Nouveau praticien',
      editProfessional: 'Modifier le praticien',
      addRoom: 'Nouveau cabinet',
      editRoom: 'Modifier le cabinet',
      fullName: 'Nom et titre',
      specialty: 'Spécialité',
      licenseNumber: 'Numéro RPPS / Ordre',
      consultationFee: 'Tarif consultation',
      status: 'Statut',
      proStatuses: {
        available: 'Disponible',
        in_session: 'En consultation',
        off_duty: 'Hors service',
      },
      roomName: 'Nom de la salle',
      roomType: 'Type de salle',
      floor: 'Étage / Secteur',
      roomTypes: {
        consultation: 'Cabinet Médical',
        dental: 'Salle Dentaire',
        rehabilitation: 'Box Kinésithérapie',
        psychology: 'Cabinet Psychologie',
        diagnostics: 'Salle de Diagnostic',
        procedure: 'Salle de Soins',
      },
      roomStatuses: {
        available: 'Disponible',
        occupied: 'Occupé',
        maintenance: 'Maintenance',
      },
      emptyPros: 'Aucun praticien enregistré.',
      emptyRooms: 'Aucun cabinet configuré.',
    },
    finance: {
      title: 'Finances et Facturation',
      subtitle: 'Recettes, créances clients, charges opérationnelles et export CSV',
      addInvoice: 'Nouvelle facture',
      addExpense: 'Nouvelle dépense',
      exportCsv: 'Exporter CSV',
      invoicesTab: 'Factures & Encaissements',
      expensesTab: 'Charges Opérationnelles',
      concept: 'Libellé',
      patient: 'Patient',
      amount: 'Montant',
      dueDate: "Date d'échéance",
      paidDate: "Date d'encaissement",
      paymentMethod: 'Mode de paiement',
      status: 'Statut',
      markPaid: 'Encaisser',
      invoiceStatuses: {
        paid: 'Payé',
        pending: 'En attente',
        overdue: 'Échu',
      },
      paymentMethods: {
        card: 'Carte bancaire',
        cash: 'Espèces',
        transfer: 'Virement',
        insurance: 'Tiers payant / Mutuelle',
      },
      category: 'Catégorie',
      description: 'Description',
      expenseDate: 'Date',
      vendor: 'Fournisseur',
      expenseCategories: {
        supplies: 'Fournitures médicales',
        payroll: 'Salaires & honoraires',
        rent: 'Loyer & locaux',
        equipment: 'Équipement',
        utilities: 'Services & logiciels',
        services: 'Prestataires externes',
      },
      emptyInvoices: 'Aucune facture enregistrée.',
      emptyExpenses: 'Aucune dépense enregistrée.',
    },
    ai: {
      title: 'Assistant IA de Gestion Clinique',
      subtitle: 'Analyses opérationnelles et financières connectées aux données en direct',
      welcomeMessage:
        "Bonjour. J'analyse en temps réel votre agenda, la salle d'attente, l'occupation des cabinets et vos finances. Comment puis-je vous aider ?",
      inputPlaceholder: 'Posez une question sur les recettes, impayés ou le planning...',
      send: 'Envoyer',
      thinking: 'Analyse des données en cours...',
      quickPromptsTitle: 'Suggestions rapides',
      quickPrompts: [
        "Résume l'état opérationnel et financier du jour",
        'Quelles factures échues faut-il relancer en priorité ?',
        "Comment optimiser l'occupation des cabinets et réduire les absences ?",
        'Rédige un rappel courtois pour les rendez-vous confirmés',
      ],
      errorResponse: "Impossible de contacter l'assistant IA pour le moment.",
    },
    settings: {
      title: "Paramètres de l'Établissement",
      subtitle: 'Configurez le type de structure, la langue, la devise et les horaires',
      clinicName: "Nom de l'établissement",
      facilityType: 'Type de structure',
      language: "Langue de l'interface",
      currency: 'Devise principale',
      country: 'Pays / Région',
      openingHour: "Heure d'ouverture",
      closingHour: 'Heure de fermeture',
      saveSettings: 'Enregistrer',
      savedToast: 'Paramètres enregistrés avec succès.',
      dataManagement: 'Gestion des données de démonstration',
      dataManagementDesc:
        "Restaurez un jeu de données cliniques d'exemple ou effacez tous les enregistrements.",
      resetDemo: "Restaurer l'exemple",
      clearData: 'Tout effacer',
      confirmReset: 'Restaurer les données d’exemple ? Les données actuelles seront remplacées.',
      confirmClear: 'Effacer tous les patients, rendez-vous et écritures financières ?',
      facilityTypes: {
        private_practice: 'Cabinet médical privé',
        medical_center: 'Centre médical',
        small_clinic: 'Petite / moyenne clinique',
        dental_center: 'Centre dentaire',
        rehab_kinesiology: 'Centre de rééducation et kinésithérapie',
        diagnostic_center: 'Centre de diagnostic',
        psychology_practice: 'Cabinet de psychologie',
        specialty_center: 'Centre de spécialités médicales',
      },
    },
    common: {
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      create: 'Créer',
      close: 'Fermer',
      loading: 'Chargement de la clinique...',
      errorTitle: 'Une erreur est survenue',
      confirmDelete: 'Confirmer la suppression ?',
      all: 'Tous',
      today: "Aujourd'hui",
    },
  },
  pt: {
    brandName: 'CLINIC CONTROL AI',
    brandSlogan: 'Inteligência que simplifica a gestão do seu centro de saúde.',
    auth: {
      welcomeTitle: 'Gestão sanitária inteligente em uma plataforma integrada',
      welcomeSubtitle:
        'Centralize agenda médica, sala de espera, prontuários, ocupação de consultórios e controle financeiro com suporte multilíngue.',
      signInGoogle: 'Entrar com Google',
      signingIn: 'Conectando...',
      facilityCoverageTitle: 'Projetado para todos os tipos de centros de saúde',
      facilityCoverageList: [
        'Consultórios médicos particulares e especialidades',
        'Centros médicos e clínicas pequenas ou médias',
        'Clínicas odontológicas, fisioterapia e reabilitação',
        'Centros de diagnóstico e consultórios psicológicos',
      ],
      securityNote: 'Dados isolados e armazenados em banco PostgreSQL seguro.',
      signOut: 'Sair',
      authError: 'Não foi possível concluir o login.',
    },
    nav: {
      dashboard: 'Painel Principal',
      schedule: 'Agenda e Consultas',
      patients: 'Pacientes',
      teamRooms: 'Equipe e Salas',
      finance: 'Finanças',
      aiAssistant: 'Assistente IA',
      settings: 'Configurações',
      collapseSidebar: 'Recolher menu',
      expandSidebar: 'Expandir menu',
    },
    topbar: {
      lightMode: 'Modo claro',
      darkMode: 'Modo escuro',
      language: 'Idioma',
      currency: 'Moeda',
      newAppointment: 'Nova consulta',
      refresh: 'Atualizar',
    },
    dashboard: {
      title: 'Painel Principal Inteligente',
      subtitle: 'Visão operacional e financeira em tempo real do seu centro de saúde',
      registeredPatients: 'Pacientes cadastrados',
      todayAppointments: 'Consultas do dia',
      pendingAppointments: 'Consultas pendentes',
      waitingRoom: 'Na sala de espera',
      completedConsultations: 'Consultas realizadas',
      cancellationsNoShows: 'Cancelamentos e faltas',
      availableProfessionals: 'Profissionais disponíveis',
      dailyRevenue: 'Receita diária',
      monthlyRevenue: 'Receita mensal',
      monthlyExpenses: 'Despesas do mês',
      pendingReceivables: 'Contas a receber',
      roomOccupancy: 'Ocupação de consultórios',
      netMargin: 'Resultado líquido mensal',
      vsLastMonth: 'vs. mês anterior',
      noChange: 'Sem variação',
      economicEvolution: 'Evolução econômica (últimos 6 meses)',
      economicEvolutionSub: 'Comparativo mensal de receitas recebidas versus despesas operacionais',
      revenueSeries: 'Receitas',
      expensesSeries: 'Despesas',
      monthComparison: 'Comparação com mês anterior',
      previousMonth: 'Mês anterior',
      currentMonth: 'Mês atual',
      adminAlerts: 'Alertas administrativos',
      noAlerts: 'Sem alertas críticos. Todos os indicadores operacionais estão estáveis.',
      alertOverdueTitle: 'Faturas vencidas em aberto',
      alertOverdueDesc: 'Existem contas a receber vencidas que exigem cobrança.',
      alertWaitingTitle: 'Pacientes na sala de espera',
      alertWaitingDesc: 'Há pacientes aguardando início de atendimento na recepção.',
      alertNoShowTitle: 'Cancelamentos e ausências registrados',
      alertNoShowDesc: 'Considere ativar lembretes automáticos para reduzir faltas.',
      alertOccupancyTitle: 'Alta ocupação dos consultórios',
      alertOccupancyDesc: 'A maioria das salas clínicas está ocupada no momento.',
      waitingQueueTitle: 'Sala de espera e fluxo diário',
      waitingQueueEmpty: 'Nenhum paciente em espera ou consulta agendada para hoje.',
      arrivedAt: 'Chegada',
      startConsultation: 'Iniciar consulta',
      checkIn: 'Recepcionar',
      completeVisit: 'Finalizar',
      roomStatusTitle: 'Status dos consultórios',
      ofTotal: 'de',
    },
    schedule: {
      title: 'Agenda e Gestão de Consultas',
      subtitle: 'Organize horários, recepção em sala de espera e alocação de salas',
      newAppointment: 'Nova consulta',
      editAppointment: 'Editar consulta',
      filterAll: 'Todos',
      filterDate: 'Data',
      showAllDates: 'Todas as datas',
      searchPlaceholder: 'Buscar paciente, motivo ou profissional...',
      patient: 'Paciente',
      professional: 'Profissional',
      room: 'Consultório',
      date: 'Data',
      time: 'Horário',
      duration: 'Duração',
      minutes: 'min',
      reason: 'Motivo da consulta',
      status: 'Status',
      notes: 'Observações',
      actions: 'Ações',
      unassignedRoom: 'Não atribuído',
      emptyTitle: 'Nenhuma consulta agendada',
      emptyDesc: 'Agende a primeira consulta para gerenciar salas e profissionais.',
      statuses: {
        scheduled: 'Agendado',
        waiting: 'Sala de espera',
        in_consultation: 'Em atendimento',
        completed: 'Realizado',
        cancelled: 'Cancelado',
        no_show: 'Faltou',
      },
    },
    patients: {
      title: 'Cadastro de Pacientes',
      subtitle: 'Prontuários administrativos, convênios, alergias e histórico',
      addPatient: 'Novo paciente',
      editPatient: 'Editar paciente',
      searchPlaceholder: 'Buscar por nome, documento ou convênio...',
      fullName: 'Nome completo',
      documentId: 'Documento / CPF',
      email: 'E-mail',
      phone: 'Telefone',
      birthDate: 'Data de nascimento',
      insurance: 'Convênio / Seguro',
      allergies: 'Alergias conhecidas',
      clinicalNotes: 'Notas clínicas',
      appointmentsCount: 'Consultas',
      emptyTitle: 'Nenhum paciente cadastrado',
      emptyDesc: 'Cadastre seu primeiro paciente para vincular agenda e faturamento.',
      noAllergies: 'Sem alergias conhecidas',
      privatePay: 'Particular',
      historyTitle: 'Atividade recente',
    },
    teamRooms: {
      title: 'Profissionais e Consultórios',
      subtitle: 'Disponibilidade da equipe clínica e ocupação das salas em tempo real',
      professionalsTab: 'Profissionais',
      roomsTab: 'Consultórios e Salas',
      addProfessional: 'Novo profissional',
      editProfessional: 'Editar profissional',
      addRoom: 'Novo consultório',
      editRoom: 'Editar consultório',
      fullName: 'Nome e título',
      specialty: 'Especialidade',
      licenseNumber: 'Registro profissional',
      consultationFee: 'Valor da consulta',
      status: 'Status',
      proStatuses: {
        available: 'Disponível',
        in_session: 'Em consulta',
        off_duty: 'Fora de turno',
      },
      roomName: 'Nome da sala',
      roomType: 'Tipo de sala',
      floor: 'Andar / Ala',
      roomTypes: {
        consultation: 'Consultório Médico',
        dental: 'Consultório Odontológico',
        rehabilitation: 'Box Fisioterapia',
        psychology: 'Sala de Psicologia',
        diagnostics: 'Sala de Diagnóstico',
        procedure: 'Sala de Procedimentos',
      },
      roomStatuses: {
        available: 'Disponível',
        occupied: 'Ocupado',
        maintenance: 'Manutenção',
      },
      emptyPros: 'Nenhum profissional cadastrado.',
      emptyRooms: 'Nenhuma sala configurada.',
    },
    finance: {
      title: 'Controle Financeiro e Faturamento',
      subtitle: 'Receitas, contas a receber, despesas operacionais e exportação CSV',
      addInvoice: 'Registrar fatura',
      addExpense: 'Registrar despesa',
      exportCsv: 'Exportar CSV',
      invoicesTab: 'Faturamento e Cobranças',
      expensesTab: 'Despesas Operacionais',
      concept: 'Descrição',
      patient: 'Paciente',
      amount: 'Valor',
      dueDate: 'Vencimento',
      paidDate: 'Data do pagamento',
      paymentMethod: 'Forma de pagamento',
      status: 'Status',
      markPaid: 'Marcar pago',
      invoiceStatuses: {
        paid: 'Pago',
        pending: 'Pendente',
        overdue: 'Vencido',
      },
      paymentMethods: {
        card: 'Cartão',
        cash: 'Dinheiro',
        transfer: 'Transferência / PIX',
        insurance: 'Convênio',
      },
      category: 'Categoria',
      description: 'Descrição',
      expenseDate: 'Data',
      vendor: 'Fornecedor',
      expenseCategories: {
        supplies: 'Insumos médicos',
        payroll: 'Folha e repasses',
        rent: 'Aluguel e estrutura',
        equipment: 'Equipamentos',
        utilities: 'Serviços e software',
        services: 'Serviços terceirizados',
      },
      emptyInvoices: 'Nenhuma fatura registrada.',
      emptyExpenses: 'Nenhuma despesa registrada.',
    },
    ai: {
      title: 'Assistente IA de Gestão Clínica',
      subtitle: 'Análises operacionais e financeiras conectadas aos dados em tempo real',
      welcomeMessage:
        'Olá. Acompanho ao vivo sua agenda, sala de espera, ocupação de salas e indicadores financeiros. Como posso ajudar hoje?',
      inputPlaceholder: 'Pergunte sobre receitas, faturas vencidas, ocupação ou agenda...',
      send: 'Enviar',
      thinking: 'Analisando dados da clínica...',
      quickPromptsTitle: 'Consultas rápidas',
      quickPrompts: [
        'Resuma o status operacional e financeiro de hoje',
        'Quais contas vencidas precisam de cobrança prioritária?',
        'Como otimizar a ocupação das salas e reduzir faltas?',
        'Redija um lembrete cordial para pacientes com consulta marcada',
      ],
      errorResponse: 'Não foi possível obter resposta do assistente no momento.',
    },
    settings: {
      title: 'Configurações do Centro de Saúde',
      subtitle: 'Defina tipo de estabelecimento, idioma, moeda e horário de funcionamento',
      clinicName: 'Nome do estabelecimento',
      facilityType: 'Tipo de centro',
      language: 'Idioma da plataforma',
      currency: 'Moeda principal',
      country: 'País / Região',
      openingHour: 'Horário de abertura',
      closingHour: 'Horário de fechamento',
      saveSettings: 'Salvar configurações',
      savedToast: 'Configurações salvas com sucesso.',
      dataManagement: 'Gerenciamento de dados de exemplo',
      dataManagementDesc:
        'Restaure os registros clínicos de demonstração ou limpe tudo para começar do zero.',
      resetDemo: 'Restaurar exemplo',
      clearData: 'Limpar registros',
      confirmReset: 'Restaurar dados de exemplo? Os registros atuais serão substituídos.',
      confirmClear: 'Apagar todos os pacientes, consultas e lançamentos financeiros?',
      facilityTypes: {
        private_practice: 'Consultório médico particular',
        medical_center: 'Centro médico',
        small_clinic: 'Clínica pequena / média',
        dental_center: 'Centro odontológico',
        rehab_kinesiology: 'Centro de reabilitação e fisioterapia',
        diagnostic_center: 'Centro de diagnóstico',
        psychology_practice: 'Consultório psicológico',
        specialty_center: 'Centro de especialidades médicas',
      },
    },
    common: {
      save: 'Salvar',
      cancel: 'Cancelar',
      delete: 'Excluir',
      edit: 'Editar',
      create: 'Criar',
      close: 'Fechar',
      loading: 'Carregando clínica...',
      errorTitle: 'Ocorreu um erro',
      confirmDelete: 'Confirmar exclusão deste registro?',
      all: 'Todos',
      today: 'Hoje',
    },
  },
  it: {
    brandName: 'CLINIC CONTROL AI',
    brandSlogan: 'Intelligenza che semplifica la gestione del tuo centro sanitario.',
    auth: {
      welcomeTitle: 'Gestione sanitaria intelligente in un unico spazio operativo',
      welcomeSubtitle:
        "Centralizza agenda visite, sala d'attesa, cartelle pazienti, occupazione ambulatori e controllo finanziario multilingue.",
      signInGoogle: 'Accedi con Google',
      signingIn: 'Connessione...',
      facilityCoverageTitle: 'Progettato per ogni struttura sanitaria',
      facilityCoverageList: [
        'Studi medici privati e polispecialistici',
        'Centri medici e cliniche di piccole e medie dimensioni',
        'Centri odontoiatrici, fisioterapia e riabilitazione',
        'Centri diagnostici e studi di psicologia',
      ],
      securityNote: 'Dati isolati e salvati in un database PostgreSQL sicuro.',
      signOut: 'Esci',
      authError: 'Impossibile completare l’accesso.',
    },
    nav: {
      dashboard: 'Pannello Principale',
      schedule: 'Agenda e Visite',
      patients: 'Pazienti',
      teamRooms: 'Team e Ambulatori',
      finance: 'Finanze',
      aiAssistant: 'Assistente IA',
      settings: 'Impostazioni',
      collapseSidebar: 'Comprimi menu',
      expandSidebar: 'Espandi menu',
    },
    topbar: {
      lightMode: 'Tema chiaro',
      darkMode: 'Tema scuro',
      language: 'Lingua',
      currency: 'Valuta',
      newAppointment: 'Nuova visita',
      refresh: 'Aggiorna',
    },
    dashboard: {
      title: 'Pannello Principale Intelligente',
      subtitle: 'Andamento operativo ed economico in tempo reale del tuo centro sanitario',
      registeredPatients: 'Pazienti registrati',
      todayAppointments: 'Visite di oggi',
      pendingAppointments: 'Visite in sospeso',
      waitingRoom: "In sala d'attesa",
      completedConsultations: 'Visite completate',
      cancellationsNoShows: 'Cancellazioni e assenze',
      availableProfessionals: 'Professionisti disponibili',
      dailyRevenue: 'Incassi di oggi',
      monthlyRevenue: 'Incassi del mese',
      monthlyExpenses: 'Spese del mese',
      pendingReceivables: 'Crediti da incassare',
      roomOccupancy: 'Occupazione ambulatori',
      netMargin: 'Margine netto mensile',
      vsLastMonth: 'vs mese scorso',
      noChange: 'Invariato',
      economicEvolution: 'Evoluzione economica (ultimi 6 mesi)',
      economicEvolutionSub: 'Confronto mensile tra ricavi incassati e spese operative',
      revenueSeries: 'Ricavi',
      expensesSeries: 'Spese',
      monthComparison: 'Confronto con il mese precedente',
      previousMonth: 'Mese scorso',
      currentMonth: 'Mese corrente',
      adminAlerts: 'Avvisi amministrativi',
      noAlerts: 'Nessun avviso critico. Tutti gli indicatori operativi sono nella norma.',
      alertOverdueTitle: 'Fatture scadute da incassare',
      alertOverdueDesc: 'Sono presenti fatture scadute che richiedono sollecito.',
      alertWaitingTitle: "Pazienti in sala d'attesa",
      alertWaitingDesc: 'Ci sono pazienti registrati in attesa di iniziare la visita.',
      alertNoShowTitle: 'Assenze e cancellazioni rilevate',
      alertNoShowDesc: 'Attiva promemoria automatici per ridurre le mancate presentazioni.',
      alertOccupancyTitle: 'Elevata occupazione ambulatori',
      alertOccupancyDesc: 'La maggior parte degli ambulatori risulta attualmente occupata.',
      waitingQueueTitle: "Sala d'attesa e flusso di oggi",
      waitingQueueEmpty: 'Nessun paziente in attesa o visita programmata per oggi.',
      arrivedAt: 'Arrivo',
      startConsultation: 'Avvia visita',
      checkIn: 'Accetta',
      completeVisit: 'Completa',
      roomStatusTitle: 'Stato ambulatori',
      ofTotal: 'su',
    },
    schedule: {
      title: 'Agenda e Appuntamenti',
      subtitle: "Gestisci prenotazioni, accettazione in sala d'attesa e assegnazione ambulatori",
      newAppointment: 'Nuova visita',
      editAppointment: 'Modifica visita',
      filterAll: 'Tutti',
      filterDate: 'Data',
      showAllDates: 'Tutte le date',
      searchPlaceholder: 'Cerca paziente, motivo o medico...',
      patient: 'Paziente',
      professional: 'Professionista',
      room: 'Ambulatorio',
      date: 'Data',
      time: 'Ora',
      duration: 'Durata',
      minutes: 'min',
      reason: 'Motivo visita',
      status: 'Stato',
      notes: 'Note',
      actions: 'Azioni',
      unassignedRoom: 'Non assegnato',
      emptyTitle: 'Nessun appuntamento',
      emptyDesc: 'Pianifica la prima visita per coordinare medici e ambulatori.',
      statuses: {
        scheduled: 'Programmato',
        waiting: "Sala d'attesa",
        in_consultation: 'In visita',
        completed: 'Completato',
        cancelled: 'Annullato',
        no_show: 'Assente',
      },
    },
    patients: {
      title: 'Anagrafica Pazienti',
      subtitle: 'Schede cliniche, assicurazioni, allergie e storico visite',
      addPatient: 'Nuovo paziente',
      editPatient: 'Modifica paziente',
      searchPlaceholder: 'Cerca per nome, documento o assicurazione...',
      fullName: 'Nome completo',
      documentId: 'Codice Fiscale / ID',
      email: 'Email',
      phone: 'Telefono',
      birthDate: 'Data di nascita',
      insurance: 'Assicurazione / Mutua',
      allergies: 'Allergie note',
      clinicalNotes: 'Note cliniche',
      appointmentsCount: 'Visite',
      emptyTitle: 'Nessun paziente registrato',
      emptyDesc: 'Aggiungi il primo paziente per collegare agenda e fatturazione.',
      noAllergies: 'Nessuna allergia nota',
      privatePay: 'Privato',
      historyTitle: 'Attività recente',
    },
    teamRooms: {
      title: 'Professionisti e Ambulatori',
      subtitle: 'Disponibilità dello staff sanitario e occupazione sale in tempo reale',
      professionalsTab: 'Professionisti',
      roomsTab: 'Ambulatori e Sale',
      addProfessional: 'Nuovo professionista',
      editProfessional: 'Modifica professionista',
      addRoom: 'Nuovo ambulatorio',
      editRoom: 'Modifica ambulatorio',
      fullName: 'Nome e titolo',
      specialty: 'Specializzazione',
      licenseNumber: 'Numero Albo',
      consultationFee: 'Tariffa visita',
      status: 'Stato',
      proStatuses: {
        available: 'Disponibile',
        in_session: 'In visita',
        off_duty: 'Non in servizio',
      },
      roomName: 'Nome sala',
      roomType: 'Tipologia sala',
      floor: 'Piano / Reparto',
      roomTypes: {
        consultation: 'Ambulatorio Medico',
        dental: 'Studio Odontoiatrico',
        rehabilitation: 'Box Fisioterapia',
        psychology: 'Studio Psicologia',
        diagnostics: 'Sala Diagnostica',
        procedure: 'Sala Procedure',
      },
      roomStatuses: {
        available: 'Disponibile',
        occupied: 'Occupato',
        maintenance: 'Manutenzione',
      },
      emptyPros: 'Nessun professionista registrato.',
      emptyRooms: 'Nessun ambulatorio configurato.',
    },
    finance: {
      title: 'Finanze e Fatturazione',
      subtitle: 'Ricavi, crediti da incassare, spese operative ed esportazione CSV',
      addInvoice: 'Nuova fattura',
      addExpense: 'Registra spesa',
      exportCsv: 'Esporta CSV',
      invoicesTab: 'Fatture e Incassi',
      expensesTab: 'Spese Operative',
      concept: 'Descrizione',
      patient: 'Paziente',
      amount: 'Importo',
      dueDate: 'Scadenza',
      paidDate: 'Data pagamento',
      paymentMethod: 'Metodo di pagamento',
      status: 'Stato',
      markPaid: 'Segna pagata',
      invoiceStatuses: {
        paid: 'Pagata',
        pending: 'In sospeso',
        overdue: 'Scaduta',
      },
      paymentMethods: {
        card: 'Carta',
        cash: 'Contanti',
        transfer: 'Bonifico',
        insurance: 'Assicurazione',
      },
      category: 'Categoria',
      description: 'Descrizione',
      expenseDate: 'Data',
      vendor: 'Fornitore',
      expenseCategories: {
        supplies: 'Materiale sanitario',
        payroll: 'Personale e compensi',
        rent: 'Affitto e struttura',
        equipment: 'Attrezzature',
        utilities: 'Utenze e software',
        services: 'Servizi esterni',
      },
      emptyInvoices: 'Nessuna fattura registrata.',
      emptyExpenses: 'Nessuna spesa registrata.',
    },
    ai: {
      title: 'Assistente IA per la Gestione Clinica',
      subtitle: 'Analisi operative ed economiche basate sui dati live della struttura',
      welcomeMessage:
        'Ciao. Monitoro in tempo reale agenda, sala d’attesa, occupazione ambulatori e bilancio economico. Come posso aiutarti oggi?',
      inputPlaceholder: 'Chiedi su incassi, fatture scadute, occupazione o agenda...',
      send: 'Invia',
      thinking: 'Analisi dei dati clinici...',
      quickPromptsTitle: 'Richieste rapide',
      quickPrompts: [
        'Riassumi lo stato operativo ed economico di oggi',
        'Quali fatture scadute hanno priorità di incasso?',
        'Come migliorare l’occupazione delle sale e ridurre le assenze?',
        'Scrivi un promemoria cortese per i pazienti con visita confermata',
      ],
      errorResponse: "Impossibile contattare l'assistente IA in questo momento.",
    },
    settings: {
      title: 'Impostazioni Centro Sanitario',
      subtitle: 'Configura tipologia di struttura, lingua, valuta e orari di apertura',
      clinicName: 'Nome della struttura',
      facilityType: 'Tipo di centro',
      language: 'Lingua interfaccia',
      currency: 'Valuta principale',
      country: 'Paese / Regione',
      openingHour: 'Orario apertura',
      closingHour: 'Orario chiusura',
      saveSettings: 'Salva impostazioni',
      savedToast: 'Impostazioni salvate correttamente.',
      dataManagement: 'Gestione dati dimostrativi',
      dataManagementDesc:
        'Ripristina i dati clinici di esempio o svuota i registri per iniziare da zero.',
      resetDemo: 'Ripristina esempio',
      clearData: 'Svuota registri',
      confirmReset: 'Ripristinare i dati di esempio? I dati attuali saranno sostituiti.',
      confirmClear: 'Eliminare tutti i pazienti, visite e movimenti economici?',
      facilityTypes: {
        private_practice: 'Studio medico privato',
        medical_center: 'Centro medico',
        small_clinic: 'Clinica piccola / media',
        dental_center: 'Centro odontoiatrico',
        rehab_kinesiology: 'Centro riabilitazione e fisioterapia',
        diagnostic_center: 'Centro diagnostico',
        psychology_practice: 'Studio di psicologia',
        specialty_center: 'Centro polispecialistico',
      },
    },
    common: {
      save: 'Salva',
      cancel: 'Annulla',
      delete: 'Elimina',
      edit: 'Modifica',
      create: 'Crea',
      close: 'Chiudi',
      loading: 'Caricamento struttura...',
      errorTitle: 'Si è verificato un errore',
      confirmDelete: 'Confermi l’eliminazione?',
      all: 'Tutti',
      today: 'Oggi',
    },
  },
  de: {
    brandName: 'CLINIC CONTROL AI',
    brandSlogan: 'Intelligenz, die die Verwaltung Ihres Gesundheitszentrums vereinfacht.',
    auth: {
      welcomeTitle: 'Intelligentes Praxis- und Klinikmanagement auf einer Plattform',
      welcomeSubtitle:
        'Zentralisieren Sie Terminplanung, Wartezimmer, Patientenakten, Raumbelegung und Finanzkontrolle mit vollständiger Mehrsprachigkeit.',
      signInGoogle: 'Mit Google anmelden',
      signingIn: 'Verbindung wird hergestellt...',
      facilityCoverageTitle: 'Entwickelt für alle medizinischen Einrichtungen',
      facilityCoverageList: [
        'Privatpraxen und Facharztzentren',
        'Medizinische Versorgungszentren und kleinere Kliniken',
        'Zahnarztpraxen, Physiotherapie und Reha-Zentren',
        'Diagnostikzentren und psychologische Praxen',
      ],
      securityNote: 'Mandantengetrennte Datenhaltung in einer sicheren PostgreSQL-Datenbank.',
      signOut: 'Abmelden',
      authError: 'Anmeldung konnte nicht abgeschlossen werden.',
    },
    nav: {
      dashboard: 'Dashboard',
      schedule: 'Termine & Ablauf',
      patients: 'Patienten',
      teamRooms: 'Team & Räume',
      finance: 'Finanzen',
      aiAssistant: 'KI-Assistent',
      settings: 'Einstellungen',
      collapseSidebar: 'Menü einklappen',
      expandSidebar: 'Menü ausklappen',
    },
    topbar: {
      lightMode: 'Heller Modus',
      darkMode: 'Dunkler Modus',
      language: 'Sprache',
      currency: 'Währung',
      newAppointment: 'Neuer Termin',
      refresh: 'Aktualisieren',
    },
    dashboard: {
      title: 'Intelligentes Leit-Dashboard',
      subtitle: 'Operative Abläufe und wirtschaftliche Kennzahlen Ihrer Einrichtung in Echtzeit',
      registeredPatients: 'Registrierte Patienten',
      todayAppointments: 'Heutige Termine',
      pendingAppointments: 'Ausstehende Termine',
      waitingRoom: 'Im Wartezimmer',
      completedConsultations: 'Abgeschlossene Konsultationen',
      cancellationsNoShows: 'Absagen & Nichterscheinen',
      availableProfessionals: 'Verfügbare Fachkräfte',
      dailyRevenue: 'Tagesumsatz',
      monthlyRevenue: 'Monatsumsatz',
      monthlyExpenses: 'Monatsausgaben',
      pendingReceivables: 'Offene Forderungen',
      roomOccupancy: 'Raumauslastung',
      netMargin: 'Monatliches Nettoergebnis',
      vsLastMonth: 'ggü. Vormonat',
      noChange: 'Unverändert',
      economicEvolution: 'Wirtschaftliche Entwicklung (letzte 6 Monate)',
      economicEvolutionSub: 'Monatlicher Vergleich von Einnahmen und Betriebsausgaben',
      revenueSeries: 'Einnahmen',
      expensesSeries: 'Ausgaben',
      monthComparison: 'Monatsvergleich',
      previousMonth: 'Vormonat',
      currentMonth: 'Aktueller Monat',
      adminAlerts: 'Administrative Hinweise',
      noAlerts: 'Keine kritischen Hinweise. Alle Betriebskennzahlen sind im Normbereich.',
      alertOverdueTitle: 'Überfällige Rechnungen',
      alertOverdueDesc: 'Es liegen überfällige Patientenforderungen vor, die nachverfolgt werden sollten.',
      alertWaitingTitle: 'Patienten im Wartezimmer',
      alertWaitingDesc: 'Patienten sind eingecheckt und warten auf den Beginn der Behandlung.',
      alertNoShowTitle: 'Absagen und Ausfälle erfasst',
      alertNoShowDesc: 'Prüfen Sie Terminausfälle und aktivieren Sie Erinnerungen.',
      alertOccupancyTitle: 'Hohe Raumauslastung',
      alertOccupancyDesc: 'Die meisten Behandlungsräume sind derzeit belegt.',
      waitingQueueTitle: 'Wartezimmer & Tagesablauf',
      waitingQueueEmpty: 'Keine wartenden Patienten oder Termine für heute.',
      arrivedAt: 'Ankunft',
      startConsultation: 'Behandlung starten',
      checkIn: 'Einchecken',
      completeVisit: 'Abschließen',
      roomStatusTitle: 'Raumstatus',
      ofTotal: 'von',
    },
    schedule: {
      title: 'Terminkalender & Patientenfluss',
      subtitle: 'Planen Sie Termine, Wartezimmer-Check-ins und Raumzuweisungen',
      newAppointment: 'Neuer Termin',
      editAppointment: 'Termin bearbeiten',
      filterAll: 'Alle',
      filterDate: 'Datum',
      showAllDates: 'Alle Daten anzeigen',
      searchPlaceholder: 'Patient, Grund oder Fachkraft suchen...',
      patient: 'Patient',
      professional: 'Fachkraft',
      room: 'Raum',
      date: 'Datum',
      time: 'Uhrzeit',
      duration: 'Dauer',
      minutes: 'Min.',
      reason: 'Behandlungsgrund',
      status: 'Status',
      notes: 'Notizen',
      actions: 'Aktionen',
      unassignedRoom: 'Nicht zugewiesen',
      emptyTitle: 'Keine Termine vorhanden',
      emptyDesc: 'Legen Sie den ersten Termin an, um Räume und Fachkräfte zu koordinieren.',
      statuses: {
        scheduled: 'Geplant',
        waiting: 'Wartezimmer',
        in_consultation: 'In Behandlung',
        completed: 'Abgeschlossen',
        cancelled: 'Abgesagt',
        no_show: 'Nicht erschienen',
      },
    },
    patients: {
      title: 'Patientenverzeichnis',
      subtitle: 'Patientenstammdaten, Versicherungen, Allergien und Besuchshistorie',
      addPatient: 'Neuer Patient',
      editPatient: 'Patient bearbeiten',
      searchPlaceholder: 'Nach Name, Ausweis oder Versicherung suchen...',
      fullName: 'Vollständiger Name',
      documentId: 'Ausweis / Versicherten-Nr.',
      email: 'E-Mail',
      phone: 'Telefon',
      birthDate: 'Geburtsdatum',
      insurance: 'Krankenversicherung',
      allergies: 'Bekannte Allergien',
      clinicalNotes: 'Klinische Notizen',
      appointmentsCount: 'Termine',
      emptyTitle: 'Keine Patienten registriert',
      emptyDesc: 'Legen Sie den ersten Patienten an, um Termine und Abrechnungen zu verknüpfen.',
      noAllergies: 'Keine Allergien bekannt',
      privatePay: 'Selbstzahler',
      historyTitle: 'Letzte Aktivität',
    },
    teamRooms: {
      title: 'Fachkräfte & Behandlungsräume',
      subtitle: 'Verfügbarkeit des medizinischen Teams und Echtzeit-Raumbelegung',
      professionalsTab: 'Fachkräfte',
      roomsTab: 'Behandlungsräume',
      addProfessional: 'Neue Fachkraft',
      editProfessional: 'Fachkraft bearbeiten',
      addRoom: 'Neuer Raum',
      editRoom: 'Raum bearbeiten',
      fullName: 'Name & Titel',
      specialty: 'Fachrichtung',
      licenseNumber: 'Approbations- / Registernummer',
      consultationFee: 'Behandlungshonorar',
      status: 'Status',
      proStatuses: {
        available: 'Verfügbar',
        in_session: 'In Behandlung',
        off_duty: 'Nicht im Dienst',
      },
      roomName: 'Raumbezeichnung',
      roomType: 'Raumtyp',
      floor: 'Etage / Bereich',
      roomTypes: {
        consultation: 'Arztzimmer',
        dental: 'Zahnarztraum',
        rehabilitation: 'Physiotherapie-Kabine',
        psychology: 'Psychotherapieraum',
        diagnostics: 'Diagnostikraum',
        procedure: 'Eingriffsraum',
      },
      roomStatuses: {
        available: 'Frei',
        occupied: 'Belegt',
        maintenance: 'Wartung',
      },
      emptyPros: 'Keine Fachkräfte eingetragen.',
      emptyRooms: 'Keine Räume konfiguriert.',
    },
    finance: {
      title: 'Finanzen & Abrechnung',
      subtitle: 'Einnahmen, offene Forderungen, Betriebsausgaben und CSV-Export',
      addInvoice: 'Rechnung erfassen',
      addExpense: 'Ausgabe erfassen',
      exportCsv: 'CSV exportieren',
      invoicesTab: 'Rechnungen & Zahlungen',
      expensesTab: 'Betriebsausgaben',
      concept: 'Leistungsbeschreibung',
      patient: 'Patient',
      amount: 'Betrag',
      dueDate: 'Fälligkeitsdatum',
      paidDate: 'Zahlungsdatum',
      paymentMethod: 'Zahlungsart',
      status: 'Status',
      markPaid: 'Als bezahlt markieren',
      invoiceStatuses: {
        paid: 'Bezahlt',
        pending: 'Offen',
        overdue: 'Überfällig',
      },
      paymentMethods: {
        card: 'Karte',
        cash: 'Bar',
        transfer: 'Überweisung',
        insurance: 'Versicherung',
      },
      category: 'Kategorie',
      description: 'Beschreibung',
      expenseDate: 'Datum',
      vendor: 'Lieferant',
      expenseCategories: {
        supplies: 'Medizinbedarf',
        payroll: 'Gehälter & Honorare',
        rent: 'Miete & Infrastruktur',
        equipment: 'Ausstattung',
        utilities: 'Nebenkosten & Software',
        services: 'Externe Dienste',
      },
      emptyInvoices: 'Keine Rechnungen vorhanden.',
      emptyExpenses: 'Keine Ausgaben vorhanden.',
    },
    ai: {
      title: 'KI-Assistent für Praxismanagement',
      subtitle: 'Operative und finanzielle Analysen auf Basis Ihrer Live-Klinikdaten',
      welcomeMessage:
        'Hallo. Ich analysiere in Echtzeit Ihren Terminplan, das Wartezimmer, die Raumauslastung und Ihre Finanzen. Wie kann ich helfen?',
      inputPlaceholder: 'Fragen Sie nach Umsatz, überfälligen Rechnungen oder Raumauslastung...',
      send: 'Senden',
      thinking: 'Klinikdaten werden analysiert...',
      quickPromptsTitle: 'Schnellabfragen',
      quickPrompts: [
        'Fasse den heutigen Betriebs- und Finanzstatus zusammen',
        'Welche überfälligen Rechnungen haben Priorität?',
        'Wie können wir Raumauslastung optimieren und Ausfälle senken?',
        'Verfasse eine freundliche Terminerinnerung für Patienten',
      ],
      errorResponse: 'Der KI-Assistent ist derzeit nicht erreichbar.',
    },
    settings: {
      title: 'Einrichtungseinstellungen',
      subtitle: 'Einrichtungsart, Sprache, Währung und Öffnungszeiten konfigurieren',
      clinicName: 'Name der Einrichtung',
      facilityType: 'Einrichtungsart',
      language: 'Sprache der Oberfläche',
      currency: 'Hauptwährung',
      country: 'Land / Region',
      openingHour: 'Öffnungszeit',
      closingHour: 'Schließzeit',
      saveSettings: 'Einstellungen speichern',
      savedToast: 'Einstellungen erfolgreich gespeichert.',
      dataManagement: 'Verwaltung der Beispieldaten',
      dataManagementDesc:
        'Stellen Sie realistische Beispieldaten wieder her oder leeren Sie alle Einträge.',
      resetDemo: 'Beispieldaten laden',
      clearData: 'Daten leeren',
      confirmReset: 'Beispieldaten wiederherstellen? Aktuelle Einträge werden ersetzt.',
      confirmClear: 'Alle Patienten, Termine und Finanzdaten löschen?',
      facilityTypes: {
        private_practice: 'Privatpraxis',
        medical_center: 'Medizinisches Zentrum',
        small_clinic: 'Kleine / mittlere Klinik',
        dental_center: 'Zahnmedizinisches Zentrum',
        rehab_kinesiology: 'Reha- & Physiotherapiezentrum',
        diagnostic_center: 'Diagnostikzentrum',
        psychology_practice: 'Psychologische Praxis',
        specialty_center: 'Facharztzentrum',
      },
    },
    common: {
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      create: 'Erstellen',
      close: 'Schließen',
      loading: 'Einrichtung wird geladen...',
      errorTitle: 'Ein Fehler ist aufgetreten',
      confirmDelete: 'Löschen dieses Eintrags bestätigen?',
      all: 'Alle',
      today: 'Heute',
    },
  },
};
