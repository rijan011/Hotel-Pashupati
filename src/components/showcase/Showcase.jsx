'use client';
/* eslint-disable @next/next/no-img-element -- these URLs already go through the image optimiser */
// Ported from the Unspoken Ektukra "Words That Move us Forward" showcase (same author):
// a pinned section where hotel photos ride a two-turn helix, then settle into a 3×2 grid.
// Reduced motion or no WebGL: a static carousel + grid.

import Link from 'next/link';
import { useEffect, useRef } from 'react';

const GRID_COUNT = 6;
const HOLD = 0.75; // viewports the finished grid rests before the page moves on
const clamp01 = (v) => Math.min(1, Math.max(0, v));
// Textures through the Next image optimiser: a 1080px webp instead of the original file.
const texUrl = (src) => `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`;

/**
 * @param {{ items?: { src: string; alt: string; title: string; sub?: string; href: string }[]; line1: string; line2: string; subtitle: string; link?: { href: string; label: string } }} props
 */
export default function Showcase({ items = [], line1, line2, subtitle, link }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);

  const helix = items.slice(0, 9);
  const grid = items.slice(0, GRID_COUNT);
  const carousel = [...items.slice(GRID_COUNT, 10), ...items.slice(0, GRID_COUNT)];

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !helix.length) return undefined;
    let mm;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, helixModule] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('./ribbonScene'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      gsap.ticker.lagSmoothing(0);
      mm = gsap.matchMedia();

      mm.add({ motion: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
        if (!ctx.conditions.motion || !helixModule.webglAvailable()) return undefined;

        const { createHelixScene, presetFor, GRID_START } = helixModule;
        root.classList.add('is-motion');
        const q = gsap.utils.selector(root);
        const stage = q('.dim-stage')[0];
        const [l1, l2] = q('.dim-line');
        const sub = q('.dim-sub')[0];
        const cells = q('.dim-gcell');
        const divider = q('.dim-divider')[0];

        const scene = createHelixScene(canvasRef.current, { images: helix.map((p) => texUrl(p.src)), lineColor: '#9a958a' });
        sceneRef.current = scene;

        const N = () => presetFor(window.innerWidth).n;
        const pinLen = () => window.innerHeight * (N() + HOLD);

        const layout = () => {
          const box = stage.getBoundingClientRect();
          scene.resize(box.width, box.height);
          const g = scene.getGridLayout();
          cells.forEach((cell, i) => {
            const r = g.rects[i];
            if (!r) return;
            Object.assign(cell.style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.width}px`, height: `${r.height}px` });
          });
          divider.style.top = `${g.dividerY}px`;
        };
        layout();

        const pin = ScrollTrigger.create({
          trigger: root,
          start: 'top top',
          end: () => `+=${pinLen()}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: layout,
        });

        // Headline marquee: top line from -100% to +100vw, bottom line from +100% to -100vw
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top center',
              end: () => `+=${window.innerHeight * (N() + 1.5) * GRID_START + window.innerHeight / 2}`,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(l1, { xPercent: -100, x: 0 }, { xPercent: 0, x: () => window.innerWidth, ease: 'none' }, 0)
          .fromTo(l2, { xPercent: 100, x: 0 }, { xPercent: 0, x: () => -window.innerWidth, ease: 'none' }, 0);

        let smoothY = 0;
        let snapped = false;
        let linksOn = false;
        const last = new Map();
        const setStyle = (el, prop, value) => {
          const cache = last.get(el) || {};
          if (cache[prop] === value) return;
          cache[prop] = value;
          last.set(el, cache);
          el.style[prop] = value;
        };
        const round = (v) => Math.round(v * 1000) / 1000;
        const tick = (time, deltaMs) => {
          const dt = Math.min(deltaMs / 1000, 0.05);
          const y = window.scrollY;
          if (!snapped) {
            smoothY = y;
            snapped = true;
          }
          smoothY += (y - smoothY) * (1 - Math.pow(0.001, dt));
          const vh = window.innerHeight;
          const g = clamp01((smoothY - pin.start) / (vh * N()));
          const H = clamp01((g - GRID_START) / (1 - GRID_START));

          scene.frame({ g, H, dt, time });

          setStyle(sub, 'opacity', String(round(Math.max(0, 1 - 4 * H))));
          const d = H > 0.2 ? 1 - Math.pow(1 - (H - 0.2) / 0.8, 2.5) : 0;
          setStyle(divider, 'transform', `scaleX(${round(d)})`);
          const on = H > 0.82;
          if (on !== linksOn) {
            linksOn = on;
            root.classList.toggle('grid-ready', on);
          }
        };

        let ticking = false;
        const setTicking = (on) => {
          if (on === ticking) return;
          ticking = on;
          if (on) {
            snapped = false;
            last.clear();
            gsap.ticker.add(tick);
          } else gsap.ticker.remove(tick);
        };
        ScrollTrigger.create({
          trigger: root,
          start: () => `top bottom+=${window.innerHeight}`,
          end: () => `+=${pinLen() + window.innerHeight * 3}`,
          onToggle: (self) => setTicking(self.isActive),
        });

        const onMove = (e) => {
          const box = stage.getBoundingClientRect();
          scene.setPointer({ x: ((e.clientX - box.left) / box.width) * 2 - 1, y: -((e.clientY - box.top) / box.height) * 2 + 1 });
        };
        const onLeave = () => scene.setPointer(null);
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);

        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        scene.ready.then(() => ScrollTrigger.refresh());

        return () => {
          setTicking(false);
          stage.removeEventListener('pointermove', onMove);
          stage.removeEventListener('pointerleave', onLeave);
          scene.dispose();
          sceneRef.current = null;
          root.classList.remove('is-motion', 'grid-ready');
          [...cells, divider, sub].forEach((el) => el.removeAttribute('style'));
        };
      });
    })();

    return () => {
      cancelled = true;
      mm?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hover = (i, on) => sceneRef.current?.setGridHover(i, on);
  if (!helix.length) return null;

  return (
    // The wrapper keeps React's DOM intact: GSAP's pin moves <section> into a pin-spacer.
    <div className="dim-wrap">
      <section className="dim" ref={rootRef} aria-labelledby="dim-title">
        <div className="dim-stage">
          <h2 className="dim-title" id="dim-title">
            <span className="dim-line dim-line-1">{line1}</span>{' '}
            <span className="dim-line dim-line-2">{line2}</span>
          </h2>
          <p className="dim-sub">{subtitle.split('\n').map((t, i) => <span key={i} style={{ display: 'block' }}>{t}</span>)}</p>

          {link && (
            <div className="dim-bar">
              <Link className="dim-link" href={link.href}>{link.label} <span aria-hidden="true">→</span></Link>
            </div>
          )}

          <canvas className="dim-canvas" ref={canvasRef} aria-hidden="true" />

          <div className="dim-carousel" aria-hidden="true">
            {carousel.map((p, i) => (
              <div className="dim-ccard" key={i}><img src={texUrl(p.src)} alt="" loading="lazy" decoding="async" /></div>
            ))}
          </div>

          <div className="dim-grid">
            {grid.map((p, i) => (
              <div className="dim-gcell" key={i}>
                <Link href={p.href} className="dim-gcard" onMouseEnter={() => hover(i, true)} onMouseLeave={() => hover(i, false)} onFocus={() => hover(i, true)} onBlur={() => hover(i, false)}>
                  <img src={texUrl(p.src)} alt={p.alt} loading="lazy" decoding="async" />
                  <span className="dim-gcard-info"><strong>{p.title}</strong>{p.sub && <span>{p.sub}</span>}</span>
                </Link>
              </div>
            ))}
            <span className="dim-divider" aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
