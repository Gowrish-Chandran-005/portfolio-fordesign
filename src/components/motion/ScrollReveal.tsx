import React, { createContext, useContext } from 'react';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import {
  createRevealTransition,
  EDITORIAL_EASE,
  MOTION_DURATION,
  REVEAL_VARIANTS,
  RevealVariant,
  STAGGER_TIMING,
  VIEWPORT_ARTWORK,
  VIEWPORT_CARD,
  VIEWPORT_DEFAULT,
} from './motionConfig';

const ReducedMotionContext = createContext<boolean>(false);

export const useAppReducedMotion = (): boolean => {
  const forced = useContext(ReducedMotionContext);
  const systemReduced = useReducedMotion();
  return forced || Boolean(systemReduced);
};

interface MotionProviderProps {
  forceReducedMotion?: boolean;
  children: React.ReactNode;
}

export const MotionProvider: React.FC<MotionProviderProps> = ({
  forceReducedMotion = false,
  children,
}) => {
  return (
    <ReducedMotionContext.Provider value={forceReducedMotion}>
      <MotionConfig reducedMotion={forceReducedMotion ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </ReducedMotionContext.Provider>
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  amount?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = 'default',
  delay = 0,
  duration,
  immediate = false,
  amount,
  className,
}) => {
  const reduced = useAppReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const defaultDuration =
    variant === 'artwork' || variant === 'heading'
      ? MOTION_DURATION.slow
      : variant === 'fadeIn'
      ? MOTION_DURATION.fast
      : MOTION_DURATION.base;

  const viewport =
    amount !== undefined
      ? { once: true, amount }
      : variant === 'card'
      ? VIEWPORT_CARD
      : variant === 'artwork'
      ? VIEWPORT_ARTWORK
      : VIEWPORT_DEFAULT;

  const transition = createRevealTransition(duration ?? defaultDuration, delay);

  if (immediate) {
    return (
      <motion.div
        className={className}
        variants={REVEAL_VARIANTS[variant]}
        initial="hidden"
        animate="visible"
        transition={transition}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={REVEAL_VARIANTS[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      transition={transition}
    >
      {children}
    </motion.div>
  );
};

export const FadeIn: React.FC<Omit<ScrollRevealProps, 'variant'>> = (props) => (
  <ScrollReveal {...props} variant="fadeIn" />
);

export const SlideUp: React.FC<Omit<ScrollRevealProps, 'variant'>> = (props) => (
  <ScrollReveal {...props} variant="slideUp" />
);

export const ScaleReveal: React.FC<
  Omit<ScrollRevealProps, 'variant'> & { kind?: 'artwork' | 'illustration' }
> = ({ kind = 'artwork', ...props }) => <ScrollReveal {...props} variant={kind} />;

interface StaggerContainerProps {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
  amount?: number;
  className?: string;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  stagger = STAGGER_TIMING.base,
  delayChildren = 0.04,
  immediate = false,
  amount = VIEWPORT_DEFAULT.amount,
  className,
}) => {
  const reduced = useAppReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  duration?: number;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  variant = 'slideUp',
  duration = MOTION_DURATION.base,
  className,
}) => {
  const reduced = useAppReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const baseVariant = REVEAL_VARIANTS[variant];
  const itemVariants = {
    hidden: baseVariant.hidden,
    visible: {
      ...baseVariant.visible,
      transition: {
        duration,
        ease: EDITORIAL_EASE,
      },
    },
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
};
