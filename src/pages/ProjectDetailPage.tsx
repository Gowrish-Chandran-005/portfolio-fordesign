import React, { useEffect, useRef, useState } from 'react';
import { DRIFTER_IMAGES, PROJECTS, ProjectItem } from '../data/portfolioData';
import { STAGGER_TIMING } from '../components/motion/motionConfig';
import {
  FadeIn,
  ScaleReveal,
  ScrollReveal,
  SlideUp,
  StaggerContainer,
  StaggerItem,
} from '../components/motion/ScrollReveal';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { ResilientImage } from '../components/ResilientImage';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

const CASE_SECTIONS = [
  { id: 'overview', label: '01 Overview' },
  { id: 'brief', label: '02 Creative Brief' },
  { id: 'objective', label: '03 Objective' },
  { id: 'main-artwork', label: '04 Main Artwork' },
  { id: 'gallery', label: '05 Campaign Gallery' },
  { id: 'palette', label: '06 Colour Palette' },
  { id: 'typography', label: '07 Typography' },
  { id: 'reflection', label: '08 Project Notes' },
];

const isPlaceholderText = (text: string) => text.trim().startsWith('[Placeholder:');

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const coverSrc = project.coverImage || project.image;

  const lightboxIndex = lightboxImage
    ? project.galleryImages.findIndex((item) => item.src === lightboxImage.src)
    : -1;

  const stepLightbox = (delta: number) => {
    if (project.galleryImages.length <= 1 || lightboxIndex === -1) return;
    const nextIdx =
      (lightboxIndex + delta + project.galleryImages.length) % project.galleryImages.length;
    const nextItem = project.galleryImages[nextIdx];
    setLightboxImage({ src: nextItem.src, alt: nextItem.alt });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      } else if (e.key === 'ArrowRight' && lightboxImage) {
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft' && lightboxImage) {
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxImage, lightboxIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    CASE_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [project.slug]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const titleWords = (project.shortTitle || project.title).split(' ');
  const lastWord = titleWords.pop();
  const leadingWords = titleWords.join(' ');
  const additionalGallery =
    project.galleryImages.length > 1
      ? project.galleryImages
      : project.galleryImages;

  return (
    <div className="max-w-7xl mx-auto px-md sm:px-lg md:px-xl lg:px-3xl pt-lg sm:pt-xl md:pt-2xl pb-xl sm:pb-2xl md:pb-3xl">
      {/* HERO COVER + TITLE + META ROW */}
      <section className="mb-xl sm:mb-2xl md:mb-3xl">
        <FadeIn immediate className="mb-lg flex flex-wrap items-center justify-between gap-sm sm:gap-md">
          <button
            type="button"
            onClick={onBack}
            className="min-h-11 inline-flex items-center gap-xs font-label text-label-lg uppercase text-ink hover:text-primary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span> Back to Selected Work
          </button>
          <span className="font-caption italic text-caption text-on-surface-variant">
            {project.subtitleMeta}
          </span>
        </FadeIn>

        <ScrollReveal variant="heading" delay={0.05} immediate>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase mb-lg text-balance">
            {leadingWords} <span className="text-primary">{lastWord}</span>
          </h1>
        </ScrollReveal>

        {/* Meta Row */}
        <StaggerContainer
          immediate
          stagger={STAGGER_TIMING.tight}
          delayChildren={0.1}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-md sm:gap-lg border-y-2 border-ink py-md mb-xl"
        >
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Role
            </span>
            <span
              className={`font-headline text-body-lg sm:text-headline-sm font-bold break-words ${
                isPlaceholderText(project.role)
                  ? 'italic text-on-surface-variant'
                  : 'text-on-surface'
              }`}
            >
              {project.role}
            </span>
          </StaggerItem>
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Tools
            </span>
            <span
              className={`font-headline text-body-lg sm:text-headline-sm font-bold break-words ${
                isPlaceholderText(project.tools)
                  ? 'italic text-on-surface-variant'
                  : 'text-on-surface'
              }`}
            >
              {project.tools}
            </span>
          </StaggerItem>
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Year
            </span>
            <span
              className={`font-headline text-body-lg sm:text-headline-sm font-bold tabular-nums ${
                project.year ? 'text-on-surface' : 'italic text-on-surface-variant'
              }`}
            >
              {project.year || '[Placeholder: Year]'}
            </span>
          </StaggerItem>
          <StaggerItem variant="paragraph">
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Timeline / Scope
            </span>
            <span
              className={`font-headline text-body-lg sm:text-headline-sm font-bold tabular-nums break-words ${
                isPlaceholderText(project.duration)
                  ? 'italic text-on-surface-variant'
                  : 'text-on-surface'
              }`}
            >
              {project.duration}
            </span>
          </StaggerItem>
        </StaggerContainer>

        {/* Project Cover Artwork (Uncropped) */}
        <ScaleReveal kind="artwork" delay={0.14} immediate>
          <div
            role={coverSrc ? 'button' : undefined}
            tabIndex={coverSrc ? 0 : undefined}
            aria-label={coverSrc ? `Inspect ${project.title} cover artwork` : undefined}
            onClick={() =>
              coverSrc &&
              setLightboxImage({ src: coverSrc, alt: project.imageAlt })
            }
            onKeyDown={(e) => {
              if (coverSrc && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                setLightboxImage({ src: coverSrc, alt: project.imageAlt });
              }
            }}
            className={`overflow-hidden rounded-card border-2 border-ink shadow-hard bg-blob-sand relative group ${
              coverSrc ? 'cursor-zoom-in' : ''
            }`}
          >
            <ProjectArtwork
              project={project}
              className="w-full h-[300px] sm:h-[440px] md:h-[520px] lg:h-[560px] object-contain p-sm sm:p-md md:p-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
            {coverSrc && (
              <span className="absolute bottom-sm right-sm sm:bottom-md sm:right-md bg-surface-card text-ink border-2 border-ink rounded-full px-sm sm:px-md py-xs shadow-hard-sm font-label text-label-sm uppercase opacity-90 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 transition-opacity duration-200 inline-flex items-center gap-xs">
                <span className="material-symbols-outlined text-base">zoom_in</span> Inspect Artwork
              </span>
            )}
          </div>
        </ScaleReveal>
      </section>

      {/* MOBILE / TABLET CASE INDEX PILL RAIL */}
      <nav
        aria-label="Case study sections"
        className="lg:hidden flex items-center gap-xs overflow-x-auto pb-sm mb-xl border-b-2 border-ink/15"
      >
        {CASE_SECTIONS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`px-md py-xs border-2 border-ink rounded-full font-label text-label-sm uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary shadow-hard-sm'
                  : 'bg-surface-card text-ink hover:bg-primary-container'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* TWO-COLUMN CASE STUDY LAYOUT WITH STICKY MINI PROGRESS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
        {/* Sticky Progress Indicator */}
        <aside className="lg:col-span-3 sticky top-28 hidden lg:block">
          <FadeIn delay={0.15} className="bg-surface-card border-2 border-ink rounded-card p-lg">
            <span className="font-label text-label-sm uppercase text-primary block mb-md">
              Case Index
            </span>
            <ol className="flex flex-col gap-xs font-label text-label-sm uppercase">
              {CASE_SECTIONS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`text-left w-full py-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'text-ink font-bold underline decoration-primary decoration-2 underline-offset-4'
                          : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ol>
          </FadeIn>
        </aside>

        {/* Main Vertical Story */}
        <div className="lg:col-span-9 flex flex-col gap-2xl md:gap-3xl">
          {/* 01 OVERVIEW & 02 CREATIVE BRIEF & 03 OBJECTIVE */}
          <section id="overview" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center gap-md">
              <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                01
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                Overview
              </h2>
              <ResilientImage
                src={DRIFTER_IMAGES.pointing}
                alt="Small Drifter stamp"
                className="w-10 h-10 rounded-full border-2 border-ink object-cover object-top ml-auto"
              />
            </ScrollReveal>

            <ScrollReveal variant="paragraph" delay={0.08}>
              <p className="font-body text-body-lg text-on-surface max-w-prose">
                {project.overview}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg pt-md">
              <ScrollReveal variant="card" delay={0}>
                <div
                  id="brief"
                  className="scroll-mt-28 bg-surface-card paper-dots border-2 border-ink rounded-card p-lg h-full card-lift"
                >
                  <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                    02 Creative Brief
                  </span>
                  <p
                    className={`font-body text-body-md ${
                      isPlaceholderText(project.creativeBrief)
                        ? 'italic text-on-surface-variant'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {project.creativeBrief}
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="card" delay={0.1}>
                <div
                  id="objective"
                  className="scroll-mt-28 bg-surface-card paper-dots border-2 border-ink rounded-card p-lg h-full card-lift"
                >
                  <span className="font-label text-label-sm uppercase text-primary block mb-xs">
                    03 Design Objective
                  </span>
                  <p
                    className={`font-body text-body-md ${
                      isPlaceholderText(project.objective)
                        ? 'italic text-on-surface-variant'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {project.objective}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* 04 MAIN ARTWORK */}
          {project.galleryImages[0] && (
            <section id="main-artwork" className="scroll-mt-28 flex flex-col gap-lg">
              <ScrollReveal variant="heading" className="flex items-center gap-md">
                <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                  04
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                  Main Artwork
                </h2>
              </ScrollReveal>

              <ScaleReveal kind="artwork">
                <div
                  onClick={() =>
                    setLightboxImage({
                      src: project.galleryImages[0].src,
                      alt: project.galleryImages[0].alt,
                    })
                  }
                  className="bg-surface-card border-2 border-ink rounded-card p-md md:p-lg cursor-zoom-in group card-lift"
                >
                  <div className="bg-surface rounded-md border-2 border-ink overflow-hidden flex items-center justify-center p-md">
                    <ResilientImage
                      src={project.galleryImages[0].src}
                      alt={project.galleryImages[0].alt}
                      className="w-full max-h-[540px] object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-md flex flex-wrap items-baseline justify-between gap-sm">
                    <h3 className="font-headline text-headline-sm text-ink">
                      {project.galleryImages[0].title}
                    </h3>
                    {project.galleryImages[0].caption && (
                      <span className="font-caption italic text-caption text-on-surface-variant">
                        {project.galleryImages[0].caption}
                      </span>
                    )}
                  </div>
                </div>
              </ScaleReveal>
            </section>
          )}

          {/* 05 CAMPAIGN & SERIES GALLERY */}
          <section id="gallery" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                  05
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                  Complete Artwork Gallery
                </h2>
              </div>
              <span className="font-caption italic text-caption text-on-surface-variant tabular-nums">
                {additionalGallery.length} {additionalGallery.length === 1 ? 'piece' : 'pieces'}
              </span>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
              {additionalGallery.map((item, idx) => (
                <ScaleReveal key={item.src} kind="artwork" delay={(idx % 4) * 0.07}>
                  <figure
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${item.title} in lightbox`}
                    onClick={() =>
                      setLightboxImage({
                        src: item.src,
                        alt: item.alt,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxImage({ src: item.src, alt: item.alt });
                      }
                    }}
                    className="bg-surface-card border-2 border-ink rounded-card p-sm sm:p-md cursor-zoom-in group h-full flex flex-col justify-between card-lift"
                  >
                    <div
                      className={`overflow-hidden rounded-md border-2 border-ink bg-surface flex items-center justify-center p-xs sm:p-sm ${
                        item.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-square'
                      }`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="mt-md flex flex-col gap-xs">
                      <span className="font-headline text-headline-sm text-ink">
                        {item.title}
                      </span>
                      {item.caption && (
                        <span className="font-caption italic text-caption text-on-surface-variant">
                          {item.caption}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </ScaleReveal>
              ))}
            </div>
          </section>

          {/* 06 COLOUR PALETTE */}
          <section id="palette" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                  06
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                  Colour Palette
                </h2>
              </div>
              {copiedHex && (
                <span className="font-caption italic text-caption text-primary">
                  Copied {copiedHex}
                </span>
              )}
            </ScrollReveal>

            <StaggerContainer
              stagger={STAGGER_TIMING.tight}
              className="grid grid-cols-2 md:grid-cols-4 gap-md"
            >
              {project.palette.map((swatch) => (
                <StaggerItem key={swatch.hex + swatch.name} variant="card">
                  <button
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    title={`Click to copy ${swatch.hex}`}
                    className="w-full text-left border-2 border-ink rounded-md overflow-hidden bg-surface-card card-lift cursor-pointer"
                  >
                    <div
                      className="h-24 border-b-2 border-ink"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="p-sm">
                      <span className="font-label text-label-sm uppercase block text-ink">
                        {swatch.name}
                      </span>
                      <span className="font-caption italic text-caption text-on-surface-variant">
                        {copiedHex === swatch.hex ? 'Copied!' : swatch.hex}
                      </span>
                    </div>
                  </button>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          {/* 07 TYPOGRAPHY */}
          <section id="typography" className="scroll-mt-28 flex flex-col gap-lg">
            <ScrollReveal variant="heading" className="flex items-center gap-md">
              <span className="px-sm py-xs bg-secondary text-on-secondary border-2 border-ink rounded font-label text-label-sm">
                07
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
                Typography Details
              </h2>
            </ScrollReveal>

            <StaggerContainer
              stagger={STAGGER_TIMING.base}
              className="grid grid-cols-1 md:grid-cols-2 gap-lg"
            >
              <StaggerItem variant="card">
                <div className="bg-surface-card border-2 border-ink rounded-card p-lg h-full card-lift">
                  <span className="font-label text-label-sm uppercase text-primary block mb-sm">
                    {project.typographyPrimary.label}
                  </span>
                  <p className="font-display text-display-md-mobile md:text-display-lg text-on-surface uppercase leading-none">
                    {project.typographyPrimary.sample}
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem variant="card">
                <div className="bg-surface-card border-2 border-ink rounded-card p-lg h-full card-lift">
                  <span className="font-label text-label-sm uppercase text-primary block mb-sm">
                    {project.typographyAccent.label}
                  </span>
                  <p className="font-accent italic text-display-md-mobile text-on-surface">
                    {project.typographyAccent.sample}
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </section>

          {/* 08 REFLECTION + NEXT PROJECT CARD */}
          <section id="reflection" className="scroll-mt-28 flex flex-col gap-xl">
            <SlideUp>
              <blockquote className="bg-blob-peach border-2 border-ink rounded-card p-lg md:p-2xl">
                <span className="font-label text-label-sm uppercase text-primary block mb-sm">
                  08 Project Notes &amp; Reflection
                </span>
                <p
                  className={`font-accent italic text-display-md-mobile ${
                    isPlaceholderText(project.reflection)
                      ? 'text-on-surface-variant'
                      : 'text-ink'
                  }`}
                >
                  {project.reflection}
                </p>
              </blockquote>
            </SlideUp>

            <ScrollReveal variant="card" delay={0.08}>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject.slug)}
                className="w-full group text-left bg-surface-card border-2 border-ink rounded-card p-lg md:p-xl shadow-hard flex items-center justify-between hover:bg-blob-sand btn-tactile cursor-pointer"
              >
                <div>
                  <span className="font-label text-label-sm uppercase text-primary block">
                    Next Project
                  </span>
                  <span className="font-display text-display-md-mobile md:text-display-md text-ink uppercase">
                    {nextProject.shortTitle || nextProject.title} →
                  </span>
                </div>
                <span className="material-symbols-outlined text-ink transition-transform duration-200 group-hover:translate-x-1.5">
                  arrow_forward
                </span>
              </button>
            </ScrollReveal>
          </section>
        </div>
      </div>

      {/* LIGHTBOX MODAL (SWIPE & KEYBOARD ENABLED) */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Artwork Lightbox"
          onClick={() => setLightboxImage(null)}
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const diff = touchStartXRef.current - endX;
            if (Math.abs(diff) > 45) {
              stepLightbox(diff > 0 ? 1 : -1);
            }
            touchStartXRef.current = null;
          }}
          className="fixed inset-0 z-50 bg-ink/85 p-sm sm:p-md md:p-2xl flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-surface-card border-2 border-ink rounded-card p-sm sm:p-md shadow-hard-lg"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close lightbox"
              className="absolute top-2 right-2 sm:-top-4 sm:-right-4 z-10 w-11 h-11 bg-primary text-on-primary border-2 border-ink rounded-full shadow-hard-sm inline-flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <ResilientImage
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full max-h-[70vh] sm:max-h-[75vh] object-contain rounded-md bg-blob-sand"
            />
            <div className="mt-sm flex items-center justify-between gap-sm">
              {project.galleryImages.length > 1 && lightboxIndex !== -1 ? (
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous artwork"
                  className="w-11 h-11 shrink-0 bg-surface border-2 border-ink rounded-full inline-flex items-center justify-center hover:bg-blob-peach cursor-pointer"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
              ) : (
                <span />
              )}
              <p className="font-caption italic text-caption text-on-surface-variant text-center">
                {lightboxImage.alt}
              </p>
              {project.galleryImages.length > 1 && lightboxIndex !== -1 ? (
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next artwork"
                  className="w-11 h-11 shrink-0 bg-surface border-2 border-ink rounded-full inline-flex items-center justify-center hover:bg-blob-peach cursor-pointer"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              ) : (
                <span />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
