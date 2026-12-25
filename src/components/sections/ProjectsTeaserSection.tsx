'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

const FULL_TEXT = 'If you want to explore my work, click on PROJECTS.';

export function ProjectsTeaserSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, [isVisible]);

  // Typing animation triggered after heading entrance
  useEffect(() => {
    if (!isVisible) return;

    let currentIndex = 0;
    let timer: NodeJS.Timeout;

    // Delay start until heading entrance animation completes
    const startDelay = setTimeout(() => {
      const typeNextChar = () => {
        if (currentIndex <= FULL_TEXT.length) {
          setTypedText(FULL_TEXT.slice(0, currentIndex));
          currentIndex++;
          if (currentIndex <= FULL_TEXT.length) {
            // Natural human typing rhythm (35-50ms)
            const delay = 35 + Math.random() * 20;
            timer = setTimeout(typeNextChar, delay);
          } else {
            setIsTypingDone(true);
          }
        }
      };
      typeNextChar();
    }, 650);

    return () => {
      clearTimeout(startDelay);
      if (timer) clearTimeout(timer);
    };
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="projects-teaser"
      aria-label="Projects Section Navigation"
      className="relative w-full h-[100svh] sm:h-screen min-h-[520px] max-h-[1000px] flex items-center justify-center px-5 sm:px-6 select-none overflow-hidden"
      style={{
        background:
          'radial-gradient(720px 420px at 80% 25%, rgba(220, 235, 255, 0.55), transparent 72%), radial-gradient(640px 380px at 18% 78%, rgba(234, 231, 255, 0.55), transparent 72%), linear-gradient(180deg, #FAF8F4 0%, #F8FAFF 26%, #E5F0FF 68%, #EAE7FF 100%)',
      }}
    >
      <Link
        href="/projects"
        className="group flex flex-col items-center justify-center text-center cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-neutral-400 focus-visible:ring-offset-8 rounded-sm p-4 transition-all duration-500"
        aria-label="PROJECTS — Click to explore portfolio projects"
      >
        {/* Main Heading: PROJECTS */}
        <h2
          className={`font-serif text-[#111111] font-light tracking-[0.12em] sm:tracking-[0.18em] md:tracking-[0.24em] text-[clamp(2.35rem,13vw,3.5rem)] sm:text-7xl md:text-8xl lg:text-9xl xl:text-[11rem] leading-none uppercase transition-all duration-1000 ease-out transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          } group-hover:tracking-[0.16em] sm:group-hover:tracking-[0.24em] md:group-hover:tracking-[0.30em] group-hover:-translate-y-1 group-hover:text-black`}
        >
          PROJECTS
        </h2>

        {/* Noticeable Vertical Gap */}
        <div className="h-10 sm:h-14 md:h-16" />

        {/* Supporting Sentence with Natural Typing Animation */}
        <div className="min-h-[2.5rem] flex items-center justify-center">
          <p
            className={`font-sans text-sm sm:text-base md:text-lg lg:text-xl text-[#666666] font-normal tracking-wide transition-colors duration-500 group-hover:text-[#111111] ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span>{typedText}</span>
            {/* Elegant, subtle typing caret that disappears when typing completes */}
            {!isTypingDone && isVisible && (
              <span
                aria-hidden="true"
                className="inline-block w-[1.5px] h-4 sm:h-5 bg-neutral-400 ml-1.5 align-middle animate-pulse"
              />
            )}
          </p>
        </div>

        {/* Subtle, refined hairline indicator beneath the block */}
        <span
          aria-hidden="true"
          className="block mx-auto mt-6 sm:mt-8 w-6 h-[1px] bg-neutral-200 opacity-60 group-hover:w-16 group-hover:opacity-100 group-hover:bg-neutral-500 transition-all duration-700 ease-out"
        />
      </Link>
    </section>
  );
}
