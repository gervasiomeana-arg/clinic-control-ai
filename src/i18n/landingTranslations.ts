import type { AppLanguage } from '../types/clinic.ts';

export interface LandingSolutionItem {
  id: string;
  number: string;
  title: string;
  description: string;
  moduleTag: string;
}

export interface LandingSpecialtyItem {
  id: string;
  title: string;
  description: string;
  featuredPhoto?: boolean;
}

export interface LandingBenefitItem {
  title: string;
  description: string;
}

export interface LandingTranslation {
  nav: {
    solutions: string;
    preview: string;
    specialties: string;
    benefits: string;
    signIn: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    supporting: string;
    primaryCta: string;
    signingIn: string;
    secondaryCta: string;
    securityNote: string;
    visualCaptionTitle: string;
    visualCaptionSub: string;
    architectureStrip: Array<{ label: string; value: string }>;
  };
  solutions: {
    kicker: string;
    title: string;
    subtitle: string;
    items: LandingSolutionItem[];
  };
  preview: {
    kicker: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    tabs: {
      dashboard: string;
      schedule: string;
      patients: string;
      finance: string;
      ai: string;
    };
    dashboardPreview: {
      sidebarLabel: string;
      headerTitle: string;
      kpis: Array<{ label: string; sample: string; note: string }>;
      chartTitle: string;
      chartMonths: string[];
      revenueLabel: string;
      expensesLabel: string;
      queueTitle: string;
      queueItems: Array<{ time: string; patient: string; doctor: string; status: string }>;
    };
    schedulePreview: {
      headerTitle: string;
      columns: [string, string, string, string];
      rows: Array<[string, string, string, string]>;
      roomsTitle: string;
      rooms: Array<{ name: string; status: string }>;
    };
    patientsPreview: {
      headerTitle: string;
      patientName: string;
      recordMeta: string;
      fields: Array<{ label: string; value: string }>;
      notesTitle: string;
      notesBody: string;
    };
    financePreview: {
      headerTitle: string;
      summary: Array<{ label: string; value: string }>;
      invoicesTitle: string;
      invoices: Array<{ concept: string; status: string; amount: string }>;
    };
    aiPreview: {
      headerTitle: string;
      promptLabel: string;
      samplePrompt: string;
      responseLabel: string;
      sampleResponse: string;
    };
  };
  specialties: {
    kicker: string;
    title: string;
    subtitle: string;
    items: LandingSpecialtyItem[];
  };
  benefits: {
    kicker: string;
    title: string;
    subtitle: string;
    items: LandingBenefitItem[];
    imageAlt: string;
    closingTitle: string;
    closingSubtitle: string;
    closingCta: string;
  };
  footer: {
    tagline: string;
    languagesLabel: string;
    rights: string;
  };
}

export const LANDING_TRANSLATIONS: Record<AppLanguage, LandingTranslation> = {
  es: {
    nav: {
      solutions: 'Soluciones',
      preview: 'Plataforma',
      specialties: 'Especialidades',
      benefits: 'Beneficios',
      signIn: 'Ingresar con Google',
    },
    hero: {
      eyebrow: 'CLINIC CONTROL AI',
      title: 'La nueva generación en gestión inteligente de centros de salud.',
      subtitle:
        'Transforma la administración de tu centro médico con una plataforma integral que conecta profesionales, pacientes, turnos, historias clínicas, consultorios y finanzas en un único entorno digital.',
      supporting:
        'Dedica menos tiempo a las tareas administrativas y más tiempo a lo verdaderamente importante: la atención de tus pacientes.',
      primaryCta: 'Ingresar con Google',
      signingIn: 'Conectando...',
      secondaryCta: 'Descubrir todas las funcionalidades',
      securityNote: 'Acceso seguro con Google · Datos persistentes por institución · 6 idiomas y multimoneda',
      visualCaptionTitle: 'Entorno operativo unificado',
      visualCaptionSub: 'Agenda, sala de espera, historias clínicas, consultorios y finanzas sincronizados en tiempo real.',
      architectureStrip: [
        { label: 'Módulos conectados', value: 'Agenda, Clínica y Finanzas' },
        { label: 'Idiomas integrados', value: 'ES · EN · FR · PT · IT · DE' },
        { label: 'Monedas soportadas', value: 'USD, EUR y locales' },
        { label: 'Asistencia operativa', value: 'IA conectada a tu centro' },
      ],
    },
    solutions: {
      kicker: 'Ecosistema clínico',
      title: 'Una plataforma. Todas las soluciones.',
      subtitle:
        'Cada módulo trabaja conectado con el resto del centro para eliminar planillas paralelas, reducir demoras en recepción y dar trazabilidad completa a la operación diaria.',
      items: [
        {
          id: 'schedule',
          number: '01',
          title: 'Agenda médica inteligente',
          description:
            'Organiza los turnos de tus profesionales, administra horarios, visualiza disponibilidades y optimiza la atención diaria desde una agenda centralizada.',
          moduleTag: 'Turnos y disponibilidades',
        },
        {
          id: 'patients',
          number: '02',
          title: 'Gestión integral de pacientes',
          description:
            'Centraliza los datos personales, antecedentes, consultas e información administrativa de cada paciente.',
          moduleTag: 'Base de pacientes',
        },
        {
          id: 'records',
          number: '03',
          title: 'Historias clínicas digitales',
          description:
            'Accede de manera organizada al historial clínico de los pacientes y facilita el seguimiento de su evolución.',
          moduleTag: 'Evolución clínica',
        },
        {
          id: 'waiting-room',
          number: '04',
          title: 'Sala de espera digital',
          description:
            'Visualiza el estado de atención de los pacientes, organiza las consultas y mejora la coordinación entre recepción y profesionales.',
          moduleTag: 'Flujo de recepción',
        },
        {
          id: 'professionals',
          number: '05',
          title: 'Administración de profesionales',
          description:
            'Gestiona especialidades, horarios, disponibilidades y actividades de los integrantes de tu equipo sanitario.',
          moduleTag: 'Equipo sanitario',
        },
        {
          id: 'rooms',
          number: '06',
          title: 'Control de consultorios',
          description:
            'Optimiza la utilización de espacios físicos, administra la ocupación de consultorios y evita superposiciones.',
          moduleTag: 'Espacios físicos',
        },
        {
          id: 'finance',
          number: '07',
          title: 'Facturación y gestión financiera',
          description:
            'Centraliza ingresos, pagos, movimientos económicos y operaciones administrativas de tu centro de salud.',
          moduleTag: 'Cobros y egresos',
        },
        {
          id: 'analytics',
          number: '08',
          title: 'Estadísticas e indicadores',
          description:
            'Visualiza información relevante sobre el funcionamiento del centro para tomar mejores decisiones administrativas.',
          moduleTag: 'Panel ejecutivo',
        },
        {
          id: 'ai',
          number: '09',
          title: 'Inteligencia artificial',
          description:
            'Utiliza las herramientas de inteligencia artificial disponibles para mejorar la organización, analizar información operativa y facilitar las tareas administrativas.',
          moduleTag: 'Asistente operativo',
        },
        {
          id: 'multilingual',
          number: '10',
          title: 'Plataforma multilingüe',
          description:
            'Trabaja en el idioma seleccionado y adapta la experiencia a diferentes mercados internacionales.',
          moduleTag: '6 idiomas y divisas',
        },
      ],
    },
    preview: {
      kicker: 'Interfaz real del sistema',
      title: 'Explora los módulos de CLINIC CONTROL AI',
      subtitle:
        'Vista estructural de las herramientas reales incluidas en la aplicación una vez que ingresas con tu cuenta.',
      disclaimer: 'Vista ilustrativa de la interfaz real de trabajo (sin métricas simuladas de clientes externos).',
      tabs: {
        dashboard: 'Panel principal',
        schedule: 'Agenda y sala de espera',
        patients: 'Historias clínicas',
        finance: 'Finanzas',
        ai: 'Asistente IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navegación integrada',
        headerTitle: 'Panel principal del centro',
        kpis: [
          { label: 'Pacientes registrados', sample: 'Base centralizada', note: 'Ficha y antecedentes' },
          { label: 'Turnos del día', sample: 'Agenda activa', note: 'Por profesional y horario' },
          { label: 'Sala de espera', sample: 'Estados en vivo', note: 'Recepción a consulta' },
          { label: 'Ocupación de consultorios', sample: 'Control de salas', note: 'Sin superposiciones' },
        ],
        chartTitle: 'Evolución económica mensual (ingresos vs. gastos)',
        chartMonths: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        revenueLabel: 'Ingresos',
        expensesLabel: 'Gastos',
        queueTitle: 'Flujo en sala de espera',
        queueItems: [
          { time: '09:30', patient: 'Paciente registrado', doctor: 'Medicina Clínica', status: 'En sala' },
          { time: '10:00', patient: 'Paciente registrado', doctor: 'Cardiología', status: 'En consulta' },
          { time: '10:30', patient: 'Paciente registrado', doctor: 'Kinesiología', status: 'Programado' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda diaria y asignación de consultorios',
        columns: ['Horario', 'Especialidad', 'Consultorio', 'Estado'],
        rows: [
          ['09:00', 'Clínica Médica', 'Consultorio 1', 'Completado'],
          ['09:30', 'Odontología', 'Consultorio 2', 'En consulta'],
          ['10:15', 'Kinesiología', 'Box Rehab A', 'En espera'],
          ['11:00', 'Psicología', 'Consultorio 3', 'Programado'],
        ],
        roomsTitle: 'Estado de consultorios',
        rooms: [
          { name: 'Consultorio 1', status: 'Disponible' },
          { name: 'Consultorio 2', status: 'Ocupado' },
          { name: 'Box Rehab A', status: 'Disponible' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Ficha integral e historia clínica digital',
        patientName: 'Expediente del paciente',
        recordMeta: 'Documento · Obra social / Seguro · Alergias · Evoluciones',
        fields: [
          { label: 'Datos personales', value: 'Documento, nacimiento, teléfono y correo' },
          { label: 'Cobertura', value: 'Obra social, prepaga o atención particular' },
          { label: 'Alertas clínicas', value: 'Registro visible de alergias y antecedentes' },
        ],
        notesTitle: 'Notas de evolución clínica',
        notesBody:
          'Historial ordenado cronológicamente vinculado con turnos previos, profesional tratante y facturación asociada.',
      },
      financePreview: {
        headerTitle: 'Control financiero, facturas y egresos',
        summary: [
          { label: 'Ingresos cobrados', value: 'Registro por período' },
          { label: 'Cuentas por cobrar', value: 'Pendientes y vencidas' },
          { label: 'Gastos operativos', value: 'Insumos, nómina, servicios' },
        ],
        invoicesTitle: 'Movimientos administrativos',
        invoices: [
          { concept: 'Consulta especializada', status: 'Pagada', amount: 'Moneda configurada' },
          { concept: 'Sesión de rehabilitación', status: 'Pendiente', amount: 'Moneda configurada' },
          { concept: 'Estudio diagnóstico', status: 'Pagada', amount: 'Moneda configurada' },
        ],
      },
      aiPreview: {
        headerTitle: 'Asistente IA conectado a tus datos reales',
        promptLabel: 'Consulta administrativa',
        samplePrompt: 'Resume la ocupación de consultorios hoy y las facturas pendientes de cobro.',
        responseLabel: 'Respuesta estructurada',
        sampleResponse:
          'El asistente analiza en tiempo real la agenda, la disponibilidad de profesionales, la ocupación de consultorios y el estado de facturación del establecimiento para responder en el idioma activo.',
      },
    },
    specialties: {
      kicker: 'Versatilidad asistencial',
      title: 'Diseñado para tu especialidad',
      subtitle:
        'Configura el tipo de institución, horarios, monedas y especialidades para adaptar el flujo de trabajo a la realidad de cada centro.',
      items: [
        {
          id: 'small-clinics',
          title: 'Clínicas pequeñas y medianas',
          description: 'Coordinación completa entre recepción, múltiples consultorios, especialistas y administración financiera.',
          featuredPhoto: true,
        },
        {
          id: 'dental',
          title: 'Centros odontológicos',
          description: 'Seguimiento por paciente, control de sillones o consultorios, turnos programados y gestión de cobros.',
          featuredPhoto: true,
        },
        {
          id: 'rehab',
          title: 'Centros de kinesiología y rehabilitación',
          description: 'Administración de sesiones periódicas, disponibilidad de boxes y seguimiento de evolución clínica.',
          featuredPhoto: true,
        },
        {
          id: 'diagnostics',
          title: 'Centros de diagnóstico',
          description: 'Asignación ordenada de salas de estudios, agenda sin superposiciones y control administrativo de prácticas.',
          featuredPhoto: true,
        },
        {
          id: 'private-practice',
          title: 'Consultorios médicos particulares',
          description: 'Orden simple y ágil para gestionar turnos, fichas clínicas y cobros sin burocracia innecesaria.',
        },
        {
          id: 'multidisciplinary',
          title: 'Centros médicos multidisciplinarios',
          description: 'Múltiples especialidades operando bajo una agenda centralizada y una historia clínica compartida.',
        },
        {
          id: 'psychology',
          title: 'Consultorios psicológicos',
          description: 'Agenda confidencial por profesional, notas de seguimiento estructuradas y control de sesiones.',
        },
        {
          id: 'ambulatory',
          title: 'Centros de atención ambulatoria',
          description: 'Flujo fluido desde la sala de espera digital hasta el consultorio y la salida administrativa.',
        },
        {
          id: 'independent',
          title: 'Profesionales independientes de la salud',
          description: 'Toda la gestión del consultorio en una interfaz clara accesible desde computadora, tablet o celular.',
        },
      ],
    },
    benefits: {
      kicker: 'Impacto en la gestión diaria',
      title: 'Menos administración. Más tiempo para tus pacientes.',
      subtitle:
        'Unifica los procesos operativos de tu institución para reducir fricciones cotidianas y respaldar cada decisión con información clara.',
      items: [
        {
          title: 'Reducción de tareas administrativas repetitivas',
          description: 'Evita duplicar registros entre planillas, agendas en papel y sistemas de cobro aislados.',
        },
        {
          title: 'Coordinación clara entre recepción, profesionales y consultorios',
          description: 'Visualiza llegadas en sala de espera, estado de atención y salas disponibles en un mismo tablero.',
        },
        {
          title: 'Acceso organizado a la historia clínica de cada paciente',
          description: 'Consulta antecedentes, alergias y notas de evolución antes y durante cada atención.',
        },
        {
          title: 'Control financiero y operación internacional',
          description: 'Supervisa ingresos, gastos y cuentas pendientes en la moneda de tu centro y en 6 idiomas.',
        },
      ],
      imageAlt: 'Médica conversando atentamente con un paciente en un consultorio luminoso y moderno',
      closingTitle: 'Centraliza la gestión de tu centro de salud hoy mismo.',
      closingSubtitle:
        'Ingresa con Google para configurar tu establecimiento, adaptar idioma y moneda y comenzar a operar en minutos.',
      closingCta: 'Ingresar con Google',
    },
    footer: {
      tagline: 'Inteligencia que simplifica la gestión de tu centro de salud.',
      languagesLabel: 'Disponible en Español, English, Français, Português, Italiano y Deutsch.',
      rights: 'CLINIC CONTROL AI · Gestión sanitaria integral.',
    },
  },
  en: {
    nav: {
      solutions: 'Solutions',
      preview: 'Platform',
      specialties: 'Specialties',
      benefits: 'Benefits',
      signIn: 'Sign in with Google',
    },
    hero: {
      eyebrow: 'CLINIC CONTROL AI',
      title: 'The new generation in intelligent healthcare center management.',
      subtitle:
        'Transform your medical center administration with an all-in-one platform connecting professionals, patients, appointments, medical records, consultation rooms, and finances in a single digital workspace.',
      supporting:
        'Spend less time on administrative tasks and more time on what truly matters: caring for your patients.',
      primaryCta: 'Sign in with Google',
      signingIn: 'Connecting...',
      secondaryCta: 'Discover all features',
      securityNote: 'Secure Google sign-in · Persistent institution data · 6 languages and multi-currency',
      visualCaptionTitle: 'Unified operational workspace',
      visualCaptionSub: 'Scheduling, waiting room, clinical records, rooms, and finances synchronized together.',
      architectureStrip: [
        { label: 'Connected modules', value: 'Schedule, Clinical & Finance' },
        { label: 'Built-in languages', value: 'ES · EN · FR · PT · IT · DE' },
        { label: 'Supported currencies', value: 'USD, EUR & local currencies' },
        { label: 'Operational support', value: 'AI connected to your clinic' },
      ],
    },
    solutions: {
      kicker: 'Clinical ecosystem',
      title: 'One platform. Every solution.',
      subtitle:
        'Each module works seamlessly with the rest of your facility to eliminate scattered spreadsheets, reduce front-desk bottlenecks, and provide full operational visibility.',
      items: [
        {
          id: 'schedule',
          number: '01',
          title: 'Smart medical scheduling',
          description:
            'Organize practitioner appointments, manage schedules, check availability, and optimize daily care from one centralized calendar.',
          moduleTag: 'Appointments & availability',
        },
        {
          id: 'patients',
          number: '02',
          title: 'Comprehensive patient management',
          description:
            'Centralize personal details, medical background, visits, and administrative information for every patient.',
          moduleTag: 'Patient registry',
        },
        {
          id: 'records',
          number: '03',
          title: 'Digital medical records',
          description:
            'Access organized patient clinical histories and track treatment progress effortlessly over time.',
          moduleTag: 'Clinical follow-up',
        },
        {
          id: 'waiting-room',
          number: '04',
          title: 'Digital waiting room',
          description:
            'Track patient check-in status, organize active consultations, and improve coordination between reception and practitioners.',
          moduleTag: 'Reception flow',
        },
        {
          id: 'professionals',
          number: '05',
          title: 'Practitioner administration',
          description:
            'Manage specialties, working hours, availability, and daily activity across your clinical team.',
          moduleTag: 'Medical team',
        },
        {
          id: 'rooms',
          number: '06',
          title: 'Consultation room control',
          description:
            'Optimize room utilization, monitor live room occupancy, and prevent scheduling overlaps.',
          moduleTag: 'Facility spaces',
        },
        {
          id: 'finance',
          number: '07',
          title: 'Billing & financial management',
          description:
            'Centralize income, payments, expense records, and day-to-day financial operations for your center.',
          moduleTag: 'Billing & expenses',
        },
        {
          id: 'analytics',
          number: '08',
          title: 'Statistics & key indicators',
          description:
            'Review clear operational metrics across your facility to support better administrative decisions.',
          moduleTag: 'Executive dashboard',
        },
        {
          id: 'ai',
          number: '09',
          title: 'Artificial intelligence',
          description:
            'Use integrated AI tools to improve organization, analyze operational information, and streamline administrative work.',
          moduleTag: 'Operational assistant',
        },
        {
          id: 'multilingual',
          number: '10',
          title: 'Multilingual platform',
          description:
            'Work in your chosen language and adapt dates, formats, and currencies to international markets.',
          moduleTag: '6 languages & currencies',
        },
      ],
    },
    preview: {
      kicker: 'Real system interface',
      title: 'Explore CLINIC CONTROL AI modules',
      subtitle:
        'Structural preview of the real modules available inside your clinic workspace after signing in.',
      disclaimer: 'Structural preview of the live application interface (without fabricated external client metrics).',
      tabs: {
        dashboard: 'Main dashboard',
        schedule: 'Schedule & waiting room',
        patients: 'Clinical records',
        finance: 'Finance',
        ai: 'AI assistant',
      },
      dashboardPreview: {
        sidebarLabel: 'Integrated navigation',
        headerTitle: 'Facility overview dashboard',
        kpis: [
          { label: 'Registered patients', sample: 'Centralized base', note: 'Profiles & history' },
          { label: "Today's appointments", sample: 'Active schedule', note: 'By practitioner & time' },
          { label: 'Waiting room', sample: 'Live status', note: 'Check-in to consult' },
          { label: 'Room occupancy', sample: 'Room tracking', note: 'Zero double-booking' },
        ],
        chartTitle: 'Monthly financial trend (revenue vs. expenses)',
        chartMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        revenueLabel: 'Revenue',
        expensesLabel: 'Expenses',
        queueTitle: 'Waiting room queue',
        queueItems: [
          { time: '09:30', patient: 'Registered patient', doctor: 'General Medicine', status: 'Waiting' },
          { time: '10:00', patient: 'Registered patient', doctor: 'Cardiology', status: 'In session' },
          { time: '10:30', patient: 'Registered patient', doctor: 'Kinesiology', status: 'Scheduled' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Daily schedule and room assignment',
        columns: ['Time', 'Specialty', 'Room', 'Status'],
        rows: [
          ['09:00', 'Internal Medicine', 'Room 1', 'Completed'],
          ['09:30', 'Dentistry', 'Room 2', 'In consultation'],
          ['10:15', 'Physiotherapy', 'Rehab Bay A', 'Waiting'],
          ['11:00', 'Psychology', 'Room 3', 'Scheduled'],
        ],
        roomsTitle: 'Room status',
        rooms: [
          { name: 'Room 1', status: 'Available' },
          { name: 'Room 2', status: 'Occupied' },
          { name: 'Rehab Bay A', status: 'Available' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Patient profile & digital clinical record',
        patientName: 'Patient clinical file',
        recordMeta: 'ID · Insurance · Allergies · Clinical notes',
        fields: [
          { label: 'Personal details', value: 'ID number, birth date, phone & email' },
          { label: 'Coverage', value: 'Insurance provider or private pay' },
          { label: 'Clinical alerts', value: 'Clear allergy & medical history record' },
        ],
        notesTitle: 'Clinical progress notes',
        notesBody:
          'Chronological visit notes linked directly to past appointments, attending practitioner, and billing entries.',
      },
      financePreview: {
        headerTitle: 'Financial tracking, invoices & expenses',
        summary: [
          { label: 'Collected income', value: 'Tracked by period' },
          { label: 'Pending receivables', value: 'Open & overdue' },
          { label: 'Operating expenses', value: 'Supplies, payroll, rent' },
        ],
        invoicesTitle: 'Administrative movements',
        invoices: [
          { concept: 'Specialist consultation', status: 'Paid', amount: 'Clinic currency' },
          { concept: 'Rehabilitation session', status: 'Pending', amount: 'Clinic currency' },
          { concept: 'Diagnostic exam', status: 'Paid', amount: 'Clinic currency' },
        ],
      },
      aiPreview: {
        headerTitle: 'AI assistant grounded in your clinic data',
        promptLabel: 'Administrative query',
        samplePrompt: 'Summarize room occupancy today and list pending invoices.',
        responseLabel: 'Structured response',
        sampleResponse:
          'The assistant reads your live appointments, practitioner availability, room status, and billing records to answer in your active interface language.',
      },
    },
    specialties: {
      kicker: 'Built for diverse care models',
      title: 'Designed for your specialty',
      subtitle:
        'Configure your facility type, operating hours, currencies, and specialties to match how your team delivers care.',
      items: [
        {
          id: 'small-clinics',
          title: 'Small & mid-sized clinics',
          description: 'Full coordination across front desk, multiple consultation rooms, specialists, and billing.',
          featuredPhoto: true,
        },
        {
          id: 'dental',
          title: 'Dental centers',
          description: 'Patient follow-up, treatment room scheduling, recurring visits, and invoice management.',
          featuredPhoto: true,
        },
        {
          id: 'rehab',
          title: 'Kinesiology & rehabilitation centers',
          description: 'Structured multi-session scheduling, therapy bay allocation, and recovery progress tracking.',
          featuredPhoto: true,
        },
        {
          id: 'diagnostics',
          title: 'Diagnostic centers',
          description: 'Conflict-free imaging and exam room scheduling with streamlined administrative control.',
          featuredPhoto: true,
        },
        {
          id: 'private-practice',
          title: 'Private medical practices',
          description: 'Clean, fast organization for appointments, clinical notes, and billing without unnecessary clutter.',
        },
        {
          id: 'multidisciplinary',
          title: 'Multidisciplinary medical centers',
          description: 'Multiple specialties coordinated through one centralized schedule and unified patient record.',
        },
        {
          id: 'psychology',
          title: 'Psychology practices',
          description: 'Practitioner-focused calendar, structured session notes, and straightforward fee tracking.',
        },
        {
          id: 'ambulatory',
          title: 'Outpatient care centers',
          description: 'Smooth flow from digital check-in to consultation room and administrative discharge.',
        },
        {
          id: 'independent',
          title: 'Independent healthcare practitioners',
          description: 'Your entire practice organized in a responsive workspace across desktop, tablet, and mobile.',
        },
      ],
    },
    benefits: {
      kicker: 'Operational impact',
      title: 'Less administration. More time for your patients.',
      subtitle:
        'Unify core workflows across your center to cut repetitive coordination and keep every clinical and financial detail clear.',
      items: [
        {
          title: 'Fewer repetitive administrative tasks',
          description: 'Replace disconnected spreadsheets, paper logs, and manual billing follow-ups.',
        },
        {
          title: 'Clear coordination across reception, clinicians, and rooms',
          description: 'See waiting room arrivals, active visits, and available rooms on one screen.',
        },
        {
          title: 'Organized access to patient medical records',
          description: 'Review allergies, coverage, and clinical evolution notes right before each consultation.',
        },
        {
          title: 'Real-time financial visibility across markets',
          description: 'Monitor revenue, expenses, and pending balances in your local currency and 6 languages.',
        },
      ],
      imageAlt: 'Physician smiling attentively while speaking with a patient in a bright modern clinic office',
      closingTitle: 'Centralize your healthcare center management today.',
      closingSubtitle:
        'Sign in with Google to configure your clinic, select your language and currency, and start operating in minutes.',
      closingCta: 'Sign in with Google',
    },
    footer: {
      tagline: 'Intelligence that simplifies your healthcare center management.',
      languagesLabel: 'Available in Español, English, Français, Português, Italiano, and Deutsch.',
      rights: 'CLINIC CONTROL AI · Comprehensive healthcare management.',
    },
  },
  fr: {
    nav: {
      solutions: 'Solutions',
      preview: 'Plateforme',
      specialties: 'Spécialités',
      benefits: 'Avantages',
      signIn: 'Se connecter avec Google',
    },
    hero: {
      eyebrow: 'CLINIC CONTROL AI',
      title: 'La nouvelle génération pour la gestion intelligente des centres de santé.',
      subtitle:
        'Transformez l’administration de votre centre médical grâce à une plateforme complète qui relie praticiens, patients, rendez-vous, dossiers médicaux, cabinets et finances dans un environnement numérique unique.',
      supporting:
        'Consacrez moins de temps aux tâches administratives et davantage à l’essentiel : la prise en charge de vos patients.',
      primaryCta: 'Se connecter avec Google',
      signingIn: 'Connexion...',
      secondaryCta: 'Découvrir toutes les fonctionnalités',
      securityNote: 'Connexion sécurisée avec Google · Données persistantes par établissement · 6 langues et multidevise',
      visualCaptionTitle: 'Environnement opérationnel unifié',
      visualCaptionSub: 'Agenda, salle d’attente, dossiers cliniques, salles et finances synchronisés en continu.',
      architectureStrip: [
        { label: 'Modules connectés', value: 'Agenda, Clinique & Finances' },
        { label: 'Langues intégrées', value: 'ES · EN · FR · PT · IT · DE' },
        { label: 'Devises prises en charge', value: 'USD, EUR et locales' },
        { label: 'Assistance opérationnelle', value: 'IA reliée à votre centre' },
      ],
    },
    solutions: {
      kicker: 'Écosystème clinique',
      title: 'Une plateforme. Toutes les solutions.',
      subtitle:
        'Chaque module fonctionne en lien direct avec le reste du centre pour supprimer les tableurs dispersés et fluidifier l’organisation quotidienne.',
      items: [
        {
          id: 'schedule',
          number: '01',
          title: 'Agenda médical intelligent',
          description:
            'Organisez les rendez-vous de vos praticiens, gérez les horaires, visualisez les disponibilités et optimisez la prise en charge quotidienne.',
          moduleTag: 'Rendez-vous et créneaux',
        },
        {
          id: 'patients',
          number: '02',
          title: 'Gestion intégrale des patients',
          description:
            'Centralisez les données personnelles, antécédents, consultations et informations administratives de chaque patient.',
          moduleTag: 'Dossiers patients',
        },
        {
          id: 'records',
          number: '03',
          title: 'Dossiers médicaux numériques',
          description:
            'Accédez de manière structurée à l’historique clinique des patients et facilitez le suivi de leur évolution.',
          moduleTag: 'Suivi clinique',
        },
        {
          id: 'waiting-room',
          number: '04',
          title: 'Salle d’attente numérique',
          description:
            'Visualisez l’état d’accueil des patients, organisez les consultations et améliorez la coordination entre l’accueil et les praticiens.',
          moduleTag: 'Flux d’accueil',
        },
        {
          id: 'professionals',
          number: '05',
          title: 'Administration des professionnels',
          description:
            'Gérez les spécialités, horaires, disponibilités et activités des membres de votre équipe soignante.',
          moduleTag: 'Équipe médicale',
        },
        {
          id: 'rooms',
          number: '06',
          title: 'Contrôle des cabinets',
          description:
            'Optimisez l’utilisation des espaces physiques, suivez l’occupation des salles et évitez tout chevauchement.',
          moduleTag: 'Espaces physiques',
        },
        {
          id: 'finance',
          number: '07',
          title: 'Facturation et gestion financière',
          description:
            'Centralisez les recettes, paiements, mouvements économiques et opérations administratives de votre établissement.',
          moduleTag: 'Recettes et dépenses',
        },
        {
          id: 'analytics',
          number: '08',
          title: 'Statistiques et indicateurs',
          description:
            'Visualisez les indicateurs clés de fonctionnement du centre pour appuyer vos décisions administratives.',
          moduleTag: 'Tableau de bord',
        },
        {
          id: 'ai',
          number: '09',
          title: 'Intelligence artificielle',
          description:
            'Utilisez les outils d’intelligence artificielle intégrés pour améliorer l’organisation, analyser l’activité et simplifier le travail administratif.',
          moduleTag: 'Assistant opérationnel',
        },
        {
          id: 'multilingual',
          number: '10',
          title: 'Plateforme multilingue',
          description:
            'Travaillez dans la langue sélectionnée et adaptez l’expérience aux différents marchés internationaux.',
          moduleTag: '6 langues et devises',
        },
      ],
    },
    preview: {
      kicker: 'Interface réelle du système',
      title: 'Explorez les modules de CLINIC CONTROL AI',
      subtitle:
        'Aperçu structurel des outils réellement disponibles dans votre espace clinique après connexion.',
      disclaimer: 'Aperçu illustratif de l’interface de travail réelle (sans statistiques externes inventées).',
      tabs: {
        dashboard: 'Tableau de bord',
        schedule: 'Agenda et attente',
        patients: 'Dossiers cliniques',
        finance: 'Finances',
        ai: 'Assistant IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navigation intégrée',
        headerTitle: 'Tableau de bord du centre',
        kpis: [
          { label: 'Patients enregistrés', sample: 'Base centralisée', note: 'Fiches et antécédents' },
          { label: 'Rendez-vous du jour', sample: 'Agenda actif', note: 'Par praticien et heure' },
          { label: 'Salle d’attente', sample: 'Suivi en direct', note: 'Accueil vers consultation' },
          { label: 'Occupation des salles', sample: 'Contrôle d’espace', note: 'Sans chevauchement' },
        ],
        chartTitle: 'Évolution économique mensuelle (recettes vs dépenses)',
        chartMonths: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
        revenueLabel: 'Recettes',
        expensesLabel: 'Dépenses',
        queueTitle: 'File d’attente',
        queueItems: [
          { time: '09:30', patient: 'Patient enregistré', doctor: 'Médecine Générale', status: 'En attente' },
          { time: '10:00', patient: 'Patient enregistré', doctor: 'Cardiologie', status: 'En consultation' },
          { time: '10:30', patient: 'Patient enregistré', doctor: 'Kinésithérapie', status: 'Planifié' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda quotidien et attribution des salles',
        columns: ['Horaire', 'Spécialité', 'Cabinet', 'Statut'],
        rows: [
          ['09:00', 'Médecine Interne', 'Cabinet 1', 'Terminé'],
          ['09:30', 'Odontologie', 'Cabinet 2', 'En consultation'],
          ['10:15', 'Kinésithérapie', 'Box Rééduc. A', 'En attente'],
          ['11:00', 'Psychologie', 'Cabinet 3', 'Planifié'],
        ],
        roomsTitle: 'État des cabinets',
        rooms: [
          { name: 'Cabinet 1', status: 'Disponible' },
          { name: 'Cabinet 2', status: 'Occupé' },
          { name: 'Box Rééduc. A', status: 'Disponible' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Fiche complète et dossier clinique numérique',
        patientName: 'Dossier du patient',
        recordMeta: 'Identifiant · Mutuelle · Allergies · Évolutions',
        fields: [
          { label: 'Données personnelles', value: 'Document, naissance, téléphone et e-mail' },
          { label: 'Couverture', value: 'Mutuelle, assurance ou tarif privé' },
          { label: 'Alertes cliniques', value: 'Visibilité immédiate des allergies' },
        ],
        notesTitle: 'Notes d’évolution clinique',
        notesBody:
          'Historique chronologique relié aux rendez-vous précédents, au praticien référent et aux factures associées.',
      },
      financePreview: {
        headerTitle: 'Suivi financier, factures et dépenses',
        summary: [
          { label: 'Recettes encaissées', value: 'Suivi par période' },
          { label: 'Créances en attente', value: 'En cours et échues' },
          { label: 'Dépenses du centre', value: 'Fournitures, paie, loyer' },
        ],
        invoicesTitle: 'Mouvements administratifs',
        invoices: [
          { concept: 'Consultation spécialisée', status: 'Payée', amount: 'Devise configurée' },
          { concept: 'Séance de rééducation', status: 'En attente', amount: 'Devise configurée' },
          { concept: 'Examen diagnostique', status: 'Payée', amount: 'Devise configurée' },
        ],
      },
      aiPreview: {
        headerTitle: 'Assistant IA connecté aux données du centre',
        promptLabel: 'Requête administrative',
        samplePrompt: 'Résume l’occupation des salles aujourd’hui et les factures en attente.',
        responseLabel: 'Réponse structurée',
        sampleResponse:
          'L’assistant consulte en temps réel l’agenda, les disponibilités, l’état des salles et la facturation pour répondre dans la langue sélectionnée.',
      },
    },
    specialties: {
      kicker: 'Polyvalence clinique',
      title: 'Conçu pour votre spécialité',
      subtitle:
        'Configurez le type d’établissement, les horaires, les devises et les spécialités selon le fonctionnement réel de votre équipe.',
      items: [
        {
          id: 'small-clinics',
          title: 'Petites et moyennes cliniques',
          description: 'Coordination complète entre l’accueil, les cabinets, les spécialistes et l’administration financière.',
          featuredPhoto: true,
        },
        {
          id: 'dental',
          title: 'Centres dentaires',
          description: 'Suivi par patient, planification des salles de soins, rendez-vous récurrents et encaissements.',
          featuredPhoto: true,
        },
        {
          id: 'rehab',
          title: 'Centres de kinésithérapie et rééducation',
          description: 'Gestion des cycles de séances, disponibilité des boxes et suivi clinique de récupération.',
          featuredPhoto: true,
        },
        {
          id: 'diagnostics',
          title: 'Centres de diagnostic',
          description: 'Attribution claire des salles d’examen, agenda sans conflit horaire et suivi administratif.',
          featuredPhoto: true,
        },
        {
          id: 'private-practice',
          title: 'Cabinets médicaux privés',
          description: 'Organisation simple et fluide des rendez-vous, fiches cliniques et paiements.',
        },
        {
          id: 'multidisciplinary',
          title: 'Centres médicaux pluridisciplinaires',
          description: 'Plusieurs spécialités réunies autour d’un agenda centralisé et d’un dossier patient partagé.',
        },
        {
          id: 'psychology',
          title: 'Cabinets de psychologie',
          description: 'Agenda dédié par praticien, notes d’évolution structurées et suivi des séances.',
        },
        {
          id: 'ambulatory',
          title: 'Centres de soins ambulatoires',
          description: 'Parcours fluide de la salle d’attente numérique jusqu’au cabinet et à la facturation.',
        },
        {
          id: 'independent',
          title: 'Professionnels de santé indépendants',
          description: 'Toute la gestion du cabinet accessible sur ordinateur, tablette et mobile.',
        },
      ],
    },
    benefits: {
      kicker: 'Impact opérationnel',
      title: 'Moins d’administration. Plus de temps pour vos patients.',
      subtitle:
        'Centralisez les processus essentiels de votre établissement pour alléger le quotidien des équipes et gagner en visibilité.',
      items: [
        {
          title: 'Réduction des tâches administratives répétitives',
          description: 'Évitez les doubles saisies entre tableurs, agendas papier et outils de facturation isolés.',
        },
        {
          title: 'Coordination claire entre accueil, praticiens et salles',
          description: 'Suivez les arrivées en salle d’attente, les consultations en cours et la disponibilité des cabinets.',
        },
        {
          title: 'Accès rapide aux dossiers cliniques',
          description: 'Consultez antécédents, allergies et notes de suivi avant chaque rendez-vous.',
        },
        {
          title: 'Visibilité financière en temps réel',
          description: 'Contrôlez recettes, charges et créances dans la devise choisie et en 6 langues.',
        },
      ],
      imageAlt: 'Médecin échangeant attentivement avec un patient dans un cabinet moderne et lumineux',
      closingTitle: 'Centralisez la gestion de votre centre de santé dès aujourd’hui.',
      closingSubtitle:
        'Connectez-vous avec Google pour configurer votre établissement, choisir la langue et la devise et démarrer rapidement.',
      closingCta: 'Se connecter avec Google',
    },
    footer: {
      tagline: 'L’intelligence qui simplifie la gestion de votre centre de santé.',
      languagesLabel: 'Disponible en Español, English, Français, Português, Italiano et Deutsch.',
      rights: 'CLINIC CONTROL AI · Gestion sanitaire intégrale.',
    },
  },
  pt: {
    nav: {
      solutions: 'Soluções',
      preview: 'Plataforma',
      specialties: 'Especialidades',
      benefits: 'Benefícios',
      signIn: 'Entrar com Google',
    },
    hero: {
      eyebrow: 'CLINIC CONTROL AI',
      title: 'A nova geração em gestão inteligente de centros de saúde.',
      subtitle:
        'Transforme a administração do seu centro médico com uma plataforma completa que conecta profissionais, pacientes, agendamentos, prontuários, consultórios e finanças em um único ambiente digital.',
      supporting:
        'Dedique menos tempo às tarefas administrativas e mais tempo ao que realmente importa: o cuidado com seus pacientes.',
      primaryCta: 'Entrar com Google',
      signingIn: 'Conectando...',
      secondaryCta: 'Descobrir todas as funcionalidades',
      securityNote: 'Acesso seguro com Google · Dados persistentes por instituição · 6 idiomas e multimoeda',
      visualCaptionTitle: 'Ambiente operacional unificado',
      visualCaptionSub: 'Agenda, sala de espera, prontuários, consultórios e finanças sincronizados em tempo real.',
      architectureStrip: [
        { label: 'Módulos conectados', value: 'Agenda, Clínica e Finanças' },
        { label: 'Idiomas integrados', value: 'ES · EN · FR · PT · IT · DE' },
        { label: 'Moedas suportadas', value: 'USD, EUR e locais' },
        { label: 'Assistência operacional', value: 'IA conectada à sua clínica' },
      ],
    },
    solutions: {
      kicker: 'Ecossistema clínico',
      title: 'Uma plataforma. Todas as soluções.',
      subtitle:
        'Cada módulo opera integrado ao restante do centro para eliminar planilhas paralelas, reduzir gargalos na recepção e dar clareza à rotina diária.',
      items: [
        {
          id: 'schedule',
          number: '01',
          title: 'Agenda médica inteligente',
          description:
            'Organize os horários dos profissionais, administre disponibilidades e otimize o atendimento diário em uma agenda centralizada.',
          moduleTag: 'Agendamentos e horários',
        },
        {
          id: 'patients',
          number: '02',
          title: 'Gestão integral de pacientes',
          description:
            'Centralize dados pessoais, histórico, atendimentos e informações administrativas de cada paciente.',
          moduleTag: 'Cadastro de pacientes',
        },
        {
          id: 'records',
          number: '03',
          title: 'Prontuários clínicos digitais',
          description:
            'Acesse de forma organizada o histórico clínico dos pacientes e acompanhe sua evolução ao longo do tempo.',
          moduleTag: 'Evolução clínica',
        },
        {
          id: 'waiting-room',
          number: '04',
          title: 'Sala de espera digital',
          description:
            'Acompanhe o status de atendimento dos pacientes, organize as consultas e melhore a coordenação entre recepção e profissionais.',
          moduleTag: 'Fluxo de recepção',
        },
        {
          id: 'professionals',
          number: '05',
          title: 'Administração de profissionais',
          description:
            'Gerencie especialidades, jornadas, disponibilidades e atividades dos integrantes da sua equipe de saúde.',
          moduleTag: 'Equipe clínica',
        },
        {
          id: 'rooms',
          number: '06',
          title: 'Controle de consultórios',
          description:
            'Otimize o uso dos espaços físicos, acompanhe a ocupação das salas e evite conflitos de horário.',
          moduleTag: 'Espaços físicos',
        },
        {
          id: 'finance',
          number: '07',
          title: 'Faturamento e gestão financeira',
          description:
            'Centralize receitas, pagamentos, movimentações econômicas e operações administrativas do seu centro de saúde.',
          moduleTag: 'Receitas e despesas',
        },
        {
          id: 'analytics',
          number: '08',
          title: 'Estatísticas e indicadores',
          description:
            'Visualize informações relevantes sobre o funcionamento do centro para tomar decisões administrativas mais seguras.',
          moduleTag: 'Painel executivo',
        },
        {
          id: 'ai',
          number: '09',
          title: 'Inteligência artificial',
          description:
            'Utilize os recursos de inteligência artificial disponíveis para melhorar a organização, analisar dados operacionais e facilitar tarefas administrativas.',
          moduleTag: 'Assistente operacional',
        },
        {
          id: 'multilingual',
          number: '10',
          title: 'Plataforma multilíngue',
          description:
            'Trabalhe no idioma escolhido e adapte formatos e moedas para diferentes mercados internacionais.',
          moduleTag: '6 idiomas e moedas',
        },
      ],
    },
    preview: {
      kicker: 'Interface real do sistema',
      title: 'Explore os módulos do CLINIC CONTROL AI',
      subtitle:
        'Visualização estrutural das ferramentas reais disponíveis no ambiente de trabalho após o login.',
      disclaimer: 'Prévia ilustrativa da interface real de trabalho (sem métricas externas simuladas).',
      tabs: {
        dashboard: 'Painel principal',
        schedule: 'Agenda e espera',
        patients: 'Prontuários',
        finance: 'Finanças',
        ai: 'Assistente IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navegação integrada',
        headerTitle: 'Painel principal do centro',
        kpis: [
          { label: 'Pacientes cadastrados', sample: 'Base centralizada', note: 'Ficha e histórico' },
          { label: 'Consultas do dia', sample: 'Agenda ativa', note: 'Por profissional e hora' },
          { label: 'Sala de espera', sample: 'Status em tempo real', note: 'Recepção à consulta' },
          { label: 'Ocupação de salas', sample: 'Controle físico', note: 'Sem sobreposições' },
        ],
        chartTitle: 'Evolução econômica mensal (receitas vs. despesas)',
        chartMonths: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        revenueLabel: 'Receitas',
        expensesLabel: 'Despesas',
        queueTitle: 'Fluxo na sala de espera',
        queueItems: [
          { time: '09:30', patient: 'Paciente cadastrado', doctor: 'Clínica Médica', status: 'Aguardando' },
          { time: '10:00', patient: 'Paciente cadastrado', doctor: 'Cardiologia', status: 'Em consulta' },
          { time: '10:30', patient: 'Paciente cadastrado', doctor: 'Fisioterapia', status: 'Agendado' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda diária e alocação de consultórios',
        columns: ['Horário', 'Especialidade', 'Consultório', 'Status'],
        rows: [
          ['09:00', 'Clínica Médica', 'Consultório 1', 'Concluído'],
          ['09:30', 'Odontologia', 'Consultório 2', 'Em consulta'],
          ['10:15', 'Fisioterapia', 'Box Reabilitação A', 'Em espera'],
          ['11:00', 'Psicologia', 'Consultório 3', 'Agendado'],
        ],
        roomsTitle: 'Status dos consultórios',
        rooms: [
          { name: 'Consultório 1', status: 'Disponível' },
          { name: 'Consultório 2', status: 'Ocupado' },
          { name: 'Box Reabilitação A', status: 'Disponível' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Cadastro completo e prontuário digital',
        patientName: 'Prontuário do paciente',
        recordMeta: 'Documento · Convênio · Alergias · Evoluções',
        fields: [
          { label: 'Dados pessoais', value: 'Documento, nascimento, telefone e e-mail' },
          { label: 'Cobertura', value: 'Plano de saúde ou atendimento particular' },
          { label: 'Alertas clínicos', value: 'Registro visível de alergias e histórico' },
        ],
        notesTitle: 'Notas de evolução clínica',
        notesBody:
          'Histórico cronológico conectado às consultas anteriores, profissional responsável e faturamento.',
      },
      financePreview: {
        headerTitle: 'Controle financeiro, faturas e despesas',
        summary: [
          { label: 'Receitas recebidas', value: 'Registro por período' },
          { label: 'Contas a receber', value: 'Pendentes e vencidas' },
          { label: 'Despesas operacionais', value: 'Insumos, folha, serviços' },
        ],
        invoicesTitle: 'Movimentações administrativas',
        invoices: [
          { concept: 'Consulta especializada', status: 'Paga', amount: 'Moeda configurada' },
          { concept: 'Sessão de reabilitação', status: 'Pendente', amount: 'Moeda configurada' },
          { concept: 'Exame diagnóstico', status: 'Paga', amount: 'Moeda configurada' },
        ],
      },
      aiPreview: {
        headerTitle: 'Assistente de IA conectado aos dados reais',
        promptLabel: 'Consulta administrativa',
        samplePrompt: 'Resuma a ocupação dos consultórios hoje e as faturas pendentes.',
        responseLabel: 'Resposta estruturada',
        sampleResponse:
          'O assistente analisa em tempo real a agenda, disponibilidade dos profissionais, salas e faturamento para responder no idioma ativo.',
      },
    },
    specialties: {
      kicker: 'Versatilidade assistencial',
      title: 'Projetado para a sua especialidade',
      subtitle:
        'Configure o tipo de instituição, horários, moedas e especialidades para adaptar o fluxo ao funcionamento da sua clínica.',
      items: [
        {
          id: 'small-clinics',
          title: 'Clínicas pequenas e médias',
          description: 'Coordenação completa entre recepção, consultórios, especialistas e gestão financeira.',
          featuredPhoto: true,
        },
        {
          id: 'dental',
          title: 'Centros odontológicos',
          description: 'Acompanhamento por paciente, controle de salas de atendimento, retornos e cobranças.',
          featuredPhoto: true,
        },
        {
          id: 'rehab',
          title: 'Centros de fisioterapia e reabilitação',
          description: 'Organização de sessões contínuas, disponibilidade de boxes e registro de evolução clínica.',
          featuredPhoto: true,
        },
        {
          id: 'diagnostics',
          title: 'Centros de diagnóstico',
          description: 'Agendamento de salas de exames sem conflitos e controle administrativo completo.',
          featuredPhoto: true,
        },
        {
          id: 'private-practice',
          title: 'Consultórios médicos particulares',
          description: 'Organização ágil de consultas, prontuários e pagamentos sem complexidade desnecessária.',
        },
        {
          id: 'multidisciplinary',
          title: 'Centros médicos multidisciplinares',
          description: 'Várias especialidades integradas em uma agenda única e prontuário centralizado.',
        },
        {
          id: 'psychology',
          title: 'Consultórios de psicologia',
          description: 'Agenda organizada por profissional, anotações estruturadas e controle de sessões.',
        },
        {
          id: 'ambulatory',
          title: 'Centros de atendimento ambulatorial',
          description: 'Fluxo contínuo da sala de espera digital até o consultório e saída administrativa.',
        },
        {
          id: 'independent',
          title: 'Profissionais independentes de saúde',
          description: 'Toda a gestão do consultório acessível pelo computador, tablet ou celular.',
        },
      ],
    },
    benefits: {
      kicker: 'Impacto na gestão diária',
      title: 'Menos administração. Mais tempo para seus pacientes.',
      subtitle:
        'Integre os processos operacionais da instituição para reduzir retrabalho e acompanhar cada área com clareza.',
      items: [
        {
          title: 'Redução de tarefas administrativas repetitivas',
          description: 'Elimine controles paralelos entre planilhas, agendas manuais e cobranças isoladas.',
        },
        {
          title: 'Coordenação clara entre recepção, profissionais e salas',
          description: 'Acompanhe chegadas na recepção, atendimentos em andamento e consultórios livres.',
        },
        {
          title: 'Acesso rápido aos prontuários dos pacientes',
          description: 'Consulte alergias, convênios e notas de evolução antes de cada atendimento.',
        },
        {
          title: 'Visibilidade financeira em tempo real',
          description: 'Controle receitas, despesas e contas pendentes na sua moeda e em 6 idiomas.',
        },
      ],
      imageAlt: 'Médica conversando com um paciente em um consultório iluminado e moderno',
      closingTitle: 'Centralize a gestão do seu centro de saúde hoje mesmo.',
      closingSubtitle:
        'Entre com o Google para configurar sua clínica, definir idioma e moeda e começar a operar rapidamente.',
      closingCta: 'Entrar com Google',
    },
    footer: {
      tagline: 'Inteligência que simplifica a gestão do seu centro de saúde.',
      languagesLabel: 'Disponível em Español, English, Français, Português, Italiano e Deutsch.',
      rights: 'CLINIC CONTROL AI · Gestão sanitária integral.',
    },
  },
  it: {
    nav: {
      solutions: 'Soluzioni',
      preview: 'Piattaforma',
      specialties: 'Specialità',
      benefits: 'Vantaggi',
      signIn: 'Accedi con Google',
    },
    hero: {
      eyebrow: 'CLINIC CONTROL AI',
      title: 'La nuova generazione nella gestione intelligente dei centri sanitari.',
      subtitle:
        'Trasforma l’amministrazione del tuo centro medico con una piattaforma completa che collega professionisti, pazienti, appuntamenti, cartelle cliniche, ambulatori e finanze in un unico ambiente digitale.',
      supporting:
        'Dedica meno tempo alle attività amministrative e più tempo a ciò che conta davvero: la cura dei tuoi pazienti.',
      primaryCta: 'Accedi con Google',
      signingIn: 'Connessione...',
      secondaryCta: 'Scopri tutte le funzionalità',
      securityNote: 'Accesso sicuro con Google · Dati persistenti per struttura · 6 lingue e multivaluta',
      visualCaptionTitle: 'Ambiente operativo unificato',
      visualCaptionSub: 'Agenda, sala d’attesa, cartelle cliniche, ambulatori e contabilità sincronizzati.',
      architectureStrip: [
        { label: 'Moduli collegati', value: 'Agenda, Clinica e Finanza' },
        { label: 'Lingue integrate', value: 'ES · EN · FR · PT · IT · DE' },
        { label: 'Valute supportate', value: 'USD, EUR e locali' },
        { label: 'Supporto operativo', value: 'IA connessa al tuo centro' },
      ],
    },
    solutions: {
      kicker: 'Ecosistema clinico',
      title: 'Una piattaforma. Tutte le soluzioni.',
      subtitle:
        'Ogni modulo collabora con il resto della struttura per eliminare fogli di calcolo sparsi, ridurre le attese in segreteria e migliorare il controllo operativo.',
      items: [
        {
          id: 'schedule',
          number: '01',
          title: 'Agenda medica intelligente',
          description:
            'Organizza gli appuntamenti dei professionisti, gestisci gli orari, visualizza le disponibilità e ottimizza l’attività quotidiana.',
          moduleTag: 'Appuntamenti e orari',
        },
        {
          id: 'patients',
          number: '02',
          title: 'Gestione integrata dei pazienti',
          description:
            'Centralizza dati anagrafici, anamnesi, visite e informazioni amministrative di ciascun paziente.',
          moduleTag: 'Anagrafica pazienti',
        },
        {
          id: 'records',
          number: '03',
          title: 'Cartelle cliniche digitali',
          description:
            'Accedi in modo ordinato alla storia clinica dei pazienti e segui con continuità la loro evoluzione.',
          moduleTag: 'Monitoraggio clinico',
        },
        {
          id: 'waiting-room',
          number: '04',
          title: 'Sala d’attesa digitale',
          description:
            'Visualizza lo stato di accettazione dei pazienti, organizza le visite e migliora il coordinamento tra reception e medici.',
          moduleTag: 'Flusso accettazione',
        },
        {
          id: 'professionals',
          number: '05',
          title: 'Amministrazione dei professionisti',
          description:
            'Gestisci specialità, turni, disponibilità e attività dei membri del tuo team sanitario.',
          moduleTag: 'Équipe sanitaria',
        },
        {
          id: 'rooms',
          number: '06',
          title: 'Controllo degli ambulatori',
          description:
            'Ottimizza l’utilizzo degli spazi fisici, monitora l’occupazione delle stanze ed evita sovrapposizioni.',
          moduleTag: 'Spazi clinici',
        },
        {
          id: 'finance',
          number: '07',
          title: 'Fatturazione e gestione finanziaria',
          description:
            'Centralizza entrate, pagamenti, movimenti economici e operazioni amministrative del tuo centro sanitario.',
          moduleTag: 'Incassi e spese',
        },
        {
          id: 'analytics',
          number: '08',
          title: 'Statistiche e indicatori',
          description:
            'Visualizza dati essenziali sull’andamento del centro per prendere decisioni gestionali più informate.',
          moduleTag: 'Pannello direzionale',
        },
        {
          id: 'ai',
          number: '09',
          title: 'Intelligenza artificiale',
          description:
            'Utilizza gli strumenti di intelligenza artificiale integrati per migliorare l’organizzazione, analizzare i dati operativi e snellire il lavoro amministrativo.',
          moduleTag: 'Assistente operativo',
        },
        {
          id: 'multilingual',
          number: '10',
          title: 'Piattaforma multilingue',
          description:
            'Lavora nella lingua selezionata adattando l’esperienza a differenti mercati internazionali.',
          moduleTag: '6 lingue e valute',
        },
      ],
    },
    preview: {
      kicker: 'Interfaccia reale del sistema',
      title: 'Esplora i moduli di CLINIC CONTROL AI',
      subtitle:
        'Anteprima strutturale dei moduli realmente inclusi nell’applicazione dopo l’accesso.',
      disclaimer: 'Anteprima illustrativa dell’interfaccia di lavoro reale (senza metriche esterne inventate).',
      tabs: {
        dashboard: 'Pannello principale',
        schedule: 'Agenda e attesa',
        patients: 'Cartelle cliniche',
        finance: 'Finanza',
        ai: 'Assistente IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navigazione integrata',
        headerTitle: 'Pannello principale del centro',
        kpis: [
          { label: 'Pazienti registrati', sample: 'Archivio centrale', note: 'Schede e anamnesi' },
          { label: 'Appuntamenti di oggi', sample: 'Agenda attiva', note: 'Per medico e fascia oraria' },
          { label: 'Sala d’attesa', sample: 'Stato in tempo reale', note: 'Accettazione e visita' },
          { label: 'Occupazione ambulatori', sample: 'Controllo sale', note: 'Zero sovrapposizioni' },
        ],
        chartTitle: 'Andamento economico mensile (entrate vs. uscite)',
        chartMonths: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu'],
        revenueLabel: 'Entrate',
        expensesLabel: 'Uscite',
        queueTitle: 'Coda in sala d’attesa',
        queueItems: [
          { time: '09:30', patient: 'Paziente registrato', doctor: 'Medicina Generale', status: 'In attesa' },
          { time: '10:00', patient: 'Paziente registrato', doctor: 'Cardiologia', status: 'In visita' },
          { time: '10:30', patient: 'Paziente registrato', doctor: 'Fisioterapia', status: 'Programmato' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda giornaliera e assegnazione ambulatori',
        columns: ['Orario', 'Specialità', 'Ambulatorio', 'Stato'],
        rows: [
          ['09:00', 'Medicina Interna', 'Ambulatorio 1', 'Completato'],
          ['09:30', 'Odontoiatria', 'Ambulatorio 2', 'In visita'],
          ['10:15', 'Fisioterapia', 'Box Riabilitaz. A', 'In attesa'],
          ['11:00', 'Psicologia', 'Ambulatorio 3', 'Programmato'],
        ],
        roomsTitle: 'Stato ambulatori',
        rooms: [
          { name: 'Ambulatorio 1', status: 'Disponibile' },
          { name: 'Ambulatorio 2', status: 'Occupato' },
          { name: 'Box Riabilitaz. A', status: 'Disponibile' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Scheda paziente e cartella clinica digitale',
        patientName: 'Cartella clinica paziente',
        recordMeta: 'Documento · Assicurazione · Allergie · Note cliniche',
        fields: [
          { label: 'Dati personali', value: 'Documento, data di nascita, telefono ed e-mail' },
          { label: 'Copertura', value: 'Assicurazione sanitaria o prestazione privata' },
          { label: 'Avvisi clinici', value: 'Evidenza immediata di allergie e precedenti' },
        ],
        notesTitle: 'Note di evoluzione clinica',
        notesBody:
          'Storico cronologico collegato alle visite precedenti, al medico curante e alla fatturazione.',
      },
      financePreview: {
        headerTitle: 'Controllo finanziario, fatture e spese',
        summary: [
          { label: 'Entrate incassate', value: 'Monitoraggio per periodo' },
          { label: 'Crediti da incassare', value: 'In sospeso e scaduti' },
          { label: 'Spese operative', value: 'Forniture, personale, utenze' },
        ],
        invoicesTitle: 'Movimenti amministrativi',
        invoices: [
          { concept: 'Visita specialistica', status: 'Pagata', amount: 'Valuta configurata' },
          { concept: 'Seduta di riabilitazione', status: 'In sospeso', amount: 'Valuta configurata' },
          { concept: 'Esame diagnostico', status: 'Pagata', amount: 'Valuta configurata' },
        ],
      },
      aiPreview: {
        headerTitle: 'Assistente IA connesso ai dati reali',
        promptLabel: 'Richiesta amministrativa',
        samplePrompt: 'Riassumi l’occupazione degli ambulatori oggi e le fatture da incassare.',
        responseLabel: 'Risposta strutturata',
        sampleResponse:
          'L’assistente legge in tempo reale agenda, disponibilità dei professionisti, sale e fatturazione per rispondere nella lingua attiva.',
      },
    },
    specialties: {
      kicker: 'Versatilità clinica',
      title: 'Progettato per la tua specialità',
      subtitle:
        'Configura tipologia di struttura, orari, valute e specialità per adattare il flusso di lavoro alle esigenze del tuo centro.',
      items: [
        {
          id: 'small-clinics',
          title: 'Piccole e medie cliniche',
          description: 'Coordinamento completo tra reception, ambulatori, specialisti e contabilità.',
          featuredPhoto: true,
        },
        {
          id: 'dental',
          title: 'Centri odontoiatrici',
          description: 'Monitoraggio dei pazienti, gestione delle sale operative, richiami e incassi.',
          featuredPhoto: true,
        },
        {
          id: 'rehab',
          title: 'Centri di fisioterapia e riabilitazione',
          description: 'Organizzazione di cicli di sedute, disponibilità dei box e note di recupero.',
          featuredPhoto: true,
        },
        {
          id: 'diagnostics',
          title: 'Centri diagnostici',
          description: 'Assegnazione ordinata delle sale esami senza sovrapposizioni e controllo amministrativo.',
          featuredPhoto: true,
        },
        {
          id: 'private-practice',
          title: 'Studi medici privati',
          description: 'Gestione agile di appuntamenti, cartelle cliniche e pagamenti senza complessità inutili.',
        },
        {
          id: 'multidisciplinary',
          title: 'Poliambulatori multidisciplinari',
          description: 'Più specialità coordinate in un’unica agenda centralizzata e cartella condivisa.',
        },
        {
          id: 'psychology',
          title: 'Studi di psicologia',
          description: 'Agenda dedicata per professionista, note strutturate e monitoraggio delle sedute.',
        },
        {
          id: 'ambulatory',
          title: 'Centri di assistenza ambulatoriale',
          description: 'Flusso fluido dalla sala d’attesa digitale all’ambulatorio fino alla chiusura amministrativa.',
        },
        {
          id: 'independent',
          title: 'Professionisti sanitari indipendenti',
          description: 'Tutta la gestione dello studio accessibile da computer, tablet e smartphone.',
        },
      ],
    },
    benefits: {
      kicker: 'Impatto quotidiano',
      title: 'Meno amministrazione. Più tempo per i tuoi pazienti.',
      subtitle:
        'Unifica i processi operativi della struttura per ridurre le attività ripetitive e avere ogni dato sempre chiaro.',
      items: [
        {
          title: 'Riduzione delle attività amministrative ripetitive',
          description: 'Supera fogli separati, agende cartacee e controlli di fatturazione scollegati.',
        },
        {
          title: 'Coordinamento chiaro tra reception, medici e sale',
          description: 'Visualizza arrivi in attesa, visite in corso e ambulatori disponibili in un solo schermo.',
        },
        {
          title: 'Accesso ordinato alla storia clinica del paziente',
          description: 'Consulta allergie, coperture e note di evoluzione prima di ogni visita.',
        },
        {
          title: 'Visibilità economica in tempo reale',
          description: 'Controlla entrate, spese e partite aperte nella valuta del centro e in 6 lingue.',
        },
      ],
      imageAlt: 'Medico che ascolta con attenzione un paziente in uno studio medico moderno e luminoso',
      closingTitle: 'Centralizza oggi stesso la gestione del tuo centro sanitario.',
      closingSubtitle:
        'Accedi con Google per configurare la tua struttura, impostare lingua e valuta e iniziare subito.',
      closingCta: 'Accedi con Google',
    },
    footer: {
      tagline: 'Intelligenza che semplifica la gestione del tuo centro sanitario.',
      languagesLabel: 'Disponibile in Español, English, Français, Português, Italiano e Deutsch.',
      rights: 'CLINIC CONTROL AI · Gestione sanitaria integrata.',
    },
  },
  de: {
    nav: {
      solutions: 'Lösungen',
      preview: 'Plattform',
      specialties: 'Fachbereiche',
      benefits: 'Vorteile',
      signIn: 'Mit Google anmelden',
    },
    hero: {
      eyebrow: 'CLINIC CONTROL AI',
      title: 'Die neue Generation für intelligentes Management von Gesundheitszentren.',
      subtitle:
        'Modernisieren Sie die Verwaltung Ihrer Einrichtung mit einer integrierten Plattform, die Fachkräfte, Patienten, Termine, Patientenakten, Behandlungsräume und Finanzen in einer einzigen digitalen Umgebung verbindet.',
      supporting:
        'Verbringen Sie weniger Zeit mit Verwaltungsaufgaben und mehr Zeit mit dem Wesentlichen: der Versorgung Ihrer Patienten.',
      primaryCta: 'Mit Google anmelden',
      signingIn: 'Verbindung wird hergestellt...',
      secondaryCta: 'Alle Funktionen entdecken',
      securityNote: 'Sichere Anmeldung mit Google · Persistente Einrichtungsdaten · 6 Sprachen & Mehrwährung',
      visualCaptionTitle: 'Einheitliche Betriebsumgebung',
      visualCaptionSub: 'Terminplanung, Wartezimmer, klinische Akten, Räume und Finanzen durchgängig synchronisiert.',
      architectureStrip: [
        { label: 'Verbundene Module', value: 'Termine, Klinik & Finanzen' },
        { label: 'Integrierte Sprachen', value: 'ES · EN · FR · PT · IT · DE' },
        { label: 'Unterstützte Währungen', value: 'USD, EUR & lokale Währungen' },
        { label: 'Operative Unterstützung', value: 'KI mit Ihren Klinikdaten' },
      ],
    },
    solutions: {
      kicker: 'Klinisches Ökosystem',
      title: 'Eine Plattform. Alle Lösungen.',
      subtitle:
        'Jedes Modul arbeitet nahtlos mit dem gesamten Zentrum zusammen, um parallele Tabellen abzuschaffen und Abläufe am Empfang zu entlasten.',
      items: [
        {
          id: 'schedule',
          number: '01',
          title: 'Intelligente medizinische Terminplanung',
          description:
            'Organisieren Sie Termine Ihrer Fachkräfte, verwalten Sie Arbeitszeiten und behalten Sie freie Zeitfenster zentral im Blick.',
          moduleTag: 'Termine & Verfügbarkeit',
        },
        {
          id: 'patients',
          number: '02',
          title: 'Umfassendes Patientenmanagement',
          description:
            'Bündeln Sie Stammdaten, Vorgeschichte, Besuche und administrative Angaben für jeden Patienten an einem Ort.',
          moduleTag: 'Patientenstamm',
        },
        {
          id: 'records',
          number: '03',
          title: 'Digitale Patientenakten',
          description:
            'Greifen Sie strukturiert auf die klinische Historie zu und begleiten Sie den Behandlungsverlauf zuverlässig.',
          moduleTag: 'Klinische Verlaufsdaten',
        },
        {
          id: 'waiting-room',
          number: '04',
          title: 'Digitales Wartezimmer',
          description:
            'Verfolgen Sie den Behandlungsstatus, koordinieren Sie anstehende Konsultationen und stimmen Sie Empfang und Team optimal ab.',
          moduleTag: 'Empfangsablauf',
        },
        {
          id: 'professionals',
          number: '05',
          title: 'Verwaltung der Fachkräfte',
          description:
            'Steuern Sie Fachrichtungen, Einsatzzeiten, Verfügbarkeiten und Aktivitäten Ihres medizinischen Teams.',
          moduleTag: 'Gesundheitsteam',
        },
        {
          id: 'rooms',
          number: '06',
          title: 'Raum- und Praxissteuerung',
          description:
            'Optimieren Sie die Auslastung physischer Räume, prüfen Sie Belegungen und vermeiden Sie Terminüberschneidungen.',
          moduleTag: 'Behandlungsräume',
        },
        {
          id: 'finance',
          number: '07',
          title: 'Abrechnung und Finanzmanagement',
          description:
            'Bündeln Sie Einnahmen, Zahlungen, Ausgaben und kaufmännische Vorgänge Ihres Gesundheitszentrums.',
          moduleTag: 'Einnahmen & Ausgaben',
        },
        {
          id: 'analytics',
          number: '08',
          title: 'Statistiken und Kennzahlen',
          description:
            'Erhalten Sie klare Kennzahlen zum laufenden Betrieb als fundierte Entscheidungsgrundlage für die Praxisleitung.',
          moduleTag: 'Leitungsübersicht',
        },
        {
          id: 'ai',
          number: '09',
          title: 'Künstliche Intelligenz',
          description:
            'Nutzen Sie integrierte KI-Werkzeuge zur besseren Organisation, Auswertung operativer Daten und Entlastung bei Verwaltungsaufgaben.',
          moduleTag: 'Operativer Assistent',
        },
        {
          id: 'multilingual',
          number: '10',
          title: 'Mehrsprachige Plattform',
          description:
            'Arbeiten Sie in der gewählten Sprache und passen Sie Datumsformate und Währungen an internationale Märkte an.',
          moduleTag: '6 Sprachen & Währungen',
        },
      ],
    },
    preview: {
      kicker: 'Echte Systemoberfläche',
      title: 'Module von CLINIC CONTROL AI im Überblick',
      subtitle:
        'Strukturelle Vorschau der tatsächlichen Arbeitsbereiche, die nach der Anmeldung zur Verfügung stehen.',
      disclaimer: 'Strukturelle Vorschau der echten Anwendungsoberfläche (ohne erfundene externe Kundenzahlen).',
      tabs: {
        dashboard: 'Hauptübersicht',
        schedule: 'Termine & Wartezimmer',
        patients: 'Patientenakten',
        finance: 'Finanzen',
        ai: 'KI-Assistent',
      },
      dashboardPreview: {
        sidebarLabel: 'Integrierte Navigation',
        headerTitle: 'Einrichtungs-Dashboard',
        kpis: [
          { label: 'Registrierte Patienten', sample: 'Zentrale Akte', note: 'Stammdaten & Historie' },
          { label: 'Heutige Termine', sample: 'Aktiver Plan', note: 'Nach Arzt & Uhrzeit' },
          { label: 'Wartezimmer', sample: 'Live-Status', note: 'Empfang bis Behandlung' },
          { label: 'Raumauslastung', sample: 'Raumkontrolle', note: 'Ohne Überschneidung' },
        ],
        chartTitle: 'Monatliche Finanzentwicklung (Einnahmen vs. Ausgaben)',
        chartMonths: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun'],
        revenueLabel: 'Einnahmen',
        expensesLabel: 'Ausgaben',
        queueTitle: 'Wartezimmer-Ablauf',
        queueItems: [
          { time: '09:30', patient: 'Registrierter Patient', doctor: 'Allgemeinmedizin', status: 'Wartend' },
          { time: '10:00', patient: 'Registrierter Patient', doctor: 'Kardiologie', status: 'In Behandlung' },
          { time: '10:30', patient: 'Registrierter Patient', doctor: 'Physiotherapie', status: 'Geplant' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Tagesplan und Raumzuweisung',
        columns: ['Uhrzeit', 'Fachbereich', 'Raum', 'Status'],
        rows: [
          ['09:00', 'Innere Medizin', 'Raum 1', 'Abgeschlossen'],
          ['09:30', 'Zahnmedizin', 'Raum 2', 'In Behandlung'],
          ['10:15', 'Physiotherapie', 'Reha-Bereich A', 'Wartend'],
          ['11:00', 'Psychologie', 'Raum 3', 'Geplant'],
        ],
        roomsTitle: 'Raumstatus',
        rooms: [
          { name: 'Raum 1', status: 'Verfügbar' },
          { name: 'Raum 2', status: 'Belegt' },
          { name: 'Reha-Bereich A', status: 'Verfügbar' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Patientenstamm & digitale Patientenakte',
        patientName: 'Patientenakte',
        recordMeta: 'Ausweis · Versicherung · Allergien · Verlaufsnotizen',
        fields: [
          { label: 'Stammdaten', value: 'Ausweisnummer, Geburtsdatum, Telefon & E-Mail' },
          { label: 'Versicherung', value: 'Krankenkasse oder Privatzahler' },
          { label: 'Klinische Hinweise', value: 'Klare Übersicht zu Allergien und Vorerkrankungen' },
        ],
        notesTitle: 'Klinische Verlaufsnotizen',
        notesBody:
          'Chronologischer Verlauf direkt verknüpft mit Terminen, behandelnder Fachkraft und Rechnungen.',
      },
      financePreview: {
        headerTitle: 'Finanzkontrolle, Rechnungen & Ausgaben',
        summary: [
          { label: 'Erhaltene Einnahmen', value: 'Zeitraumauswertung' },
          { label: 'Offene Forderungen', value: 'Ausstehend & überfällig' },
          { label: 'Betriebsausgaben', value: 'Material, Gehälter, Miete' },
        ],
        invoicesTitle: 'Administrative Buchungen',
        invoices: [
          { concept: 'Fachärztliche Konsultation', status: 'Bezahlt', amount: 'Gewählte Währung' },
          { concept: 'Reha-Einheit', status: 'Ausstehend', amount: 'Gewählte Währung' },
          { concept: 'Diagnostische Untersuchung', status: 'Bezahlt', amount: 'Gewählte Währung' },
        ],
      },
      aiPreview: {
        headerTitle: 'KI-Assistent mit Live-Einrichtungsdaten',
        promptLabel: 'Verwaltungsanfrage',
        samplePrompt: 'Fasse die heutige Raumbelegung und offene Rechnungen zusammen.',
        responseLabel: 'Strukturierte Antwort',
        sampleResponse:
          'Der Assistent wertet Termine, Verfügbarkeiten, Räume und Rechnungsstatus in Echtzeit aus und antwortet in der aktiven Sprache.',
      },
    },
    specialties: {
      kicker: 'Für vielfältige Versorgungsformen',
      title: 'Für Ihren Fachbereich entwickelt',
      subtitle:
        'Passen Sie Einrichtungstyp, Öffnungszeiten, Währungen und Fachrichtungen exakt an Ihre klinische Struktur an.',
      items: [
        {
          id: 'small-clinics',
          title: 'Kleine und mittlere Kliniken',
          description: 'Durchgängige Abstimmung zwischen Empfang, Behandlungsräumen, Fachärzten und Abrechnung.',
          featuredPhoto: true,
        },
        {
          id: 'dental',
          title: 'Zahnmedizinische Zentren',
          description: 'Patientenverlauf, Behandlungsraumplanung, Folgetermine und Rechnungsübersicht.',
          featuredPhoto: true,
        },
        {
          id: 'rehab',
          title: 'Kinesiologie- und Reha-Zentren',
          description: 'Strukturierte Serienplanung, Therapieplatz-Zuweisung und Dokumentation des Genesungsverlaufs.',
          featuredPhoto: true,
        },
        {
          id: 'diagnostics',
          title: 'Diagnostikzentren',
          description: 'Überschneidungsfreie Planung von Untersuchungsräumen und transparente Leistungssteuerung.',
          featuredPhoto: true,
        },
        {
          id: 'private-practice',
          title: 'Private Arztpraxen',
          description: 'Schlanke Organisation von Terminen, Patientenakten und Abrechnungen ohne unnötigen Ballast.',
        },
        {
          id: 'multidisciplinary',
          title: 'Interdisziplinäre Medizinzentren',
          description: 'Mehrere Fachrichtungen vereint unter einem zentralen Kalender und gemeinsamer Patientenakte.',
        },
        {
          id: 'psychology',
          title: 'Psychologische Praxen',
          description: 'Geordnete Terminplanung je Therapeut, strukturierte Sitzungsnotizen und Honorarübersicht.',
        },
        {
          id: 'ambulatory',
          title: 'Ambulante Versorgungszentren',
          description: 'Reibungsloser Ablauf vom digitalen Empfang bis zur Behandlung und Abrechnung.',
        },
        {
          id: 'independent',
          title: 'Selbstständige Gesundheitsfachkräfte',
          description: 'Die gesamte Praxisorganisation klar bedienbar auf Desktop, Tablet und Smartphone.',
        },
      ],
    },
    benefits: {
      kicker: 'Wirkung im Praxisalltag',
      title: 'Weniger Verwaltung. Mehr Zeit für Ihre Patienten.',
      subtitle:
        'Verbinden Sie die Kernprozesse Ihrer Einrichtung, um Routineaufwand zu senken und den Überblick zu behalten.',
      items: [
        {
          title: 'Weniger wiederkehrende Verwaltungsaufgaben',
          description: 'Vermeiden Sie doppelte Pflege in getrennten Tabellen, Papierkalendern und Abrechnungen.',
        },
        {
          title: 'Klare Abstimmung zwischen Empfang, Team und Räumen',
          description: 'Sehen Sie Ankünfte im Wartezimmer, laufende Termine und freie Räume auf einen Blick.',
        },
        {
          title: 'Geordneter Zugriff auf Patientenakten',
          description: 'Prüfen Sie Allergien, Versicherungsdaten und Verlaufsnotizen unmittelbar vor dem Termin.',
        },
        {
          title: 'Finanztransparenz in Echtzeit',
          description: 'Überwachen Sie Einnahmen, Ausgaben und offene Posten in Ihrer Währung und 6 Sprachen.',
        },
      ],
      imageAlt: 'Ärztin im aufmerksamen Gespräch mit einem Patienten in einem hellen, modernen Behandlungszimmer',
      closingTitle: 'Zentralisieren Sie noch heute das Management Ihres Gesundheitszentrums.',
      closingSubtitle:
        'Melden Sie sich mit Google an, um Ihre Einrichtung einzurichten, Sprache sowie Währung zu wählen und direkt zu starten.',
      closingCta: 'Mit Google anmelden',
    },
    footer: {
      tagline: 'Intelligenz, die das Management Ihres Gesundheitszentrums vereinfacht.',
      languagesLabel: 'Verfügbar in Español, English, Français, Português, Italiano und Deutsch.',
      rights: 'CLINIC CONTROL AI · Ganzheitliches Gesundheitsmanagement.',
    },
  },
};
