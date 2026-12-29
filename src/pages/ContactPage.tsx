import React, { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  CONTACT_CONFIG,
  isWhatsAppConfigured,
} from '../config/contact';
import { DRIFTER_IMAGES } from '../data/portfolioData';
import {
  buildMailtoHref,
  InquirySubmitResult,
  isSupabaseConfigured,
  submitInquiry,
} from '../lib/inquiries';
import { MarqueeRibbon } from '../components/MarqueeRibbon';
import { STAGGER_TIMING } from '../components/motion/motionConfig';
import {
  FadeIn,
  ScaleReveal,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/motion/ScrollReveal';
import { ResilientImage } from '../components/ResilientImage';

interface ContactPageProps {
  forceReducedMotion?: boolean;
  initialProjectType?: string;
}

const PROJECT_TYPES = [
  'Social Media Design',
  'Poster / Event Design',
  'Brand Visuals',
  'Video Editing / Motion Graphics',
  'Internship Opportunity',
  'Other',
];

const BUDGET_OPTIONS = [
  "Let's Discuss",
  'Internship / Stipend',
  'Under ₹5,000',
  '₹5,000 – ₹15,000',
  '₹15,000 – ₹35,000',
  '₹35,000+',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  forceReducedMotion = false,
  initialProjectType = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState(
    PROJECT_TYPES.includes(initialProjectType) ? initialProjectType : PROJECT_TYPES[0]
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<InquirySubmitResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialProjectType && PROJECT_TYPES.includes(initialProjectType)) {
      setProjectType(initialProjectType);
    }
  }, [initialProjectType]);

  const backendReady = isSupabaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !description.trim()) {
      setErrorMsg('Please fill out your name, email, and a short project description.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Please share at least a sentence (10+ characters) about your project or role.');
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    const result = await submitInquiry({
      name,
      email,
      company,
      project_type: projectType,
      budget,
      deadline,
      description,
      honeypot,
    });

    setSubmitting(false);
    setSubmitResult(result);

    if (result.status === 'error') {
      setErrorMsg(result.message);
    } else if (result.status === 'duplicate') {
      setErrorMsg('You just submitted this inquiry—please wait a moment before sending again.');
    }
  };

  const handleEmailClick = () => {
    navigator.clipboard?.writeText('gowrishananthi@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const resetForm = () => {
    setSubmitResult(null);
    setErrorMsg(null);
    setName('');
    setEmail('');
    setCompany('');
    setDeadline('');
    setDescription('');
  };

  const currentMailto = buildMailtoHref({
    name: name || 'Prospective Collaborator',
    email: email || '',
    company,
    project_type: projectType,
    budget,
    deadline,
    description,
  });

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-xl sm:pb-2xl md:pb-3xl overflow-x-hidden">
      <section className="mb-xl md:mb-2xl max-w-[768px]">
        <ScrollReveal variant="heading" immediate>
          <span className="font-label text-label-sm uppercase text-primary block mb-xs">
            Open to Design Internships &amp; Freelance Collaborations
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase mb-md">
            Have something <span className="text-primary">worth creating?</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal variant="paragraph" delay={0.1} immediate>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Whether it&apos;s a brand campaign, a creative collaboration, or an internship opportunity, share your brief below or reach out directly.
          </p>
        </ScrollReveal>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-xl lg:gap-2xl items-start mb-2xl md:mb-3xl">
        {/* Left: Drifter + Direct Links */}
        <ScaleReveal
          kind="illustration"
          delay={0.12}
          immediate
          className="md:col-span-5 lg:col-span-4 flex flex-col gap-lg"
        >
          <div className="bg-blob-peach border-2 border-ink rounded-card p-md sm:p-lg w-full flex flex-col items-center">
            <div className="self-end bg-surface-card border-2 border-ink rounded-full px-md py-xs shadow-hard-sm mb-sm">
              <span className="font-caption italic text-accent-serif text-ink">
                {submitResult?.status === 'saved' ? '"Sent on its way!"' : '"Right this way."'}
              </span>
            </div>
            <ResilientImage
              src={DRIFTER_IMAGES.pointing}
              alt="The Drifter pointing toward the contact card"
              className={`w-44 h-56 sm:w-52 sm:h-64 lg:w-64 lg:h-72 object-contain mix-blend-multiply ${
                forceReducedMotion ? '' : 'animate-drifter-idle'
              }`}
            />
          </div>

          {/* Direct Channels Card */}
          <div className="bg-surface-card border-2 border-ink rounded-card p-md sm:p-lg flex flex-col divide-y-2 divide-ink">
            <a
              href="mailto:gowrishananthi@gmail.com"
              onClick={handleEmailClick}
              className="py-sm flex items-center justify-between gap-sm group hover:text-primary transition-colors"
            >
              <div className="min-w-0">
                <span className="font-label text-label-sm uppercase text-primary block">
                  Email {copiedEmail ? '— Copied!' : ''}
                </span>
                <span className="font-headline text-body-md font-bold text-ink break-all">
                  gowrishananthi@gmail.com
                </span>
              </div>
              <span className="material-symbols-outlined shrink-0">
                {copiedEmail ? 'check' : 'mail'}
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/gowrish-chandran-s-16bb64328/"
              target="_blank"
              rel="noreferrer"
              className="py-sm flex items-center justify-between gap-sm group hover:text-primary transition-colors"
            >
              <div className="min-w-0">
                <span className="font-label text-label-sm uppercase text-primary block">
                  LinkedIn
                </span>
                <span className="font-headline text-body-md font-bold text-ink break-all">
                  /in/gowrish-chandran-s-16bb64328
                </span>
              </div>
              <span className="material-symbols-outlined shrink-0">arrow_outward</span>
            </a>

            <a
              href="https://www.instagram.com/dark_passenger.103/"
              target="_blank"
              rel="noreferrer"
              className="py-sm flex items-center justify-between gap-sm group hover:text-primary transition-colors"
            >
              <div className="min-w-0">
                <span className="font-label text-label-sm uppercase text-primary block">
                  Instagram
                </span>
                <span className="font-headline text-body-md font-bold text-ink">
                  @dark_passenger.103
                </span>
              </div>
              <span className="material-symbols-outlined shrink-0">arrow_outward</span>
            </a>

            <a
              href={CONTACT_CONFIG.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="py-sm flex items-center justify-between gap-sm group hover:text-primary transition-colors"
            >
              <div className="min-w-0">
                <span className="font-label text-label-sm uppercase text-primary block">
                  GitHub
                </span>
                <span className="font-headline text-body-md font-bold text-ink">
                  {CONTACT_CONFIG.githubHandle}
                </span>
              </div>
              <span className="material-symbols-outlined shrink-0">arrow_outward</span>
            </a>

            {isWhatsAppConfigured() && buildWhatsAppUrl(projectType) && (
              <a
                href={buildWhatsAppUrl(projectType) || '#'}
                target="_blank"
                rel="noreferrer"
                className="py-sm flex items-center justify-between gap-sm group hover:text-primary transition-colors"
              >
                <div className="min-w-0">
                  <span className="font-label text-label-sm uppercase text-primary block">
                    WhatsApp
                  </span>
                  <span className="font-headline text-body-md font-bold text-ink">
                    Chat on WhatsApp →
                  </span>
                </div>
                <span className="material-symbols-outlined shrink-0">chat</span>
              </a>
            )}

            <div className="pt-md flex flex-col gap-xs">
              <a
                href="/resume/Gowrish_Chandran_Design_Resume.pdf"
                download="Gowrish_Chandran_Design_Resume.pdf"
                className="inline-flex items-center justify-between bg-blob-sand border-2 border-ink rounded px-md py-sm font-label text-label-sm uppercase text-ink hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span>Resume PDF (2026)</span>
                <span className="material-symbols-outlined text-base">arrow_downward</span>
              </a>
              <a
                href="/resume/Gowrish_Chandran_Design_Portfolio.pdf"
                download="Gowrish_Chandran_Design_Portfolio.pdf"
                className="inline-flex items-center justify-between bg-surface border-2 border-ink rounded px-md py-sm font-label text-label-sm uppercase text-ink hover:bg-primary hover:text-on-primary transition-colors"
              >
                <span>Portfolio Presentation PDF</span>
                <span className="material-symbols-outlined text-base">arrow_downward</span>
              </a>
            </div>
          </div>
        </ScaleReveal>

        {/* Right: Structured Project Inquiry Form */}
        <ScrollReveal
          variant="card"
          delay={0.16}
          immediate
          className="md:col-span-7 lg:col-span-8 relative sm:pr-3 sm:pb-3"
        >
          <div
            className="hidden sm:block absolute inset-0 right-3 bottom-3 translate-x-md translate-y-md bg-blob-rose border-2 border-ink rounded-card"
            aria-hidden="true"
          />
          <div
            className="hidden sm:block absolute inset-0 right-3 bottom-3 translate-x-sm translate-y-sm bg-blob-sand border-2 border-ink rounded-card"
            aria-hidden="true"
          />

          <div className="relative bg-surface-card paper-dots border-2 border-ink rounded-card p-md sm:p-lg lg:p-2xl flex flex-col gap-lg">
            <div className="flex flex-wrap items-center justify-between gap-sm border-b-2 border-ink pb-md">
              <div>
                <span className="font-label text-label-lg uppercase text-ink block">
                  Project &amp; Internship Inquiry
                </span>
                <span className="font-caption italic text-caption text-on-surface-variant">
                  Scope, timelines &amp; deliverables are discussed before confirmation.
                </span>
              </div>
              <span
                className={`px-sm py-xs border-2 border-ink rounded-full font-label text-label-sm uppercase ${
                  backendReady ? 'bg-blob-sand text-ink' : 'bg-blob-peach text-ink'
                }`}
              >
                {backendReady ? 'Database Connected' : 'Direct Email Fallback'}
              </span>
            </div>

            {submitResult?.status === 'saved' ? (
              <div className="bg-blob-peach border-2 border-ink rounded-card p-lg flex flex-col gap-md">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">mark_email_read</span>
                  <h2 className="font-headline text-headline-sm text-ink">
                    Inquiry Received, {name}!
                  </h2>
                </div>
                <p className="font-body text-body-md text-on-surface">
                  Your <strong>{projectType}</strong> inquiry has been recorded securely. Gowrish will review your brief and reply to{' '}
                  <span className="font-semibold">{email}</span>.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center gap-sm bg-surface-card text-ink border-2 border-ink rounded px-lg py-sm shadow-hard-sm font-label text-label-sm uppercase btn-tactile cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : submitResult?.status === 'unconfigured' ? (
              <div className="bg-blob-sand border-2 border-ink rounded-card p-lg flex flex-col gap-md">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">info</span>
                  <h2 className="font-headline text-headline-sm text-ink">
                    Ready to Send via Email
                  </h2>
                </div>
                <p className="font-body text-body-md text-on-surface">
                  Supabase inquiry storage is not configured in this environment yet, so your brief was not stored in a database. Click below to open your email client with all your inquiry details pre-filled for{' '}
                  <span className="font-semibold">gowrishananthi@gmail.com</span>.
                </p>
                <div className="flex flex-wrap gap-sm">
                  <a
                    href={currentMailto}
                    className="inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-lg py-sm shadow-hard-sm font-label text-label-sm uppercase btn-tactile"
                  >
                    <span>Open Pre-Filled Email</span>
                    <span className="material-symbols-outlined text-base">mail</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitResult(null)}
                    className="inline-flex items-center justify-center bg-surface-card text-ink border-2 border-ink rounded px-lg py-sm font-label text-label-sm uppercase cursor-pointer"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
                {errorMsg && (
                  <p
                    role="alert"
                    className="bg-blob-rose border-2 border-ink rounded px-md py-sm text-body-md text-primary font-medium"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Company / Brand
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Studio, startup, or organization"
                      className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Project Type *
                    </span>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Approximate Budget
                    </span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Expected Deadline
                    </span>
                    <input
                      type="text"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      placeholder="e.g. 2 weeks, Jan 2027, or Flexible"
                      className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm uppercase text-on-surface">
                    Project Description *
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share your goals, deliverables, target audience, or internship role details..."
                    className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </label>

                {/* Invisible spam-prevention honeypot */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="sr-only"
                />

                <div className="pt-xs flex flex-wrap items-center justify-between gap-md">
                  <div className="flex flex-wrap items-center gap-sm">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-xl py-md shadow-hard uppercase font-label text-label-lg btn-tactile cursor-pointer disabled:opacity-60"
                    >
                      <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                      <span
                        className="material-symbols-outlined transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        send
                      </span>
                    </button>
                    {isWhatsAppConfigured() && buildWhatsAppUrl(projectType) && (
                      <a
                        href={buildWhatsAppUrl(projectType) || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-xs bg-blob-sand text-ink border-2 border-ink rounded px-lg py-md shadow-hard-sm uppercase font-label text-label-sm btn-tactile"
                      >
                        <span>WhatsApp</span>
                        <span className="material-symbols-outlined text-base" aria-hidden="true">
                          chat
                        </span>
                      </a>
                    )}
                  </div>
                  <a
                    href={currentMailto}
                    className="font-label text-label-sm uppercase text-ink underline decoration-2 underline-offset-4 hover:text-primary"
                  >
                    Or send directly via Email →
                  </a>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* SEPARATE FREELANCE RESOURCES BAND */}
      <section className="mb-2xl bg-blob-sand border-2 border-ink rounded-card p-lg md:p-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-md">
        <div>
          <span className="font-label text-label-sm uppercase text-primary block mb-xs">
            Freelance Resources
          </span>
          <h2 className="font-headline text-headline-sm text-ink">
            Project Onboarding &amp; Service Documents
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Download the Client Design Brief, Service Guide, or Customizable Proposal Template.
          </p>
        </div>
        <div className="flex flex-wrap gap-sm shrink-0">
          <a
            href="/documents/Gowrish_Chandran_Client_Design_Brief.pdf"
            download="Gowrish_Chandran_Client_Design_Brief.pdf"
            className="px-md py-sm bg-surface-card border-2 border-ink rounded font-label text-label-sm uppercase text-ink hover:bg-primary hover:text-on-primary transition-colors"
          >
            Client Brief PDF
          </a>
          <a
            href="/documents/Gowrish_Chandran_Service_Guide.pdf"
            download="Gowrish_Chandran_Service_Guide.pdf"
            className="px-md py-sm bg-surface-card border-2 border-ink rounded font-label text-label-sm uppercase text-ink hover:bg-primary hover:text-on-primary transition-colors"
          >
            Service Guide PDF
          </a>
          <a
            href="/documents/Gowrish_Chandran_Project_Proposal.pdf"
            download="Gowrish_Chandran_Project_Proposal.pdf"
            className="px-md py-sm bg-surface-card border-2 border-ink rounded font-label text-label-sm uppercase text-ink hover:bg-primary hover:text-on-primary transition-colors"
          >
            Proposal Template PDF
          </a>
        </div>
      </section>

      {/* CLOSING MARQUEE RIBBON */}
      <FadeIn>
        <MarqueeRibbon forceReducedMotion={forceReducedMotion} />
      </FadeIn>
    </div>
  );
};
