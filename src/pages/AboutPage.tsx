import React from 'react';
import {
  ADDITIONAL_CONTRIBUTIONS,
  CREATIVE_INTERESTS,
  DESIGN_CAPABILITIES,
  DRIFTER_IMAGES,
  EXPERIENCE_TIMELINE,
  STUDIO_STICKERS,
  TOOLS_AND_SOFTWARE,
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

export const AboutPage: React.FC = () => {
  const softwareList = TOOLS_AND_SOFTWARE.filter((t) => !t.homeOnly);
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
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. SKILLS & SOFTWARE (TYPOGRAPHY-LED) + 4. CREATIVE INTERESTS */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-xl">
        <ScrollReveal variant="card" className="md:col-span-6 lg:col-span-7">
          <div className="bg-surface-card paper-dots border-2 border-ink rounded-card p-lg md:p-xl flex flex-col gap-lg h-full">
            <div className="flex items-baseline justify-between gap-md">
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                Skills &amp; Software
              </h2>
              <span className="font-caption italic text-caption text-on-surface-variant">
                Primary toolkit
              </span>
            </div>

            <StaggerContainer
              stagger={STAGGER_TIMING.tight}
              className="grid grid-cols-1 sm:grid-cols-2 gap-md my-auto"
            >
              {softwareList.map((tool, idx) => (
                <StaggerItem key={tool.name} variant="slideUp" duration={0.48}>
                  <div className="border-2 border-ink rounded-md p-md md:p-lg bg-surface flex flex-col justify-between gap-sm h-full hover:bg-blob-peach chip-tactile cursor-default">
                    <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-headline text-headline-sm text-on-surface">
                      {tool.name}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="card" delay={0.1} className="md:col-span-6 lg:col-span-5">
          <div className="bg-blob-sand border-2 border-ink rounded-card p-lg md:p-xl flex flex-col gap-lg h-full">
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
              Creative Interests
            </h2>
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

      {/* 3. DESIGN CAPABILITIES — WHAT I WORK WITH */}
      <section className="flex flex-col gap-lg">
        <ScrollReveal variant="heading" className="flex flex-wrap items-baseline justify-between gap-sm">
          <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
            What I <span className="text-primary">Work With</span>
          </h2>
          <span className="font-caption italic text-caption text-on-surface-variant">
            Design capabilities
          </span>
        </ScrollReveal>

        <StaggerContainer
          stagger={STAGGER_TIMING.tight}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md"
        >
          {DESIGN_CAPABILITIES.map((capability, idx) => (
            <StaggerItem key={capability} variant="slideUp" duration={0.48}>
              <div className="bg-surface-card border-2 border-ink rounded-md p-md md:p-lg flex items-baseline gap-md h-full card-lift">
                <span className="font-label text-label-sm uppercase text-primary tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-headline text-body-lg font-bold text-on-surface text-pretty">
                  {capability}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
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
                {item.highlight && (
                  <p className="font-caption italic text-caption text-ink pt-xs border-t border-ink/15 mt-auto">
                    {item.highlight}
                  </p>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>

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
