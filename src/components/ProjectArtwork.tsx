import React from 'react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ project, className = 'w-full h-72 object-contain' }) => {
  const imageSrc = project.coverImage || project.image;
  if (imageSrc) {
    return (
      <ResilientImage
        src={imageSrc}
        alt={project.imageAlt}
        fallbackLabel={project.shortTitle || project.title}
        className={className}
      />
    );
  }

  switch (project.customArtVariant) {
    case 'monograph-ui':
      return (
        <div className={`bg-surface p-lg flex flex-col justify-between relative overflow-hidden ${className}`}>
          <div className="flex items-center justify-between border-b-2 border-ink pb-sm">
            <span className="font-label text-label-sm uppercase text-primary">Atelier Archive</span>
            <span className="font-caption italic text-caption text-on-surface-variant">Index 07</span>
          </div>
          <div className="grid grid-cols-3 gap-sm my-auto py-md">
            <div className="bg-blob-peach border-2 border-ink rounded-sm p-sm flex flex-col justify-between h-24">
              <span className="font-label text-label-sm uppercase text-ink">A1</span>
              <span className="font-caption italic text-caption text-ink">Swiss</span>
            </div>
            <div className="bg-primary text-on-primary border-2 border-ink rounded-sm p-sm flex flex-col justify-between h-24">
              <span className="font-label text-label-sm uppercase">B4</span>
              <span className="font-display text-display-md-mobile leading-none">TYPE</span>
            </div>
            <div className="bg-blob-rose border-2 border-ink rounded-sm p-sm flex flex-col justify-between h-24">
              <span className="font-label text-label-sm uppercase text-ink">C9</span>
              <span className="font-caption italic text-caption text-ink">Print</span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t-2 border-ink pt-sm">
            <span className="font-display text-display-md-mobile uppercase text-ink">400+ SPECIMENS</span>
            <span className="w-6 h-6 rounded-full bg-secondary border-2 border-ink" />
          </div>
        </div>
      );

    case 'kinetic-type':
      return (
        <div className={`bg-primary text-on-primary p-lg flex flex-col justify-between relative overflow-hidden ${className}`}>
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm uppercase text-secondary">Series 08 / 12 Days</span>
            <span className="font-caption italic text-caption text-blob-peach">Experimental</span>
          </div>
          <div className="flex flex-col leading-none my-auto select-none">
            <span className="font-display text-display-lg uppercase tracking-tight text-blob-peach -rotate-2">
              VELOCITY
            </span>
            <span className="font-display text-display-lg uppercase tracking-tight text-secondary translate-x-4">
              &amp; FORM
            </span>
          </div>
          <div className="border-t-2 border-blob-peach/40 pt-sm flex justify-between font-caption italic text-caption text-blob-peach">
            <span>Silkscreen Edition</span>
            <span>24 × 36 in</span>
          </div>
        </div>
      );

    case 'vinyl-sleeve':
      return (
        <div className={`bg-blob-sand p-lg flex items-center justify-center relative overflow-hidden ${className}`}>
          <div className="w-48 h-48 rounded-md bg-surface-card border-2 border-ink shadow-hard-sm p-md flex items-center justify-between relative">
            <div className="w-32 h-32 rounded-full bg-ink border-2 border-ink flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-primary border-2 border-surface-card flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-surface-card" />
              </div>
            </div>
            <div className="writing-mode-vertical flex flex-col items-end justify-between h-full">
              <span className="font-display text-display-md-mobile uppercase text-ink">RP09</span>
              <span className="font-caption italic text-caption text-primary">Side A</span>
            </div>
          </div>
        </div>
      );

    case 'drifter-pack':
      return (
        <div className={`bg-blob-peach p-lg flex flex-col justify-between relative overflow-hidden ${className}`}>
          <div className="flex justify-between items-center">
            <span className="font-label text-label-sm uppercase text-ink">28 Vector Badges</span>
            <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-sm my-auto">
            <div className="bg-surface-card border-2 border-ink rounded-full px-md py-sm text-center shadow-hard-sm -rotate-2">
              <span className="font-caption italic text-caption text-ink">★ Desert Motel</span>
            </div>
            <div className="bg-secondary border-2 border-ink rounded-full px-md py-sm text-center shadow-hard-sm rotate-2">
              <span className="font-label text-label-sm uppercase text-ink">Postage 26</span>
            </div>
            <div className="bg-blob-rose border-2 border-ink rounded-full px-md py-sm text-center shadow-hard-sm rotate-1 col-span-2">
              <span className="font-display text-display-md-mobile uppercase text-primary">DESERT DISPATCH</span>
            </div>
          </div>
          <span className="font-caption italic text-caption text-on-surface-variant">2.5pt #2A2220 Contour Spec</span>
        </div>
      );

    case 'rhythm-press':
      return (
        <div className={`bg-surface p-lg flex flex-col justify-between relative overflow-hidden ${className}`}>
          <div className="flex items-center justify-between border-b-2 border-ink pb-sm">
            <span className="font-display text-display-md-mobile uppercase text-primary">FILTER &amp; FOLD</span>
            <span className="font-label text-label-sm uppercase text-ink">LOT #11</span>
          </div>
          <div className="bg-blob-sand border-2 border-ink rounded-md p-md my-auto flex flex-col gap-xs">
            <span className="font-caption italic text-caption text-primary">Single Origin Notes</span>
            <span className="font-headline text-headline-sm text-ink">Bergamot · Cocoa · Paper</span>
            <div className="h-2 bg-ink rounded-full overflow-hidden mt-xs">
              <div className="h-full w-3/4 bg-primary" />
            </div>
          </div>
          <span className="font-label text-label-sm uppercase text-on-surface-variant">Social Carousel System</span>
        </div>
      );

    case 'archive-grid':
    default:
      return (
        <div className={`bg-blob-sand p-lg flex flex-col justify-between relative overflow-hidden ${className}`}>
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm uppercase text-primary">System Tokens</span>
            <span className="font-caption italic text-caption text-ink">3-Voice Type</span>
          </div>
          <div className="bg-surface-card border-2 border-ink rounded-md p-md shadow-hard-sm flex flex-col gap-xs my-auto">
            <span className="font-display text-display-md-mobile uppercase text-ink leading-none">
              STUDIO FOLIO &apos;26
            </span>
            <span className="font-caption italic text-caption text-on-surface-variant">
              Anton · DM Sans · Instrument Serif
            </span>
          </div>
          <div className="flex items-center gap-sm">
            <span className="w-6 h-6 rounded-full bg-primary border-2 border-ink" />
            <span className="w-6 h-6 rounded-full bg-secondary border-2 border-ink" />
            <span className="w-6 h-6 rounded-full bg-blob-peach border-2 border-ink" />
            <span className="w-6 h-6 rounded-full bg-ink border-2 border-ink" />
          </div>
        </div>
      );
  }
};
