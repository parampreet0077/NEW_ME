'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { usePageTransition } from '@/components/transitions/PageTransitionProvider';

interface NavItem {
  readonly id: string;
  readonly name: string;
  readonly href: string;
  readonly sectionId?: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: '01', name: 'HOME', href: '/', sectionId: 'top' },
  { id: '02', name: 'PROJECTS', href: '/projects', sectionId: 'projects-teaser' },
  { id: '03', name: 'SKILLS', href: '/#skills-section', sectionId: 'skills-section' },
  { id: '04', name: 'CERTIFICATES', href: '/#certificates', sectionId: 'certificates' },
  { id: '05', name: 'FREELANCE', href: '/freelance', sectionId: 'freelance' },
  { id: '06', name: 'GRAPHICS', href: '/graphics' },
  { id: '07', name: 'CONTACT', href: '/#footer', sectionId: 'footer' },
];

export default function AnimatedNavigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const pathname = usePathname();
  const { navigateWithTransition } = usePageTransition();

  // Lock body scroll when full-screen menu is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      const originalPaddingRight = document.body.style.paddingRight;
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }

      return () => {
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }
  }, [isOpen]);

  // Keyboard accessibility: Escape key closes menu & restores button focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Handle unified close-and-open transition for both section & route navigation
  const handleNavigate = useCallback(
    (e: React.MouseEvent, item: NavItem) => {
      e.preventDefault();
      closeMenu();

      const isSectionOnly =
        item.sectionId === 'top' ||
        item.sectionId === 'skills-section' ||
        item.sectionId === 'certificates' ||
        item.sectionId === 'footer';

      if (isSectionOnly) {
        navigateWithTransition('/', {
          sectionId: item.sectionId,
          label: item.name,
        });
      } else {
        navigateWithTransition(item.href, {
          label: item.name,
        });
      }
    },
    [closeMenu, navigateWithTransition]
  );

  const getIsActive = (item: NavItem): boolean => {
    if (item.href === '/' && pathname === '/') return true;
    if (item.href === '/projects' && pathname.startsWith('/projects')) return true;
    if (item.href === '/#certificates' && pathname.startsWith('/certificates')) return true;
    if (item.href === '/freelance' && pathname.startsWith('/freelance')) return true;
    if (item.href === '/graphics' && pathname.startsWith('/graphics')) return true;
    if (item.href === '/#footer' && pathname === '/contact') return true;
    return false;
  };

  return (
    <div
      id="portfolio-navigation"
      className={`nav-wrapper ${isOpen ? 'menu-open' : 'menu-closed'}`}
      data-menu={isOpen ? 'open' : 'closed'}
    >
      {/* ================= 1. FIXED MINIMAL SITE HEADER ================= */}
      <header className="site-header" aria-label="Site Header">
        {/* Right Side: Animated Menu Button */}
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-button"
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="animated-menu"
        >
          <span className="menu-line menu-line--top" />
          <span className="menu-line menu-line--bottom" />
        </button>
      </header>

      {/* ================= 2. FULL-SCREEN OPPOSING SPLIT-PANELS ================= */}
      <nav
        id="animated-menu"
        className="site-menu"
        aria-hidden={!isOpen}
        aria-label="Full-Screen Split-Panel Navigation"
      >
        {/* Upper Background Panel: slides down from top */}
        <div className="menu-panel menu-panel--top" />

        {/* Lower Background Panel: slides up from bottom */}
        <div className="menu-panel menu-panel--bottom" />

        {/* Menu Interactive Content Layer */}
        <div className="menu-content">
          <div className="menu-inner">
            {/* Left Column: Staggered Navigation Items */}
            <ul className="nav-list" role="menu">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = getIsActive(item);

                return (
                  <li
                    key={item.id}
                    className={`nav-item nav-item--${idx + 1}`}
                    role="none"
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleNavigate(e, item)}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      tabIndex={isOpen ? 0 : -1}
                      role="menuitem"
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span className="nav-index">{item.id}</span>
                      <span className="nav-text">
                        {item.name}
                        {/* Strike-through line animates on hover */}
                        <span className="strike-line" aria-hidden="true" />
                      </span>
                      {isActive && (
                        <span className="active-dot" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Column: Large Cormorant Garamond Editorial Typography */}
            <div className="editorial-column" aria-hidden="true">
              <div className="editorial-container">
                <span className="editorial-word word-1">
                  PARAMPREET
                </span>
                <span className="editorial-word word-2">
                  SINGH
                </span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <style jsx>{`
        .nav-wrapper {
          position: relative;
        }

        /* 1. Fixed Header */
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: max(16px, env(safe-area-inset-top)) max(18px, env(safe-area-inset-right)) 16px 20px;
          pointer-events: none;
        }

        @media (min-width: 640px) {
          .site-header {
            padding: 24px 40px;
          }
        }

        @media (min-width: 1024px) {
          .site-header {
            padding: 28px 56px;
          }
        }

        /* Menu Button */
        .menu-button {
          pointer-events: auto;
          position: relative;
          width: 48px;
          height: 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border: none;
          background: transparent;
          cursor: pointer;
          padding: 0;
          border-radius: 50%;
          transition: background-color 300ms ease, transform 200ms ease;
          -webkit-tap-highlight-color: transparent;
        }

        .menu-button:hover {
          background-color: rgba(0, 0, 0, 0.04);
        }

        .menu-button:active {
          transform: scale(0.95);
        }

        .menu-button:focus-visible {
          outline: 2px solid #1E60FF;
          outline-offset: 4px;
        }

        .menu-line {
          display: block;
          width: 24px;
          height: 1.5px;
          background-color: #111111;
          border-radius: 2px;
          transform-origin: center;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1),
            background-color 300ms ease,
            width 300ms ease;
          will-change: transform;
        }

        /* Menu open: transforms to clean X */
        .menu-open .menu-line--top {
          transform: translateY(3.75px) rotate(45deg);
        }

        .menu-open .menu-line--bottom {
          transform: translateY(-3.75px) rotate(-45deg);
        }

        .menu-closed .menu-button:hover .menu-line--top {
          transform: translateY(-1px);
        }

        .menu-closed .menu-button:hover .menu-line--bottom {
          transform: translateY(1px);
        }

        /* 2. Full-Screen Split-Panels */
        .site-menu {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          height: 100dvh;
          z-index: 90;
          pointer-events: none;
          visibility: hidden;
          transition: visibility 0s linear 800ms;
        }

        .menu-open .site-menu {
          pointer-events: auto;
          visibility: visible;
          transition: visibility 0s linear 0s;
        }

        .menu-panel {
          position: absolute;
          left: 0;
          width: 100%;
          height: 50.5vh;
          height: 50.5dvh;
          background-color: #FAF9F6;
          will-change: transform;
        }

        .menu-panel--top {
          top: 0;
          transform: translateY(-100%);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          transition: transform 750ms cubic-bezier(0.5, 0, 0.5, 1) 100ms;
        }

        .menu-panel--bottom {
          bottom: 0;
          transform: translateY(100%);
          border-top: 1px solid rgba(0, 0, 0, 0.05);
          transition: transform 750ms cubic-bezier(0.5, 0, 0.5, 1) 100ms;
        }

        .menu-open .menu-panel--top {
          transform: translateY(0);
          transition: transform 800ms cubic-bezier(0.5, 0, 0.5, 1);
        }

        .menu-open .menu-panel--bottom {
          transform: translateY(0);
          transition: transform 800ms cubic-bezier(0.5, 0, 0.5, 1);
        }

        /* 3. Menu Content Layer */
        .menu-content {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 72px 20px 32px 20px;
          box-sizing: border-box;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }

        @media (min-width: 640px) {
          .menu-content {
            padding: 90px 48px 48px 48px;
          }
        }

        @media (min-width: 1024px) {
          .menu-content {
            padding: 100px 64px 60px 64px;
          }
        }

        .menu-inner {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 40px;
        }

        @media (min-width: 1024px) {
          .menu-inner {
            flex-direction: row;
            align-items: center;
            gap: 80px;
          }
        }

        /* 4. Left Column: Staggered Navigation Items */
        .nav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex-shrink: 0;
        }

        @media (min-width: 640px) {
          .nav-list {
            gap: 16px;
          }
        }

        @media (min-width: 1024px) {
          .nav-list {
            gap: 18px;
            width: 48%;
          }
        }

        .nav-item {
          position: relative;
          transform: translateX(-40px);
          opacity: 0;
          will-change: transform, opacity;
        }

        /* Forward staggered entrance */
        .menu-open .nav-item--1 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1) 240ms,
            opacity 400ms ease 240ms;
        }

        .menu-open .nav-item--2 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1) 300ms,
            opacity 400ms ease 300ms;
        }

        .menu-open .nav-item--3 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1) 360ms,
            opacity 400ms ease 360ms;
        }

        .menu-open .nav-item--4 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1) 420ms,
            opacity 400ms ease 420ms;
        }

        .menu-open .nav-item--5 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1) 480ms,
            opacity 400ms ease 480ms;
        }

        .menu-open .nav-item--6 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1) 540ms,
            opacity 400ms ease 540ms;
        }

        .menu-open .nav-item--7 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 400ms cubic-bezier(0.5, 0, 0.5, 1) 600ms,
            opacity 400ms ease 600ms;
        }

        /* Reverse staggered exit */
        .menu-closed .nav-item--7 {
          transform: translateX(-40px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 0ms,
            opacity 250ms ease 0ms;
        }

        .menu-closed .nav-item--6 {
          transform: translateX(-40px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 25ms,
            opacity 250ms ease 25ms;
        }

        .menu-closed .nav-item--5 {
          transform: translateX(-40px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 30ms,
            opacity 250ms ease 30ms;
        }

        .menu-closed .nav-item--4 {
          transform: translateX(-40px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 60ms,
            opacity 250ms ease 60ms;
        }

        .menu-closed .nav-item--3 {
          transform: translateX(-40px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 90ms,
            opacity 250ms ease 90ms;
        }

        .menu-closed .nav-item--2 {
          transform: translateX(-40px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 120ms,
            opacity 250ms ease 120ms;
        }

        .menu-closed .nav-item--1 {
          transform: translateX(-40px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 150ms,
            opacity 250ms ease 150ms;
        }

        .nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          border: none;
          background: transparent;
          padding: 4px 0;
          margin: 0;
          font-family: var(--font-sans-inter), -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: clamp(21px, 6.2vw, 25px);
          min-height: 44px;
          font-weight: 600;
          letter-spacing: -0.02em;
          color: #777777;
          text-decoration: none;
          cursor: pointer;
          text-align: left;
          transition: color 300ms ease;
          -webkit-tap-highlight-color: transparent;
        }

        @media (min-width: 640px) {
          .nav-link {
            font-size: 34px;
          }
        }

        @media (min-width: 1024px) {
          .nav-link {
            font-size: 42px;
          }
        }

        @media (min-width: 1280px) {
          .nav-link {
            font-size: 48px;
          }
        }

        .nav-link:hover {
          color: #111111;
        }

        .nav-link:focus-visible {
          outline: 2px solid #1E60FF;
          outline-offset: 6px;
          color: #111111;
        }

        .nav-link.is-active {
          color: #111111;
          font-weight: 700;
        }

        .nav-index {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #999999;
          margin-right: 14px;
          transition: color 300ms ease;
        }

        @media (min-width: 640px) {
          .nav-index {
            font-size: 13px;
            margin-right: 20px;
          }
        }

        .nav-link:hover .nav-index,
        .nav-link.is-active .nav-index {
          color: #1E60FF;
        }

        .nav-text {
          position: relative;
          display: inline-block;
        }

        /* Strike-through line on hover */
        .strike-line {
          position: absolute;
          left: 0;
          top: 52%;
          width: 100%;
          height: 2.5px;
          background-color: #1E60FF;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 300ms cubic-bezier(0.5, 0, 0.5, 1);
          pointer-events: none;
        }

        .nav-link:hover .strike-line {
          transform: scaleX(1);
        }

        .active-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #1E60FF;
          margin-left: 14px;
          flex-shrink: 0;
          box-shadow: 0 0 10px rgba(30, 96, 255, 0.5);
        }

        /* 5. Right Column: Editorial Typography */
        .editorial-column {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          user-select: none;
          pointer-events: none;
        }

        @media (min-width: 1024px) {
          .editorial-column {
            width: 48%;
            align-items: flex-end;
            text-align: right;
          }
        }

        .editorial-container {
          display: flex;
          flex-direction: column;
          line-height: 0.92;
          overflow: hidden;
        }

        .editorial-word {
          display: block;
          font-family: var(--font-serif-cormorant), 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(36px, 12.5vw, 52px);
          font-weight: 300;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #111111;
          opacity: 0;
          will-change: transform, opacity;
        }

        @media (min-width: 640px) {
          .editorial-word {
            font-size: 80px;
          }
        }

        @media (min-width: 1024px) {
          .editorial-word {
            font-size: 100px;
          }
        }

        @media (min-width: 1280px) {
          .editorial-word {
            font-size: 124px;
          }
        }

        /* Word 1: Enters from the LEFT */
        .word-1 {
          transform: translateX(-70px);
        }

        .menu-open .word-1 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 650ms cubic-bezier(0.5, 0, 0.5, 1) 320ms,
            opacity 650ms ease 320ms;
        }

        .menu-closed .word-1 {
          transform: translateX(-70px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 0ms,
            opacity 250ms ease 0ms;
        }

        /* Word 2: Enters from the RIGHT */
        .word-2 {
          transform: translateX(70px);
          font-style: italic;
          font-weight: 400;
          color: #1a1a1a;
        }

        .menu-open .word-2 {
          transform: translateX(0);
          opacity: 1;
          transition:
            transform 650ms cubic-bezier(0.5, 0, 0.5, 1) 400ms,
            opacity 650ms ease 400ms;
        }

        .menu-closed .word-2 {
          transform: translateX(70px);
          opacity: 0;
          transition:
            transform 300ms cubic-bezier(0.5, 0, 0.5, 1) 0ms,
            opacity 250ms ease 0ms;
        }

        /* 6. Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .menu-panel,
          .menu-line,
          .nav-item,
          .editorial-word,
          .strike-line {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}
