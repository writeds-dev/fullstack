"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import VedioSection from "@/components/Stories/Vedio/page";
import FranchiseLocations from "@/components/Stories/states/page";
import WhySuccessWithTabla from "@/components/Stories/Tabla/page";
import FranchiseCTA from "@/components/Stories/calltoaction/page";
import ComingSoon from "@/components/Stories/ComingSoon/page";
type HeroProps = {
  onExplore?: () => void;
};

type Slide = {
  src: string;
  alt: string;
};

export default function Hero({ onExplore }: HeroProps) {
  // Turn strings into rich slide objects with descriptive alts (good for SEO + a11y)
  const slides: Slide[] = useMemo(
    () => [
      { src: "/location/r-1.JPG", alt: "Tabla dining space with warm ambient lighting" },
      { src: "/location/r-2.JPG", alt: "Close-up of signature Indian dishes at Tabla" },
      { src: "/location/r-3.JPG", alt: "Modern seating area inside Tabla franchise" },
      { src: "/location/r-4.JPG", alt: "Open kitchen view showcasing chefs at work" },
      { src: "/location/r-5.JPG", alt: "Family enjoying a meal at Tabla restaurant" },
      { src: "/location/r-6.JPG", alt: "Exterior facade of a Tabla franchise location" },
      { src: "/NewPage/P2.JPG", alt: "Plated assortment highlighting Tabla flavors" },
    ],
    []
  );

  const [current, setCurrent] = useState(0);
  const isReducedMotion = useRef(false);
  const timerRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  // Detect reduced motion
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    isReducedMotion.current = media.matches;
    const handler = (e: MediaQueryListEvent) => (isReducedMotion.current = e.matches);
    media.addEventListener?.("change", handler);
    return () => media.removeEventListener?.("change", handler);
  }, []);

  // Slide change helpers
  const goTo = useCallback(
    (idx: number) => {
      setCurrent((prev) => {
        const next = (idx + slides.length) % slides.length;
        // Only announce when slide actually changes
        if (next !== prev) {
          // no-op here, but could be used for analytics
        }
        return next;
      });
    },
    [slides.length]
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Auto-rotate (pause on hover/focus; disabled if reduced motion)
  useEffect(() => {
    if (isReducedMotion.current) return;
    if (isPausedRef.current) return;

    timerRef.current = window.setInterval(() => {
      setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));
    }, 4500);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [slides.length, current]);

  const pause = useCallback(() => {
    isPausedRef.current = true;
    if (timerRef.current) window.clearInterval(timerRef.current);
  }, []);

  const resume = useCallback(() => {
    isPausedRef.current = false;
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!containerRef.current) return;
      // Only respond if focus is inside the carousel region
      if (!containerRef.current.contains(document.activeElement)) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  // Touch / drag navigation
  const onTouchStart = (e: React.TouchEvent) => {
    pause();
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };
  const onTouchEnd = () => {
    const threshold = 50; // px
    if (touchDeltaX.current > threshold) prev();
    else if (touchDeltaX.current < -threshold) next();
    touchStartX.current = null;
    touchDeltaX.current = 0;
    resume();
  };

  // Progress bar % for current slide, resets on change
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (isReducedMotion.current) {
      setProgress(0);
      return;
    }
    let start: number | null = null;
    let rafId: number;
    const duration = 4500;

    const step = (ts: number) => {
      if (isPausedRef.current) {
        start = ts - (progress / 100) * duration;
      } else {
        if (start === null) start = ts;
        const elapsed = ts - start;
        setProgress(Math.min(100, (elapsed / duration) * 100));
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [current]);

  return (
    <section className="relative overflow-hidden bg-[#101614] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className=""/>
        <div className="absolute -bottom-32 -left-24 h-96 w-[40rem] rounded-full bg-emerald-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:gap-20 md:grid-cols-2">
          {/* LEFT */}
          <div className="py-4 md:py-10">
            <div className="max-w-xl">
  

              <h1 className="mt-6 font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Own a <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Tabla Franchise</span> where authentic taste drives lasting success.
              </h1>

              <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/85">
                Tabla empowers emerging owners to acquire a proven Indian restaurant concept with
                a complete operational framework and expert guidance—so you can scale with confidence in a growing culinary market.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExplore}
                  className="inline-flex cursor-pointer  items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-red-800 px-6 py-3 font-semibold text-white shadow-lg ring-1 ring-white/10 transition-all hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-red-500/40"
                  aria-label="Explore franchise opportunities"
                >
                  Explore More
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.3 11.3 19.5 4.1a1 1 0 0 1 1.3 1.3l-7.2 17.2a1 1 0 0 1-1.9-.2l-1.5-6-6-1.5a1 1 0 0 1-.2-1.9zM8.8 13.1l3.6.9.9 3.6 4.2-10.1-8.7 3.6z" />
                  </svg>
                </button>

                <a
                  href="#locations"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-medium text-white/90 ring-1 ring-white/15 hover:bg-white/5 focus-visible:ring-4 focus-visible:ring-white/30"
                >
                  See Locations
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              {/* trust badges */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Low setup friction
                </div>
                <div className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Ops playbooks included
                </div>
                <div className="flex items-center gap-2">
                  <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
                  Training & launch support
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT (Carousel) */}
          <div className="relative" id="carousel-region">
            <div
              ref={containerRef}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-2 overflow-hidden"
              role="region"
              aria-roledescription="carousel"
              aria-label="Tabla franchise gallery"
              onMouseEnter={pause}
              onMouseLeave={resume}
            >
              {/* progress bar */}
              <div className="absolute left-0 right-0 top-0 h-1 bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-red-700 transition-[width]"
                  style={{ width: `${progress}%` }}
                  aria-hidden
                />
              </div>

              {/* Slide */}
              <div
                className="relative"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                <div className="relative h-[380px] w-full md:h-[460px]">
                  <Image
                    key={slides[current].src}
                    src={slides[current].src}
                    alt={slides[current].alt}
                    fill
                    priority
                    sizes="(min-width: 768px) 560px, 100vw"
                    className="rounded-xl object-cover will-change-transform transition-transform duration-500"
                    // Blur-up placeholder for nicer UX
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
                  />
                </div>

                {/* live announcement for screen readers */}
                <p className="sr-only" aria-live="polite">
                  Slide {current + 1} of {slides.length}: {slides[current].alt}
                </p>
              </div>

              {/* Prev/Next */}
              <div className="pointer-events-none absolute inset-y-0 -left-6 -right-6 hidden md:block">
                <div className="relative h-full">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={prev}
                    className="pointer-events-auto absolute left-0 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 backdrop-blur hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={next}
                    className="pointer-events-auto absolute right-0 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 backdrop-blur hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((s, idx) => {
                  const isActive = idx === current;
                  return (
                    <button
                      key={s.src}
                      onClick={() => goTo(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`h-2.5 w-2.5 rounded-full transition ${
                        isActive ? "bg-red-600" : "bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* subtle caption card */}
            <div className="pointer-events-none absolute -bottom-4 left-6 right-6 hidden md:block">
              <div className="pointer-events-auto mx-auto max-w-md rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white/90 backdrop-blur">
                Franchise-ready design systems • Centralized supply chain • Marketing playbooks
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Anchor id so the "See Locations" link works */}
      <div id="locations" />

      {/* DOWNSTREAM SECTIONS */}
      <VedioSection />
      <FranchiseLocations />
      <ComingSoon/>
      <WhySuccessWithTabla />
      <FranchiseCTA />
    </section>
  );
}
