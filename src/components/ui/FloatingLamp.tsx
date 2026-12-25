'use client';

import React, { useState, useId } from 'react';
import { usePathname } from 'next/navigation';

// Scoped class mappings preserving the user's exact React JSX structure
const styles = {
  container: 'floating-lamp container',
  lampButton: 'lamp-button lampButton',
  active: 'active',
  lampSvg: 'lamp-svg lampSvg',
  lightBeam: 'light-beam lightBeam',
  identity: 'identity',
  identityVisible: 'identity-visible identityVisible',
  identityButton: 'identity-button identityButton',
  name: 'name',
  hiddenText: 'hidden-text hiddenText',
  email: 'email',
  emailVisible: 'email-visible emailVisible',
};

export default function FloatingLamp() {
  const pathname = usePathname();
  const [isOn, setIsOn] = useState(false);
  const [isEmailVisible, setIsEmailVisible] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const rawId = useId();
  const uniqueId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const metalBodyId = `metal-body-${uniqueId}`;
  const shadeFrontId = `shade-front-${uniqueId}`;
  const baseMetalId = `base-metal-${uniqueId}`;
  const lightBeamId = `light-beam-${uniqueId}`;

  const email = 'param3052003@gmail.com';

  const toggleLamp = () => {
    setIsOn((previous) => !previous);
    setIsEmailVisible(false);
    setIsCopied(false);
  };

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        setIsCopied(true);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '-9999px';
        textArea.setAttribute('readonly', '');
        document.body.appendChild(textArea);
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (successful) {
          setIsCopied(true);
        } else {
          setIsCopied(false);
          return;
        }
      } catch {
        // Clipboard access completely restricted
        setIsCopied(false);
        return;
      }
    }

    window.setTimeout(() => {
      setIsCopied(false);
    }, 1600);
  };

  if (pathname !== '/') {
    return null;
  }

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={`${styles.lampButton} ${isOn ? styles.active : ''}`}
        onClick={toggleLamp}
        aria-label={isOn ? 'Turn lamp off' : 'Turn lamp on'}
        aria-pressed={isOn}
        title={isOn ? 'Turn lamp off' : 'Turn lamp on'}
      >
        <svg
          className={styles.lampSvg}
          viewBox="0 0 120 145"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={metalBodyId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1a1a1a" />
              <stop offset=".2" stopColor="#3d3d3d" />
              <stop offset=".4" stopColor="#1f1f1f" />
              <stop offset=".6" stopColor="#404040" />
              <stop offset=".8" stopColor="#282828" />
              <stop offset="1" stopColor="#141414" />
            </linearGradient>

            <linearGradient id={shadeFrontId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#333333" />
              <stop offset=".5" stopColor="#1c1c1c" />
              <stop offset="1" stopColor="#0d0d0d" />
            </linearGradient>

            <linearGradient id={baseMetalId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#383838" />
              <stop offset=".5" stopColor="#202020" />
              <stop offset="1" stopColor="#0f0f0f" />
            </linearGradient>

            <radialGradient id={lightBeamId}>
              <stop offset="0%" stopColor="#ffe6a0" stopOpacity=".65" />
              <stop offset="1" stopColor="#ffe6a0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Front-facing light beam */}
          <ellipse
            cx="60"
            cy="108"
            rx="38"
            ry="28"
            fill={`url(#${lightBeamId})`}
            className={styles.lightBeam}
          />

          {/* Lamp base */}
          <ellipse
            cx="60"
            cy="132"
            rx="29"
            ry="7"
            fill={`url(#${baseMetalId})`}
          />
          <ellipse
            cx="60"
            cy="130"
            rx="24"
            ry="3"
            fill="#4a4a4a"
            opacity=".55"
          />

          {/* Centered support */}
          <path
            d="M60 126 L60 99"
            stroke={`url(#${metalBodyId})`}
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Front-facing central arm */}
          <path
            d="M60 100 L60 62"
            stroke={`url(#${metalBodyId})`}
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Central joint */}
          <circle
            cx="60"
            cy="63"
            r="7"
            fill={`url(#${metalBodyId})`}
            stroke="#222222"
            strokeWidth="1"
          />

          {/* Symmetrical lampshade */}
          <path
            d="M39 53 L45 24 Q60 17 75 24 L81 53 Z"
            fill={`url(#${shadeFrontId})`}
            stroke="#1a1a1a"
            strokeWidth="1.2"
          />

          {/* Front rim */}
          <path
            d="M39 53 Q60 59 81 53"
            fill="none"
            stroke="#222222"
            strokeWidth="2"
          />

          {/* Inner light surface */}
          <path
            d="M44 53 Q60 57 76 53"
            fill="none"
            stroke={isOn ? '#ffe5a1' : '#1e1e1e'}
            strokeWidth="3"
          />

          {/* Metallic highlights */}
          <path
            d="M47 27 L43 48"
            stroke="#ffffff"
            strokeWidth="1.5"
            opacity=".25"
            strokeLinecap="round"
          />

          <path
            d="M73 27 L77 48"
            stroke="#ffffff"
            strokeWidth="1.2"
            opacity=".18"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        className={`${styles.identity} ${isOn ? styles.identityVisible : ''}`}
        onMouseLeave={() => {
          setIsEmailVisible(false);
        }}
      >
        <button
          type="button"
          className={styles.identityButton}
          onMouseEnter={() => {
            if (isOn) setIsEmailVisible(true);
          }}
          onClick={() => {
            if (isOn) {
              if (isEmailVisible) {
                copyEmail();
              } else {
                setIsEmailVisible(true);
              }
            }
          }}
          onFocus={() => {
            if (isOn) setIsEmailVisible(true);
          }}
          onBlur={() => {
            setIsEmailVisible(false);
          }}
          aria-label={
            isEmailVisible
              ? isCopied
                ? 'Email address copied'
                : 'Copy email address'
              : 'Reveal email address'
          }
          tabIndex={isOn ? 0 : -1}
          title={
            isEmailVisible
              ? 'Click to copy email address'
              : 'Click or hover to reveal email'
          }
        >
          <span
            className={`${styles.name} ${isEmailVisible ? styles.hiddenText : ''}`}
          >
            PARAMPREET SINGH
          </span>

          <span
            className={`${styles.email} ${isEmailVisible ? styles.emailVisible : ''}`}
          >
            {isCopied ? 'COPIED! ✓' : email}
          </span>
        </button>
      </div>

      <style jsx>{`
        .floating-lamp,
        .container {
          position: absolute;
          left: 64px;
          top: 24px;
          z-index: 40;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 76px;
        }

        .lamp-button,
        .lampButton {
          width: 76px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          border: none;
          background: transparent;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          /* Lamp position remains completely fixed - no hover translation */
        }

        .lamp-svg,
        .lampSvg {
          width: 100%;
          height: 100%;
          overflow: visible;
          filter: drop-shadow(0 5px 8px rgba(0, 0, 0, 0.22));
          transition: filter 350ms ease;
        }

        .active .lamp-svg,
        .active .lampSvg,
        .lamp-button:hover .lamp-svg,
        .lampButton:hover .lampSvg {
          filter:
            drop-shadow(0 0 11px rgba(255, 213, 132, 0.4))
            drop-shadow(0 5px 8px rgba(0, 0, 0, 0.22));
        }

        .light-beam,
        .lightBeam {
          opacity: 0;
          transition: opacity 400ms ease;
          pointer-events: none;
        }

        .active .light-beam,
        .active .lightBeam {
          opacity: 1;
        }

        /* Name and email reveal area */
        .identity {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 76px;
          margin-top: 3px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(6px);
          transition:
            opacity 350ms ease,
            transform 350ms ease,
            visibility 350ms ease;
        }

        .identity-visible,
        .identityVisible {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .identity-button,
        .identityButton {
          position: relative;
          display: grid;
          place-items: center;
          width: max-content;
          min-height: 22px;
          padding: 2px 0;
          border: none;
          background: transparent;
          font-family: inherit;
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 1.15px;
          color: #303030;
          white-space: nowrap;
          cursor: pointer;
        }

        .name,
        .email {
          grid-area: 1 / 1;
          transition:
            opacity 300ms ease,
            transform 300ms ease;
        }

        .name {
          opacity: 1;
          transform: translateY(0);
        }

        .hidden-text,
        .hiddenText {
          opacity: 0;
          transform: translateY(-5px);
        }

        .email {
          opacity: 0;
          transform: translateY(5px);
          font-size: 10px;
          letter-spacing: 0.15px;
          pointer-events: none;
        }

        .email-visible,
        .emailVisible {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        /* Keyboard accessibility */
        .lamp-button:focus-visible,
        .lampButton:focus-visible,
        .identity-button:focus-visible,
        .identityButton:focus-visible {
          outline: 1px solid #777777;
          outline-offset: 5px;
        }

        /* Mobile */
        @media (max-width: 640px) {
          .floating-lamp,
          .container {
            left: 24px;
            top: max(16px, env(safe-area-inset-top));
            width: 60px;
          }

          .lamp-button,
          .lampButton {
            width: 60px;
            height: 82px;
          }

          .identity {
            width: 60px;
          }

          .identity-button,
          .identityButton {
            font-size: 7.5px;
            letter-spacing: 0.7px;
            min-height: 32px;
          }

          .email {
            font-size: 9px;
            letter-spacing: 0;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .lamp-button,
          .lampButton,
          .lamp-svg,
          .lampSvg,
          .light-beam,
          .lightBeam,
          .identity,
          .name,
          .email {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export { FloatingLamp };
