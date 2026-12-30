"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The opening section of a page. While it is on screen the header leaves out
 * its own "Let's talk" button; see `.header-cta` in globals.css.
 */
export function Hero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const { dataset } = document.documentElement;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) delete dataset.pastHero;
        else dataset.pastHero = "";
      },
      // The sticky header covers the top 4.5rem.
      { rootMargin: "-72px 0px 0px" },
    );
    observer.observe(ref.current!);
    return () => {
      // Runs on leaving the page, which Next.js may keep hidden in the DOM.
      observer.disconnect();
      dataset.pastHero = "";
    };
  }, []);

  return (
    <section ref={ref} data-hero className="overflow-hidden">
      {children}
    </section>
  );
}
