import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'fade';

interface RevealGroupContextValue {
  isGroupVisible: boolean;
  isStackedMobile: boolean;
  staggerMs: number;
}

const RevealGroupContext = createContext<RevealGroupContextValue | null>(null);

interface ScrollRevealGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerMs?: number;
}

/**
 * Coordinates child <ScrollReveal step={n}> elements so that on desktop/tablet
 * (where items sit side-by-side or in a section), the entire group triggers
 * from a single scroll threshold and reveals in strict sequential order:
 * step 0 -> step 1 -> step 2 -> step 3.
 *
 * On narrow mobile screens (< 768px) where cards stack vertically across
 * multiple viewport heights, each child falls back to its own scroll trigger
 * with zero artificial delay so cards appear right as you scroll to them.
 */
export const ScrollRevealGroup: React.FC<ScrollRevealGroupProps> = ({
  children,
  className = '',
  staggerMs = 150
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isStackedMobile, setIsStackedMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });
  const [isGroupVisible, setIsGroupVisible] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const onResize = () => setIsStackedMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (isGroupVisible || isStackedMobile) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsGroupVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsGroupVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -60px 0px'
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isGroupVisible, isStackedMobile]);

  return (
    <RevealGroupContext.Provider value={{ isGroupVisible, isStackedMobile, staggerMs }}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </RevealGroupContext.Provider>
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  /** Sequential order index inside a <ScrollRevealGroup> (0, 1, 2, ...). */
  step?: number;
  /** Optional explicit delay override in ms (ignored on stacked mobile). */
  delay?: number;
  duration?: number;
  distance?: number;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  step = 0,
  delay,
  duration = 900,
  distance = 22
}) => {
  const group = useContext(RevealGroupContext);
  const ref = useRef<HTMLDivElement | null>(null);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const useGroupTrigger = Boolean(group && !group.isStackedMobile);

  const [selfVisible, setSelfVisible] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (useGroupTrigger || selfVisible) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setSelfVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSelfVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [useGroupTrigger, selfVisible]);

  const isVisible = reducedMotion || (useGroupTrigger ? Boolean(group?.isGroupVisible) : selfVisible);
  const effectiveDelay = reducedMotion
    ? 0
    : useGroupTrigger
    ? delay ?? step * (group?.staggerMs ?? 150)
    : delay ?? 0;

  const hiddenTransform = (() => {
    switch (direction) {
      case 'up':
        return `translate3d(0, ${distance}px, 0)`;
      case 'down':
        return `translate3d(0, -${distance}px, 0)`;
      case 'left':
        return `translate3d(${distance}px, 0, 0)`;
      case 'right':
        return `translate3d(-${distance}px, 0, 0)`;
      case 'fade':
        return 'translate3d(0, 0, 0)';
    }
  })();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${effectiveDelay}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform'
      }}
    >
      {children}
    </div>
  );
};
