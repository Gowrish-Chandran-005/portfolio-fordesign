import React from 'react';
import { DRIFTER_IMAGES, ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { ResilientImage } from './ResilientImage';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (slug: string) => void;
  imageHeightClass?: string;
  showHoverReaction?: boolean;
  labelOverride?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  imageHeightClass = 'h-72',
  showHoverReaction = true,
  labelOverride,
}) => {
  const [backLayer, frontLayer] = project.stackColors;
  const displayTitle = project.shortTitle || project.title;
  const fitClass = project.imageFit === 'contain' ? 'object-contain p-sm' : 'object-cover';

  return (
    <div className="relative group pr-2.5 pb-2.5 sm:pr-3 sm:pb-3">
      {/* Stacked Offset Paper Layers — subtle editorial spread on hover */}
      <div
        className={`absolute inset-0 right-2.5 bottom-2.5 sm:right-3 sm:bottom-3 translate-x-2.5 translate-y-2.5 sm:translate-x-md sm:translate-y-md ${backLayer} border-2 border-ink rounded-card transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3.5 group-hover:translate-y-3.5 sm:group-hover:translate-x-[20px] sm:group-hover:translate-y-[20px]`}
        aria-hidden="true"
      />
      <div
        className={`absolute inset-0 right-2.5 bottom-2.5 sm:right-3 sm:bottom-3 translate-x-1.5 translate-y-1.5 sm:translate-x-sm sm:translate-y-sm ${frontLayer} border-2 border-ink rounded-card transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2.5 group-hover:translate-y-2.5 sm:group-hover:translate-x-[12px] sm:group-hover:translate-y-[12px]`}
        aria-hidden="true"
      />

      {/* Peeking Drifter Hover / Focus Reaction */}
      {showHoverReaction && (
        <div
          className="hidden sm:flex absolute -top-lg right-0 z-30 items-center gap-xs opacity-0 translate-y-2 scale-95 pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100"
          aria-hidden="true"
        >
          <div className="bg-surface-card border-2 border-ink rounded-full px-sm py-xs shadow-hard-sm">
            <span className="font-caption italic text-caption text-ink whitespace-nowrap">
              &ldquo;Nice one.&rdquo;
            </span>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-ink bg-blob-peach overflow-hidden shadow-hard-sm">
            <ResilientImage
              src={DRIFTER_IMAGES.pointing}
              alt="Peeking Drifter"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      )}

      <article
        onClick={() => onSelect(project.slug)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project.slug);
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`View case study: ${project.title}`}
        className="relative bg-surface-card paper-dots border-2 border-ink rounded-card p-md md:p-lg flex flex-col gap-md cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-hard-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="relative overflow-hidden rounded-md border-2 border-ink bg-surface">
          <ProjectArtwork
            project={project}
            className={`w-full ${imageHeightClass} ${fitClass} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
          />
          {project.videoUrl && (
            <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-ink text-on-primary border-2 border-ink rounded-full px-sm py-0.5 font-label text-label-sm uppercase shadow-hard-sm">
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                play_arrow
              </span>
              <span>Reel{project.duration ? ` · ${project.duration}` : ''}</span>
            </span>
          )}
        </div>

        <header className="flex items-baseline justify-between gap-sm">
          <h3 className="font-headline text-headline-sm text-on-surface-card transition-colors duration-200 group-hover:text-primary decoration-primary/60 underline-offset-4 group-hover:underline">
            {labelOverride ? project.title : displayTitle}
          </h3>
          {project.year && (
            <span className="font-caption italic text-caption text-on-surface-variant shrink-0 tabular-nums">
              {project.year}
            </span>
          )}
        </header>

        {project.description && (
          <p className="font-body text-body-md text-on-surface-variant line-clamp-2 text-pretty">
            {project.description}
          </p>
        )}

        <footer className="flex items-center justify-between gap-sm pt-xs">
          <span className="font-label text-label-sm uppercase text-primary">
            {labelOverride || project.category}
          </span>
          <span className="inline-flex items-center gap-xs font-label text-label-sm uppercase text-ink group-hover:text-primary transition-all duration-200 group-hover:translate-x-1">
            {project.videoUrl ? 'Watch Reel →' : 'View Case →'}
          </span>
        </footer>
      </article>
    </div>
  );
};
