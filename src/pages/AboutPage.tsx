import React from 'react';
import {
  ADDITIONAL_CONTRIBUTIONS,
  CREATIVE_INTERESTS,
  DRIFTER_IMAGES,
  EXPERIENCE_TIMELINE,
  SELECTED_COLLABORATIONS,
  SKILL_GROUPS,
  STUDIO_STICKERS,
} from '../data/portfolioData';
import { STAGGER_TIMING } from '../components/motion/motionConfig';
import {
  ScaleReveal,
  ScrollReveal,
  SlideUp,
  StaggerContainer,
  StaggerItem,
  useAppReducedMotion,
} from '../components/motion/ScrollReveal';
import { ResilientImage } from '../components/ResilientImage';

// Verified testimonials remain hidden until genuine client/team feedback is provided.
const VERIFIED_TESTIMONIALS: { quote: string; author: string; role: string }[] = [];

export const AboutPage: React.FC = () => {
  const reducedMotion = useAppReducedMotion();

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-xl sm:pb-2xl md:pb-3xl flex flex-col gap-xl sm:gap-2xl lg:gap-3xl">
      {/* 1. HERO / INTRODUCTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-center">
        {/* Left: Existing Drifter Sitting on Crate */}
        <ScaleReveal
          kind="illustration"
          immediate
          className="lg:col-span-5 relative flex justify-center"
        >
          <div className="bg-blob-rose border-2 border-ink blob-shape-1 p-md sm:p-lg md:p-xl w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[448px] flex flex-col items-center">
            <div className="self-end -mt-md sm:-mt-lg md:-mt-xl mr-0 sm:-mr-md bg-surface-card border-2 border-ink rounded-full px-md py-sm shadow-hard-sm">
              <p className="font-accent italic text-accent-serif text-ink">
                &ldquo;Pleased to meet ya.&rdquo;
              </p>
            </div>
            <ResilientImage
              src={DRIFTER_IMAGES.crate}
              alt="The Drifter sitting relaxed on a wooden crate"
              className={`w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 object-contain mix-blend-multiply ${
                reducedMotion ? '' : 'animate-drifter-idle'
              }`}
            />
          </div>
        </ScaleReveal>

        {/* Right: Editorial Introduction */}
        <div className="lg:col-span-7 flex flex-col gap-lg">
          <ScrollReveal variant="heading" delay={0.05} immediate>
            <span
              className="font-display text-display-lg-mobile md:text-display-xl uppercase ghost-outline-mobile md:ghost-outline select-none pointer-events-none block leading-none"
              aria-hidden="true"
            >
              ABOUT
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase -mt-md md:-mt-xl">
              Meet <span className="text-primary">Gowrish</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="paragraph" delay={0.12} immediate>
            <div className="flex flex-col gap-md max-w-prose">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                I&apos;m a graphic and visual designer interested in the intersection of bold typography, thoughtful composition and expressive visual storytelling.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                From cinematic poster concepts to real-world event campaigns, I enjoy turning ideas into visuals that communicate clearly and leave an impression. My approach combines experimentation with structure, always looking for the right balance between creativity and clarity.
              </p>
              <p className="font-body text-body-md text-on-surface font-medium text-pretty">
                I believe good design doesn&apos;t need more elements. It needs better decisions.
              </p>
              <div className="flex flex-wrap gap-sm pt-xs">
                <a
                  href="/resume/Gowrish_Chandran_Design_Resume.pdf"
                  download="Gowrish_Chandran_Design_Resume.pdf"
                  className="inline-flex items-center justify-center gap-xs bg-primary text-on-primary border-2 border-ink rounded px-lg py-sm shadow-hard-sm font-label text-label-sm uppercase btn-tactile"
                >
                  <span>Download Resume (PDF)</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_downward
                  </span>
                </a>
                <a
                  href="/resume/Gowrish_Chandran_Design_Portfolio.pdf"
                  download="Gowrish_Chandran_Design_Portfolio.pdf"
                  className="inline-flex items-center justify-center gap-xs bg-surface-card text-ink border-2 border-ink rounded px-lg py-sm shadow-hard-sm font-label text-label-sm uppercase btn-tactile"
                >
                  <span>Portfolio Presentation (PDF)</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. PROFESSIONAL SKILLS & SOFTWARE BY DISCIPLINE */}
      <section className="flex flex-col gap-lg">
        <ScrollReveal variant="heading" className="flex flex-wrap items-baseline justify-between gap-sm">
          <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
            Skills &amp; <span className="text-primary">Capabilities</span>
          </h2>
          <span className="font-caption italic text-caption text-on-surface-variant">
            Organized by discipline &amp; toolkit
          </span>
        </ScrollReveal>

        <StaggerContainer
          stagger={STAGGER_TIMING.tight}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md"
        >
          {SKILL_GROUPS.map((group, idx) => (
            <StaggerItem key={group.category} variant="slideUp" duration={0.48}>
              <div className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg flex flex-col gap-md h-full card-lift">
                <div className="flex items-center justify-between border-b-2 border-ink pb-xs">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {group.category}
                  </h3>
                  <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <ul className="flex flex-wrap gap-xs">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-sm py-xs bg-surface border-2 border-ink rounded-full font-label text-label-sm uppercase text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 3. CREATIVE INTERESTS */}
      <section>
        <ScrollReveal variant="card">
          <div className="bg-blob-sand border-2 border-ink rounded-card p-lg md:p-xl flex flex-col gap-md">
            <div className="flex flex-wrap items-baseline justify-between gap-sm">
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                Creative Interests
              </h2>
              <span className="font-caption italic text-caption text-on-surface-variant">
                Areas of ongoing exploration
              </span>
            </div>
            <StaggerContainer
              stagger={STAGGER_TIMING.tight}
              className="flex flex-wrap gap-sm"
            >
              {CREATIVE_INTERESTS.map((interest) => (
                <StaggerItem key={interest} variant="slideUp" duration={0.48}>
                  <span className="inline-block px-md py-sm bg-surface-card border-2 border-ink rounded-full font-label text-label-sm uppercase hover:bg-primary-container chip-tactile cursor-default">
                    {interest}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. DESIGN QUOTE */}
      <section aria-label="Design philosophy">
        <SlideUp>
          <blockquote className="bg-blob-peach border-2 border-ink rounded-card p-lg md:p-2xl shadow-hard-sm">
            <span className="font-label text-label-sm uppercase text-primary block mb-sm">
              Design Philosophy
            </span>
            <p className="font-accent italic text-display-md-mobile md:text-display-md text-ink leading-tight text-balance">
              &ldquo;Good design doesn&apos;t need more elements. It needs better decisions.&rdquo;
            </p>
          </blockquote>
        </SlideUp>
      </section>

      {/* 5. EXPERIENCE TIMELINE & ADDITIONAL CREATIVE CONTRIBUTIONS */}
      <section className="flex flex-col gap-lg">
        <ScrollReveal variant="heading">
          <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
            Experience <span className="text-primary">Timeline</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <ScrollReveal key={`${item.organization}-${item.role}`} variant="card" delay={idx * STAGGER_TIMING.base}>
              <article className="bg-surface-card border-2 border-ink rounded-card p-lg md:p-xl flex flex-col gap-sm h-full card-lift">
                <span className="font-caption italic text-caption text-primary">
                  {item.period} — {item.organization}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {item.role}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {item.summary}
                </p>
                {item.contributions && item.contributions.length > 0 && (
                  <ul className="flex flex-col gap-xs pt-xs border-t border-ink/15">
                    {item.contributions.map((c) => (
                      <li
                        key={c}
                        className="font-body text-body-md text-on-surface flex items-baseline gap-xs"
                      >
                        <span className="text-primary font-bold" aria-hidden="true">
                          ✦
                        </span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.highlight && (
                  <p className="font-caption italic text-caption text-ink pt-xs border-t border-ink/15 mt-auto">
                    {item.highlight}
                  </p>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Selected Collaborations */}
        <ScrollReveal variant="card" delay={0.06}>
          <div className="bg-blob-rose border-2 border-ink rounded-card p-lg md:p-xl flex flex-col gap-md">
            <div className="flex flex-wrap items-baseline justify-between gap-sm">
              <h3 className="font-display text-display-md-mobile text-on-surface uppercase">
                Selected Collaborations
              </h3>
              <span className="font-caption italic text-caption text-on-surface-variant">
                Organizations &amp; creative environments contributed to
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md pt-xs border-t-2 border-ink">
              {SELECTED_COLLABORATIONS.map((collab) => (
                <div
                  key={collab.name}
                  className="bg-surface-card border-2 border-ink rounded-md p-md flex flex-col gap-xs"
                >
                  <span className="font-label text-label-sm uppercase text-primary">
                    {collab.context}
                  </span>
                  <span className="font-headline text-headline-sm text-ink">
                    {collab.name}
                  </span>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {collab.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Optional Verified Testimonials (Hidden until real feedback is added) */}
        {VERIFIED_TESTIMONIALS.length > 0 && (
          <section aria-label="Testimonials" className="grid grid-cols-1 md:grid-cols-2 gap-md">
            {VERIFIED_TESTIMONIALS.map((t) => (
              <blockquote
                key={t.author}
                className="bg-surface-card border-2 border-ink rounded-card p-lg flex flex-col gap-sm"
              >
                <p className="font-body text-body-md text-on-surface">&ldquo;{t.quote}&rdquo;</p>
                <footer className="font-caption italic text-caption text-primary">
                  — {t.author}, {t.role}
                </footer>
              </blockquote>
            ))}
          </section>
        )}

        {/* Additional Creative Contributions */}
        <ScrollReveal variant="card" delay={0.08}>
          <div className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg md:p-xl flex flex-col gap-md">
            <div className="flex flex-wrap items-baseline justify-between gap-sm">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Additional Creative Contributions
              </h3>
              <span className="font-caption italic text-caption text-on-surface-variant">
                Campus clubs &amp; independent poster studies
              </span>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-md pt-xs border-t-2 border-ink">
              {ADDITIONAL_CONTRIBUTIONS.map((item) => (
                <li
                  key={item}
                  className="font-body text-body-md text-on-surface flex items-baseline gap-sm pt-xs"
                >
                  <span className="text-primary font-bold" aria-hidden="true">
                    ✦
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </section>

      {/* STUDIO STICKERS ROW */}
      <section className="flex flex-wrap items-center justify-between gap-md pt-md border-t-2 border-ink">
        <ScrollReveal variant="paragraph">
          <span className="font-label text-label-lg uppercase text-on-surface-variant">
            Studio Stickers
          </span>
        </ScrollReveal>
        <StaggerContainer
          stagger={STAGGER_TIMING.base}
          className="flex flex-wrap items-center gap-md"
        >
          {STUDIO_STICKERS.map((sticker, idx) => (
            <StaggerItem key={sticker.label} variant="slideUp">
              <span
                className={`inline-flex items-center gap-xs ${sticker.bg} border-2 border-ink rounded-full px-md py-sm shadow-hard-sm font-caption italic text-caption text-ink transition-transform duration-200 hover:-translate-y-1 hover:shadow-hard ${
                  idx % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'
                } cursor-default`}
              >
                {sticker.label}
              </span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
};
