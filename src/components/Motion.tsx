"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

// One rAF loop drives everything: Lenis smooth scroll, and a --p (0..1)
// CSS variable on every [data-progress] element for the 3D/parallax effects.
// [data-reveal] elements get .in once they enter the viewport.
export default function Motion() {
  const path = usePathname();

  // The home intro plays once; drop its class so later visits to "/" don't replay it.
  useEffect(() => {
    const t = setTimeout(() => document.documentElement.classList.remove("intro"), 3600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));

    const tracked = Array.from(document.querySelectorAll<HTMLElement>("[data-progress]"));
    const visible = new Set<HTMLElement>();
    const vis = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visible.add(e.target as HTMLElement) : visible.delete(e.target as HTMLElement))));
    tracked.forEach((el) => vis.observe(el));

    let raf = 0;
    const tick = (t: number) => {
      lenis?.raf(t);
      if (!reduce) {
        const vh = innerHeight;
        visible.forEach((el) => {
          const r = el.getBoundingClientRect();
          // "top" mode: 0 at page top, 1 when the element has scrolled out (heroes).
          // "pin" mode: 0..1 while a tall section with a sticky stage scrolls through.
          const mode = el.dataset.progress;
          const raw = mode === "top" ? -r.top / r.height : mode === "pin" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height);
          const p = Math.min(1, Math.max(0, raw));
          el.style.setProperty("--p", p.toFixed(4));
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => { cancelAnimationFrame(raf); io.disconnect(); vis.disconnect(); lenis?.destroy(); };
  }, [path]);

  return null;
}
