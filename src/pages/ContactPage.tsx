import React, { useState } from 'react';
import { DRIFTER_IMAGES } from '../data/portfolioData';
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
}

export const ContactPage: React.FC<ContactPageProps> = ({ forceReducedMotion = false }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill out your name, email, and a quick note about your project.');
      return;
    }
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);
  };

  const handleEmailClick = () => {
    navigator.clipboard?.writeText('gowrishananthi@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-xl sm:pb-2xl md:pb-3xl overflow-x-hidden">
      <section className="mb-xl md:mb-2xl max-w-[768px]">
        <ScrollReveal variant="heading" immediate>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase mb-md">
            Got something <span className="text-primary">in mind?</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal variant="paragraph" delay={0.1} immediate>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Whether you need a poster series, a bold brand identity, or an editorial layout, drop a line below or reach out directly.
          </p>
        </ScrollReveal>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-xl lg:gap-2xl items-start mb-2xl md:mb-3xl">
        {/* Left: Cowboy Pointing Toward Contact Card */}
        <ScaleReveal
          kind="illustration"
          delay={0.12}
          immediate
          className="md:col-span-5 lg:col-span-4 flex flex-col items-center"
        >
          <div className="bg-blob-peach border-2 border-ink rounded-card p-md sm:p-lg w-full flex flex-col items-center">
            <div className="self-end bg-surface-card border-2 border-ink rounded-full px-md py-xs shadow-hard-sm mb-sm">
              <span className="font-caption italic text-accent-serif text-ink">
                {submitted ? '"Sent on its way!"' : '"Right this way."'}
              </span>
            </div>
            <ResilientImage
              src={DRIFTER_IMAGES.pointing}
              alt="The Drifter pointing toward the contact card"
              className={`w-44 h-56 sm:w-52 sm:h-64 lg:w-64 lg:h-80 object-contain mix-blend-multiply ${
                forceReducedMotion ? '' : 'animate-drifter-idle'
              }`}
            />
          </div>
        </ScaleReveal>

        {/* Right: Stacked-Paper Contact Card + Message Form */}
        <ScrollReveal variant="card" delay={0.16} immediate className="md:col-span-7 lg:col-span-8 relative sm:pr-3 sm:pb-3">
          <div
            className="hidden sm:block absolute inset-0 right-3 bottom-3 translate-x-md translate-y-md bg-blob-rose border-2 border-ink rounded-card"
            aria-hidden="true"
          />
          <div
            className="hidden sm:block absolute inset-0 right-3 bottom-3 translate-x-sm translate-y-sm bg-blob-sand border-2 border-ink rounded-card"
            aria-hidden="true"
          />

          <div className="relative bg-surface-card paper-dots border-2 border-ink rounded-card p-md sm:p-lg lg:p-2xl flex flex-col gap-xl">
            {/* Large Link Rows */}
            <StaggerContainer
              immediate
              stagger={STAGGER_TIMING.tight}
              delayChildren={0.18}
              className="flex flex-col divide-y-2 divide-ink border-b-2 border-ink"
            >
              <StaggerItem variant="paragraph">
                <a
                  href="mailto:gowrishananthi@gmail.com"
                  onClick={handleEmailClick}
                  className="py-md px-sm -mx-sm rounded-md flex items-center justify-between gap-md group transition-colors duration-200 hover:bg-blob-peach/50"
                >
                  <div className="min-w-0 transition-transform duration-200 group-hover:translate-x-1">
                    <span className="font-label text-label-sm uppercase text-primary block">
                      Email {copiedEmail ? '— Copied to clipboard!' : ''}
                    </span>
                    <span className="font-headline text-base sm:text-headline-sm text-ink group-hover:text-primary transition-colors break-all sm:break-words">
                      gowrishananthi@gmail.com
                    </span>
                  </div>
                  <span className="inline-flex items-center justify-center w-11 h-11 bg-primary text-on-primary border-2 border-ink rounded shadow-hard-sm shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none">
                    <span className="material-symbols-outlined">
                      {copiedEmail ? 'check' : 'arrow_forward'}
                    </span>
                  </span>
                </a>
              </StaggerItem>

              <StaggerItem variant="paragraph">
                <a
                  href="https://www.linkedin.com/in/gowrish-chandran-s-16bb64328/"
                  target="_blank"
                  rel="noreferrer"
                  className="py-md px-sm -mx-sm rounded-md flex items-center justify-between gap-md group transition-colors duration-200 hover:bg-blob-peach/50"
                >
                  <div className="min-w-0 transition-transform duration-200 group-hover:translate-x-1">
                    <span className="font-label text-label-sm uppercase text-primary block">
                      LinkedIn
                    </span>
                    <span className="font-headline text-base sm:text-headline-sm text-ink group-hover:text-primary transition-colors break-all sm:break-words">
                      /in/gowrish-chandran-s-16bb64328
                    </span>
                  </div>
                  <span className="inline-flex items-center justify-center w-11 h-11 bg-primary text-on-primary border-2 border-ink rounded shadow-hard-sm shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </span>
                </a>
              </StaggerItem>

              <StaggerItem variant="paragraph">
                <a
                  href="https://www.instagram.com/dark_passenger.103/"
                  target="_blank"
                  rel="noreferrer"
                  className="py-md px-sm -mx-sm rounded-md flex items-center justify-between gap-md group transition-colors duration-200 hover:bg-blob-peach/50"
                >
                  <div className="min-w-0 transition-transform duration-200 group-hover:translate-x-1">
                    <span className="font-label text-label-sm uppercase text-primary block">
                      Instagram
                    </span>
                    <span className="font-headline text-base sm:text-headline-sm text-ink group-hover:text-primary transition-colors break-words">
                      @dark_passenger.103
                    </span>
                  </div>
                  <span className="inline-flex items-center justify-center w-11 h-11 bg-primary text-on-primary border-2 border-ink rounded shadow-hard-sm shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </span>
                </a>
              </StaggerItem>

              <StaggerItem variant="paragraph">
                <a
                  href="/resume/Gowrish_Chandran_Design_Resume.pdf"
                  download="Gowrish_Chandran_Design_Resume.pdf"
                  className="w-full text-left py-md px-sm -mx-sm rounded-md flex items-center justify-between gap-md group transition-colors duration-200 hover:bg-blob-peach/50"
                >
                  <div className="min-w-0 transition-transform duration-200 group-hover:translate-x-1">
                    <span className="font-label text-label-sm uppercase text-primary block">
                      Curriculum Vitae
                    </span>
                    <span className="font-headline text-base sm:text-headline-sm text-ink group-hover:text-primary transition-colors">
                      Resume (2026 Edition)
                    </span>
                  </div>
                  <span className="inline-flex items-center justify-center w-11 h-11 bg-primary text-on-primary border-2 border-ink rounded shadow-hard-sm shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none">
                    <span className="material-symbols-outlined">arrow_downward</span>
                  </span>
                </a>
              </StaggerItem>
            </StaggerContainer>

            {/* Simple Message Form */}
            <ScrollReveal variant="paragraph" delay={0.1}>
              {submitted ? (
                <div className="bg-blob-peach border-2 border-ink rounded-card p-lg flex flex-col gap-md">
                  <div className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-primary">mark_email_read</span>
                    <h2 className="font-headline text-headline-sm text-ink">
                      Note Dispatched, {name}!
                    </h2>
                  </div>
                  <p className="font-body text-body-md text-on-surface">
                    Thanks for reaching out. Gowrish reviews every studio inquiry personally and will reply to{' '}
                    <span className="font-semibold">{email}</span> within one business day.
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="inline-flex items-center justify-center gap-sm bg-surface-card text-ink border-2 border-ink rounded px-lg py-sm shadow-hard-sm font-label text-label-sm uppercase btn-tactile cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
                  <span className="font-label text-label-lg uppercase text-ink">
                    Send a Quick Note
                  </span>
                  {errorMsg && (
                    <p role="alert" className="text-body-md text-primary font-medium">
                      {errorMsg}
                    </p>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm uppercase text-on-surface">
                        Name
                      </span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </label>
                    <label className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm uppercase text-on-surface">
                        Email
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@studio.com"
                        className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Message
                    </span>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project or timeline..."
                      className="bg-surface text-on-surface border-2 border-ink rounded px-md py-sm font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </label>
                  <div className="pt-xs">
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-xl py-md shadow-hard uppercase font-label text-label-lg btn-tactile cursor-pointer"
                    >
                      <span>Send Message</span>
                      <span
                        className="material-symbols-outlined transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        send
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </section>

      {/* CLOSING MARQUEE RIBBON */}
      <FadeIn>
        <MarqueeRibbon forceReducedMotion={forceReducedMotion} />
      </FadeIn>
    </div>
  );
};
