"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Reveals sections as they scroll into view and counts figures up once.
// Without JavaScript, or with reduced motion, everything is simply visible.
export default function Motion() {
  // Runs again on every page change, so sections on the new page are picked up too.
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("js-motion");

    const count = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (!target) return;
      const start = performance.now();
      const length = 1400;
      const fmt = new Intl.NumberFormat("en-CA");
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - start) / length));
        el.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - t, 4))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("js-motion");
    };
  }, [pathname]);
  return null;
}
