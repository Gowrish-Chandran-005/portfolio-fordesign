import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAppReducedMotion } from './motion/ScrollReveal';
import { PageRoute } from './Navbar';

interface CrystalBackgroundProps {
  currentRoute: PageRoute;
  forceReducedMotion?: boolean;
}

type CrystalFacetVariant = 'prism' | 'crown' | 'kite';
type CrystalTint = 'champagne' | 'burgundy' | 'warm-grey';

interface CrystalSpec {
  id: string;
  /** Viewport percentage x (0-100) */
  x: number;
  /** Viewport percentage y (0-100) */
  y: number;
  /** Pixel size (small & refined: 18–34px) */
  size: number;
  /** Base resting rotation in degrees */
  rotate: number;
  /** Subtle base opacity */
  opacity: number;
  /** Facet geometry variant */
  variant: CrystalFacetVariant;
  /** Subtle accent highlight color on hover/proximity */
  tint: CrystalTint;
  /** Show on mobile sparse static layer */
  mobileVisible?: boolean;
  /** Ambient drift track */
  floatTrack: 'a' | 'b';
  /** Negative animation delay in seconds for organic desync */
  floatDelay: number;
}

/**
 * Art-directed peripheral clusters:
 * Concentrated in outer margins and calm open breathing zones,
 * keeping central headings, copy, and artwork thumbnails clear.
 */
const CRYSTAL_FIELD: CrystalSpec[] = [
  // Top-left airy cluster
  { id: 'c1', x: 4.5, y: 14, size: 28, rotate: 12, opacity: 0.36, variant: 'crown', tint: 'champagne', mobileVisible: true, floatTrack: 'a', floatDelay: -2 },
  { id: 'c2', x: 8.5, y: 21, size: 19, rotate: -16, opacity: 0.28, variant: 'prism', tint: 'warm-grey', floatTrack: 'b', floatDelay: -7 },
  { id: 'c3', x: 3.2, y: 29, size: 22, rotate: 24, opacity: 0.3, variant: 'kite', tint: 'burgundy', floatTrack: 'a', floatDelay: -11 },

  // Top-right peripheral cluster
  { id: 'c4', x: 93.5, y: 16, size: 30, rotate: -14, opacity: 0.35, variant: 'crown', tint: 'burgundy', mobileVisible: true, floatTrack: 'b', floatDelay: -4 },
  { id: 'c5', x: 89.2, y: 24, size: 20, rotate: 18, opacity: 0.27, variant: 'prism', tint: 'champagne', floatTrack: 'a', floatDelay: -9 },
  { id: 'c6', x: 95.8, y: 31, size: 18, rotate: -8, opacity: 0.25, variant: 'kite', tint: 'warm-grey', floatTrack: 'b', floatDelay: -1 },

  // Upper-mid calm interstices
  { id: 'c7', x: 14.5, y: 42, size: 21, rotate: 9, opacity: 0.24, variant: 'prism', tint: 'champagne', floatTrack: 'a', floatDelay: -6 },
  { id: 'c8', x: 5.2, y: 52, size: 32, rotate: -18, opacity: 0.34, variant: 'crown', tint: 'warm-grey', mobileVisible: true, floatTrack: 'b', floatDelay: -13 },
  { id: 'c9', x: 9.8, y: 59, size: 18, rotate: 22, opacity: 0.26, variant: 'kite', tint: 'burgundy', floatTrack: 'a', floatDelay: -3 },

  // Right-mid peripheral cluster
  { id: 'c10', x: 86.5, y: 46, size: 22, rotate: -12, opacity: 0.24, variant: 'kite', tint: 'warm-grey', floatTrack: 'b', floatDelay: -8 },
  { id: 'c11', x: 94.2, y: 54, size: 29, rotate: 15, opacity: 0.34, variant: 'crown', tint: 'champagne', mobileVisible: true, floatTrack: 'a', floatDelay: -5 },
  { id: 'c12', x: 90.4, y: 63, size: 19, rotate: -22, opacity: 0.26, variant: 'prism', tint: 'burgundy', floatTrack: 'b', floatDelay: -12 },

  // Lower-left quiet cluster
  { id: 'c13', x: 4.8, y: 74, size: 25, rotate: 14, opacity: 0.32, variant: 'prism', tint: 'champagne', floatTrack: 'a', floatDelay: -10 },
  { id: 'c14', x: 11.2, y: 82, size: 20, rotate: -11, opacity: 0.25, variant: 'kite', tint: 'warm-grey', floatTrack: 'b', floatDelay: -2 },
  { id: 'c15', x: 6.4, y: 90, size: 27, rotate: 20, opacity: 0.31, variant: 'crown', tint: 'burgundy', mobileVisible: true, floatTrack: 'a', floatDelay: -6 },

  // Lower-right subtle cluster (spaced clear of fixed Drifter companion)
  { id: 'c16', x: 82.5, y: 76, size: 20, rotate: -15, opacity: 0.24, variant: 'prism', tint: 'warm-grey', floatTrack: 'b', floatDelay: -14 },
  { id: 'c17', x: 94.8, y: 73, size: 24, rotate: 10, opacity: 0.29, variant: 'kite', tint: 'champagne', floatTrack: 'a', floatDelay: -4 },

  // Subtle top-center breathing accent above fold gap
  { id: 'c18', x: 52.5, y: 11.5, size: 18, rotate: 6, opacity: 0.21, variant: 'prism', tint: 'champagne', floatTrack: 'b', floatDelay: -9 },
];

const ROUTE_OFFSETS: Record<PageRoute, { dx: number; dy: number }> = {
  home: { dx: 0, dy: 0 },
  work: { dx: 0.8, dy: 1.5 },
  services: { dx: -0.4, dy: 1.8 },
  project: { dx: -0.6, dy: 2.2 },
  about: { dx: 0.5, dy: -1.2 },
  contact: { dx: -0.7, dy: 1.0 },
  drifter: { dx: 0.4, dy: -0.8 },
  'not-found': { dx: 0, dy: 0 },
};

const TINT_COLORS: Record<
  CrystalTint,
  {
    strokeRest: string;
    strokeActive: string;
    fillBase: string;
    facetLight: string;
    facetShade: string;
    glintFill: string;
  }
> = {
  champagne: {
    strokeRest: 'rgba(169, 162, 154, 0.52)',
    strokeActive: 'rgba(198, 164, 106, 0.82)',
    fillBase: 'rgba(255, 255, 255, 0.45)',
    facetLight: 'rgba(255, 255, 255, 0.72)',
    facetShade: 'rgba(232, 220, 196, 0.42)',
    glintFill: 'rgba(198, 164, 106, 0.34)',
  },
  burgundy: {
    strokeRest: 'rgba(169, 162, 154, 0.5)',
    strokeActive: 'rgba(119, 36, 50, 0.68)',
    fillBase: 'rgba(255, 255, 255, 0.42)',
    facetLight: 'rgba(255, 255, 255, 0.7)',
    facetShade: 'rgba(235, 207, 200, 0.38)',
    glintFill: 'rgba(119, 36, 50, 0.22)',
  },
  'warm-grey': {
    strokeRest: 'rgba(169, 162, 154, 0.48)',
    strokeActive: 'rgba(95, 88, 82, 0.7)',
    fillBase: 'rgba(247, 245, 240, 0.5)',
    facetLight: 'rgba(255, 255, 255, 0.74)',
    facetShade: 'rgba(169, 162, 154, 0.22)',
    glintFill: 'rgba(198, 164, 106, 0.28)',
  },
};

const CrystalSvg: React.FC<{
  variant: CrystalFacetVariant;
  tint: CrystalTint;
  size: number;
}> = React.memo(({ variant, tint, size }) => {
  const palette = TINT_COLORS[tint];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="block overflow-visible"
      aria-hidden="true"
    >
      {/* Outer translucent crystal body */}
      <polygon
        points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
        fill={palette.fillBase}
        stroke={palette.strokeRest}
        strokeWidth="1"
        strokeLinejoin="round"
        className="crystal-outer-stroke transition-[stroke] duration-300"
      />

      {variant === 'crown' && (
        <>
          {/* Upper-left illuminated facet */}
          <polygon
            points="24,3 6,13.5 14.5,18.5 24,12.5"
            fill={palette.facetLight}
          />
          {/* Lower-right subtle warm shadow facet */}
          <polygon
            points="42,34.5 24,45 24,35.5 33.5,29.5"
            fill={palette.facetShade}
          />
          {/* Inner faceted table */}
          <polygon
            points="24,12.5 33.5,18.5 33.5,29.5 24,35.5 14.5,29.5 14.5,18.5"
            fill="rgba(255,255,255,0.28)"
            stroke={palette.strokeRest}
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
          {/* Precision crystal facet ribs */}
          <line x1="24" y1="3" x2="24" y2="12.5" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="42" y1="13.5" x2="33.5" y2="18.5" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="42" y1="34.5" x2="33.5" y2="29.5" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="24" y1="45" x2="24" y2="35.5" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="6" y1="34.5" x2="14.5" y2="29.5" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="6" y1="13.5" x2="14.5" y2="18.5" stroke={palette.strokeRest} strokeWidth="0.6" />
        </>
      )}

      {variant === 'prism' && (
        <>
          {/* Diagonal split crystal plane */}
          <polygon points="24,3 42,13.5 24,24 6,13.5" fill={palette.facetLight} />
          <polygon points="42,13.5 42,34.5 24,45 24,24" fill={palette.facetShade} />
          <line x1="6" y1="13.5" x2="24" y2="24" stroke={palette.strokeRest} strokeWidth="0.65" />
          <line x1="42" y1="13.5" x2="24" y2="24" stroke={palette.strokeRest} strokeWidth="0.65" />
          <line x1="24" y1="24" x2="24" y2="45" stroke={palette.strokeRest} strokeWidth="0.65" />
        </>
      )}

      {variant === 'kite' && (
        <>
          {/* Elongated internal diamond facet */}
          <polygon points="24,3 35,24 24,45 13,24" fill={palette.facetLight} />
          <polygon points="35,24 42,34.5 24,45" fill={palette.facetShade} />
          <line x1="24" y1="3" x2="35" y2="24" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="24" y1="3" x2="13" y2="24" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="6" y1="13.5" x2="13" y2="24" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="42" y1="13.5" x2="35" y2="24" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="13" y1="24" x2="24" y2="45" stroke={palette.strokeRest} strokeWidth="0.6" />
          <line x1="35" y1="24" x2="24" y2="45" stroke={palette.strokeRest} strokeWidth="0.6" />
        </>
      )}

      {/* Light-catching inner reflection facet (revealed smoothly on hover/proximity) */}
      <polygon
        points="24,3 42,13.5 24,24 14.5,18.5"
        fill={palette.glintFill}
        className="crystal-glint crystal-facet-glint"
        style={{ opacity: 0 }}
      />
      {/* Delicate specular edge glint */}
      <polyline
        points="11,16 24,8.5 36.5,15.8"
        stroke="rgba(255, 255, 255, 0.9)"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="crystal-specular crystal-facet-glint"
        style={{ opacity: 0.25 }}
      />
    </svg>
  );
});

CrystalSvg.displayName = 'CrystalSvg';

export const CrystalBackground: React.FC<CrystalBackgroundProps> = ({
  currentRoute,
  forceReducedMotion = false,
}) => {
  const reducedMotion = useAppReducedMotion() || forceReducedMotion;
  const [isDesktopFinePointer, setIsDesktopFinePointer] = useState(false);

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const centersRef = useRef<{ x: number; y: number; radius: number }[]>([]);

  useEffect(() => {
    const checkViewport = () => {
      const wide = window.innerWidth >= 768;
      const fine =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(pointer: fine)').matches
          : true;
      setIsDesktopFinePointer(wide && fine);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const visibleCrystals = useMemo(() => {
    const offset = ROUTE_OFFSETS[currentRoute] || ROUTE_OFFSETS.home;
    const baseList = isDesktopFinePointer
      ? CRYSTAL_FIELD
      : CRYSTAL_FIELD.filter((c) => c.mobileVisible);

    return baseList.map((crystal, idx) => {
      const sign = idx % 2 === 0 ? 1 : -1;
      return {
        ...crystal,
        x: Math.min(97, Math.max(2.5, crystal.x + offset.dx * sign)),
        y: Math.min(94, Math.max(7, crystal.y + offset.dy * sign)),
      };
    });
  }, [currentRoute, isDesktopFinePointer]);

  useEffect(() => {
    if (!isDesktopFinePointer) return;

    const computeCenters = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      centersRef.current = visibleCrystals.map((c) => ({
        x: (c.x / 100) * vw,
        y: (c.y / 100) * vh,
        radius: c.size / 2,
      }));
    };

    computeCenters();
    window.addEventListener('resize', computeCenters, { passive: true });

    let rafId: number | null = null;
    let pointerX = -9999;
    let pointerY = -9999;

    const PROXIMITY_RADIUS = 155;

    const applyFrame = () => {
      rafId = null;
      const centers = centersRef.current;

      for (let i = 0; i < visibleCrystals.length; i++) {
        const el = itemRefs.current[i];
        const crystal = visibleCrystals[i];
        const center = centers[i];
        if (!el || !center) continue;

        const glintEl = el.querySelector<SVGElement>('.crystal-glint');
        const specEl = el.querySelector<SVGElement>('.crystal-specular');
        const strokeEl = el.querySelector<SVGElement>('.crystal-outer-stroke');
        const palette = TINT_COLORS[crystal.tint];

        const dx = center.x - pointerX;
        const dy = center.y - pointerY;
        const dist = Math.hypot(dx, dy);

        const hoverHitRadius = center.radius + 18;

        if (dist <= hoverHitRadius) {
          // Direct hover: crystal catches light, scales gently to ~1.2x, subtle rotation
          const scale = reducedMotion ? 1.04 : 1.2;
          const rotDelta = reducedMotion ? 0 : crystal.rotate >= 0 ? 9 : -9;
          el.style.transform = `translate3d(0px, 0px, 0) rotate(${crystal.rotate + rotDelta}deg) scale(${scale})`;
          el.style.opacity = String(Math.min(0.86, crystal.opacity + 0.46));
          if (glintEl) glintEl.style.opacity = '0.9';
          if (specEl) specEl.style.opacity = '0.95';
          if (strokeEl) strokeEl.style.stroke = palette.strokeActive;
        } else if (dist < PROXIMITY_RADIUS) {
          // Restrained near-cursor proximity: subtle brightening & gentle 3-6px drift away
          const linear = 1 - dist / PROXIMITY_RADIUS;
          const ease = linear * linear;

          const push = reducedMotion ? 0 : ease * 6.5;
          const nx = dist > 0 ? (dx / dist) * push : 0;
          const ny = dist > 0 ? (dy / dist) * push : 0;
          const scale = reducedMotion ? 1 : 1 + ease * 0.1;
          const rotDelta = reducedMotion ? 0 : (crystal.rotate >= 0 ? 5 : -5) * ease;

          el.style.transform = `translate3d(${nx.toFixed(2)}px, ${ny.toFixed(2)}px, 0) rotate(${(crystal.rotate + rotDelta).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = String(Math.min(0.72, crystal.opacity + ease * 0.3));
          if (glintEl) glintEl.style.opacity = (ease * 0.65).toFixed(2);
          if (specEl) specEl.style.opacity = (0.25 + ease * 0.55).toFixed(2);
          if (strokeEl) {
            strokeEl.style.stroke = ease > 0.35 ? palette.strokeActive : palette.strokeRest;
          }
        } else {
          // Rest state
          el.style.transform = `translate3d(0px, 0px, 0) rotate(${crystal.rotate}deg) scale(1)`;
          el.style.opacity = String(crystal.opacity);
          if (glintEl) glintEl.style.opacity = '0';
          if (specEl) specEl.style.opacity = '0.25';
          if (strokeEl) strokeEl.style.stroke = palette.strokeRest;
        }
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      scheduleFrame();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('resize', computeCenters);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isDesktopFinePointer, reducedMotion, visibleCrystals]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {visibleCrystals.map((crystal, idx) => {
        const shouldAmbientFloat = isDesktopFinePointer && !reducedMotion;
        const floatClass = shouldAmbientFloat
          ? crystal.floatTrack === 'a'
            ? 'crystal-ambient-a'
            : 'crystal-ambient-b'
          : '';

        return (
          <div
            key={crystal.id}
            style={{
              left: `${crystal.x}%`,
              top: `${crystal.y}%`,
              marginLeft: `-${crystal.size / 2}px`,
              marginTop: `-${crystal.size / 2}px`,
            }}
            className="absolute transition-[left,top] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <div
              className={floatClass}
              style={
                shouldAmbientFloat
                  ? { animationDelay: `${crystal.floatDelay}s` }
                  : undefined
              }
            >
              <div
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="crystal-interactive"
                style={{
                  transform: `translate3d(0px, 0px, 0) rotate(${crystal.rotate}deg) scale(1)`,
                  opacity: crystal.opacity,
                }}
              >
                <CrystalSvg
                  variant={crystal.variant}
                  tint={crystal.tint}
                  size={crystal.size}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
