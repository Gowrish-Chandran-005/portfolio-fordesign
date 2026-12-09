import React from 'react';

interface MarqueeRibbonProps {
  compact?: boolean;
  forceReducedMotion?: boolean;
}

export const MarqueeRibbon: React.FC<MarqueeRibbonProps> = ({
  compact = false,
  forceReducedMotion = false,
}) => {
  const phrase = 'GOWRISH ✦ POSTERS ✦ TYPE ✦ IDENTITY ✦ ILLUSTRATION ✦ ';

  return (
    <div className={`relative overflow-hidden ${compact ? 'py-sm -mx-md my-md' : 'py-md -mx-md sm:-mx-lg md:-mx-xl lg:-mx-3xl my-lg'}`}>
      <div
        className={`bg-secondary border-y-2 border-ink ${
          compact ? 'py-xs' : 'py-sm'
        } -rotate-3 scale-105 flex items-center overflow-hidden`}
      >
        <div
          className={`flex whitespace-nowrap ${
            forceReducedMotion ? '' : 'animate-marquee'
          }`}
        >
          <p className="font-display text-display-md-mobile text-on-secondary uppercase tracking-wide pr-md">
            {phrase.repeat(4)}
          </p>
          <p
            aria-hidden="true"
            className="font-display text-display-md-mobile text-on-secondary uppercase tracking-wide pr-md"
          >
            {phrase.repeat(4)}
          </p>
        </div>
      </div>
    </div>
  );
};
