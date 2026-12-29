import React from 'react';
import { DRIFTER_IMAGES, PROJECTS, SERVICES_LIST } from '../data/portfolioData';
import { buildWhatsAppUrl, isWhatsAppConfigured } from '../config/contact';
import { STAGGER_TIMING } from '../components/motion/motionConfig';
import {
  FadeIn,
  ScaleReveal,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  useAppReducedMotion,
} from '../components/motion/ScrollReveal';
import { MarqueeRibbon } from '../components/MarqueeRibbon';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  onSelectProject: (slug: string) => void;
  onInquire: (projectType: string) => void;
  forceReducedMotion?: boolean;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectProject,
  onInquire,
  forceReducedMotion = false,
}) => {
  const reducedMotion = useAppReducedMotion() || forceReducedMotion;

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-xl sm:pb-2xl md:pb-3xl flex flex-col gap-xl sm:gap-2xl lg:gap-3xl">
      {/* HEADER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-xl items-end">
        <div className="lg:col-span-8 flex flex-col gap-md">
          <ScrollReveal variant="heading" immediate>
            <span
              className="font-display text-display-lg-mobile md:text-display-xl uppercase ghost-outline-mobile md:ghost-outline select-none pointer-events-none block leading-none"
              aria-hidden="true"
            >
              SERVICES
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase -mt-md md:-mt-xl">
              How I Can <span className="text-primary">Help</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="paragraph" delay={0.08} immediate>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Focused creative support for internships, brand launches, campus organizations, and independent commissions—grounded in clear communication, typography, and structured asset delivery.
            </p>
          </ScrollReveal>
          <FadeIn delay={0.12} immediate>
            <div className="inline-flex items-center gap-xs bg-blob-sand border-2 border-ink rounded-full px-md py-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-ink">
                Quote-based pricing · Scope, timelines &amp; deliverables discussed before confirmation.
              </span>
            </div>
          </FadeIn>
        </div>

        <ScaleReveal kind="illustration" delay={0.1} immediate className="lg:col-span-4 flex justify-start lg:justify-end">
          <div className="bg-blob-peach border-2 border-ink rounded-card p-md flex items-center gap-md shadow-hard-sm">
            <ResilientImage
              src={DRIFTER_IMAGES.pointing}
              alt="The Drifter pointing to services"
              className={`w-20 h-24 object-contain mix-blend-multiply shrink-0 ${
                reducedMotion ? '' : 'animate-drifter-idle'
              }`}
            />
            <div>
              <span className="font-caption italic text-caption text-ink block">
                &ldquo;Pick what fits.&rdquo;
              </span>
              <span className="font-label text-label-sm uppercase text-primary">
                4 Core Capabilities
              </span>
            </div>
          </div>
        </ScaleReveal>
      </section>

      {/* SERVICES GRID */}
      <StaggerContainer
        stagger={STAGGER_TIMING.base}
        className="grid grid-cols-1 lg:grid-cols-2 gap-xl"
      >
        {SERVICES_LIST.map((service) => {
          const linkedProjects = service.relevantSlugs
            .map((slug) => PROJECTS.find((p) => p.slug === slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <StaggerItem key={service.id} variant="card">
              <article className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg md:p-xl shadow-hard-sm flex flex-col justify-between gap-lg h-full card-lift">
                <div className="flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm border-b-2 border-ink pb-sm">
                    <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                      {service.number}
                    </span>
                    <span className="font-caption italic text-caption text-on-surface-variant">
                      Scope discussed per brief
                    </span>
                  </div>

                  <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
                    {service.name}
                  </h2>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {service.shortDescription}
                  </p>

                  {/* Deliverables */}
                  <div className="bg-surface border-2 border-ink rounded-md p-md">
                    <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                      Deliverables
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-xs">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="font-body text-body-md text-on-surface flex items-baseline gap-xs"
                        >
                          <span className="text-primary font-bold" aria-hidden="true">
                            ✦
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Typical Workflow */}
                  <div>
                    <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-xs">
                      Typical Workflow
                    </span>
                    <p className="font-caption italic text-caption text-ink">
                      {service.workflow}
                    </p>
                  </div>

                  {/* Relevant Portfolio Projects */}
                  {linkedProjects.length > 0 && (
                    <div>
                      <span className="font-label text-label-sm uppercase text-on-surface-variant block mb-xs">
                        Relevant Work
                      </span>
                      <div className="flex flex-wrap gap-xs">
                        {linkedProjects.map((proj) => (
                          <button
                            key={proj.slug}
                            type="button"
                            onClick={() => onSelectProject(proj.slug)}
                            className="inline-flex items-center gap-xs px-sm py-xs bg-blob-sand border-2 border-ink rounded-full font-label text-label-sm uppercase text-ink hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                          >
                            <span>{proj.shortTitle || proj.title}</span>
                            <span aria-hidden="true">→</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-sm border-t-2 border-ink flex flex-wrap items-center justify-between gap-sm">
                  <button
                    type="button"
                    onClick={() => onInquire(service.inquiryType)}
                    className="group inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-lg py-sm shadow-hard uppercase font-label text-label-sm btn-tactile cursor-pointer"
                  >
                    <span>Inquire About {service.name}</span>
                    <span
                      className="material-symbols-outlined text-base transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                  {isWhatsAppConfigured() && buildWhatsAppUrl(service.inquiryType) && (
                    <a
                      href={buildWhatsAppUrl(service.inquiryType) || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-xs bg-surface border-2 border-ink rounded px-md py-sm font-label text-label-sm uppercase text-ink hover:bg-blob-peach transition-colors"
                    >
                      <span>WhatsApp</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        chat
                      </span>
                    </a>
                  )}
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* DOWNLOADABLE DOCUMENTS BAND */}
      <section className="bg-blob-sand border-2 border-ink rounded-card p-lg md:p-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
        <div className="flex flex-col gap-xs max-w-prose">
          <span className="font-label text-label-sm uppercase text-primary">
            For Recruiters &amp; Clients
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
            Review Offline Credentials
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Every project is scoped individually. Pricing depends on the creative requirements, number of deliverables, complexity, timeline and revision scope. Contact me for a project-specific quotation.
          </p>
        </div>
        <div className="flex flex-wrap gap-md shrink-0">
          <a
            href="/documents/Gowrish_Chandran_Service_Guide.pdf"
            download="Gowrish_Chandran_Service_Guide.pdf"
            className="inline-flex items-center justify-center gap-sm bg-surface-card text-ink border-2 border-ink rounded px-lg py-md shadow-hard-sm uppercase font-label text-label-sm btn-tactile"
          >
            <span>Service Guide PDF</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_downward
            </span>
          </a>
          <a
            href="/resume/Gowrish_Chandran_Design_Portfolio.pdf"
            download="Gowrish_Chandran_Design_Portfolio.pdf"
            className="inline-flex items-center justify-center gap-sm bg-primary text-on-primary border-2 border-ink rounded px-lg py-md shadow-hard uppercase font-label text-label-sm btn-tactile"
          >
            <span>Portfolio PDF</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              arrow_downward
            </span>
          </a>
          <a
            href="/resume/Gowrish_Chandran_Design_Resume.pdf"
            download="Gowrish_Chandran_Design_Resume.pdf"
            className="inline-flex items-center justify-center gap-sm bg-surface-card text-ink border-2 border-ink rounded px-lg py-md shadow-hard-sm uppercase font-label text-label-sm btn-tactile"
          >
            <span>Design Resume</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              description
            </span>
          </a>
        </div>
      </section>

      <FadeIn>
        <MarqueeRibbon forceReducedMotion={reducedMotion} />
      </FadeIn>
    </div>
  );
};
