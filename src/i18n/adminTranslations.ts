import type { AppLanguage } from '../types/clinic.ts';

export interface AdminTranslationBlock {
  navLabel: string;
  title: string;
  subtitle: string;
  lockButton: string;
  claimTitle: string;
  claimSubtitle: string;
  claimPasscodeLabel: string;
  claimConfirmLabel: string;
  claimSubmit: string;
  claimMismatch: string;
  claimMinLength: string;
  unlockTitle: string;
  unlockSubtitle: string;
  passcodeLabel: string;
  unlockSubmit: string;
  invalidPasscode: string;
  kpiTesters: string;
  kpiActiveTrials: string;
  kpiExpiredOrRevoked: string;
  kpiTotalAccesses: string;
  policyTitle: string;
  policySubtitle: string;
  enforceLabel: string;
  trialDaysLabel: string;
  newPasscodeLabel: string;
  newPasscodeHint: string;
  envManagedHint: string;
  savePolicy: string;
  policySaved: string;
  tabUsers: string;
  tabHistory: string;
  searchPlaceholder: string;
  exportHistoryCsv: string;
  userCol: string;
  clinicCol: string;
  firstAccessCol: string;
  expiresCol: string;
  remainingCol: string;
  accessCountCol: string;
  statusCol: string;
  actionsCol: string;
  extend2Days: string;
  grantUnlimited: string;
  revokeAccess: string;
  unlimitedLabel: string;
  expiredLabel: string;
  statuses: {
    active: string;
    expired: string;
    exempt: string;
    revoked: string;
  };
  dateCol: string;
  actionCol: string;
  actions: {
    app_access: string;
    trial_started: string;
    admin_unlock: string;
    trial_extended: string;
    trial_revoked: string;
    trial_exempt: string;
  };
  emptyHistory: string;
  emptyUsers: string;
  trialBannerPrefix: string;
  trialExpiredTitle: string;
  trialExpiredSubtitle: string;
  trialStartedLabel: string;
  trialExpiredLabel: string;
  trialGoToAdmin: string;
  daysUnit: string;
  hoursUnit: string;
  minutesUnit: string;
}

export const ADMIN_TRANSLATIONS: Record<AppLanguage, AdminTranslationBlock> = {
  es: {
    navLabel: 'Administración',
    title: 'Administración y Control de Pruebas',
    subtitle: 'Historial de accesos con fecha y control de habilitación por 2 días para evaluadores',
    lockButton: 'Bloquear panel',
    claimTitle: 'Configurar clave inicial de Administración',
    claimSubtitle:
      'Define la clave de acceso privada para habilitar el historial de accesos y el control de prueba de 2 días.',
    claimPasscodeLabel: 'Clave de acceso',
    claimConfirmLabel: 'Confirmar clave',
    claimSubmit: 'Guardar clave e ingresar',
    claimMismatch: 'Las claves no coinciden.',
    claimMinLength: 'La clave debe tener al menos 4 caracteres.',
    unlockTitle: 'Acceso restringido — Administración',
    unlockSubtitle: 'Ingresa la clave de acceso para consultar el historial y gestionar las pruebas de 2 días.',
    passcodeLabel: 'Clave de acceso',
    unlockSubmit: 'Desbloquear Administración',
    invalidPasscode: 'Clave de acceso incorrecta.',
    kpiTesters: 'Usuarios registrados',
    kpiActiveTrials: 'Pruebas de 2 días activas',
    kpiExpiredOrRevoked: 'Vencidos o bloqueados',
    kpiTotalAccesses: 'Accesos totales registrados',
    policyTitle: 'Regla global de prueba (2 días)',
    policySubtitle: 'Controla el límite automático de días para quienes prueban la aplicación',
    enforceLabel: 'Activar límite automático de días de prueba',
    trialDaysLabel: 'Días de prueba inicial',
    newPasscodeLabel: 'Cambiar clave de acceso (opcional)',
    newPasscodeHint: 'Deja vacío para mantener la clave actual',
    envManagedHint: 'La clave está gestionada mediante variable de entorno del servidor.',
    savePolicy: 'Guardar política',
    policySaved: 'Política actualizada.',
    tabUsers: 'Control de prueba (2 días)',
    tabHistory: 'Historial de accesos',
    searchPlaceholder: 'Buscar por correo, nombre o clínica...',
    exportHistoryCsv: 'Exportar historial CSV',
    userCol: 'Usuario',
    clinicCol: 'Centro de salud',
    firstAccessCol: 'Primer acceso',
    expiresCol: 'Vence',
    remainingCol: 'Tiempo restante',
    accessCountCol: 'Ingresos',
    statusCol: 'Estado',
    actionsCol: 'Control',
    extend2Days: '+2 días',
    grantUnlimited: 'Ilimitado',
    revokeAccess: 'Bloquear',
    unlimitedLabel: 'Ilimitado',
    expiredLabel: 'Finalizado',
    statuses: {
      active: 'Prueba activa',
      expired: 'Vencido',
      exempt: 'Ilimitado',
      revoked: 'Bloqueado',
    },
    dateCol: 'Fecha y hora',
    actionCol: 'Evento',
    actions: {
      app_access: 'Ingreso a la aplicación',
      trial_started: 'Inicio de prueba (2 días)',
      admin_unlock: 'Acceso a Administración',
      trial_extended: 'Extensión de prueba (+2 días)',
      trial_revoked: 'Acceso bloqueado',
      trial_exempt: 'Acceso ilimitado otorgado',
    },
    emptyHistory: 'No hay accesos registrados aún.',
    emptyUsers: 'No hay usuarios evaluadores registrados.',
    trialBannerPrefix: 'Prueba de evaluación restante:',
    trialExpiredTitle: 'Tu período de prueba de 2 días ha finalizado',
    trialExpiredSubtitle:
      'El acceso operativo a la clínica expiró tras completar el período de evaluación. Contacta al administrador o ingresa al módulo de Administración para habilitar una extensión.',
    trialStartedLabel: 'Inicio de prueba',
    trialExpiredLabel: 'Fecha de vencimiento',
    trialGoToAdmin: 'Ingresar a Administración',
    daysUnit: 'd',
    hoursUnit: 'h',
    minutesUnit: 'min',
  },
  en: {
    navLabel: 'Administration',
    title: 'Administration & Trial Control',
    subtitle: 'Timestamped access history and 2-day evaluation access management',
    lockButton: 'Lock panel',
    claimTitle: 'Set initial Administration passcode',
    claimSubtitle:
      'Create the private access passcode to unlock tester access logs and 2-day trial controls.',
    claimPasscodeLabel: 'Access passcode',
    claimConfirmLabel: 'Confirm passcode',
    claimSubmit: 'Save passcode & enter',
    claimMismatch: 'Passcodes do not match.',
    claimMinLength: 'Passcode must be at least 4 characters.',
    unlockTitle: 'Restricted access — Administration',
    unlockSubtitle: 'Enter the access passcode to inspect access logs and manage 2-day trials.',
    passcodeLabel: 'Access passcode',
    unlockSubmit: 'Unlock Administration',
    invalidPasscode: 'Invalid access passcode.',
    kpiTesters: 'Registered testers',
    kpiActiveTrials: 'Active 2-day trials',
    kpiExpiredOrRevoked: 'Expired or blocked',
    kpiTotalAccesses: 'Total logged accesses',
    policyTitle: 'Global 2-day trial policy',
    policySubtitle: 'Configure automatic evaluation window enforcement for new testers',
    enforceLabel: 'Enforce automatic trial day limit',
    trialDaysLabel: 'Initial trial days',
    newPasscodeLabel: 'Rotate passcode (optional)',
    newPasscodeHint: 'Leave blank to keep current passcode',
    envManagedHint: 'Passcode is managed via server environment configuration.',
    savePolicy: 'Save policy',
    policySaved: 'Policy updated.',
    tabUsers: '2-Day Trial Control',
    tabHistory: 'Access History',
    searchPlaceholder: 'Search by email, name, or clinic...',
    exportHistoryCsv: 'Export history CSV',
    userCol: 'User',
    clinicCol: 'Facility',
    firstAccessCol: 'First access',
    expiresCol: 'Expires',
    remainingCol: 'Remaining',
    accessCountCol: 'Visits',
    statusCol: 'Status',
    actionsCol: 'Control',
    extend2Days: '+2 days',
    grantUnlimited: 'Unlimited',
    revokeAccess: 'Block',
    unlimitedLabel: 'Unlimited',
    expiredLabel: 'Expired',
    statuses: {
      active: 'Active trial',
      expired: 'Expired',
      exempt: 'Unlimited',
      revoked: 'Blocked',
    },
    dateCol: 'Date & time',
    actionCol: 'Event',
    actions: {
      app_access: 'Application sign-in',
      trial_started: '2-day trial started',
      admin_unlock: 'Administration unlocked',
      trial_extended: 'Trial extended (+2 days)',
      trial_revoked: 'Access blocked',
      trial_exempt: 'Unlimited access granted',
    },
    emptyHistory: 'No access events recorded yet.',
    emptyUsers: 'No testers registered yet.',
    trialBannerPrefix: 'Evaluation trial remaining:',
    trialExpiredTitle: 'Your 2-day evaluation trial has ended',
    trialExpiredSubtitle:
      'Clinic workspace access has expired after the 2-day trial window. Contact your administrator or open Administration to extend access.',
    trialStartedLabel: 'Trial started',
    trialExpiredLabel: 'Expiration date',
    trialGoToAdmin: 'Open Administration',
    daysUnit: 'd',
    hoursUnit: 'h',
    minutesUnit: 'm',
  },
  fr: {
    navLabel: 'Administration',
    title: 'Administration & Contrôle d’Essai',
    subtitle: 'Historique horodaté des accès et gestion des essais de 2 jours',
    lockButton: 'Verrouiller',
    claimTitle: 'Définir la clé initiale d’Administration',
    claimSubtitle:
      'Définissez la clé privée pour activer l’historique des accès et le contrôle d’essai de 2 jours.',
    claimPasscodeLabel: 'Clé d’accès',
    claimConfirmLabel: 'Confirmer la clé',
    claimSubmit: 'Enregistrer et entrer',
    claimMismatch: 'Les clés ne correspondent pas.',
    claimMinLength: 'La clé doit contenir au moins 4 caractères.',
    unlockTitle: 'Accès restreint — Administration',
    unlockSubtitle: 'Saisissez la clé d’accès pour consulter l’historique et gérer les essais de 2 jours.',
    passcodeLabel: 'Clé d’accès',
    unlockSubmit: 'Déverrouiller',
    invalidPasscode: 'Clé d’accès incorrecte.',
    kpiTesters: 'Utilisateurs inscrits',
    kpiActiveTrials: 'Essais 2 jours actifs',
    kpiExpiredOrRevoked: 'Expirés ou bloqués',
    kpiTotalAccesses: 'Accès enregistrés',
    policyTitle: 'Politique globale d’essai (2 jours)',
    policySubtitle: 'Contrôle automatique de la durée d’évaluation pour les testeurs',
    enforceLabel: 'Appliquer la limite automatique des jours d’essai',
    trialDaysLabel: 'Jours d’essai initiaux',
    newPasscodeLabel: 'Modifier la clé (optionnel)',
    newPasscodeHint: 'Laisser vide pour conserver la clé actuelle',
    envManagedHint: 'La clé est gérée par variable d’environnement serveur.',
    savePolicy: 'Enregistrer',
    policySaved: 'Politique mise à jour.',
    tabUsers: 'Contrôle d’essai (2 jours)',
    tabHistory: 'Historique des accès',
    searchPlaceholder: 'Rechercher par e-mail, nom ou clinique...',
    exportHistoryCsv: 'Exporter CSV',
    userCol: 'Utilisateur',
    clinicCol: 'Établissement',
    firstAccessCol: 'Premier accès',
    expiresCol: 'Expiration',
    remainingCol: 'Temps restant',
    accessCountCol: 'Visites',
    statusCol: 'Statut',
    actionsCol: 'Contrôle',
    extend2Days: '+2 jours',
    grantUnlimited: 'Illimité',
    revokeAccess: 'Bloquer',
    unlimitedLabel: 'Illimité',
    expiredLabel: 'Expiré',
    statuses: {
      active: 'Essai actif',
      expired: 'Expiré',
      exempt: 'Illimité',
      revoked: 'Bloqué',
    },
    dateCol: 'Date et heure',
    actionCol: 'Événement',
    actions: {
      app_access: 'Connexion à l’application',
      trial_started: 'Début d’essai (2 jours)',
      admin_unlock: 'Accès Administration',
      trial_extended: 'Essai prolongé (+2 jours)',
      trial_revoked: 'Accès bloqué',
      trial_exempt: 'Accès illimité accordé',
    },
    emptyHistory: 'Aucun accès enregistré.',
    emptyUsers: 'Aucun utilisateur enregistré.',
    trialBannerPrefix: 'Essai restant :',
    trialExpiredTitle: 'Votre période d’essai de 2 jours est terminée',
    trialExpiredSubtitle:
      'L’accès à la clinique a expiré après les 2 jours d’évaluation. Ouvrez Administration pour prolonger l’accès.',
    trialStartedLabel: 'Début de l’essai',
    trialExpiredLabel: 'Date d’expiration',
    trialGoToAdmin: 'Ouvrir Administration',
    daysUnit: 'j',
    hoursUnit: 'h',
    minutesUnit: 'min',
  },
  pt: {
    navLabel: 'Administração',
    title: 'Administração e Controle de Teste',
    subtitle: 'Histórico de acessos com data e controle de avaliação por 2 dias',
    lockButton: 'Bloquear painel',
    claimTitle: 'Configurar chave inicial de Administração',
    claimSubtitle:
      'Defina a chave privada para gerenciar o histórico de acessos e o controle de teste de 2 dias.',
    claimPasscodeLabel: 'Chave de acesso',
    claimConfirmLabel: 'Confirmar chave',
    claimSubmit: 'Salvar chave e entrar',
    claimMismatch: 'As chaves não coincidem.',
    claimMinLength: 'A chave deve ter pelo menos 4 caracteres.',
    unlockTitle: 'Acesso restrito — Administração',
    unlockSubtitle: 'Informe a chave de acesso para ver o histórico e gerenciar testes de 2 dias.',
    passcodeLabel: 'Chave de acesso',
    unlockSubmit: 'Desbloquear',
    invalidPasscode: 'Chave de acesso inválida.',
    kpiTesters: 'Usuários registrados',
    kpiActiveTrials: 'Testes de 2 dias ativos',
    kpiExpiredOrRevoked: 'Expirados ou bloqueados',
    kpiTotalAccesses: 'Acessos totais',
    policyTitle: 'Regra global de teste (2 dias)',
    policySubtitle: 'Gerencia a restrição automática de avaliação para novos usuários',
    enforceLabel: 'Ativar limite automático de dias de teste',
    trialDaysLabel: 'Dias de teste inicial',
    newPasscodeLabel: 'Alterar chave (opcional)',
    newPasscodeHint: 'Deixe em branco para manter a chave atual',
    envManagedHint: 'Chave gerenciada por variável de ambiente do servidor.',
    savePolicy: 'Salvar política',
    policySaved: 'Política atualizada.',
    tabUsers: 'Controle de teste (2 dias)',
    tabHistory: 'Histórico de acessos',
    searchPlaceholder: 'Buscar por e-mail, nome ou clínica...',
    exportHistoryCsv: 'Exportar histórico CSV',
    userCol: 'Usuário',
    clinicCol: 'Estabelecimento',
    firstAccessCol: 'Primeiro acesso',
    expiresCol: 'Expira em',
    remainingCol: 'Tempo restante',
    accessCountCol: 'Acessos',
    statusCol: 'Status',
    actionsCol: 'Controle',
    extend2Days: '+2 dias',
    grantUnlimited: 'Ilimitado',
    revokeAccess: 'Bloquear',
    unlimitedLabel: 'Ilimitado',
    expiredLabel: 'Expirado',
    statuses: {
      active: 'Teste ativo',
      expired: 'Expirado',
      exempt: 'Ilimitado',
      revoked: 'Bloqueado',
    },
    dateCol: 'Data e hora',
    actionCol: 'Evento',
    actions: {
      app_access: 'Acesso ao aplicativo',
      trial_started: 'Início do teste (2 dias)',
      admin_unlock: 'Acesso à Administração',
      trial_extended: 'Teste estendido (+2 dias)',
      trial_revoked: 'Acesso bloqueado',
      trial_exempt: 'Acesso ilimitado concedido',
    },
    emptyHistory: 'Nenhum acesso registrado.',
    emptyUsers: 'Nenhum usuário registrado.',
    trialBannerPrefix: 'Período de teste restante:',
    trialExpiredTitle: 'Seu período de teste de 2 dias terminou',
    trialExpiredSubtitle:
      'O acesso operacional expirou após o período de avaliação de 2 dias. Acesse Administração para liberar uma extensão.',
    trialStartedLabel: 'Início do teste',
    trialExpiredLabel: 'Data de expiração',
    trialGoToAdmin: 'Abrir Administração',
    daysUnit: 'd',
    hoursUnit: 'h',
    minutesUnit: 'min',
  },
  it: {
    navLabel: 'Amministrazione',
    title: 'Amministrazione e Controllo Prova',
    subtitle: 'Cronologia accessi con data e gestione prova gratuita di 2 giorni',
    lockButton: 'Blocca pannello',
    claimTitle: 'Imposta chiave iniziale di Amministrazione',
    claimSubtitle:
      'Configura la chiave privata per accedere allo storico accessi e al controllo prova di 2 giorni.',
    claimPasscodeLabel: 'Chiave di accesso',
    claimConfirmLabel: 'Conferma chiave',
    claimSubmit: 'Salva ed entra',
    claimMismatch: 'Le chiavi non corrispondono.',
    claimMinLength: 'La chiave deve contenere almeno 4 caratteri.',
    unlockTitle: 'Accesso riservato — Amministrazione',
    unlockSubtitle: 'Inserisci la chiave di accesso per visualizzare lo storico e gestire le prove di 2 giorni.',
    passcodeLabel: 'Chiave di accesso',
    unlockSubmit: 'Sblocca',
    invalidPasscode: 'Chiave di accesso non valida.',
    kpiTesters: 'Utenti registrati',
    kpiActiveTrials: 'Prove 2 giorni attive',
    kpiExpiredOrRevoked: 'Scaduti o bloccati',
    kpiTotalAccesses: 'Accessi totali registrati',
    policyTitle: 'Regola globale di prova (2 giorni)',
    policySubtitle: 'Controlla il limite automatico dei giorni di valutazione',
    enforceLabel: 'Attiva limite automatico giorni di prova',
    trialDaysLabel: 'Giorni di prova iniziali',
    newPasscodeLabel: 'Cambia chiave (opzionale)',
    newPasscodeHint: 'Lascia vuoto per mantenere la chiave attuale',
    envManagedHint: 'Chiave gestita tramite variabile d’ambiente del server.',
    savePolicy: 'Salva regola',
    policySaved: 'Regola aggiornata.',
    tabUsers: 'Controllo prova (2 giorni)',
    tabHistory: 'Storico accessi',
    searchPlaceholder: 'Cerca per email, nome o clinica...',
    exportHistoryCsv: 'Esporta storico CSV',
    userCol: 'Utente',
    clinicCol: 'Struttura',
    firstAccessCol: 'Primo accesso',
    expiresCol: 'Scadenza',
    remainingCol: 'Tempo residuo',
    accessCountCol: 'Accessi',
    statusCol: 'Stato',
    actionsCol: 'Controllo',
    extend2Days: '+2 giorni',
    grantUnlimited: 'Illimitato',
    revokeAccess: 'Blocca',
    unlimitedLabel: 'Illimitato',
    expiredLabel: 'Scaduto',
    statuses: {
      active: 'Prova attiva',
      expired: 'Scaduto',
      exempt: 'Illimitato',
      revoked: 'Bloccato',
    },
    dateCol: 'Data e ora',
    actionCol: 'Evento',
    actions: {
      app_access: 'Accesso all’app',
      trial_started: 'Avvio prova (2 giorni)',
      admin_unlock: 'Accesso Amministrazione',
      trial_extended: 'Prova estesa (+2 giorni)',
      trial_revoked: 'Accesso bloccato',
      trial_exempt: 'Accesso illimitato concesso',
    },
    emptyHistory: 'Nessun accesso registrato.',
    emptyUsers: 'Nessun utente registrato.',
    trialBannerPrefix: 'Periodo di prova residuo:',
    trialExpiredTitle: 'Il periodo di prova di 2 giorni è terminato',
    trialExpiredSubtitle:
      'L’accesso alla clinica è scaduto al termine dei 2 giorni di valutazione. Apri Amministrazione per estendere l’accesso.',
    trialStartedLabel: 'Inizio prova',
    trialExpiredLabel: 'Data di scadenza',
    trialGoToAdmin: 'Apri Amministrazione',
    daysUnit: 'g',
    hoursUnit: 'h',
    minutesUnit: 'min',
  },
  de: {
    navLabel: 'Administration',
    title: 'Administration & Testzeitraum',
    subtitle: 'Zugriffsverlauf mit Datum und 2-Tage-Testkontrolle für Evaluatoren',
    lockButton: 'Sperren',
    claimTitle: 'Initialen Administrationsschlüssel festlegen',
    claimSubtitle:
      'Legen Sie den privaten Zugangsschlüssel für Zugriffsprotokolle und die 2-Tage-Testkontrolle fest.',
    claimPasscodeLabel: 'Zugangsschlüssel',
    claimConfirmLabel: 'Schlüssel bestätigen',
    claimSubmit: 'Speichern & öffnen',
    claimMismatch: 'Die Schlüssel stimmen nicht überein.',
    claimMinLength: 'Der Schlüssel muss mindestens 4 Zeichen lang sein.',
    unlockTitle: 'Eingeschränkter Bereich — Administration',
    unlockSubtitle: 'Geben Sie den Zugangsschlüssel ein, um Protokolle und 2-Tage-Tests zu verwalten.',
    passcodeLabel: 'Zugangsschlüssel',
    unlockSubmit: 'Entsperren',
    invalidPasscode: 'Ungültiger Zugangsschlüssel.',
    kpiTesters: 'Registrierte Tester',
    kpiActiveTrials: 'Aktive 2-Tage-Tests',
    kpiExpiredOrRevoked: 'Abgelaufen / gesperrt',
    kpiTotalAccesses: 'Erfasste Zugriffe',
    policyTitle: 'Globale Testzeitraum-Regel (2 Tage)',
    policySubtitle: 'Automatische Begrenzung der Testdauer für neue Benutzer',
    enforceLabel: 'Automatisches Testlimit aktivieren',
    trialDaysLabel: 'Anfängliche Testtage',
    newPasscodeLabel: 'Schlüssel ändern (optional)',
    newPasscodeHint: 'Leer lassen, um den aktuellen Schlüssel beizubehalten',
    envManagedHint: 'Der Schlüssel wird über eine Server-Umgebungsvariable verwaltet.',
    savePolicy: 'Regel speichern',
    policySaved: 'Regel gespeichert.',
    tabUsers: '2-Tage-Testkontrolle',
    tabHistory: 'Zugriffsverlauf',
    searchPlaceholder: 'Nach E-Mail, Name oder Klinik suchen...',
    exportHistoryCsv: 'Verlauf als CSV',
    userCol: 'Benutzer',
    clinicCol: 'Einrichtung',
    firstAccessCol: 'Erstzugriff',
    expiresCol: 'Läuft ab',
    remainingCol: 'Restzeit',
    accessCountCol: 'Besuche',
    statusCol: 'Status',
    actionsCol: 'Steuerung',
    extend2Days: '+2 Tage',
    grantUnlimited: 'Unbegrenzt',
    revokeAccess: 'Sperren',
    unlimitedLabel: 'Unbegrenzt',
    expiredLabel: 'Abgelaufen',
    statuses: {
      active: 'Test aktiv',
      expired: 'Abgelaufen',
      exempt: 'Unbegrenzt',
      revoked: 'Gesperrt',
    },
    dateCol: 'Datum & Uhrzeit',
    actionCol: 'Ereignis',
    actions: {
      app_access: 'App-Zugriff',
      trial_started: '2-Tage-Test gestartet',
      admin_unlock: 'Administration entsperrt',
      trial_extended: 'Test verlängert (+2 Tage)',
      trial_revoked: 'Zugriff gesperrt',
      trial_exempt: 'Unbegrenzter Zugriff gewährt',
    },
    emptyHistory: 'Noch keine Zugriffe protokolliert.',
    emptyUsers: 'Noch keine Tester registriert.',
    trialBannerPrefix: 'Verbleibende Testzeit:',
    trialExpiredTitle: 'Ihr 2-tägiger Testzeitraum ist abgelaufen',
    trialExpiredSubtitle:
      'Der Zugriff auf die Klinik ist nach Ablauf der 2-tägigen Testphase beendet. Öffnen Sie die Administration, um den Zugang zu verlängern.',
    trialStartedLabel: 'Testbeginn',
    trialExpiredLabel: 'Ablaufdatum',
    trialGoToAdmin: 'Administration öffnen',
    daysUnit: 'T',
    hoursUnit: 'Std',
    minutesUnit: 'Min',
  },
};
