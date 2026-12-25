'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';

type TransitionPhase = 'idle' | 'closing' | 'opening';

interface TransitionOptions {
  sectionId?: string;
  label?: string;
}

interface PageTransitionContextValue {
  navigateWithTransition: (href: string, options?: TransitionOptions) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigateWithTransition: () => {},
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

const CLOSE_DURATION_MS = 800;
const OPEN_DURATION_MS = 900;

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [phase, setPhase] = useState<TransitionPhase>('idle');

  const isTransitioningRef = useRef(false);
  const pendingSectionRef = useRef<string | null>(null);
  const pendingRouteRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrollToSectionInstant = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
    }
  }, []);

  const finishOpening = useCallback(() => {
    setPhase('opening');
    const t = window.setTimeout(() => {
      setPhase('idle');
      isTransitioningRef.current = false;
    }, OPEN_DURATION_MS);
    timersRef.current.push(t);
  }, []);

  // When pathname changes while a route transition is pending, position scroll & open curtain
  useEffect(() => {
    if (!isTransitioningRef.current || !pendingRouteRef.current) return;

    const targetPath = pendingRouteRef.current.split('#')[0] || '/';
    if (pathname === targetPath) {
      pendingRouteRef.current = null;
      const sectionId = pendingSectionRef.current;
      pendingSectionRef.current = null;

      // Allow DOM to settle for one frame before positioning and opening
      requestAnimationFrame(() => {
        if (sectionId) {
          scrollToSectionInstant(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
        finishOpening();
      });
    }
  }, [pathname, scrollToSectionInstant, finishOpening]);

  // Safety cleanup on unmount
  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const navigateWithTransition = useCallback(
    (href: string, options?: TransitionOptions) => {
      if (isTransitioningRef.current) return;

      const targetSection = options?.sectionId;
      const cleanHrefPath = href.split('#')[0] || '/';

      // Respect prefers-reduced-motion
      if (prefersReducedMotion()) {
        if (pathname === cleanHrefPath && targetSection) {
          scrollToSectionInstant(targetSection);
        } else {
          router.push(href);
        }
        return;
      }

      clearAllTimers();
      isTransitioningRef.current = true;
      setPhase('closing');

      const t = window.setTimeout(() => {
        // Case 1: Same-page section navigation (e.g., Home -> Skills / Certificates / Contact / Top)
        if (pathname === cleanHrefPath && targetSection) {
          scrollToSectionInstant(targetSection);
          finishOpening();
          return;
        }

        // Case 2: Already on exact target route without sectionId
        if (pathname === cleanHrefPath && !targetSection) {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          finishOpening();
          return;
        }

        // Case 3: Cross-route navigation
        pendingRouteRef.current = href;
        pendingSectionRef.current = targetSection || null;
        router.push(targetSection ? cleanHrefPath : href);

        // Fallback safety timer in case route doesn't trigger pathname change
        const fallback = window.setTimeout(() => {
          if (isTransitioningRef.current) {
            pendingRouteRef.current = null;
            pendingSectionRef.current = null;
            finishOpening();
          }
        }, 1200);
        timersRef.current.push(fallback);
      }, CLOSE_DURATION_MS);

      timersRef.current.push(t);
    },
    [pathname, router, clearAllTimers, scrollToSectionInstant, finishOpening]
  );

  return (
    <PageTransitionContext.Provider
      value={{
        navigateWithTransition,
        isTransitioning: phase !== 'idle',
      }}
    >
      {children}

      {/* Exact Split-Panel Transition Overlay matching AnimatedNavigation */}
      {phase !== 'idle' && (
        <div
          aria-hidden="true"
          className={`pt-split-overlay pt-split-overlay--${phase}`}
        >
          <div className="pt-panel pt-panel--top" />
          <div className="pt-panel pt-panel--bottom" />
        </div>
      )}

      <style jsx>{`
        .pt-split-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: all;
          overflow: hidden;
        }

        .pt-panel {
          position: absolute;
          left: 0;
          width: 100%;
          height: 50.5vh;
          height: 50.5dvh;
          background-color: #faf9f6;
          will-change: transform;
        }

        .pt-panel--top {
          top: 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .pt-panel--bottom {
          bottom: 0;
          border-top: 1px solid rgba(0, 0, 0, 0.05);
        }

        .pt-split-overlay--closing .pt-panel--top {
          animation: ptTopClose ${CLOSE_DURATION_MS}ms cubic-bezier(0.5, 0, 0.5, 1) forwards;
        }

        .pt-split-overlay--closing .pt-panel--bottom {
          animation: ptBottomClose ${CLOSE_DURATION_MS}ms cubic-bezier(0.5, 0, 0.5, 1) forwards;
        }

        .pt-split-overlay--opening .pt-panel--top {
          animation: ptTopOpen ${OPEN_DURATION_MS}ms cubic-bezier(0.5, 0, 0.5, 1) forwards;
        }

        .pt-split-overlay--opening .pt-panel--bottom {
          animation: ptBottomOpen ${OPEN_DURATION_MS}ms cubic-bezier(0.5, 0, 0.5, 1) forwards;
        }

        @keyframes ptTopClose {
          from {
            transform: translate3d(0, -100%, 0);
          }
          to {
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes ptBottomClose {
          from {
            transform: translate3d(0, 100%, 0);
          }
          to {
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes ptTopOpen {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(0, -100%, 0);
          }
        }

        @keyframes ptBottomOpen {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(0, 100%, 0);
          }
        }
      `}</style>
    </PageTransitionContext.Provider>
  );
}
