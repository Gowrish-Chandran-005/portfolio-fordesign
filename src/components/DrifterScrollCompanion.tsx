import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { DRIFTER_IMAGES } from '../data/portfolioData';
import { EDITORIAL_EASE } from './motion/motionConfig';
import { useAppReducedMotion } from './motion/ScrollReveal';
import { PageRoute } from './Navbar';
import { ResilientImage } from './ResilientImage';

interface DrifterScrollCompanionProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  forceReducedMotion?: boolean;
}

interface ScrollStage {
  id: number;
  label: string;
  bubble: string;
  hoverBubble: string;
  image: string;
  animClass: string;
  bgClass: string;
}

function getContextualInitialStage(route: PageRoute): ScrollStage {
  switch (route) {
    case 'work':
      return {
        id: 0,
        label: 'Curating',
        bubble: '"Take a look around."',
        hoverBubble: '"Filter or inspect any piece."',
        image: DRIFTER_IMAGES.pointing,
        animClass: 'animate-drifter-idle',
        bgClass: 'bg-blob-peach',
      };
    case 'services':
      return {
        id: 0,
        label: 'Offering',
        bubble: '"Pick what fits."',
        hoverBubble: '"Services & deliverables below."',
        image: DRIFTER_IMAGES.pointing,
        animClass: 'animate-drifter-idle',
        bgClass: 'bg-blob-sand',
      };
    case 'project':
      return {
        id: 0,
        label: 'Reading',
        bubble: '"Dive into the process."',
        hoverBubble: '"Scroll through the case study."',
        image: DRIFTER_IMAGES.crate,
        animClass: 'animate-drifter-idle',
        bgClass: 'bg-blob-sand',
      };
    case 'about':
      return {
        id: 0,
        label: 'Relaxing',
        bubble: '"Pleased to meet ya."',
        hoverBubble: '"Tools, timeline & stickers below."',
        image: DRIFTER_IMAGES.crate,
        animClass: 'animate-drifter-idle',
        bgClass: 'bg-blob-rose',
      };
    case 'contact':
      return {
        id: 0,
        label: 'Directing',
        bubble: '"Right this way."',
        hoverBubble: '"Drop a note anytime."',
        image: DRIFTER_IMAGES.pointing,
        animClass: 'animate-drifter-idle',
        bgClass: 'bg-blob-peach',
      };
    case 'drifter':
      return {
        id: 0,
        label: 'Posing',
        bubble: '"That\'s my good side."',
        hoverBubble: '"Master pose & state reference."',
        image: DRIFTER_IMAGES.signboard,
        animClass: 'animate-drifter-idle',
        bgClass: 'bg-blob-sand',
      };
    case 'home':
    default:
      return {
        id: 0,
        label: 'Howdy',
        bubble: '"Scroll to trail along ↓"',
        hoverBubble: '"Scroll on down, partner!"',
        image: DRIFTER_IMAGES.signboard,
        animClass: 'animate-drifter-idle',
        bgClass: 'bg-blob-peach',
      };
  }
}

const MID_TO_END_STAGES: ScrollStage[] = [
  {
    id: 1,
    label: 'Scouting',
    bubble: '"Take a look around."',
    hoverBubble: '"Hover any card for a closer look."',
    image: DRIFTER_IMAGES.pointing,
    animClass: 'animate-drifter-walk',
    bgClass: 'bg-blob-sand',
  },
  {
    id: 2,
    label: 'Cruising',
    bubble: '"Craft in every detail."',
    hoverBubble: '"Keep scrolling for more."',
    image: DRIFTER_IMAGES.crate,
    animClass: 'animate-drifter-sway',
    bgClass: 'bg-blob-rose',
  },
  {
    id: 3,
    label: 'Striding',
    bubble: '"Nearly through the folio."',
    hoverBubble: '"Almost at the bottom!"',
    image: DRIFTER_IMAGES.pointing,
    animClass: 'animate-drifter-stride',
    bgClass: 'bg-blob-peach',
  },
  {
    id: 4,
    label: 'Arrived',
    bubble: '"Made it! Got a project?"',
    hoverBubble: '"Click to return to top ↑"',
    image: DRIFTER_IMAGES.signboard,
    animClass: 'animate-drifter-celebrate',
    bgClass: 'bg-secondary',
  },
];

export const DrifterScrollCompanion: React.FC<DrifterScrollCompanionProps> = ({
  currentRoute,
  onNavigate,
  forceReducedMotion = false,
}) => {
  const reducedMotion = useAppReducedMotion() || forceReducedMotion;
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollDir, setScrollDir] = useState<'down' | 'up' | 'idle'>('idle');
  const [isScrolling, setIsScrolling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<number | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      setScrollProgress(progress);

      if (Math.abs(scrollY - lastScrollY.current) > 2) {
        setScrollDir(scrollY > lastScrollY.current ? 'down' : 'up');
        setIsScrolling(true);
        lastScrollY.current = scrollY;

        if (scrollTimeout.current) {
          window.clearTimeout(scrollTimeout.current);
        }
        scrollTimeout.current = window.setTimeout(() => {
          setIsScrolling(false);
          setScrollDir('idle');
        }, 280);
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      if (scrollTimeout.current) window.clearTimeout(scrollTimeout.current);
    };
  }, [currentRoute]);

  const stageIndex =
    scrollProgress < 0.16
      ? 0
      : scrollProgress < 0.42
      ? 1
      : scrollProgress < 0.68
      ? 2
      : scrollProgress < 0.88
      ? 3
      : 4;

  const stage =
    stageIndex === 0
      ? getContextualInitialStage(currentRoute)
      : MID_TO_END_STAGES[stageIndex - 1];

  const handleCharacterClick = () => {
    if (stageIndex === 4) {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    } else if (currentRoute !== 'drifter') {
      onNavigate('drifter');
    } else {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - scrollProgress);

  const dynamicScrollTransform =
    reducedMotion || !isScrolling
      ? ''
      : scrollDir === 'down'
      ? 'translate-y-0.5 rotate-1'
      : '-translate-y-0.5 -rotate-1';

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40">
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          aria-label="Show The Drifter companion"
          className="group inline-flex items-center gap-xs bg-blob-peach border-2 border-ink rounded-full px-md py-sm shadow-hard-sm btn-tactile cursor-pointer"
        >
          <ResilientImage
            src={stage.image}
            alt="The Drifter"
            className="w-7 h-7 rounded-full object-cover object-top border border-ink"
          />
          <span className="font-caption italic text-caption text-ink tabular-nums">
            Drifter ({Math.round(scrollProgress * 100)}%)
          </span>
        </button>
      </div>
    );
  }

  return (
    <motion.aside
      aria-label="The Drifter scroll companion"
      initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.25, ease: EDITORIAL_EASE }}
      className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-xs pointer-events-none select-none"
    >
      {/* Speech Bubble */}
      <div
        key={`${currentRoute}-${stage.id}-${isHovered ? 'hover' : 'base'}`}
        className={`hidden sm:block pointer-events-auto bg-surface-card border-2 border-ink rounded-full px-md py-xs shadow-hard-sm max-w-[200px] md:max-w-[230px] transition-all duration-200 ${
          reducedMotion ? '' : 'animate-bubble-pop'
        } ${isHovered ? '-translate-y-0.5 shadow-hard' : ''}`}
      >
        <p className="font-caption italic text-caption text-ink leading-snug text-right">
          {isHovered ? stage.hoverBubble : stage.bubble}
        </p>
      </div>

      {/* Main Fixed Character Medallion */}
      <div
        className="relative pointer-events-auto group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Minimize button (visible on touch/mobile and on hover/focus on desktop) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsMinimized(true);
          }}
          aria-label="Minimize The Drifter"
          title="Minimize"
          className="absolute -top-2 -left-2 z-20 w-7 h-7 rounded-full bg-surface-card border-2 border-ink text-ink inline-flex items-center justify-center shadow-hard-sm opacity-90 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-150 hover:bg-primary hover:text-on-primary cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">close</span>
        </button>

        {/* Scroll Depth Badge */}
        <div
          aria-hidden="true"
          className="absolute -bottom-1 -left-2 sm:-left-3 z-20 bg-surface-card border-2 border-ink rounded-full px-1.5 sm:px-sm py-0.5 shadow-hard-sm transition-transform duration-200 group-hover:scale-105"
        >
          <span className="font-label text-[10px] uppercase text-primary tabular-nums block leading-tight">
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>

        <button
          type="button"
          onClick={handleCharacterClick}
          title={
            stageIndex === 4
              ? 'Scroll back to top'
              : 'Open The Drifter Pose & Motion Sheet'
          }
          className={`relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full border-2 border-ink ${stage.bgClass} shadow-hard flex items-center justify-center overflow-visible cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:shadow-hard-lg active:translate-y-0 active:shadow-hard-sm ${dynamicScrollTransform}`}
        >
          {/* Circular Scroll Progress Ring */}
          <svg
            className="absolute -inset-1 sm:-inset-1.5 w-[calc(100%+8px)] h-[calc(100%+8px)] sm:w-[calc(100%+12px)] sm:h-[calc(100%+12px)] -rotate-90 pointer-events-none"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r={ringRadius}
              fill="none"
              stroke="rgba(42, 34, 32, 0.14)"
              strokeWidth="4"
            />
            <circle
              cx="50"
              cy="50"
              r={ringRadius}
              fill="none"
              stroke="#772432"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-150 ease-out"
            />
          </svg>

          {/* Character Image with Smooth Scroll-Stage Transition */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden flex items-center justify-center">
            <ResilientImage
              key={`${currentRoute}-${stage.id}`}
              src={stage.image}
              alt={`The Drifter — ${stage.label}`}
              className={`w-14 h-16 sm:w-16 sm:h-20 md:w-20 md:h-24 lg:w-24 lg:h-28 object-contain mix-blend-multiply transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                reducedMotion
                  ? ''
                  : isHovered
                  ? 'scale-105 -rotate-3'
                  : stage.animClass
              }`}
            />
          </div>
        </button>
      </div>
    </motion.aside>
  );
};
