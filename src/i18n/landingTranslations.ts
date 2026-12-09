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

export interface LandingSecurityPillar {
  id: string;
  title: string;
  description: string;
  detail: string;
}

export interface LandingFaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export interface LandingLegalDocument {
  title: string;
  updatedLabel: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
}

export interface LandingTranslation {
  nav: {
    solutions: string;
    preview: string;
    specialties: string;
    pricing: string;
    security: string;
    faq: string;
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
    commercialCta: string;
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
    exampleBadgeText: string;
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
      chartExampleNote: string;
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
  pricing: {
    kicker: string;
    title: string;
    subtitle: string;
    planName: string;
    planSummary: string;
    priceValue: string;
    priceCurrency: string;
    pricePeriod: string;
    includedTitle: string;
    includedFeatures: string[];
    primaryCta: string;
    commercialCta: string;
    billingNote: string;
  };
  security: {
    kicker: string;
    title: string;
    subtitle: string;
    pillars: LandingSecurityPillar[];
    honestyNote: string;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: LandingFaqItem[];
  };
  contactModal: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    clinicLabel: string;
    clinicPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    closeLabel: string;
    validationError: string;
    emailError: string;
    successTitle: string;
    successBody: string;
    openMailClient: string;
    copySummary: string;
    copiedLabel: string;
    directEmailLabel: string;
  };
  legal: {
    closeLabel: string;
    privacy: LandingLegalDocument;
    terms: LandingLegalDocument;
  };
  footer: {
    tagline: string;
    languagesLabel: string;
    navigationHeading: string;
    contactHeading: string;
    legalHeading: string;
    contactButton: string;
    privacyLink: string;
    termsLink: string;
    rights: string;
  };
}

export const LANDING_TRANSLATIONS: Record<AppLanguage, LandingTranslation> = {
  es: {
    nav: {
      solutions: 'Soluciones',
      preview: 'Plataforma',
      specialties: 'Especialidades',
      pricing: 'Precios',
      security: 'Seguridad',
      faq: 'Preguntas',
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
      commercialCta: 'Contactar al área comercial',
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
      kicker: 'Interfaz del sistema',
      title: 'Explora los módulos de CLINIC CONTROL AI',
      subtitle:
        'Vista ilustrativa de las pantallas y herramientas incluidas dentro de la plataforma una vez que ingresas con tu cuenta.',
      disclaimer:
        'Ejemplo ilustrativo de demostración: las etiquetas, barras y filas mostradas representan la estructura real del sistema y no corresponden a datos de clientes reales.',
      exampleBadgeText: 'Ejemplo ilustrativo de interfaz',
      tabs: {
        dashboard: 'Panel principal',
        schedule: 'Agenda y sala de espera',
        patients: 'Historias clínicas',
        finance: 'Finanzas',
        ai: 'Asistente IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navegación integrada',
        headerTitle: 'Panel principal del centro (ejemplo ilustrativo)',
        kpis: [
          { label: 'Pacientes registrados', sample: 'Base centralizada', note: 'Ejemplo de ficha y antecedentes' },
          { label: 'Turnos del día', sample: 'Agenda activa', note: 'Ejemplo por profesional y horario' },
          { label: 'Sala de espera', sample: 'Estados en vivo', note: 'Ejemplo de recepción a consulta' },
          { label: 'Ocupación de consultorios', sample: 'Control de salas', note: 'Ejemplo sin superposiciones' },
        ],
        chartTitle: 'Evolución económica mensual — gráfico ilustrativo de ejemplo',
        chartExampleNote: 'Ejemplo de referencia visual (ingresos vs. gastos)',
        chartMonths: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        revenueLabel: 'Ingresos (ejemplo)',
        expensesLabel: 'Gastos (ejemplo)',
        queueTitle: 'Flujo en sala de espera (ejemplo)',
        queueItems: [
          { time: '09:30', patient: 'Paciente de ejemplo A', doctor: 'Medicina Clínica', status: 'En sala' },
          { time: '10:00', patient: 'Paciente de ejemplo B', doctor: 'Cardiología', status: 'En consulta' },
          { time: '10:30', patient: 'Paciente de ejemplo C', doctor: 'Kinesiología', status: 'Programado' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda diaria y asignación de consultorios (ejemplo ilustrativo)',
        columns: ['Horario', 'Especialidad', 'Consultorio', 'Estado'],
        rows: [
          ['09:00', 'Clínica Médica', 'Consultorio 1', 'Completado'],
          ['09:30', 'Odontología', 'Consultorio 2', 'En consulta'],
          ['10:15', 'Kinesiología', 'Box Rehab A', 'En espera'],
          ['11:00', 'Psicología', 'Consultorio 3', 'Programado'],
        ],
        roomsTitle: 'Estado de consultorios (ejemplo)',
        rooms: [
          { name: 'Consultorio 1', status: 'Disponible' },
          { name: 'Consultorio 2', status: 'Ocupado' },
          { name: 'Box Rehab A', status: 'Disponible' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Ficha integral e historia clínica digital (ejemplo ilustrativo)',
        patientName: 'Expediente de ejemplo',
        recordMeta: 'Documento · Obra social / Seguro · Alergias · Evoluciones',
        fields: [
          { label: 'Datos personales', value: 'Documento, nacimiento, teléfono y correo' },
          { label: 'Cobertura', value: 'Obra social, prepaga o atención particular' },
          { label: 'Alertas clínicas', value: 'Registro visible de alergias y antecedentes' },
        ],
        notesTitle: 'Notas de evolución clínica (ejemplo)',
        notesBody:
          'Historial ordenado cronológicamente vinculado con turnos previos, profesional tratante y facturación asociada.',
      },
      financePreview: {
        headerTitle: 'Control financiero, facturas y egresos (ejemplo ilustrativo)',
        summary: [
          { label: 'Ingresos cobrados', value: 'Registro por período' },
          { label: 'Cuentas por cobrar', value: 'Pendientes y vencidas' },
          { label: 'Gastos operativos', value: 'Insumos, nómina, servicios' },
        ],
        invoicesTitle: 'Movimientos de ejemplo',
        invoices: [
          { concept: 'Consulta especializada', status: 'Pagada', amount: 'Moneda configurada' },
          { concept: 'Sesión de rehabilitación', status: 'Pendiente', amount: 'Moneda configurada' },
          { concept: 'Estudio diagnóstico', status: 'Pagada', amount: 'Moneda configurada' },
        ],
      },
      aiPreview: {
        headerTitle: 'Asistente IA conectado a tus datos (ejemplo ilustrativo)',
        promptLabel: 'Consulta de ejemplo',
        samplePrompt: 'Resume la ocupación de consultorios hoy y las facturas pendientes de cobro.',
        responseLabel: 'Respuesta estructurada de ejemplo',
        sampleResponse:
          'El asistente analiza la agenda, la disponibilidad de profesionales, la ocupación de consultorios y el estado de facturación del establecimiento para responder en el idioma activo.',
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
    pricing: {
      kicker: 'Suscripción clara y transparente',
      title: 'Un plan completo para todo tu centro de salud',
      subtitle:
        'Accede a todas las herramientas operativas, clínicas, financieras e inteligentes en una suscripción mensual simple.',
      planName: 'Plan Profesional',
      planSummary:
        'Diseñado para consultorios, clínicas pequeñas y medianas, centros odontológicos, kinesiología, diagnóstico y especialistas.',
      priceValue: 'USD 49',
      priceCurrency: 'USD',
      pricePeriod: 'mensuales',
      includedTitle: 'Servicios incluidos en el Plan Profesional',
      includedFeatures: [
        'Agenda médica inteligente con filtros, fechas y estados de turno',
        'Sala de espera digital con coordinación entre recepción y profesionales',
        'Gestión integral de pacientes e historias clínicas digitales con antecedentes y alergias',
        'Administración de profesionales, especialidades y control de consultorios',
        'Facturación, ingresos, egresos operativos y seguimiento de cuentas por cobrar',
        'Panel de indicadores y gráficos interactivos de evolución económica mensual',
        'Asistente de inteligencia artificial conectado a los datos de tu establecimiento',
        'Operación en 6 idiomas (ES, EN, FR, PT, IT, DE) y configuración multimoneda',
      ],
      primaryCta: 'Ingresar con Google',
      commercialCta: 'Contactar al área comercial',
      billingNote: 'Suscripción mensual por establecimiento. Sin cargos ocultos por módulo.',
    },
    security: {
      kicker: 'Protección de la información sanitaria',
      title: 'Seguridad y privacidad diseñadas en la arquitectura del sistema',
      subtitle:
        'La plataforma implementa controles técnicos concretos para proteger el acceso, el aislamiento y la persistencia de los registros de cada centro de salud.',
      pillars: [
        {
          id: 'auth',
          title: 'Autenticación verificada con Google',
          description:
            'El acceso se realiza mediante Google a través de Firebase Authentication, validando tokens criptográficos en el servidor antes de procesar cualquier solicitud.',
          detail: 'Verificación de identidad por token en cada petición',
        },
        {
          id: 'isolation',
          title: 'Aislamiento lógico por establecimiento',
          description:
            'Cada paciente, turno, historia clínica, profesional, consultorio y movimiento financiero se consulta y modifica filtrado estrictamente por el establecimiento autenticado.',
          detail: 'Separación estricta de registros por institución',
        },
        {
          id: 'database',
          title: 'Persistencia en PostgreSQL con consultas parametrizadas',
          description:
            'La información se almacena de forma persistente en base de datos relacional PostgreSQL mediante consultas tipadas y parametrizadas para prevenir inyecciones SQL.',
          detail: 'Almacenamiento relacional estructurado y seguro',
        },
        {
          id: 'transport',
          title: 'Comunicaciones cifradas y resguardo administrativo',
          description:
            'Las conexiones entre navegador, servidor y base de datos operan sobre canales cifrados HTTPS/TLS, con verificación criptográfica de claves administrativas.',
          detail: 'Tráfico cifrado de extremo a servidor y control de acceso',
        },
      ],
      honestyNote:
        'Los puntos anteriores describen exclusivamente las medidas técnicas implementadas en la aplicación actual.',
    },
    faq: {
      kicker: 'Preguntas frecuentes',
      title: 'Respuestas claras sobre el funcionamiento del servicio',
      subtitle:
        'Consulta los aspectos clave sobre contratación, compatibilidad, idiomas, monedas, gestión del equipo y almacenamiento.',
      items: [
        {
          id: 'hiring',
          topic: 'Contratación',
          question: '¿Cómo se contrata el Plan Profesional de USD 49 mensuales?',
          answer:
            'El Plan Profesional tiene un valor de USD 49 mensuales por establecimiento e incluye todas las funcionalidades clínicas, administrativas, financieras y de inteligencia artificial descritas. Puedes contactarnos desde el botón comercial o ingresar directamente con tu cuenta de Google para gestionar la incorporación de tu centro.',
        },
        {
          id: 'devices',
          topic: 'Dispositivos compatibles',
          question: '¿En qué dispositivos se puede utilizar la plataforma?',
          answer:
            'CLINIC CONTROL AI funciona vía web desde computadoras de escritorio, notebooks, tablets y teléfonos celulares mediante navegadores modernos, adaptando automáticamente su interfaz y menú lateral a cada tamaño de pantalla.',
        },
        {
          id: 'languages',
          topic: 'Idiomas',
          question: '¿Qué idiomas soporta y qué elementos se traducen?',
          answer:
            'La plataforma incluye Español, Inglés, Francés, Portugués, Italiano y Alemán. Al cambiar de idioma se traducen los menús, módulos internos, formularios, tablas, indicadores, gráficos, mensajes del sistema y el asistente de inteligencia artificial.',
        },
        {
          id: 'currencies',
          topic: 'Monedas',
          question: '¿Puedo configurar dólares, euros o moneda local?',
          answer:
            'Sí. Cada establecimiento puede seleccionar USD, EUR o monedas locales compatibles (como ARS, MXN, BRL, COP, CLP, GBP o CHF) y adaptar automáticamente el formato numérico y monetario en facturación, gastos e indicadores.',
        },
        {
          id: 'professionals',
          topic: 'Gestión de profesionales',
          question: '¿Cómo se administran los profesionales y consultorios?',
          answer:
            'Desde el módulo de equipo y consultorios puedes registrar profesionales con su especialidad, matrícula, datos de contacto, arancel de consulta y estado de disponibilidad, además de administrar los consultorios físicos y su ocupación en la agenda.',
        },
        {
          id: 'storage',
          topic: 'Almacenamiento de información',
          question: '¿Dónde y cómo se almacena la información del centro?',
          answer:
            'Los datos del establecimiento, pacientes, turnos, historias clínicas, facturas y gastos se guardan de manera persistente en base de datos relacional PostgreSQL en la nube, asociados al usuario autenticado para que puedas acceder desde cualquier dispositivo autorizado.',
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
        'Ingresa con Google para configurar tu establecimiento o comunícate con nuestro equipo comercial para asesorarte.',
      closingCta: 'Ingresar con Google',
    },
    contactModal: {
      title: 'Contacto comercial — CLINIC CONTROL AI',
      subtitle:
        'Déjanos tus datos y los de tu institución para recibir asesoramiento sobre el Plan Profesional (USD 49 mensuales).',
      nameLabel: 'Nombre y apellido',
      namePlaceholder: 'Ej. Dra. Laura Martínez',
      clinicLabel: 'Centro de salud o consultorio',
      clinicPlaceholder: 'Ej. Centro Médico Integral Norte',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'nombre@centrodesalud.com',
      phoneLabel: 'Teléfono (opcional)',
      phonePlaceholder: '+54 11 5555-0000',
      messageLabel: 'Consulta comercial',
      messagePlaceholder: 'Cuéntanos qué tipo de centro administras y qué necesidades tienes.',
      submitLabel: 'Preparar consulta comercial',
      closeLabel: 'Cerrar',
      validationError: 'Completa nombre, establecimiento y consulta antes de continuar.',
      emailError: 'Ingresa un correo electrónico válido.',
      successTitle: 'Consulta comercial preparada correctamente',
      successBody:
        'Tu mensaje quedó listo para enviarse desde tu aplicación de correo o copiarse para enviarlo por el canal que prefieras.',
      openMailClient: 'Enviar por correo electrónico',
      copySummary: 'Copiar detalle de la consulta',
      copiedLabel: 'Detalle copiado',
      directEmailLabel: 'Correo comercial directo:',
    },
    legal: {
      closeLabel: 'Cerrar',
      privacy: {
        title: 'Política de privacidad — CLINIC CONTROL AI',
        updatedLabel: 'Documento informativo del servicio',
        intro:
          'Esta política describe cómo CLINIC CONTROL AI trata la información ingresada por las instituciones y profesionales que utilizan la plataforma.',
        sections: [
          {
            heading: '1. Autenticación y datos de cuenta',
            body: 'El inicio de sesión se realiza mediante Google a través de Firebase Authentication. Se almacena el identificador de usuario, nombre visible y correo electrónico exclusivamente para identificar al titular del establecimiento y controlar el acceso autorizado.',
          },
          {
            heading: '2. Datos operativos y clínicos del establecimiento',
            body: 'La información de pacientes, historias clínicas, turnos, profesionales, consultorios, facturas y gastos ingresada por el usuario se almacena en base de datos PostgreSQL asociada únicamente a su establecimiento autenticado.',
          },
          {
            heading: '3. Uso del asistente de inteligencia artificial',
            body: 'Cuando el usuario realiza una consulta en el módulo de asistente IA, el servidor procesa el contexto operativo necesario para generar la respuesta solicitada sin exponer claves privadas en el navegador.',
          },
          {
            heading: '4. Resguardo y confidencialidad',
            body: 'Las solicitudes a la API validan el token del usuario en el servidor y las conexiones operan mediante canales cifrados. No se venden ni comparten datos clínicos con terceros para fines publicitarios.',
          },
        ],
      },
      terms: {
        title: 'Términos y condiciones — CLINIC CONTROL AI',
        updatedLabel: 'Condiciones generales de uso',
        intro:
          'Al ingresar y utilizar CLINIC CONTROL AI aceptas las siguientes condiciones generales aplicables al uso de la plataforma de gestión sanitaria.',
        sections: [
          {
            heading: '1. Objeto del servicio',
            body: 'CLINIC CONTROL AI provee herramientas digitales de administración de turnos, sala de espera, fichas de pacientes, historias clínicas, consultorios, profesionales, facturación y análisis operativo.',
          },
          {
            heading: '2. Plan comercial',
            body: 'El Plan Profesional tiene un valor de USD 49 mensuales por establecimiento e incluye el acceso a los módulos operativos disponibles en la plataforma.',
          },
          {
            heading: '3. Responsabilidad sobre los registros',
            body: 'Cada institución y profesional es responsable de la veracidad, actualización y uso clínico o administrativo adecuado de la información cargada en su espacio de trabajo, así como de la custodia de su cuenta de acceso.',
          },
          {
            heading: '4. Disponibilidad y soporte comercial',
            body: 'La plataforma está diseñada para operar en navegadores modernos de escritorio, tablet y móvil. Las consultas comerciales o administrativas pueden canalizarse mediante el formulario de contacto comercial.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Inteligencia que simplifica la gestión de tu centro de salud.',
      languagesLabel: 'Disponible en Español, English, Français, Português, Italiano y Deutsch.',
      navigationHeading: 'Plataforma',
      contactHeading: 'Atención comercial',
      legalHeading: 'Legal',
      contactButton: 'Contacto comercial',
      privacyLink: 'Política de privacidad',
      termsLink: 'Términos y condiciones',
      rights: 'CLINIC CONTROL AI · Gestión sanitaria integral.',
    },
  },
  en: {
    nav: {
      solutions: 'Solutions',
      preview: 'Platform',
      specialties: 'Specialties',
      pricing: 'Pricing',
      security: 'Security',
      faq: 'FAQ',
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
      commercialCta: 'Contact sales',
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
      kicker: 'System interface',
      title: 'Explore CLINIC CONTROL AI modules',
      subtitle:
        'Illustrative preview of the real screens and tools included in the application once you sign in.',
      disclaimer:
        'Illustrative demonstration example: labels, bars, and rows shown represent the real system structure and do not reflect live external client data.',
      exampleBadgeText: 'Illustrative UI example',
      tabs: {
        dashboard: 'Main dashboard',
        schedule: 'Schedule & waiting room',
        patients: 'Clinical records',
        finance: 'Finance',
        ai: 'AI assistant',
      },
      dashboardPreview: {
        sidebarLabel: 'Integrated navigation',
        headerTitle: 'Facility overview dashboard (illustrative example)',
        kpis: [
          { label: 'Registered patients', sample: 'Centralized base', note: 'Example profiles & history' },
          { label: "Today's appointments", sample: 'Active schedule', note: 'Example by practitioner & time' },
          { label: 'Waiting room', sample: 'Live status', note: 'Example check-in to consult' },
          { label: 'Room occupancy', sample: 'Room tracking', note: 'Example zero double-booking' },
        ],
        chartTitle: 'Monthly financial trend — illustrative example chart',
        chartExampleNote: 'Visual reference example (revenue vs. expenses)',
        chartMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        revenueLabel: 'Revenue (example)',
        expensesLabel: 'Expenses (example)',
        queueTitle: 'Waiting room queue (example)',
        queueItems: [
          { time: '09:30', patient: 'Sample patient A', doctor: 'General Medicine', status: 'Waiting' },
          { time: '10:00', patient: 'Sample patient B', doctor: 'Cardiology', status: 'In session' },
          { time: '10:30', patient: 'Sample patient C', doctor: 'Kinesiology', status: 'Scheduled' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Daily schedule and room assignment (illustrative example)',
        columns: ['Time', 'Specialty', 'Room', 'Status'],
        rows: [
          ['09:00', 'Internal Medicine', 'Room 1', 'Completed'],
          ['09:30', 'Dentistry', 'Room 2', 'In consultation'],
          ['10:15', 'Physiotherapy', 'Rehab Bay A', 'Waiting'],
          ['11:00', 'Psychology', 'Room 3', 'Scheduled'],
        ],
        roomsTitle: 'Room status (example)',
        rooms: [
          { name: 'Room 1', status: 'Available' },
          { name: 'Room 2', status: 'Occupied' },
          { name: 'Rehab Bay A', status: 'Available' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Patient profile & digital clinical record (illustrative example)',
        patientName: 'Sample patient file',
        recordMeta: 'ID · Insurance · Allergies · Clinical notes',
        fields: [
          { label: 'Personal details', value: 'ID number, birth date, phone & email' },
          { label: 'Coverage', value: 'Insurance provider or private pay' },
          { label: 'Clinical alerts', value: 'Clear allergy & medical history record' },
        ],
        notesTitle: 'Clinical progress notes (example)',
        notesBody:
          'Chronological visit notes linked directly to past appointments, attending practitioner, and billing entries.',
      },
      financePreview: {
        headerTitle: 'Financial tracking, invoices & expenses (illustrative example)',
        summary: [
          { label: 'Collected income', value: 'Tracked by period' },
          { label: 'Pending receivables', value: 'Open & overdue' },
          { label: 'Operating expenses', value: 'Supplies, payroll, rent' },
        ],
        invoicesTitle: 'Sample movements',
        invoices: [
          { concept: 'Specialist consultation', status: 'Paid', amount: 'Clinic currency' },
          { concept: 'Rehabilitation session', status: 'Pending', amount: 'Clinic currency' },
          { concept: 'Diagnostic exam', status: 'Paid', amount: 'Clinic currency' },
        ],
      },
      aiPreview: {
        headerTitle: 'AI assistant grounded in your clinic data (illustrative example)',
        promptLabel: 'Sample query',
        samplePrompt: 'Summarize room occupancy today and list pending invoices.',
        responseLabel: 'Sample structured response',
        sampleResponse:
          'The assistant reads your appointments, practitioner availability, room status, and billing records to answer in your active interface language.',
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
    pricing: {
      kicker: 'Clear & transparent subscription',
      title: 'One complete plan for your entire healthcare center',
      subtitle:
        'Access all clinical, operational, financial, and AI tools under one straightforward monthly subscription.',
      planName: 'Professional Plan',
      planSummary:
        'Built for private practices, small & mid-sized clinics, dental centers, rehabilitation clinics, diagnostic centers, and specialists.',
      priceValue: 'USD 49',
      priceCurrency: 'USD',
      pricePeriod: 'per month',
      includedTitle: 'Services included in the Professional Plan',
      includedFeatures: [
        'Smart medical scheduling with date filtering and appointment status tracking',
        'Digital waiting room coordinating reception check-in and consultations',
        'Comprehensive patient registry & digital clinical records with allergies and history',
        'Practitioner directory, specialty management, and consultation room control',
        'Invoicing, revenue, operating expenses, and pending receivables management',
        'Executive dashboard with interactive monthly revenue vs. expense comparison charts',
        'Integrated AI assistant connected to your clinic’s real operational data',
        'Full 6-language support (ES, EN, FR, PT, IT, DE) and multi-currency formatting',
      ],
      primaryCta: 'Sign in with Google',
      commercialCta: 'Contact sales',
      billingNote: 'Monthly subscription per facility. No hidden per-module fees.',
    },
    security: {
      kicker: 'Healthcare data protection',
      title: 'Security and privacy built into the system architecture',
      subtitle:
        'The platform implements concrete technical safeguards to protect access, data isolation, and persistent storage for each healthcare facility.',
      pillars: [
        {
          id: 'auth',
          title: 'Verified Google authentication',
          description:
            'Users authenticate with Google via Firebase Authentication, and cryptographic tokens are verified on the server before processing any request.',
          detail: 'Server-side token validation on every API request',
        },
        {
          id: 'isolation',
          title: 'Logical isolation per facility',
          description:
            'Every patient, appointment, clinical note, practitioner, room, and financial movement is strictly queried and updated within the authenticated facility scope.',
          detail: 'Strict institutional record separation',
        },
        {
          id: 'database',
          title: 'PostgreSQL persistence with parameterized queries',
          description:
            'All operational and clinical records persist in a PostgreSQL relational database using typed, parameterized queries to prevent SQL injection.',
          detail: 'Structured relational storage',
        },
        {
          id: 'transport',
          title: 'Encrypted transport and administrative protection',
          description:
            'Traffic between browser, server, and database runs over HTTPS/TLS encrypted channels with cryptographic verification for administrative operations.',
          detail: 'Encrypted transport & server-side access checks',
        },
      ],
      honestyNote:
        'The items above strictly reflect the technical controls currently implemented in the application.',
    },
    faq: {
      kicker: 'Frequently asked questions',
      title: 'Clear answers about how the service works',
      subtitle:
        'Learn how subscription, supported devices, languages, currencies, team administration, and data storage work.',
      items: [
        {
          id: 'hiring',
          topic: 'Subscription',
          question: 'How do I subscribe to the USD 49/month Professional Plan?',
          answer:
            'The Professional Plan is USD 49 per month per facility and includes all clinical, scheduling, financial, and AI capabilities described. You can reach our commercial team via the contact button or sign in with your Google account to onboard your center.',
        },
        {
          id: 'devices',
          topic: 'Compatible devices',
          question: 'Which devices can run the platform?',
          answer:
            'CLINIC CONTROL AI runs in modern web browsers on desktop computers, laptops, tablets, and smartphones, automatically adapting its layout and navigation to every screen size.',
        },
        {
          id: 'languages',
          topic: 'Languages',
          question: 'Which languages are supported and what gets translated?',
          answer:
            'The platform supports Spanish, English, French, Portuguese, Italian, and German. Switching languages translates all navigation, modules, forms, tables, charts, notifications, and the AI assistant.',
        },
        {
          id: 'currencies',
          topic: 'Currencies',
          question: 'Can I configure USD, EUR, or local currencies?',
          answer:
            'Yes. Each facility can choose USD, EUR, or supported local currencies (such as ARS, MXN, BRL, COP, CLP, GBP, or CHF) with automatic regional number and currency formatting across billing, expenses, and indicators.',
        },
        {
          id: 'professionals',
          topic: 'Practitioner management',
          question: 'How are practitioners and consultation rooms managed?',
          answer:
            'In the Team & Rooms module you can register practitioners with specialties, license numbers, contact info, consultation fees, and availability status, as well as manage physical rooms and track occupancy in the schedule.',
        },
        {
          id: 'storage',
          topic: 'Data storage',
          question: 'Where and how is my clinic information stored?',
          answer:
            'Facility settings, patients, appointments, clinical records, invoices, and expenses are persistently stored in a cloud PostgreSQL relational database tied to your authenticated account so authorized staff can access them from any device.',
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
        'Sign in with Google to configure your clinic or reach out to our commercial team for tailored onboarding guidance.',
      closingCta: 'Sign in with Google',
    },
    contactModal: {
      title: 'Commercial contact — CLINIC CONTROL AI',
      subtitle:
        'Share your contact and facility details to receive commercial assistance for the Professional Plan (USD 49/month).',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Dr. Laura Martinez',
      clinicLabel: 'Clinic or medical practice',
      clinicPlaceholder: 'e.g. Northside Medical Center',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@healthcarecenter.com',
      phoneLabel: 'Phone (optional)',
      phonePlaceholder: '+1 555 019 2834',
      messageLabel: 'Commercial inquiry',
      messagePlaceholder: 'Tell us about your facility type and administrative goals.',
      submitLabel: 'Prepare commercial inquiry',
      closeLabel: 'Close',
      validationError: 'Please enter your name, facility name, and inquiry before continuing.',
      emailError: 'Please enter a valid email address.',
      successTitle: 'Commercial inquiry ready',
      successBody:
        'Your inquiry is formatted and ready to send via your email app or copy to clipboard.',
      openMailClient: 'Send via email app',
      copySummary: 'Copy inquiry details',
      copiedLabel: 'Copied to clipboard',
      directEmailLabel: 'Direct commercial email:',
    },
    legal: {
      closeLabel: 'Close',
      privacy: {
        title: 'Privacy Policy — CLINIC CONTROL AI',
        updatedLabel: 'Service privacy notice',
        intro:
          'This privacy notice explains how CLINIC CONTROL AI handles information entered by healthcare centers and professionals using the platform.',
        sections: [
          {
            heading: '1. Account authentication data',
            body: 'Sign-in uses Google via Firebase Authentication. Your user identifier, display name, and email address are stored strictly to identify the facility owner and authorize workspace access.',
          },
          {
            heading: '2. Facility operational and clinical records',
            body: 'Patient records, clinical notes, appointments, practitioners, rooms, invoices, and expenses entered by authorized users persist in a PostgreSQL database scoped strictly to their authenticated clinic.',
          },
          {
            heading: '3. AI assistant processing',
            body: 'When a user submits a query in the AI Assistant module, the server processes the necessary clinic context to generate the response without exposing private API keys in the browser.',
          },
          {
            heading: '4. Protection and confidentiality',
            body: 'API requests verify user tokens on the server and run over encrypted transport. Clinical data is never sold or shared with third parties for advertising.',
          },
        ],
      },
      terms: {
        title: 'Terms & Conditions — CLINIC CONTROL AI',
        updatedLabel: 'General terms of use',
        intro:
          'By signing in and using CLINIC CONTROL AI, you agree to the following general terms governing access to the healthcare management platform.',
        sections: [
          {
            heading: '1. Scope of service',
            body: 'CLINIC CONTROL AI provides digital tools for appointment scheduling, digital waiting room coordination, patient profiles, clinical notes, rooms, practitioners, billing, and operational analytics.',
          },
          {
            heading: '2. Commercial subscription',
            body: 'The Professional Plan is priced at USD 49 per month per healthcare facility and covers access to all available operational modules in the platform.',
          },
          {
            heading: '3. Data accuracy and account stewardship',
            body: 'Each facility and practitioner is responsible for the accuracy, clinical appropriateness, and lawful management of records entered into their workspace as well as safeguarding account credentials.',
          },
          {
            heading: '4. Availability and commercial inquiries',
            body: 'The platform operates in modern desktop, tablet, and mobile browsers. Commercial or onboarding inquiries may be submitted anytime through the commercial contact form.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Intelligence that simplifies your healthcare center management.',
      languagesLabel: 'Available in Español, English, Français, Português, Italiano, and Deutsch.',
      navigationHeading: 'Platform',
      contactHeading: 'Commercial',
      legalHeading: 'Legal',
      contactButton: 'Contact sales',
      privacyLink: 'Privacy policy',
      termsLink: 'Terms & conditions',
      rights: 'CLINIC CONTROL AI · Comprehensive healthcare management.',
    },
  },
  fr: {
    nav: {
      solutions: 'Solutions',
      preview: 'Plateforme',
      specialties: 'Spécialités',
      pricing: 'Tarifs',
      security: 'Sécurité',
      faq: 'FAQ',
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
      commercialCta: 'Contacter le service commercial',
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
      kicker: 'Interface du système',
      title: 'Explorez les modules de CLINIC CONTROL AI',
      subtitle:
        'Aperçu illustratif des outils réellement disponibles dans votre espace clinique après connexion.',
      disclaimer:
        'Exemple illustratif de démonstration : les libellés, barres et lignes affichés illustrent la structure réelle du logiciel et ne proviennent pas de clients réels.',
      exampleBadgeText: 'Exemple illustratif d’interface',
      tabs: {
        dashboard: 'Tableau de bord',
        schedule: 'Agenda et attente',
        patients: 'Dossiers cliniques',
        finance: 'Finances',
        ai: 'Assistant IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navigation intégrée',
        headerTitle: 'Tableau de bord du centre (exemple illustratif)',
        kpis: [
          { label: 'Patients enregistrés', sample: 'Base centralisée', note: 'Exemple de fiches et antécédents' },
          { label: 'Rendez-vous du jour', sample: 'Agenda actif', note: 'Exemple par praticien et heure' },
          { label: 'Salle d’attente', sample: 'Suivi en direct', note: 'Exemple accueil vers consultation' },
          { label: 'Occupation des salles', sample: 'Contrôle d’espace', note: 'Exemple sans chevauchement' },
        ],
        chartTitle: 'Évolution économique mensuelle — graphique illustratif d’exemple',
        chartExampleNote: 'Exemple visuel (recettes vs dépenses)',
        chartMonths: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
        revenueLabel: 'Recettes (exemple)',
        expensesLabel: 'Dépenses (exemple)',
        queueTitle: 'File d’attente (exemple)',
        queueItems: [
          { time: '09:30', patient: 'Patient exemple A', doctor: 'Médecine Générale', status: 'En attente' },
          { time: '10:00', patient: 'Patient exemple B', doctor: 'Cardiologie', status: 'En consultation' },
          { time: '10:30', patient: 'Patient exemple C', doctor: 'Kinésithérapie', status: 'Planifié' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda quotidien et attribution des salles (exemple illustratif)',
        columns: ['Horaire', 'Spécialité', 'Cabinet', 'Statut'],
        rows: [
          ['09:00', 'Médecine Interne', 'Cabinet 1', 'Terminé'],
          ['09:30', 'Odontologie', 'Cabinet 2', 'En consultation'],
          ['10:15', 'Kinésithérapie', 'Box Rééduc. A', 'En attente'],
          ['11:00', 'Psychologie', 'Cabinet 3', 'Planifié'],
        ],
        roomsTitle: 'État des cabinets (exemple)',
        rooms: [
          { name: 'Cabinet 1', status: 'Disponible' },
          { name: 'Cabinet 2', status: 'Occupé' },
          { name: 'Box Rééduc. A', status: 'Disponible' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Fiche complète et dossier clinique numérique (exemple illustratif)',
        patientName: 'Dossier d’exemple',
        recordMeta: 'Identifiant · Mutuelle · Allergies · Évolutions',
        fields: [
          { label: 'Données personnelles', value: 'Document, naissance, téléphone et e-mail' },
          { label: 'Couverture', value: 'Mutuelle, assurance ou tarif privé' },
          { label: 'Alertes cliniques', value: 'Visibilité immédiate des allergies' },
        ],
        notesTitle: 'Notes d’évolution clinique (exemple)',
        notesBody:
          'Historique chronologique relié aux rendez-vous précédents, au praticien référent et aux factures associées.',
      },
      financePreview: {
        headerTitle: 'Suivi financier, factures et dépenses (exemple illustratif)',
        summary: [
          { label: 'Recettes encaissées', value: 'Suivi par période' },
          { label: 'Créances en attente', value: 'En cours et échues' },
          { label: 'Dépenses du centre', value: 'Fournitures, paie, loyer' },
        ],
        invoicesTitle: 'Mouvements d’exemple',
        invoices: [
          { concept: 'Consultation spécialisée', status: 'Payée', amount: 'Devise configurée' },
          { concept: 'Séance de rééducation', status: 'En attente', amount: 'Devise configurée' },
          { concept: 'Examen diagnostique', status: 'Payée', amount: 'Devise configurée' },
        ],
      },
      aiPreview: {
        headerTitle: 'Assistant IA connecté aux données du centre (exemple illustratif)',
        promptLabel: 'Requête d’exemple',
        samplePrompt: 'Résume l’occupation des salles aujourd’hui et les factures en attente.',
        responseLabel: 'Réponse structurée d’exemple',
        sampleResponse:
          'L’assistant consulte l’agenda, les disponibilités, l’état des salles et la facturation pour répondre dans la langue sélectionnée.',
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
    pricing: {
      kicker: 'Abonnement clair et transparent',
      title: 'Un forfait complet pour tout votre centre de santé',
      subtitle:
        'Accédez à l’ensemble des outils cliniques, administratifs, financiers et d’intelligence artificielle dans un abonnement mensuel simple.',
      planName: 'Plan Professionnel',
      planSummary:
        'Conçu pour les cabinets médicaux, petites et moyennes cliniques, centres dentaires, rééducation, diagnostic et spécialistes.',
      priceValue: 'USD 49',
      priceCurrency: 'USD',
      pricePeriod: 'par mois',
      includedTitle: 'Services inclus dans le Plan Professionnel',
      includedFeatures: [
        'Agenda médical intelligent avec filtres par date et suivi des statuts',
        'Salle d’attente numérique reliant accueil et praticiens',
        'Gestion complète des patients et dossiers médicaux numériques avec allergies',
        'Administration des praticiens, spécialités et contrôle des cabinets',
        'Facturation, recettes, dépenses opérationnelles et créances en attente',
        'Tableau de bord avec graphiques interactifs d’évolution économique mensuelle',
        'Assistant IA connecté aux données opérationnelles du centre',
        'Plateforme complète en 6 langues (ES, EN, FR, PT, IT, DE) et multidevise',
      ],
      primaryCta: 'Se connecter avec Google',
      commercialCta: 'Contacter le service commercial',
      billingNote: 'Abonnement mensuel par établissement. Aucun coût caché par module.',
    },
    security: {
      kicker: 'Protection des données de santé',
      title: 'Sécurité et confidentialité intégrées à l’architecture du système',
      subtitle:
        'La plateforme applique des mécanismes techniques concrets pour protéger l’accès, le cloisonnement et la persistance des données de chaque établissement.',
      pillars: [
        {
          id: 'auth',
          title: 'Authentification vérifiée via Google',
          description:
            'La connexion s’effectue avec Google via Firebase Authentication et chaque jeton est vérifié côté serveur avant toute opération.',
          detail: 'Validation des jetons côté serveur sur chaque requête',
        },
        {
          id: 'isolation',
          title: 'Isolement logique par établissement',
          description:
            'Chaque patient, rendez-vous, dossier clinique, praticien, cabinet et mouvement financier est strictement filtré par établissement authentifié.',
          detail: 'Séparation stricte des données par structure',
        },
        {
          id: 'database',
          title: 'Persistance PostgreSQL et requêtes paramétrées',
          description:
            'Les données sont enregistrées durablement dans PostgreSQL avec des requêtes typées et paramétrées pour éviter les injections SQL.',
          detail: 'Stockage relationnel structuré et sûr',
        },
        {
          id: 'transport',
          title: 'Communications chiffrées et protection administrative',
          description:
            'Les échanges entre navigateur, serveur et base de données utilisent des canaux chiffrés HTTPS/TLS avec vérification cryptographique administrative.',
          detail: 'Flux chiffrés et contrôle d’accès serveur',
        },
      ],
      honestyNote:
        'Les éléments ci-dessus décrivent uniquement les mesures techniques réellement implémentées dans l’application.',
    },
    faq: {
      kicker: 'Foire aux questions',
      title: 'Réponses claires sur le fonctionnement du service',
      subtitle:
        'Retrouvez les informations essentielles sur la souscription, les appareils compatibles, les langues, les devises, la gestion d’équipe et le stockage.',
      items: [
        {
          id: 'hiring',
          topic: 'Souscription',
          question: 'Comment souscrire au Plan Professionnel à USD 49 par mois ?',
          answer:
            'Le Plan Professionnel est proposé à USD 49 par mois et par établissement, incluant l’ensemble des modules cliniques, administratifs, financiers et d’intelligence artificielle. Utilisez le bouton de contact commercial ou connectez-vous avec Google pour démarrer la mise en place.',
        },
        {
          id: 'devices',
          topic: 'Appareils compatibles',
          question: 'Sur quels appareils la plateforme fonctionne-t-elle ?',
          answer:
            'CLINIC CONTROL AI est accessible via un navigateur web moderne sur ordinateur de bureau, ordinateur portable, tablette et smartphone, avec une mise en page adaptative.',
        },
        {
          id: 'languages',
          topic: 'Langues',
          question: 'Quelles langues sont disponibles et qu’est-ce qui est traduit ?',
          answer:
            'L’application prend en charge l’espagnol, l’anglais, le français, le portugais, l’italien et l’allemand. Le changement de langue traduit les menus, formulaires, tableaux, graphiques, notifications et l’assistant IA.',
        },
        {
          id: 'currencies',
          topic: 'Devises',
          question: 'Puis-je utiliser le dollar, l’euro ou une devise locale ?',
          answer:
            'Oui. Chaque établissement peut configurer USD, EUR ou des devises locales prises en charge (ARS, MXN, BRL, COP, CLP, GBP, CHF) avec formatage automatique des montants et des dates.',
        },
        {
          id: 'professionals',
          topic: 'Gestion des professionnels',
          question: 'Comment sont gérés les praticiens et les cabinets ?',
          answer:
            'Dans le module Équipe et Cabinets, vous enregistrez les professionnels (spécialité, numéro d’ordre, coordonnées, tarif, statut) et gérez l’occupation des cabinets dans l’agenda.',
        },
        {
          id: 'storage',
          topic: 'Stockage des données',
          question: 'Où et comment les données du centre sont-elles stockées ?',
          answer:
            'Les fiches patients, rendez-vous, notes cliniques, factures et dépenses sont conservés durablement dans une base relationnelle PostgreSQL associée à votre compte authentifié.',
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
        'Connectez-vous avec Google pour configurer votre établissement ou contactez notre équipe commerciale.',
      closingCta: 'Se connecter avec Google',
    },
    contactModal: {
      title: 'Contact commercial — CLINIC CONTROL AI',
      subtitle:
        'Indiquez vos coordonnées et celles de votre établissement pour obtenir des informations sur le Plan Professionnel (USD 49/mois).',
      nameLabel: 'Nom et prénom',
      namePlaceholder: 'Ex. Dre Claire Laurent',
      clinicLabel: 'Centre de santé ou cabinet',
      clinicPlaceholder: 'Ex. Polyclinique Saint-Michel',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'nom@centredesante.fr',
      phoneLabel: 'Téléphone (optionnel)',
      phonePlaceholder: '+33 1 42 00 00 00',
      messageLabel: 'Votre demande',
      messagePlaceholder: 'Décrivez votre structure et vos besoins organisationnels.',
      submitLabel: 'Préparer la demande commerciale',
      closeLabel: 'Fermer',
      validationError: 'Veuillez renseigner votre nom, établissement et message.',
      emailError: 'Veuillez saisir une adresse e-mail valide.',
      successTitle: 'Demande commerciale prête',
      successBody:
        'Votre message est prêt à être envoyé depuis votre messagerie ou copié dans le presse-papiers.',
      openMailClient: 'Envoyer par e-mail',
      copySummary: 'Copier le récapitulatif',
      copiedLabel: 'Copié dans le presse-papiers',
      directEmailLabel: 'E-mail commercial direct :',
    },
    legal: {
      closeLabel: 'Fermer',
      privacy: {
        title: 'Politique de confidentialité — CLINIC CONTROL AI',
        updatedLabel: 'Notice d’information du service',
        intro:
          'Cette politique décrit la manière dont CLINIC CONTROL AI traite les données saisies par les établissements et professionnels utilisateurs.',
        sections: [
          {
            heading: '1. Données d’authentification',
            body: 'La connexion s’effectue avec Google via Firebase Authentication. L’identifiant utilisateur, le nom affiché et l’adresse e-mail sont enregistrés uniquement pour identifier le responsable et sécuriser l’accès.',
          },
          {
            heading: '2. Données opérationnelles et cliniques',
            body: 'Les données des patients, dossiers cliniques, rendez-vous, praticiens, cabinets, factures et dépenses sont stockées dans PostgreSQL en lien exclusif avec votre établissement authentifié.',
          },
          {
            heading: '3. Traitement par l’assistant IA',
            body: 'Lors d’une requête dans l’assistant IA, le serveur exploite le contexte opérationnel nécessaire sans exposer de clés privées dans le navigateur.',
          },
          {
            heading: '4. Sécurité et confidentialité',
            body: 'Chaque appel API vérifie le jeton utilisateur côté serveur sur des canaux chiffrés. Aucune donnée clinique n’est vendue ni partagée à des fins publicitaires.',
          },
        ],
      },
      terms: {
        title: 'Conditions générales — CLINIC CONTROL AI',
        updatedLabel: 'Conditions d’utilisation',
        intro:
          'En accédant à CLINIC CONTROL AI, vous acceptez les présentes conditions générales régissant l’usage de la plateforme.',
        sections: [
          {
            heading: '1. Objet du service',
            body: 'CLINIC CONTROL AI fournit des outils numériques pour la gestion des rendez-vous, de la salle d’attente, des patients, des dossiers cliniques, des cabinets, des praticiens et de la facturation.',
          },
          {
            heading: '2. Offre commerciale',
            body: 'Le Plan Professionnel est facturé USD 49 par mois et par établissement, donnant accès à l’ensemble des modules disponibles.',
          },
          {
            heading: '3. Responsabilité des données',
            body: 'Chaque établissement est responsable de l’exactitude et de l’usage clinique ou administratif approprié des informations enregistrées ainsi que de la protection de son compte.',
          },
          {
            heading: '4. Disponibilité et contact',
            body: 'La plateforme fonctionne sur navigateurs récents (ordinateur, tablette et mobile). Toute question commerciale peut être transmise via le formulaire de contact.',
          },
        ],
      },
    },
    footer: {
      tagline: 'L’intelligence qui simplifie la gestion de votre centre de santé.',
      languagesLabel: 'Disponible en Español, English, Français, Português, Italiano et Deutsch.',
      navigationHeading: 'Plateforme',
      contactHeading: 'Commercial',
      legalHeading: 'Mentions légales',
      contactButton: 'Contact commercial',
      privacyLink: 'Politique de confidentialité',
      termsLink: 'Conditions générales',
      rights: 'CLINIC CONTROL AI · Gestion sanitaire intégrale.',
    },
  },
  pt: {
    nav: {
      solutions: 'Soluções',
      preview: 'Plataforma',
      specialties: 'Especialidades',
      pricing: 'Preços',
      security: 'Segurança',
      faq: 'Dúvidas',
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
      commercialCta: 'Falar com a equipe comercial',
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
      kicker: 'Interface do sistema',
      title: 'Explore os módulos do CLINIC CONTROL AI',
      subtitle:
        'Visualização ilustrativa das ferramentas reais disponíveis no ambiente de trabalho após o login.',
      disclaimer:
        'Exemplo ilustrativo de demonstração: os rótulos, barras e linhas exibidos representam a estrutura real do sistema e não correspondem a dados de clientes reais.',
      exampleBadgeText: 'Exemplo ilustrativo de interface',
      tabs: {
        dashboard: 'Painel principal',
        schedule: 'Agenda e espera',
        patients: 'Prontuários',
        finance: 'Finanças',
        ai: 'Assistente IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navegação integrada',
        headerTitle: 'Painel principal do centro (exemplo ilustrativo)',
        kpis: [
          { label: 'Pacientes cadastrados', sample: 'Base centralizada', note: 'Exemplo de ficha e histórico' },
          { label: 'Consultas do dia', sample: 'Agenda ativa', note: 'Exemplo por profissional e hora' },
          { label: 'Sala de espera', sample: 'Status em tempo real', note: 'Exemplo recepção à consulta' },
          { label: 'Ocupação de salas', sample: 'Controle físico', note: 'Exemplo sem sobreposições' },
        ],
        chartTitle: 'Evolução econômica mensal — gráfico ilustrativo de exemplo',
        chartExampleNote: 'Exemplo de referência visual (receitas vs. despesas)',
        chartMonths: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        revenueLabel: 'Receitas (exemplo)',
        expensesLabel: 'Despesas (exemplo)',
        queueTitle: 'Fluxo na sala de espera (exemplo)',
        queueItems: [
          { time: '09:30', patient: 'Paciente exemplo A', doctor: 'Clínica Médica', status: 'Aguardando' },
          { time: '10:00', patient: 'Paciente exemplo B', doctor: 'Cardiologia', status: 'Em consulta' },
          { time: '10:30', patient: 'Paciente exemplo C', doctor: 'Fisioterapia', status: 'Agendado' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda diária e alocação de consultórios (exemplo ilustrativo)',
        columns: ['Horário', 'Especialidade', 'Consultório', 'Status'],
        rows: [
          ['09:00', 'Clínica Médica', 'Consultório 1', 'Concluído'],
          ['09:30', 'Odontologia', 'Consultório 2', 'Em consulta'],
          ['10:15', 'Fisioterapia', 'Box Reabilitação A', 'Em espera'],
          ['11:00', 'Psicologia', 'Consultório 3', 'Agendado'],
        ],
        roomsTitle: 'Status dos consultórios (exemplo)',
        rooms: [
          { name: 'Consultório 1', status: 'Disponível' },
          { name: 'Consultório 2', status: 'Ocupado' },
          { name: 'Box Reabilitação A', status: 'Disponível' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Cadastro completo e prontuário digital (exemplo ilustrativo)',
        patientName: 'Prontuário de exemplo',
        recordMeta: 'Documento · Convênio · Alergias · Evoluções',
        fields: [
          { label: 'Dados pessoais', value: 'Documento, nascimento, telefone e e-mail' },
          { label: 'Cobertura', value: 'Plano de saúde ou atendimento particular' },
          { label: 'Alertas clínicos', value: 'Registro visível de alergias e histórico' },
        ],
        notesTitle: 'Notas de evolução clínica (exemplo)',
        notesBody:
          'Histórico cronológico conectado às consultas anteriores, profissional responsável e faturamento.',
      },
      financePreview: {
        headerTitle: 'Controle financeiro, faturas e despesas (exemplo ilustrativo)',
        summary: [
          { label: 'Receitas recebidas', value: 'Registro por período' },
          { label: 'Contas a receber', value: 'Pendentes e vencidas' },
          { label: 'Despesas operacionais', value: 'Insumos, folha, serviços' },
        ],
        invoicesTitle: 'Movimentações de exemplo',
        invoices: [
          { concept: 'Consulta especializada', status: 'Paga', amount: 'Moeda configurada' },
          { concept: 'Sessão de reabilitação', status: 'Pendente', amount: 'Moeda configurada' },
          { concept: 'Exame diagnóstico', status: 'Paga', amount: 'Moeda configurada' },
        ],
      },
      aiPreview: {
        headerTitle: 'Assistente de IA conectado aos dados reais (exemplo ilustrativo)',
        promptLabel: 'Consulta de exemplo',
        samplePrompt: 'Resuma a ocupação dos consultórios hoje e as faturas pendentes.',
        responseLabel: 'Resposta estruturada de exemplo',
        sampleResponse:
          'O assistente analisa agenda, disponibilidade dos profissionais, salas e faturamento para responder no idioma ativo.',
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
    pricing: {
      kicker: 'Assinatura clara e transparente',
      title: 'Um plano completo para todo o seu centro de saúde',
      subtitle:
        'Tenha acesso a todos os recursos clínicos, operacionais, financeiros e de IA em uma assinatura mensal simples.',
      planName: 'Plano Profissional',
      planSummary:
        'Ideal para consultórios, clínicas pequenas e médias, centros odontológicos, fisioterapia, diagnóstico e especialistas.',
      priceValue: 'USD 49',
      priceCurrency: 'USD',
      pricePeriod: 'por mês',
      includedTitle: 'Serviços incluídos no Plano Profissional',
      includedFeatures: [
        'Agenda médica inteligente com filtros de data e status de atendimento',
        'Sala de espera digital conectando recepção e profissionais',
        'Gestão completa de pacientes e prontuários digitais com histórico e alergias',
        'Administração de profissionais, especialidades e controle de consultórios',
        'Faturamento, receitas, despesas operacionais e contas a receber',
        'Painel executivo com gráficos interativos de evolução econômica mensal',
        'Assistente de inteligência artificial conectado aos dados do estabelecimento',
        'Operação completa em 6 idiomas (ES, EN, FR, PT, IT, DE) e multimoeda',
      ],
      primaryCta: 'Entrar com Google',
      commercialCta: 'Falar com a equipe comercial',
      billingNote: 'Assinatura mensal por estabelecimento. Sem taxas ocultas por módulo.',
    },
    security: {
      kicker: 'Proteção de dados de saúde',
      title: 'Segurança e privacidade incorporadas à arquitetura do sistema',
      subtitle:
        'A plataforma aplica controles técnicos concretos para proteger o acesso, o isolamento e a persistência dos registros de cada clínica.',
      pillars: [
        {
          id: 'auth',
          title: 'Autenticação verificada com Google',
          description:
            'O login ocorre pelo Google via Firebase Authentication, com validação criptográfica dos tokens no servidor antes de executar qualquer operação.',
          detail: 'Validação de token no servidor em cada requisição',
        },
        {
          id: 'isolation',
          title: 'Isolamento lógico por estabelecimento',
          description:
            'Pacientes, consultas, prontuários, profissionais, consultórios e finanças são consultados e alterados estritamente dentro do estabelecimento autenticado.',
          detail: 'Separação rigorosa de registros por instituição',
        },
        {
          id: 'database',
          title: 'Persistência em PostgreSQL com consultas parametrizadas',
          description:
            'Os registros são salvos de forma persistente em PostgreSQL usando consultas tipadas e parametrizadas para prevenir injeções SQL.',
          detail: 'Armazenamento relacional estruturado',
        },
        {
          id: 'transport',
          title: 'Comunicações criptografadas e resguardo administrativo',
          description:
            'O tráfego entre navegador, servidor e banco utiliza canais HTTPS/TLS criptografados e verificação criptográfica para acesso administrativo.',
          detail: 'Transporte criptografado e controle de acesso',
        },
      ],
      honestyNote:
        'Os pontos acima descrevem exclusivamente os mecanismos técnicos implementados atualmente na aplicação.',
    },
    faq: {
      kicker: 'Perguntas frequentes',
      title: 'Respostas claras sobre o funcionamento do serviço',
      subtitle:
        'Esclareça dúvidas sobre contratação, dispositivos compatíveis, idiomas, moedas, gestão de equipe e armazenamento.',
      items: [
        {
          id: 'hiring',
          topic: 'Contratação',
          question: 'Como contratar o Plano Profissional de USD 49 mensais?',
          answer:
            'O Plano Profissional custa USD 49 por mês por estabelecimento e inclui todas as funcionalidades clínicas, financeiras e de IA descritas. Fale com nossa equipe pelo botão comercial ou entre com sua conta Google para iniciar.',
        },
        {
          id: 'devices',
          topic: 'Dispositivos compatíveis',
          question: 'Em quais dispositivos a plataforma funciona?',
          answer:
            'O CLINIC CONTROL AI funciona via navegador web moderno em computadores, notebooks, tablets e smartphones, adaptando automaticamente o layout a cada tela.',
        },
        {
          id: 'languages',
          topic: 'Idiomas',
          question: 'Quais idiomas estão disponíveis e o que é traduzido?',
          answer:
            'Estão disponíveis Espanhol, Inglês, Francês, Português, Italiano e Alemão. Ao trocar o idioma, toda a interface, formulários, tabelas, gráficos e o assistente de IA são traduzidos.',
        },
        {
          id: 'currencies',
          topic: 'Moedas',
          question: 'Posso configurar dólares, euros ou moeda local?',
          answer:
            'Sim. Cada estabelecimento pode escolher USD, EUR ou moedas locais suportadas (como BRL, ARS, MXN, COP, CLP, GBP e CHF) com formatação regional automática.',
        },
        {
          id: 'professionals',
          topic: 'Gestão de profissionais',
          question: 'Como são gerenciados profissionais e consultórios?',
          answer:
            'No módulo de equipe e consultórios você cadastra profissionais, especialidades, registros, honorários e disponibilidade, além de controlar a ocupação das salas.',
        },
        {
          id: 'storage',
          topic: 'Armazenamento de informações',
          question: 'Onde e como os dados da clínica são armazenados?',
          answer:
            'Os dados do estabelecimento, pacientes, agendamentos, prontuários e finanças ficam salvos de forma persistente em banco de dados PostgreSQL na nuvem vinculados à conta autenticada.',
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
        'Entre com o Google para configurar sua clínica ou fale com nossa equipe comercial.',
      closingCta: 'Entrar com Google',
    },
    contactModal: {
      title: 'Contato comercial — CLINIC CONTROL AI',
      subtitle:
        'Envie seus dados e informações da clínica para atendimento comercial sobre o Plano Profissional (USD 49/mês).',
      nameLabel: 'Nome completo',
      namePlaceholder: 'Ex. Dra. Camila Souza',
      clinicLabel: 'Centro de saúde ou consultório',
      clinicPlaceholder: 'Ex. Clínica Integrada Vida',
      emailLabel: 'E-mail',
      emailPlaceholder: 'nome@clinicamedica.com',
      phoneLabel: 'Telefone (opcional)',
      phonePlaceholder: '+55 11 99999-0000',
      messageLabel: 'Solicitação comercial',
      messagePlaceholder: 'Conte sobre o perfil da sua clínica e suas necessidades.',
      submitLabel: 'Preparar contato comercial',
      closeLabel: 'Fechar',
      validationError: 'Preencha nome, estabelecimento e mensagem antes de continuar.',
      emailError: 'Informe um endereço de e-mail válido.',
      successTitle: 'Solicitação preparada com sucesso',
      successBody:
        'Sua mensagem está pronta para envio pelo aplicativo de e-mail ou para cópia na área de transferência.',
      openMailClient: 'Enviar por e-mail',
      copySummary: 'Copiar resumo da solicitação',
      copiedLabel: 'Copiado',
      directEmailLabel: 'E-mail comercial direto:',
    },
    legal: {
      closeLabel: 'Fechar',
      privacy: {
        title: 'Política de privacidade — CLINIC CONTROL AI',
        updatedLabel: 'Aviso de privacidade do serviço',
        intro:
          'Esta política explica como o CLINIC CONTROL AI trata as informações inseridas pelas instituições e profissionais usuários.',
        sections: [
          {
            heading: '1. Dados de autenticação',
            body: 'O acesso utiliza Google via Firebase Authentication. Identificador, nome exibido e e-mail são armazenados apenas para identificar o responsável e autorizar o acesso.',
          },
          {
            heading: '2. Registros operacionais e clínicos',
            body: 'Dados de pacientes, prontuários, agendamentos, profissionais, consultórios, faturas e despesas são armazenados em PostgreSQL vinculados exclusivamente ao estabelecimento autenticado.',
          },
          {
            heading: '3. Uso do assistente de IA',
            body: 'Ao consultar o assistente de IA, o servidor utiliza o contexto necessário do estabelecimento para gerar a resposta sem expor chaves privadas no navegador.',
          },
          {
            heading: '4. Proteção e confidencialidade',
            body: 'Todas as requisições validam o token no servidor em conexões criptografadas. Nenhuma informação clínica é vendida ou usada para publicidade.',
          },
        ],
      },
      terms: {
        title: 'Termos e condições — CLINIC CONTROL AI',
        updatedLabel: 'Condições gerais de uso',
        intro:
          'Ao acessar e utilizar o CLINIC CONTROL AI, você concorda com as seguintes condições gerais da plataforma.',
        sections: [
          {
            heading: '1. Objeto do serviço',
            body: 'O CLINIC CONTROL AI oferece ferramentas digitais para agenda, sala de espera, cadastro de pacientes, prontuários, consultórios, profissionais e gestão financeira.',
          },
          {
            heading: '2. Plano comercial',
            body: 'O Plano Profissional tem o valor de USD 49 mensais por estabelecimento e contempla os módulos operacionais disponíveis na plataforma.',
          },
          {
            heading: '3. Responsabilidade pelos dados',
            body: 'Cada instituição é responsável pela exatidão e uso adequado das informações inseridas e pela guarda de sua conta de acesso.',
          },
          {
            heading: '4. Disponibilidade e suporte comercial',
            body: 'A plataforma opera em navegadores modernos para computador, tablet e celular. Dúvidas comerciais podem ser enviadas pelo formulário de contato.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Inteligência que simplifica a gestão do seu centro de saúde.',
      languagesLabel: 'Disponível em Español, English, Français, Português, Italiano e Deutsch.',
      navigationHeading: 'Plataforma',
      contactHeading: 'Comercial',
      legalHeading: 'Legal',
      contactButton: 'Contato comercial',
      privacyLink: 'Política de privacidade',
      termsLink: 'Termos e condições',
      rights: 'CLINIC CONTROL AI · Gestão sanitária integral.',
    },
  },
  it: {
    nav: {
      solutions: 'Soluzioni',
      preview: 'Piattaforma',
      specialties: 'Specialità',
      pricing: 'Prezzi',
      security: 'Sicurezza',
      faq: 'FAQ',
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
      commercialCta: 'Contatta il team commerciale',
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
      kicker: 'Interfaccia del sistema',
      title: 'Esplora i moduli di CLINIC CONTROL AI',
      subtitle:
        'Anteprima illustrativa degli strumenti realmente presenti nell’applicazione dopo l’accesso.',
      disclaimer:
        'Esempio illustrativo dimostrativo: etichette, barre e righe mostrano la struttura reale del software e non rappresentano dati di clienti reali.',
      exampleBadgeText: 'Esempio illustrativo di interfaccia',
      tabs: {
        dashboard: 'Pannello principale',
        schedule: 'Agenda e attesa',
        patients: 'Cartelle cliniche',
        finance: 'Finanza',
        ai: 'Assistente IA',
      },
      dashboardPreview: {
        sidebarLabel: 'Navigazione integrata',
        headerTitle: 'Pannello principale del centro (esempio illustrativo)',
        kpis: [
          { label: 'Pazienti registrati', sample: 'Archivio centrale', note: 'Esempio schede e anamnesi' },
          { label: 'Appuntamenti di oggi', sample: 'Agenda attiva', note: 'Esempio per medico e orario' },
          { label: 'Sala d’attesa', sample: 'Stato in tempo reale', note: 'Esempio accettazione e visita' },
          { label: 'Occupazione ambulatori', sample: 'Controllo sale', note: 'Esempio zero sovrapposizioni' },
        ],
        chartTitle: 'Andamento economico mensile — grafico illustrativo di esempio',
        chartExampleNote: 'Esempio visivo di riferimento (entrate vs. uscite)',
        chartMonths: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu'],
        revenueLabel: 'Entrate (esempio)',
        expensesLabel: 'Uscite (esempio)',
        queueTitle: 'Coda in sala d’attesa (esempio)',
        queueItems: [
          { time: '09:30', patient: 'Paziente esempio A', doctor: 'Medicina Generale', status: 'In attesa' },
          { time: '10:00', patient: 'Paziente esempio B', doctor: 'Cardiologia', status: 'In visita' },
          { time: '10:30', patient: 'Paziente esempio C', doctor: 'Fisioterapia', status: 'Programmato' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Agenda giornaliera e assegnazione ambulatori (esempio illustrativo)',
        columns: ['Orario', 'Specialità', 'Ambulatorio', 'Stato'],
        rows: [
          ['09:00', 'Medicina Interna', 'Ambulatorio 1', 'Completato'],
          ['09:30', 'Odontoiatria', 'Ambulatorio 2', 'In visita'],
          ['10:15', 'Fisioterapia', 'Box Riabilitaz. A', 'In attesa'],
          ['11:00', 'Psicologia', 'Ambulatorio 3', 'Programmato'],
        ],
        roomsTitle: 'Stato ambulatori (esempio)',
        rooms: [
          { name: 'Ambulatorio 1', status: 'Disponibile' },
          { name: 'Ambulatorio 2', status: 'Occupato' },
          { name: 'Box Riabilitaz. A', status: 'Disponibile' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Scheda paziente e cartella clinica digitale (esempio illustrativo)',
        patientName: 'Cartella di esempio',
        recordMeta: 'Documento · Assicurazione · Allergie · Note cliniche',
        fields: [
          { label: 'Dati personali', value: 'Documento, data di nascita, telefono ed e-mail' },
          { label: 'Copertura', value: 'Assicurazione sanitaria o prestazione privata' },
          { label: 'Avvisi clinici', value: 'Evidenza immediata di allergie e precedenti' },
        ],
        notesTitle: 'Note di evoluzione clinica (esempio)',
        notesBody:
          'Storico cronologico collegato alle visite precedenti, al medico curante e alla fatturazione.',
      },
      financePreview: {
        headerTitle: 'Controllo finanziario, fatture e spese (esempio illustrativo)',
        summary: [
          { label: 'Entrate incassate', value: 'Monitoraggio per periodo' },
          { label: 'Crediti da incassare', value: 'In sospeso e scaduti' },
          { label: 'Spese operative', value: 'Forniture, personale, utenze' },
        ],
        invoicesTitle: 'Movimenti di esempio',
        invoices: [
          { concept: 'Visita specialistica', status: 'Pagata', amount: 'Valuta configurata' },
          { concept: 'Seduta di riabilitazione', status: 'In sospeso', amount: 'Valuta configurata' },
          { concept: 'Esame diagnostico', status: 'Pagata', amount: 'Valuta configurata' },
        ],
      },
      aiPreview: {
        headerTitle: 'Assistente IA connesso ai dati reali (esempio illustrativo)',
        promptLabel: 'Richiesta di esempio',
        samplePrompt: 'Riassumi l’occupazione degli ambulatori oggi e le fatture da incassare.',
        responseLabel: 'Risposta strutturata di esempio',
        sampleResponse:
          'L’assistente legge agenda, disponibilità dei professionisti, sale e fatturazione per rispondere nella lingua attiva.',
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
    pricing: {
      kicker: 'Abbonamento chiaro e trasparente',
      title: 'Un piano completo per tutto il tuo centro sanitario',
      subtitle:
        'Accedi a tutti gli strumenti clinici, operativi, finanziari e di intelligenza artificiale in un unico abbonamento mensile.',
      planName: 'Piano Professionale',
      planSummary:
        'Progettato per studi medici, piccole e medie cliniche, centri odontoiatrici, riabilitazione, diagnostica e specialisti.',
      priceValue: 'USD 49',
      priceCurrency: 'USD',
      pricePeriod: 'al mese',
      includedTitle: 'Servizi inclusi nel Piano Professionale',
      includedFeatures: [
        'Agenda medica intelligente con filtri per data e stati degli appuntamenti',
        'Sala d’attesa digitale che coordina reception e professionisti',
        'Gestione completa dei pazienti e cartelle cliniche digitali con allergie',
        'Amministrazione dei professionisti, specialità e controllo degli ambulatori',
        'Fatturazione, entrate, uscite operative e crediti da incassare',
        'Pannello di statistiche con grafici interattivi di andamento economico mensile',
        'Assistente di intelligenza artificiale collegato ai dati della struttura',
        'Supporto completo in 6 lingue (ES, EN, FR, PT, IT, DE) e multivaluta',
      ],
      primaryCta: 'Accedi con Google',
      commercialCta: 'Contatta il team commerciale',
      billingNote: 'Abbonamento mensile per struttura. Nessun costo nascosto per modulo.',
    },
    security: {
      kicker: 'Protezione dei dati sanitari',
      title: 'Sicurezza e privacy integrate nell’architettura del sistema',
      subtitle:
        'La piattaforma adotta misure tecniche concrete per proteggere accesso, isolamento e conservazione dei dati di ogni struttura.',
      pillars: [
        {
          id: 'auth',
          title: 'Autenticazione verificata con Google',
          description:
            'L’accesso avviene tramite Google con Firebase Authentication e ogni token viene verificato lato server prima di elaborare qualsiasi richiesta.',
          detail: 'Validazione server-side del token su ogni richiesta',
        },
        {
          id: 'isolation',
          title: 'Isolamento logico per struttura',
          description:
            'Pazienti, appuntamenti, cartelle cliniche, medici, ambulatori e movimenti finanziari sono filtrati rigorosamente per struttura autenticata.',
          detail: 'Separazione rigorosa dei dati per centro',
        },
        {
          id: 'database',
          title: 'Persistenza PostgreSQL con query parametrizzate',
          description:
            'Le informazioni vengono salvate in modo persistente in PostgreSQL mediante query tipizzate e parametrizzate per prevenire SQL injection.',
          detail: 'Archiviazione relazionale strutturata',
        },
        {
          id: 'transport',
          title: 'Comunicazioni cifrate e protezione amministrativa',
          description:
            'Il traffico tra browser, server e database utilizza canali cifrati HTTPS/TLS con verifica crittografica per le operazioni amministrative.',
          detail: 'Trasporto cifrato e controllo accessi sul server',
        },
      ],
      honestyNote:
        'I punti precedenti descrivono esclusivamente le misure tecniche effettivamente implementate nell’applicazione.',
    },
    faq: {
      kicker: 'Domande frequenti',
      title: 'Risposte chiare sul funzionamento del servizio',
      subtitle:
        'Informazioni essenziali su sottoscrizione, dispositivi compatibili, lingue, valute, gestione del team e archiviazione.',
      items: [
        {
          id: 'hiring',
          topic: 'Sottoscrizione',
          question: 'Come si attiva il Piano Professionale da USD 49 al mese?',
          answer:
            'Il Piano Professionale costa USD 49 al mese per struttura e include tutte le funzionalità cliniche, gestionali, finanziarie e di IA descritte. Puoi contattare il team commerciale o accedere direttamente con Google.',
        },
        {
          id: 'devices',
          topic: 'Dispositivi compatibili',
          question: 'Su quali dispositivi è utilizzabile la piattaforma?',
          answer:
            'CLINIC CONTROL AI funziona tramite browser web moderni su computer desktop, notebook, tablet e smartphone, adattando automaticamente interfaccia e menu.',
        },
        {
          id: 'languages',
          topic: 'Lingue',
          question: 'Quali lingue sono supportate e cosa viene tradotto?',
          answer:
            'Sono disponibili Spagnolo, Inglese, Francese, Portoghese, Italiano e Tedesco. Cambiando lingua si traducono menu, moduli, moduli di inserimento, grafici, messaggi e assistente IA.',
        },
        {
          id: 'currencies',
          topic: 'Valute',
          question: 'Posso impostare dollari, euro o valuta locale?',
          answer:
            'Sì. Ogni struttura può scegliere USD, EUR o valute locali compatibili (ARS, MXN, BRL, COP, CLP, GBP, CHF) con formattazione numerica e valutaria automatica.',
        },
        {
          id: 'professionals',
          topic: 'Gestione professionisti',
          question: 'Come vengono gestiti professionisti e ambulatori?',
          answer:
            'Nel modulo Team e Ambulatori puoi registrare professionisti con specialità, albo, contatti, tariffe e disponibilità, oltre a monitorare l’occupazione delle stanze.',
        },
        {
          id: 'storage',
          topic: 'Archiviazione dati',
          question: 'Dove e come vengono conservati i dati del centro?',
          answer:
            'Impostazioni, pazienti, appuntamenti, cartelle cliniche, fatture e spese sono salvati in modo persistente su database relazionale PostgreSQL nel cloud associato all’account autenticato.',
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
        'Accedi con Google per configurare la tua struttura o contatta il nostro team commerciale.',
      closingCta: 'Accedi con Google',
    },
    contactModal: {
      title: 'Contatto commerciale — CLINIC CONTROL AI',
      subtitle:
        'Lascia i tuoi recapiti e quelli della struttura per ricevere supporto commerciale sul Piano Professionale (USD 49/mese).',
      nameLabel: 'Nome e cognome',
      namePlaceholder: 'Es. Dott.ssa Giulia Rossi',
      clinicLabel: 'Centro sanitario o studio',
      clinicPlaceholder: 'Es. Poliambulatorio San Marco',
      emailLabel: 'E-mail',
      emailPlaceholder: 'nome@centrosanitario.it',
      phoneLabel: 'Telefono (opzionale)',
      phonePlaceholder: '+39 02 5550 0000',
      messageLabel: 'Richiesta commerciale',
      messagePlaceholder: 'Descrivi il tuo centro e le tue esigenze operative.',
      submitLabel: 'Prepara richiesta commerciale',
      closeLabel: 'Chiudi',
      validationError: 'Inserisci nome, struttura e messaggio prima di continuare.',
      emailError: 'Inserisci un indirizzo e-mail valido.',
      successTitle: 'Richiesta commerciale pronta',
      successBody:
        'Il messaggio è pronto per essere inviato tramite il tuo client e-mail o copiato negli appunti.',
      openMailClient: 'Invia tramite e-mail',
      copySummary: 'Copia riepilogo',
      copiedLabel: 'Copiato',
      directEmailLabel: 'E-mail commerciale diretta:',
    },
    legal: {
      closeLabel: 'Chiudi',
      privacy: {
        title: 'Informativa sulla privacy — CLINIC CONTROL AI',
        updatedLabel: 'Informativa del servizio',
        intro:
          'Questa informativa descrive come CLINIC CONTROL AI tratta i dati inseriti dalle strutture e dai professionisti utenti.',
        sections: [
          {
            heading: '1. Dati di autenticazione',
            body: 'L’accesso utilizza Google tramite Firebase Authentication. Identificativo utente, nome visualizzato ed e-mail sono memorizzati esclusivamente per identificare il titolare e autorizzare l’accesso.',
          },
          {
            heading: '2. Dati operativi e clinici',
            body: 'Pazienti, cartelle cliniche, appuntamenti, medici, ambulatori, fatture e spese sono archiviati in PostgreSQL associati unicamente alla struttura autenticata.',
          },
          {
            heading: '3. Elaborazione assistente IA',
            body: 'Le richieste inviate all’assistente IA vengono elaborate sul server utilizzando il contesto operativo necessario senza esporre chiavi private nel browser.',
          },
          {
            heading: '4. Protezione e riservatezza',
            body: 'Ogni chiamata API verifica il token lato server su canali cifrati. Nessun dato clinico viene venduto o condiviso per scopi pubblicitari.',
          },
        ],
      },
      terms: {
        title: 'Termini e condizioni — CLINIC CONTROL AI',
        updatedLabel: 'Condizioni generali d’uso',
        intro:
          'Accedendo e utilizzando CLINIC CONTROL AI accetti le seguenti condizioni generali della piattaforma.',
        sections: [
          {
            heading: '1. Oggetto del servizio',
            body: 'CLINIC CONTROL AI offre strumenti digitali per agenda, sala d’attesa, anagrafica pazienti, cartelle cliniche, ambulatori, professionisti e fatturazione.',
          },
          {
            heading: '2. Piano commerciale',
            body: 'Il Piano Professionale ha un costo di USD 49 al mese per struttura e include tutti i moduli operativi disponibili.',
          },
          {
            heading: '3. Responsabilità sui dati',
            body: 'Ogni struttura è responsabile dell’esattezza e dell’uso appropriato dei dati registrati nonché della custodia delle credenziali.',
          },
          {
            heading: '4. Disponibilità e contatti',
            body: 'La piattaforma funziona su browser moderni per desktop, tablet e mobile. Le richieste commerciali possono essere inviate tramite l’apposito modulo.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Intelligenza che semplifica la gestione del tuo centro sanitario.',
      languagesLabel: 'Disponibile in Español, English, Français, Português, Italiano e Deutsch.',
      navigationHeading: 'Piattaforma',
      contactHeading: 'Commerciale',
      legalHeading: 'Note legali',
      contactButton: 'Contatto commerciale',
      privacyLink: 'Informativa sulla privacy',
      termsLink: 'Termini e condizioni',
      rights: 'CLINIC CONTROL AI · Gestione sanitaria integrata.',
    },
  },
  de: {
    nav: {
      solutions: 'Lösungen',
      preview: 'Plattform',
      specialties: 'Fachbereiche',
      pricing: 'Preise',
      security: 'Sicherheit',
      faq: 'FAQ',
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
      commercialCta: 'Vertrieb kontaktieren',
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
      kicker: 'Systemoberfläche',
      title: 'Module von CLINIC CONTROL AI im Überblick',
      subtitle:
        'Illustrative Vorschau der tatsächlichen Arbeitsbereiche, die nach der Anmeldung zur Verfügung stehen.',
      disclaimer:
        'Illustrative Demo-Darstellung: Bezeichnungen, Balken und Zeilen zeigen die reale Struktur des Systems und sind keine echten Kundendaten.',
      exampleBadgeText: 'Illustratives Oberflächenbeispiel',
      tabs: {
        dashboard: 'Hauptübersicht',
        schedule: 'Termine & Wartezimmer',
        patients: 'Patientenakten',
        finance: 'Finanzen',
        ai: 'KI-Assistent',
      },
      dashboardPreview: {
        sidebarLabel: 'Integrierte Navigation',
        headerTitle: 'Einrichtungs-Dashboard (illustratives Beispiel)',
        kpis: [
          { label: 'Registrierte Patienten', sample: 'Zentrale Akte', note: 'Beispiel Stammdaten & Historie' },
          { label: 'Heutige Termine', sample: 'Aktiver Plan', note: 'Beispiel nach Arzt & Uhrzeit' },
          { label: 'Wartezimmer', sample: 'Live-Status', note: 'Beispiel Empfang bis Behandlung' },
          { label: 'Raumauslastung', sample: 'Raumkontrolle', note: 'Beispiel ohne Überschneidung' },
        ],
        chartTitle: 'Monatliche Finanzentwicklung — illustratives Beispieldiagramm',
        chartExampleNote: 'Visuelles Beispiel (Einnahmen vs. Ausgaben)',
        chartMonths: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun'],
        revenueLabel: 'Einnahmen (Beispiel)',
        expensesLabel: 'Ausgaben (Beispiel)',
        queueTitle: 'Wartezimmer-Ablauf (Beispiel)',
        queueItems: [
          { time: '09:30', patient: 'Beispielpatient A', doctor: 'Allgemeinmedizin', status: 'Wartend' },
          { time: '10:00', patient: 'Beispielpatient B', doctor: 'Kardiologie', status: 'In Behandlung' },
          { time: '10:30', patient: 'Beispielpatient C', doctor: 'Physiotherapie', status: 'Geplant' },
        ],
      },
      schedulePreview: {
        headerTitle: 'Tagesplan und Raumzuweisung (illustratives Beispiel)',
        columns: ['Uhrzeit', 'Fachbereich', 'Raum', 'Status'],
        rows: [
          ['09:00', 'Innere Medizin', 'Raum 1', 'Abgeschlossen'],
          ['09:30', 'Zahnmedizin', 'Raum 2', 'In Behandlung'],
          ['10:15', 'Physiotherapie', 'Reha-Bereich A', 'Wartend'],
          ['11:00', 'Psychologie', 'Raum 3', 'Geplant'],
        ],
        roomsTitle: 'Raumstatus (Beispiel)',
        rooms: [
          { name: 'Raum 1', status: 'Verfügbar' },
          { name: 'Raum 2', status: 'Belegt' },
          { name: 'Reha-Bereich A', status: 'Verfügbar' },
        ],
      },
      patientsPreview: {
        headerTitle: 'Patientenstamm & digitale Patientenakte (illustratives Beispiel)',
        patientName: 'Beispielakte',
        recordMeta: 'Ausweis · Versicherung · Allergien · Verlaufsnotizen',
        fields: [
          { label: 'Stammdaten', value: 'Ausweisnummer, Geburtsdatum, Telefon & E-Mail' },
          { label: 'Versicherung', value: 'Krankenkasse oder Privatzahler' },
          { label: 'Klinische Hinweise', value: 'Klare Übersicht zu Allergien und Vorerkrankungen' },
        ],
        notesTitle: 'Klinische Verlaufsnotizen (Beispiel)',
        notesBody:
          'Chronologischer Verlauf direkt verknüpft mit Terminen, behandelnder Fachkraft und Rechnungen.',
      },
      financePreview: {
        headerTitle: 'Finanzkontrolle, Rechnungen & Ausgaben (illustratives Beispiel)',
        summary: [
          { label: 'Erhaltene Einnahmen', value: 'Zeitraumauswertung' },
          { label: 'Offene Forderungen', value: 'Ausstehend & überfällig' },
          { label: 'Betriebsausgaben', value: 'Material, Gehälter, Miete' },
        ],
        invoicesTitle: 'Beispielbuchungen',
        invoices: [
          { concept: 'Fachärztliche Konsultation', status: 'Bezahlt', amount: 'Gewählte Währung' },
          { concept: 'Reha-Einheit', status: 'Ausstehend', amount: 'Gewählte Währung' },
          { concept: 'Diagnostische Untersuchung', status: 'Bezahlt', amount: 'Gewählte Währung' },
        ],
      },
      aiPreview: {
        headerTitle: 'KI-Assistent mit Live-Einrichtungsdaten (illustratives Beispiel)',
        promptLabel: 'Beispielanfrage',
        samplePrompt: 'Fasse die heutige Raumbelegung und offene Rechnungen zusammen.',
        responseLabel: 'Strukturierte Beispielantwort',
        sampleResponse:
          'Der Assistent wertet Termine, Verfügbarkeiten, Räume und Rechnungsstatus aus und antwortet in der aktiven Sprache.',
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
    pricing: {
      kicker: 'Klare und transparente Konditionen',
      title: 'Ein vollständiger Tarif für Ihr gesamtes Gesundheitszentrum',
      subtitle:
        'Alle klinischen, administrativen, finanziellen und KI-gestützten Funktionen in einem einzigen monatlichen Tarif.',
      planName: 'Professioneller Tarif',
      planSummary:
        'Entwickelt für Arztpraxen, kleine und mittlere Kliniken, Zahn-, Reha- und Diagnostikzentren sowie Fachspezialisten.',
      priceValue: 'USD 49',
      priceCurrency: 'USD',
      pricePeriod: 'pro Monat',
      includedTitle: 'Enthaltene Leistungen im Professionellen Tarif',
      includedFeatures: [
        'Intelligente medizinische Terminplanung mit Datumsfiltern und Statusverfolgung',
        'Digitales Wartezimmer zur Abstimmung zwischen Empfang und Team',
        'Umfassendes Patientenmanagement & digitale Akten mit Allergien und Historie',
        'Verwaltung von Fachkräften, Fachbereichen und Behandlungsräumen',
        'Abrechnung, Einnahmen, Betriebsausgaben und offene Forderungen',
        'Leitungs-Dashboard mit interaktiven Monatsdiagrammen zu Einnahmen & Ausgaben',
        'Integrierter KI-Assistent auf Basis der realen Einrichtungsdaten',
        'Vollständige Unterstützung für 6 Sprachen (ES, EN, FR, PT, IT, DE) & Mehrwährung',
      ],
      primaryCta: 'Mit Google anmelden',
      commercialCta: 'Vertrieb kontaktieren',
      billingNote: 'Monatlicher Tarif je Einrichtung. Keine versteckten Modulgebühren.',
    },
    security: {
      kicker: 'Schutz von Gesundheitsdaten',
      title: 'Sicherheit und Datenschutz in der Systemarchitektur verankert',
      subtitle:
        'Die Plattform setzt konkrete technische Schutzmaßnahmen ein, um Zugriff, Datentrennung und Speicherung jeder Einrichtung abzusichern.',
      pillars: [
        {
          id: 'auth',
          title: 'Verifizierte Google-Authentifizierung',
          description:
            'Die Anmeldung erfolgt über Google mit Firebase Authentication; kryptografische Tokens werden vor jeder Aktion serverseitig geprüft.',
          detail: 'Serverseitige Token-Prüfung bei jeder Anfrage',
        },
        {
          id: 'isolation',
          title: 'Logische Trennung je Einrichtung',
          description:
            'Patienten, Termine, Akten, Fachkräfte, Räume und Finanzdaten werden strikt gefiltert nach der authentifizierten Einrichtung verarbeitet.',
          detail: 'Strikte Datentrennung pro Einrichtung',
        },
        {
          id: 'database',
          title: 'PostgreSQL-Speicherung mit parametrisierten Abfragen',
          description:
            'Alle Daten werden persistent in einer relationalen PostgreSQL-Datenbank mit typisierten, parametrisierten Abfragen gespeichert.',
          detail: 'Strukturierte relationale Speicherung',
        },
        {
          id: 'transport',
          title: 'Verschlüsselte Übertragung & administrativer Schutz',
          description:
            'Verbindungen zwischen Browser, Server und Datenbank laufen über verschlüsselte HTTPS/TLS-Kanäle mit kryptografischer Admin-Prüfung.',
          detail: 'Verschlüsselter Datenverkehr & serverseitige Zugriffskontrolle',
        },
      ],
      honestyNote:
        'Die oben genannten Punkte beschreiben ausschließlich die tatsächlich in der Anwendung umgesetzten technischen Maßnahmen.',
    },
    faq: {
      kicker: 'Häufig gestellte Fragen',
      title: 'Klare Antworten zur Nutzung des Dienstes',
      subtitle:
        'Alle wichtigen Informationen zu Buchung, kompatiblen Geräten, Sprachen, Währungen, Teamverwaltung und Datenspeicherung.',
      items: [
        {
          id: 'hiring',
          topic: 'Vertrag & Buchung',
          question: 'Wie wird der Professionelle Tarif für USD 49 pro Monat gebucht?',
          answer:
            'Der Professionelle Tarif kostet USD 49 pro Monat je Einrichtung und umfasst alle beschriebenen klinischen, administrativen, finanziellen und KI-Module. Kontaktieren Sie unseren Vertrieb oder melden Sie sich direkt mit Google an.',
        },
        {
          id: 'devices',
          topic: 'Kompatible Geräte',
          question: 'Auf welchen Geräten funktioniert die Plattform?',
          answer:
            'CLINIC CONTROL AI läuft in modernen Webbrowsern auf Desktop-PCs, Laptops, Tablets und Smartphones und passt sich automatisch jeder Bildschirmgröße an.',
        },
        {
          id: 'languages',
          topic: 'Sprachen',
          question: 'Welche Sprachen werden unterstützt und was wird übersetzt?',
          answer:
            'Die Anwendung unterstützt Spanisch, Englisch, Französisch, Portugiesisch, Italienisch und Deutsch. Alle Menüs, Formulare, Tabellen, Diagramme und der KI-Assistent werden vollständig übersetzt.',
        },
        {
          id: 'currencies',
          topic: 'Währungen',
          question: 'Können USD, EUR oder lokale Währungen genutzt werden?',
          answer:
            'Ja. Jede Einrichtung kann USD, EUR oder unterstützte Landeswährungen (ARS, MXN, BRL, COP, CLP, GBP, CHF) inklusive passender Zahlen- und Datumsformate wählen.',
        },
        {
          id: 'professionals',
          topic: 'Fachkräfteverwaltung',
          question: 'Wie werden Fachkräfte und Räume verwaltet?',
          answer:
            'Im Bereich Team & Räume erfassen Sie Fachkräfte mit Fachrichtung, Lizenznummer, Kontakt, Honorar und Status und steuern die Raumbelegung direkt im Terminplan.',
        },
        {
          id: 'storage',
          topic: 'Datenspeicherung',
          question: 'Wo und wie werden die Daten gespeichert?',
          answer:
            'Einrichtungsdaten, Patienten, Termine, Akten und Finanzen werden dauerhaft in einer Cloud-PostgreSQL-Datenbank gespeichert, die Ihrem authentifizierten Konto zugeordnet ist.',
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
        'Melden Sie sich mit Google an oder wenden Sie sich für eine persönliche Beratung an unseren Vertrieb.',
      closingCta: 'Mit Google anmelden',
    },
    contactModal: {
      title: 'Vertriebskontakt — CLINIC CONTROL AI',
      subtitle:
        'Hinterlassen Sie Ihre Kontaktdaten für eine Beratung zum Professionellen Tarif (USD 49/Monat).',
      nameLabel: 'Vor- und Nachname',
      namePlaceholder: 'z. B. Dr. Anna Weber',
      clinicLabel: 'Gesundheitszentrum oder Praxis',
      clinicPlaceholder: 'z. B. Medizinisches Zentrum Nord',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'name@gesundheitszentrum.de',
      phoneLabel: 'Telefon (optional)',
      phonePlaceholder: '+49 30 5550 0000',
      messageLabel: 'Ihre Anfrage',
      messagePlaceholder: 'Beschreiben Sie kurz Ihre Einrichtung und Ihre Anforderungen.',
      submitLabel: 'Anfrage vorbereiten',
      closeLabel: 'Schließen',
      validationError: 'Bitte geben Sie Namen, Einrichtung und Anfrage ein.',
      emailError: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      successTitle: 'Vertriebsanfrage vorbereitet',
      successBody:
        'Ihre Nachricht steht zum Versand über Ihr E-Mail-Programm oder zum Kopieren bereit.',
      openMailClient: 'Per E-Mail senden',
      copySummary: 'Zusammenfassung kopieren',
      copiedLabel: 'Kopiert',
      directEmailLabel: 'Direkte Vertriebs-E-Mail:',
    },
    legal: {
      closeLabel: 'Schließen',
      privacy: {
        title: 'Datenschutzerklärung — CLINIC CONTROL AI',
        updatedLabel: 'Datenschutzhinweis zum Dienst',
        intro:
          'Diese Erklärung beschreibt, wie CLINIC CONTROL AI Daten von Einrichtungen und medizinischen Fachkräften verarbeitet.',
        sections: [
          {
            heading: '1. Authentifizierungsdaten',
            body: 'Die Anmeldung erfolgt über Google mit Firebase Authentication. Benutzer-ID, Anzeigename und E-Mail werden ausschließlich zur Identifizierung und Zugriffskontrolle gespeichert.',
          },
          {
            heading: '2. Betriebs- und Patientendaten',
            body: 'Patientendaten, Akten, Termine, Fachkräfte, Räume, Rechnungen und Ausgaben werden in PostgreSQL ausschließlich der jeweiligen Einrichtung zugeordnet gespeichert.',
          },
          {
            heading: '3. Verarbeitung durch den KI-Assistenten',
            body: 'Anfragen an den KI-Assistenten werden serverseitig mit dem erforderlichen Kontext verarbeitet, ohne private Schlüssel im Browser offenzulegen.',
          },
          {
            heading: '4. Schutz und Vertraulichkeit',
            body: 'Alle API-Aufrufe prüfen das Token serverseitig über verschlüsselte Kanäle. Es erfolgt kein Verkauf oder Werbeweitergabe klinischer Daten.',
          },
        ],
      },
      terms: {
        title: 'Allgemeine Nutzungsbedingungen — CLINIC CONTROL AI',
        updatedLabel: 'Nutzungsbedingungen',
        intro:
          'Mit der Anmeldung und Nutzung von CLINIC CONTROL AI akzeptieren Sie die folgenden allgemeinen Nutzungsbedingungen.',
        sections: [
          {
            heading: '1. Leistungsgegenstand',
            body: 'CLINIC CONTROL AI stellt digitale Werkzeuge für Terminplanung, Wartezimmer, Patientenverwaltung, Akten, Räume, Team und Abrechnung bereit.',
          },
          {
            heading: '2. Gewerblicher Tarif',
            body: 'Der Professionelle Tarif beträgt USD 49 pro Monat je Einrichtung und umfasst alle verfügbaren Betriebsmodule.',
          },
          {
            heading: '3. Verantwortung für Inhalte',
            body: 'Jede Einrichtung trägt die Verantwortung für Richtigkeit, zulässige Verarbeitung der eingetragenen Daten sowie den Schutz der Zugangsdaten.',
          },
          {
            heading: '4. Verfügbarkeit & Kontakt',
            body: 'Die Plattform funktioniert in modernen Desktop-, Tablet- und Smartphone-Browsern. Anfragen können über das Kontaktformular gesendet werden.',
          },
        ],
      },
    },
    footer: {
      tagline: 'Intelligenz, die das Management Ihres Gesundheitszentrums vereinfacht.',
      languagesLabel: 'Verfügbar in Español, English, Français, Português, Italiano und Deutsch.',
      navigationHeading: 'Plattform',
      contactHeading: 'Vertrieb',
      legalHeading: 'Rechtliches',
      contactButton: 'Vertrieb kontaktieren',
      privacyLink: 'Datenschutz',
      termsLink: 'AGB / Nutzungsbedingungen',
      rights: 'CLINIC CONTROL AI · Ganzheitliches Gesundheitsmanagement.',
    },
  },
};
