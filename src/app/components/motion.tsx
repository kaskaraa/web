"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Reveals sections as they scroll into view, counts figures up once, brings display headlines
// in line by line from behind a mask, and gives a few marked elements a slow parallax.
// Without JavaScript, or with reduced motion, everything is simply visible and still.

// Wraps each word of a plain-text headline so it can rise from behind its own mask, and
// tags it with the index of the line it sits on once the browser has laid it out.
function splitLines(el: HTMLElement) {
  if (el.dataset.split) return;
  if ([...el.childNodes].some((n) => n.nodeType !== Node.TEXT_NODE)) return;
  const text = el.textContent ?? "";
  el.dataset.split = "1";
  el.setAttribute("aria-label", text.trim());
  el.textContent = "";
  const words = text.trim().split(/\s+/);
  const spans = words.map((w, i) => {
    const outer = document.createElement("span");
    outer.className = "ln";
    outer.setAttribute("aria-hidden", "true");
    const inner = document.createElement("span");
    inner.className = "ln-i";
    inner.textContent = w;
    outer.appendChild(inner);
    el.appendChild(outer);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    return outer;
  });
  let line = 0;
  let top = spans[0]?.offsetTop ?? 0;
  for (const s of spans) {
    if (s.offsetTop > top + 2) {
      line++;
      top = s.offsetTop;
    }
    (s.firstChild as HTMLElement).style.setProperty("--l", String(line));
  }
}

export default function Motion() {
  // Runs again on every page change, so sections on the new page are picked up too.
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;

    const headlines = [...document.querySelectorAll<HTMLElement>("h1.display, h2.display")];
    headlines.forEach(splitLines);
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

    const lines = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("lines-in");
          lines.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    headlines.forEach((h) => lines.observe(h));

    // Parallax: data-parallax="0.06" moves the element by that share of its distance from the
    // middle of the screen. Uses the `translate` property so it never fights a reveal transform.
    const drift = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    let raf = 0;
    const place = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      for (const el of drift) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
        const k = Number(el.dataset.parallax) || 0.05;
        const d = Math.max(-28, Math.min(28, (r.top + r.height / 2 - mid) * -k));
        el.style.translate = `0 ${d.toFixed(1)}px`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };
    if (drift.length) {
      place();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      io.disconnect();
      lines.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      drift.forEach((el) => (el.style.translate = ""));
      root.classList.remove("js-motion");
    };
  }, [pathname]);
  return null;
}
