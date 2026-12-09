import { useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  BriefcaseMedical,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock3,
  Copy,
  CreditCard,
  Database,
  DoorOpen,
  FileHeart,
  Globe,
  HeartHandshake,
  Languages,
  LayoutDashboard,
  Lock,
  Mail,
  MessageSquare,
  Microscope,
  Moon,
  Send,
  Server,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import type { AppLanguage } from '../types/clinic.ts';
import { LANGUAGE_META, TRANSLATIONS } from '../i18n/translations.ts';
import {
  LANDING_TRANSLATIONS,
  type LandingLegalDocument,
} from '../i18n/landingTranslations.ts';
import { BrandLogo } from './BrandLogo.tsx';
import { signInWithGoogle } from '../lib/firebase.ts';

interface AuthGateProps {
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

type PreviewTab = 'dashboard' | 'schedule' | 'patients' | 'finance' | 'ai';
type LegalDocType = 'privacy' | 'terms' | null;

const COMMERCIAL_EMAIL = 'contacto@cliniccontrol.ai';
const HERO_IMAGE = '/src/assets/images/landing_hero_medical_team_1796849899942.jpg';
const BENEFITS_IMAGE = '/src/assets/images/benefits_patient_consultation_1796849899579.jpg';

const SPECIALTY_PHOTOS: Record<string, string> = {
  'small-clinics': '/src/assets/images/clinic_interior_banner_1796847450011.jpg',
  dental: '/src/assets/images/specialty_dental_clinic_1796849899894.jpg',
  rehab: '/src/assets/images/specialty_rehab_kinesiology_1796849898852.jpg',
  diagnostics: '/src/assets/images/specialty_diagnostics_imaging_1796849900601.jpg',
};

const SOLUTION_ICONS: Record<string, typeof CalendarClock> = {
  schedule: CalendarClock,
  patients: Users,
  records: FileHeart,
  'waiting-room': Clock3,
  professionals: Stethoscope,
  rooms: DoorOpen,
  finance: CreditCard,
  analytics: BarChart3,
  ai: Sparkles,
  multilingual: Languages,
};

const SPECIALTY_ICONS: Record<string, typeof Building2> = {
  'small-clinics': Building2,
  dental: Smile,
  rehab: Activity,
  diagnostics: Microscope,
  'private-practice': BriefcaseMedical,
  multidisciplinary: HeartHandshake,
  psychology: Brain,
  ambulatory: ClipboardList,
  independent: UserCheck,
};

const SECURITY_ICONS: Record<string, typeof ShieldCheck> = {
  auth: ShieldCheck,
  isolation: Server,
  database: Database,
  transport: Lock,
};

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.3 0-5.9-2.7-5.9-6s2.6-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z"
      />
      <path
        fill="#4285F4"
        d="M21.1 12.3c0-.6-.1-1.1-.2-1.6H12v3.9h5.4c-.3 1.4-1.1 2.5-2.3 3.2l3.5 2.7c2.1-1.9 2.5-4.7 2.5-8.2z"
      />
      <path
        fill="#FBBC05"
        d="M6.1 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L2.6 7C1.9 8.5 1.5 10.2 1.5 12s.4 3.5 1.1 5l3.5-2.7z"
      />
      <path
        fill="#34A853"
        d="M12 21.5c2.6 0 4.8-.9 6.4-2.3l-3.5-2.7c-.9.6-2 .9-2.9.9-2.3 0-4.2-1.5-4.9-3.6l-3.5 2.7c1.6 3.1 4.8 5 8.4 5z"
      />
    </svg>
  );
}

const CHART_HEIGHTS = [
  { rev: 58, exp: 38 },
  { rev: 66, exp: 41 },
  { rev: 62, exp: 40 },
  { rev: 74, exp: 44 },
  { rev: 81, exp: 46 },
  { rev: 88, exp: 48 },
];

export function AuthGate({
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
}: AuthGateProps) {
  const t = TRANSLATIONS[language];
  const lt = LANDING_TRANSLATIONS[language];

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePreview, setActivePreview] = useState<PreviewTab>('dashboard');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [openFaqId, setOpenFaqId] = useState<string>(lt.faq.items[0]?.id ?? 'hiring');

  // Commercial contact modal state
  const [contactOpen, setContactOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactClinic, setContactClinic] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Legal document modal state
  const [legalModal, setLegalModal] = useState<LegalDocType>(null);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error('Sign in failed:', err);
      setError(t.auth.authError);
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openContactModal = () => {
    setContactError(null);
    setContactSubmitted(false);
    setCopiedSummary(false);
    setContactOpen(true);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError(null);
    const trimmedName = contactName.trim();
    const trimmedClinic = contactClinic.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMsg = contactMessage.trim();

    if (!trimmedName || !trimmedClinic || !trimmedMsg) {
      setContactError(lt.contactModal.validationError);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setContactError(lt.contactModal.emailError);
      return;
    }

    setContactSubmitted(true);
  };

  const buildContactSummaryText = () => {
    return [
      'CLINIC CONTROL AI - Commercial Inquiry',
      `${lt.contactModal.nameLabel}: ${contactName.trim()}`,
      `${lt.contactModal.clinicLabel}: ${contactClinic.trim()}`,
      `${lt.contactModal.emailLabel}: ${contactEmail.trim()}`,
      contactPhone.trim() ? `${lt.contactModal.phoneLabel}: ${contactPhone.trim()}` : null,
      `${lt.contactModal.messageLabel}: ${contactMessage.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `CLINIC CONTROL AI — ${contactClinic.trim() || lt.pricing.planName}`
    );
    const body = encodeURIComponent(buildContactSummaryText());
    return `mailto:${COMMERCIAL_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildContactSummaryText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const activeLegalDoc: LandingLegalDocument | null =
    legalModal === 'privacy'
      ? lt.legal.privacy
      : legalModal === 'terms'
        ? lt.legal.terms
        : null;

  const photoSpecialties = lt.specialties.items.filter((item) => item.featuredPhoto);
  const iconSpecialties = lt.specialties.items.filter((item) => !item.featuredPhoto);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col"
      >
        {/* Top Bar (Clean single-row 3-zone header) */}
        <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top');
              }}
              className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A4D68] rounded-md"
            >
              <BrandLogo />
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              <a
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('solutions');
                }}
                className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                {lt.nav.solutions}
              </a>
              <a
                href="#preview"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('preview');
                }}
                className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                {lt.nav.preview}
              </a>
              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('pricing');
                }}
                className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                {lt.nav.pricing}
              </a>
              <a
                href="#security"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('security');
                }}
                className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                {lt.nav.security}
              </a>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('faq');
                }}
                className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                {lt.nav.faq}
              </a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <label className="sr-only" htmlFor="auth-lang-select">
                {t.topbar.language}
              </label>
              <div className="flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900">
                <Globe className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300 shrink-0" />
                <select
                  id="auth-lang-select"
                  value={language}
                  onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
                  className="bg-transparent text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
                >
                  {Object.values(LANGUAGE_META).map((lang) => (
                    <option
                      key={lang.code}
                      value={lang.code}
                      className="bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {lang.nativeName}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? t.topbar.lightMode : t.topbar.darkMode}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleLogin}
                disabled={loading}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-xs transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
              >
                <GoogleMark />
                <span>{loading ? lt.hero.signingIn : lt.nav.signIn}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {/* HERO SECTION */}
          <section className="relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-18">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                {/* Left Column */}
                <div className="lg:col-span-6 flex flex-col justify-center space-y-7">
                  <div className="space-y-4">
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                      {lt.hero.eyebrow}
                    </p>
                    <h1
                      className="font-display font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1] text-balance"
                      style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)' }}
                    >
                      {lt.hero.title}
                    </h1>
                    <p className="text-base sm:text-[17px] text-slate-700 dark:text-slate-200 leading-relaxed max-w-2xl">
                      {lt.hero.subtitle}
                    </p>
                    <p className="text-[15px] sm:text-base font-medium text-[#0A4D68] dark:text-emerald-300 leading-relaxed max-w-xl">
                      {lt.hero.supporting}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                      <button
                        type="button"
                        onClick={handleLogin}
                        disabled={loading}
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0A4D68] hover:bg-[#083D53] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
                      >
                        <GoogleMark />
                        <span>{loading ? lt.hero.signingIn : lt.hero.primaryCta}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => scrollToSection('solutions')}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{lt.hero.secondaryCta}</span>
                        <ArrowDown className="w-4 h-4 text-[#0A4D68] dark:text-emerald-400" />
                      </button>

                      <button
                        type="button"
                        onClick={openContactModal}
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0A4D68] dark:text-emerald-400 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" />
                        <span>{lt.hero.commercialCta}</span>
                      </button>
                    </div>

                    {error && (
                      <p
                        className="text-sm font-medium text-rose-600 dark:text-rose-400"
                        role="alert"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex items-start sm:items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300 pt-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
                      <span>{lt.hero.securityNote}</span>
                    </div>
                  </div>
                </div>

                {/* Right Column (Full-bleed medical photography) */}
                <div className="lg:col-span-6">
                  <div className="relative w-full h-72 sm:h-96 lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-900">
                    {!failedImages.hero ? (
                      <img
                        src={HERO_IMAGE}
                        alt="CLINIC CONTROL AI"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('hero')}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0B1F3A] via-[#0A4D68] to-emerald-800 flex flex-col items-center justify-center p-8 text-white">
                        <Stethoscope className="w-12 h-12 text-emerald-300 mb-3" />
                        <p className="font-display text-lg font-semibold">CLINIC CONTROL AI</p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/92 via-[#0B1F3A]/30 to-transparent flex items-end p-6 sm:p-8">
                      <div className="text-white space-y-1.5 max-w-lg">
                        <p className="font-display text-lg font-semibold tracking-tight">
                          {lt.hero.visualCaptionTitle}
                        </p>
                        <p className="text-sm text-slate-100 leading-relaxed">
                          {lt.hero.visualCaptionSub}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Architecture Strip (below hero split) */}
              <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {lt.hero.architectureStrip.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <p className="text-[13px] font-medium text-slate-600 dark:text-slate-300">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION: ONE PLATFORM. ALL SOLUTIONS. */}
          <section id="solutions" className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl space-y-3 mb-12"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                  {lt.solutions.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                  {lt.solutions.title}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lt.solutions.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {lt.solutions.items.map((item, idx) => {
                  const Icon = SOLUTION_ICONS[item.id] ?? ClipboardList;
                  const isWide = item.id === 'schedule' || item.id === 'ai';
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(idx * 0.04, 0.24),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-5 transition-colors hover:border-[#0A4D68]/40 dark:hover:border-emerald-500/40 ${
                        isWide ? 'lg:col-span-2' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="w-10 h-10 rounded-lg bg-[#0A4D68]/10 dark:bg-emerald-500/15 flex items-center justify-center text-[#0A4D68] dark:text-emerald-400 shrink-0">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-[13px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                            {item.number} · {item.moduleTag}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
                            {item.title}
                          </h3>
                          <p className="text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION: ILLUSTRATIVE INTERFACE EXPLORER */}
          <section
            id="preview"
            className="py-16 lg:py-24 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800/80"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
              >
                <div className="max-w-2xl space-y-3">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                    {lt.preview.kicker}
                  </p>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                    {lt.preview.title}
                  </h2>
                  <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                    {lt.preview.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  {(
                    [
                      ['dashboard', lt.preview.tabs.dashboard],
                      ['schedule', lt.preview.tabs.schedule],
                      ['patients', lt.preview.tabs.patients],
                      ['finance', lt.preview.tabs.finance],
                      ['ai', lt.preview.tabs.ai],
                    ] as Array<[PreviewTab, string]>
                  ).map(([tabId, label]) => (
                    <button
                      key={tabId}
                      type="button"
                      onClick={() => setActivePreview(tabId)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activePreview === tabId
                          ? 'bg-[#0A4D68] text-white dark:bg-emerald-500 dark:text-slate-950'
                          : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Framed Illustrative Interface Preview */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 overflow-hidden shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Mock App Left Sidebar */}
                  <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <BrandLogo />
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                        {lt.preview.dashboardPreview.sidebarLabel}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
                        {(
                          [
                            ['dashboard', lt.preview.tabs.dashboard, LayoutDashboard],
                            ['schedule', lt.preview.tabs.schedule, CalendarClock],
                            ['patients', lt.preview.tabs.patients, FileHeart],
                            ['finance', lt.preview.tabs.finance, CreditCard],
                            ['ai', lt.preview.tabs.ai, Bot],
                          ] as Array<[PreviewTab, string, typeof LayoutDashboard]>
                        ).map(([tabId, label, NavIcon]) => (
                          <button
                            key={tabId}
                            type="button"
                            onClick={() => setActivePreview(tabId)}
                            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium text-left transition-colors cursor-pointer ${
                              activePreview === tabId
                                ? 'bg-[#0A4D68] text-white dark:bg-emerald-500/20 dark:text-emerald-300'
                                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <NavIcon className="w-4 h-4 shrink-0" />
                            <span className="truncate">{label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-4">
                      {lt.preview.disclaimer}
                    </p>
                  </aside>

                  {/* Active Preview Content */}
                  <div className="lg:col-span-9 p-6 sm:p-8 space-y-6">
                    {activePreview === 'dashboard' && (
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                            {lt.preview.dashboardPreview.headerTitle}
                          </h3>
                          <span className="font-mono text-[13px] text-slate-600 dark:text-slate-300">
                            {lt.preview.exampleBadgeText} · {LANGUAGE_META[language].nativeName}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                          {lt.preview.dashboardPreview.kpis.map((kpi) => (
                            <div
                              key={kpi.label}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1.5"
                            >
                              <p className="text-[13px] text-slate-600 dark:text-slate-300">{kpi.label}</p>
                              <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                                {kpi.sample}
                              </p>
                              <p className="text-[13px] text-emerald-700 dark:text-emerald-400">
                                {kpi.note}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                          {/* Monthly Revenue vs Expenses Example Bars */}
                          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                  {lt.preview.dashboardPreview.chartTitle}
                                </p>
                              </div>
                              <p className="text-[13px] text-slate-600 dark:text-slate-300">
                                {lt.preview.dashboardPreview.chartExampleNote}
                              </p>
                              <div className="flex items-center gap-4 pt-1 text-[13px] text-slate-600 dark:text-slate-300">
                                <span className="flex items-center gap-1.5">
                                  <span className="w-2.5 h-2.5 rounded-sm bg-[#0A4D68] dark:bg-emerald-400" />
                                  {lt.preview.dashboardPreview.revenueLabel}
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <span className="w-2.5 h-2.5 rounded-sm bg-slate-300 dark:bg-slate-600" />
                                  {lt.preview.dashboardPreview.expensesLabel}
                                </span>
                              </div>
                            </div>
                            <div className="h-44 flex items-end justify-between gap-3 pt-4 border-b border-slate-200 dark:border-slate-800 pb-2">
                              {lt.preview.dashboardPreview.chartMonths.map((month, i) => {
                                const pair = CHART_HEIGHTS[i] ?? { rev: 60, exp: 40 };
                                return (
                                  <div
                                    key={month}
                                    className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                                  >
                                    <div className="w-full flex items-end justify-center gap-1.5 h-32">
                                      <div
                                        className="w-3 sm:w-4 rounded-t bg-[#0A4D68] dark:bg-emerald-400"
                                        style={{ height: `${pair.rev}%` }}
                                      />
                                      <div
                                        className="w-3 sm:w-4 rounded-t bg-slate-300 dark:bg-slate-700"
                                        style={{ height: `${pair.exp}%` }}
                                      />
                                    </div>
                                    <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                                      {month}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Waiting Queue Example */}
                          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              {lt.preview.dashboardPreview.queueTitle}
                            </p>
                            <div className="divide-y divide-slate-200 dark:divide-slate-800">
                              {lt.preview.dashboardPreview.queueItems.map((item) => (
                                <div
                                  key={`${item.time}-${item.doctor}`}
                                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                                >
                                  <div className="space-y-0.5 min-w-0">
                                    <p className="text-[13px] font-semibold text-slate-900 dark:text-white truncate">
                                      {item.patient}
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                                      <span className="font-mono tabular-nums">{item.time}</span> · {item.doctor}
                                    </p>
                                  </div>
                                  <span className="text-xs font-semibold text-[#0A4D68] dark:text-emerald-400 whitespace-nowrap shrink-0">
                                    {item.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activePreview === 'schedule' && (
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                            {lt.preview.schedulePreview.headerTitle}
                          </h3>
                          <span className="font-mono text-[13px] text-slate-600 dark:text-slate-300">
                            {lt.preview.exampleBadgeText}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                          <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
                            <table className="w-full text-left border-collapse text-[13px]">
                              <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                                  {lt.preview.schedulePreview.columns.map((col) => (
                                    <th key={col} className="px-4 py-3 font-semibold whitespace-nowrap">
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                {lt.preview.schedulePreview.rows.map((row) => (
                                  <tr key={row[0]}>
                                    <td className="px-4 py-3 font-mono tabular-nums text-slate-900 dark:text-white whitespace-nowrap">
                                      {row[0]}
                                    </td>
                                    <td className="px-4 py-3 text-slate-800 dark:text-slate-100">{row[1]}</td>
                                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{row[2]}</td>
                                    <td className="px-4 py-3 font-semibold text-[#0A4D68] dark:text-emerald-400 whitespace-nowrap">
                                      {row[3]}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              {lt.preview.schedulePreview.roomsTitle}
                            </p>
                            <div className="divide-y divide-slate-200 dark:divide-slate-800">
                              {lt.preview.schedulePreview.rooms.map((room) => (
                                <div
                                  key={room.name}
                                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2 text-[13px]"
                                >
                                  <span className="font-medium text-slate-800 dark:text-slate-200">
                                    {room.name}
                                  </span>
                                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                                    {room.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activePreview === 'patients' && (
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                            {lt.preview.patientsPreview.headerTitle}
                          </h3>
                          <span className="font-mono text-[13px] text-slate-600 dark:text-slate-300">
                            {lt.preview.exampleBadgeText}
                          </span>
                        </div>
                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
                          <div className="space-y-1">
                            <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                              {lt.preview.patientsPreview.patientName}
                            </p>
                            <p className="text-[13px] text-slate-600 dark:text-slate-300">
                              {lt.preview.patientsPreview.recordMeta}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {lt.preview.patientsPreview.fields.map((field) => (
                              <div
                                key={field.label}
                                className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-1 bg-slate-50 dark:bg-slate-950"
                              >
                                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                  {field.label}
                                </p>
                                <p className="text-[13px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                                  {field.value}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-2 border-t border-slate-200 dark:border-slate-800 pt-5">
                            <p className="text-[13px] font-semibold text-slate-900 dark:text-white">
                              {lt.preview.patientsPreview.notesTitle}
                            </p>
                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                              {lt.preview.patientsPreview.notesBody}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activePreview === 'finance' && (
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                            {lt.preview.financePreview.headerTitle}
                          </h3>
                          <span className="font-mono text-[13px] text-slate-600 dark:text-slate-300">
                            {lt.preview.exampleBadgeText}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {lt.preview.financePreview.summary.map((card) => (
                            <div
                              key={card.label}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-1.5"
                            >
                              <p className="text-[13px] text-slate-600 dark:text-slate-300">{card.label}</p>
                              <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                                {card.value}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {lt.preview.financePreview.invoicesTitle}
                          </p>
                          <div className="divide-y divide-slate-200 dark:divide-slate-800">
                            {lt.preview.financePreview.invoices.map((inv) => (
                              <div
                                key={inv.concept}
                                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-[13px]"
                              >
                                <span className="font-medium text-slate-900 dark:text-white">
                                  {inv.concept}
                                </span>
                                <div className="flex items-center gap-4 shrink-0">
                                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                                    {inv.status}
                                  </span>
                                  <span className="font-mono text-slate-600 dark:text-slate-300">
                                    {inv.amount}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activePreview === 'ai' && (
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
                          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                            {lt.preview.aiPreview.headerTitle}
                          </h3>
                          <span className="font-mono text-[13px] text-slate-600 dark:text-slate-300">
                            {lt.preview.exampleBadgeText}
                          </span>
                        </div>

                        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
                          <div className="space-y-2">
                            <p className="text-[13px] font-semibold text-slate-600 dark:text-slate-300">
                              {lt.preview.aiPreview.promptLabel}
                            </p>
                            <div className="rounded-lg bg-slate-100 dark:bg-slate-800 px-4 py-3 text-sm text-slate-900 dark:text-slate-100">
                              {lt.preview.aiPreview.samplePrompt}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-[13px] font-semibold text-[#0A4D68] dark:text-emerald-400">
                              {lt.preview.aiPreview.responseLabel}
                            </p>
                            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-4 text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                              {lt.preview.aiPreview.sampleResponse}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: DESIGNED FOR YOUR SPECIALTY */}
          <section id="specialties" className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl space-y-3 mb-12"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                  {lt.specialties.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                  {lt.specialties.title}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lt.specialties.subtitle}
                </p>
              </motion.div>

              {/* 4 Photographic Specialty Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {photoSpecialties.map((spec, idx) => {
                  const Icon = SPECIALTY_ICONS[spec.id] ?? Building2;
                  const photoSrc = SPECIALTY_PHOTOS[spec.id];
                  const isFailed = failedImages[spec.id];
                  return (
                    <motion.article
                      key={spec.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        {photoSrc && !isFailed ? (
                          <img
                            src={photoSrc}
                            alt={spec.title}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(spec.id)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#0A4D68] to-[#0B1F3A] flex items-center justify-center">
                            <Icon className="w-10 h-10 text-emerald-300" />
                          </div>
                        )}
                      </div>
                      <div className="p-5 space-y-2 flex-1">
                        <div className="flex items-center gap-2.5 text-[#0A4D68] dark:text-emerald-400">
                          <Icon className="w-4 h-4 shrink-0" />
                          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white tracking-tight">
                            {spec.title}
                          </h3>
                        </div>
                        <p className="text-[14px] text-slate-700 dark:text-slate-200 leading-relaxed">
                          {spec.description}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* 5 Architectural Specialty Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-5">
                {iconSpecialties.map((spec, idx) => {
                  const Icon = SPECIALTY_ICONS[spec.id] ?? Stethoscope;
                  return (
                    <motion.article
                      key={spec.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0A4D68]/10 dark:bg-emerald-500/15 flex items-center justify-center text-[#0A4D68] dark:text-emerald-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-white leading-snug">
                        {spec.title}
                      </h3>
                      <p className="text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                        {spec.description}
                      </p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECTION: PRICING (PLAN PROFESIONAL — USD 49 / MES) */}
          <section
            id="pricing"
            className="py-16 lg:py-24 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800/80"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl mx-auto text-center space-y-3 mb-12"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                  {lt.pricing.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                  {lt.pricing.title}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lt.pricing.subtitle}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl mx-auto rounded-2xl border border-[#0A4D68]/25 dark:border-emerald-500/30 bg-slate-50 dark:bg-slate-950 overflow-hidden shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Price Summary Column */}
                  <div className="lg:col-span-5 bg-[#0B1F3A] dark:bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
                    <div className="space-y-4">
                      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-emerald-300">
                        {lt.pricing.planName}
                      </p>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight font-mono tabular-nums">
                          {lt.pricing.priceValue}
                        </span>
                        <span className="text-base font-medium text-slate-200">
                          / {lt.pricing.pricePeriod}
                        </span>
                      </div>
                      <p className="text-[15px] text-slate-200 leading-relaxed">
                        {lt.pricing.planSummary}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={handleLogin}
                        disabled={loading}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0B1F3A] font-semibold text-sm transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap"
                      >
                        <GoogleMark />
                        <span>{loading ? lt.hero.signingIn : lt.pricing.primaryCta}</span>
                      </button>

                      <button
                        type="button"
                        onClick={openContactModal}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-500/70 hover:border-emerald-300 text-white font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MessageSquare className="w-4 h-4 text-emerald-300 shrink-0" />
                        <span>{lt.pricing.commercialCta}</span>
                      </button>

                      <p className="text-[13px] text-slate-300 pt-1">
                        {lt.pricing.billingNote}
                      </p>
                    </div>
                  </div>

                  {/* Included Capabilities Column */}
                  <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-6 bg-white dark:bg-slate-950">
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {lt.pricing.includedTitle}
                    </h3>
                    <ul className="grid grid-cols-1 gap-3.5">
                      {lt.pricing.includedFeatures.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-600/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* SECTION: SECURITY & PRIVACY OF HEALTHCARE DATA */}
          <section id="security" className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl space-y-3 mb-12"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                  {lt.security.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                  {lt.security.title}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lt.security.subtitle}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {lt.security.pillars.map((pillar, idx) => {
                  const Icon = SECURITY_ICONS[pillar.id] ?? ShieldCheck;
                  return (
                    <motion.article
                      key={pillar.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="w-10 h-10 rounded-lg bg-[#0A4D68]/10 dark:bg-emerald-500/15 flex items-center justify-center text-[#0A4D68] dark:text-emerald-400 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[13px] font-medium text-emerald-700 dark:text-emerald-400 text-right">
                          {pillar.detail}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              <p className="mt-6 text-[13px] text-slate-600 dark:text-slate-300">
                {lt.security.honestyNote}
              </p>
            </div>
          </section>

          {/* SECTION: BENEFITS FOR YOUR ORGANIZATION */}
          <section
            id="benefits"
            className="py-16 lg:py-24 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800/80"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-6">
                  <div className="relative w-full h-72 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-900">
                    {!failedImages.benefits ? (
                      <img
                        src={BENEFITS_IMAGE}
                        alt={lt.benefits.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('benefits')}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0A4D68] to-emerald-800 flex items-center justify-center">
                        <HeartHandshake className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                      {lt.benefits.kicker}
                    </p>
                    <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                      {lt.benefits.title}
                    </h2>
                    <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lt.benefits.subtitle}
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
                    {lt.benefits.items.map((benefit) => (
                      <div key={benefit.title} className="py-4 flex items-start gap-3.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
                            {benefit.title}
                          </h3>
                          <p className="text-[14px] text-slate-700 dark:text-slate-200 leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Closing Conversion Callout */}
              <div className="rounded-2xl bg-[#0B1F3A] dark:bg-slate-900 border border-[#0A4D68]/40 dark:border-slate-800 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-white">
                <div className="space-y-2.5 max-w-2xl">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                    {lt.benefits.closingTitle}
                  </h2>
                  <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
                    {lt.benefits.closingSubtitle}
                  </p>
                </div>

                <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={openContactModal}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-500/80 hover:border-emerald-300 text-white font-medium text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span>{lt.hero.commercialCta}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogin}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0B1F3A] font-semibold text-sm transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <GoogleMark />
                    <span>{loading ? lt.hero.signingIn : lt.benefits.closingCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: FAQ */}
          <section id="faq" className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-950">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3 mb-10"
              >
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0A4D68] dark:text-emerald-400">
                  {lt.faq.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
                  {lt.faq.title}
                </h2>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lt.faq.subtitle}
                </p>
              </motion.div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
                {lt.faq.items.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="px-6 py-5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="space-y-1">
                          <span className="block text-xs font-semibold text-[#0A4D68] dark:text-emerald-400">
                            {item.topic}
                          </span>
                          <span className="block font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#0A4D68] dark:group-hover:text-emerald-300 transition-colors">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-600 dark:text-slate-300 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* Professional Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-3">
                <BrandLogo />
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed max-w-md">
                  {lt.footer.tagline}
                </p>
                <p className="text-[13px] text-slate-600 dark:text-slate-300">
                  {lt.footer.languagesLabel}
                </p>
              </div>

              <div className="lg:col-span-3 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {lt.footer.navigationHeading}
                </p>
                <ul className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <li>
                    <a
                      href="#solutions"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('solutions');
                      }}
                      className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors"
                    >
                      {lt.nav.solutions}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#specialties"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('specialties');
                      }}
                      className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors"
                    >
                      {lt.nav.specialties}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('pricing');
                      }}
                      className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors"
                    >
                      {lt.nav.pricing}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#security"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('security');
                      }}
                      className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors"
                    >
                      {lt.nav.security}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('faq');
                      }}
                      className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors"
                    >
                      {lt.nav.faq}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {lt.footer.contactHeading}
                </p>
                <div className="space-y-2.5 text-sm">
                  <button
                    type="button"
                    onClick={openContactModal}
                    className="inline-flex items-center gap-2 font-medium text-[#0A4D68] dark:text-emerald-400 hover:underline underline-offset-4 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>{lt.footer.contactButton}</span>
                  </button>
                  <a
                    href={`mailto:${COMMERCIAL_EMAIL}`}
                    className="flex items-center gap-2 text-[13px] text-slate-700 dark:text-slate-200 hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{COMMERCIAL_EMAIL}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {lt.footer.legalHeading}
                </p>
                <ul className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <li>
                    <button
                      type="button"
                      onClick={() => setLegalModal('privacy')}
                      className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors cursor-pointer text-left"
                    >
                      {lt.footer.privacyLink}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setLegalModal('terms')}
                      className="hover:text-[#0A4D68] dark:hover:text-emerald-400 transition-colors cursor-pointer text-left"
                    >
                      {lt.footer.termsLink}
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-slate-600 dark:text-slate-300">
              <p>{lt.footer.rights}</p>
              <p className="font-mono text-xs tabular-nums">
                © {new Date().getFullYear()} CLINIC CONTROL AI
              </p>
            </div>
          </div>
        </footer>

        {/* COMMERCIAL CONTACT MODAL */}
        {contactOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="commercial-contact-title"
          >
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
              <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2
                    id="commercial-contact-title"
                    className="font-display text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {lt.contactModal.title}
                  </h2>
                  <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lt.contactModal.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  aria-label={lt.contactModal.closeLabel}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5">
                {!contactSubmitted ? (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {lt.contactModal.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder={lt.contactModal.namePlaceholder}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0A4D68]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-clinic"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {lt.contactModal.clinicLabel}
                        </label>
                        <input
                          id="contact-clinic"
                          type="text"
                          value={contactClinic}
                          onChange={(e) => setContactClinic(e.target.value)}
                          placeholder={lt.contactModal.clinicPlaceholder}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0A4D68]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {lt.contactModal.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder={lt.contactModal.emailPlaceholder}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0A4D68]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {lt.contactModal.phoneLabel}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder={lt.contactModal.phonePlaceholder}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0A4D68]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        {lt.contactModal.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder={lt.contactModal.messagePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0A4D68]"
                      />
                    </div>

                    {contactError && (
                      <p className="text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
                        {contactError}
                      </p>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {lt.contactModal.directEmailLabel}{' '}
                        <a
                          href={`mailto:${COMMERCIAL_EMAIL}`}
                          className="font-medium text-[#0A4D68] dark:text-emerald-400 underline"
                        >
                          {COMMERCIAL_EMAIL}
                        </a>
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>{lt.contactModal.submitLabel}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-5">
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 p-5 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-sm">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span>{lt.contactModal.successTitle}</span>
                      </div>
                      <p className="text-[14px] text-slate-700 dark:text-slate-200 leading-relaxed">
                        {lt.contactModal.successBody}
                      </p>
                    </div>

                    <pre className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-xs font-mono text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                      {buildContactSummaryText()}
                    </pre>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                        <span>
                          {copiedSummary
                            ? lt.contactModal.copiedLabel
                            : lt.contactModal.copySummary}
                        </span>
                      </button>

                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>{lt.contactModal.openMailClient}</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* LEGAL DOCUMENT MODAL (PRIVACY POLICY / TERMS) */}
        {activeLegalDoc && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden max-h-[85vh] flex flex-col">
              <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0A4D68] dark:text-emerald-400">
                    {activeLegalDoc.updatedLabel}
                  </p>
                  <h2
                    id="legal-modal-title"
                    className="font-display text-lg font-bold text-slate-900 dark:text-white"
                  >
                    {activeLegalDoc.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  aria-label={lt.legal.closeLabel}
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5">
                <p className="text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeLegalDoc.intro}
                </p>
                <div className="space-y-4">
                  {activeLegalDoc.sections.map((section) => (
                    <div
                      key={section.heading}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-1.5"
                    >
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {section.heading}
                      </h3>
                      <p className="text-[14px] text-slate-700 dark:text-slate-200 leading-relaxed">
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="px-4 py-2 rounded-lg bg-[#0A4D68] hover:bg-[#083D53] dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold text-sm cursor-pointer"
                >
                  {lt.legal.closeLabel}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
