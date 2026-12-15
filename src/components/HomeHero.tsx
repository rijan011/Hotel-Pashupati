"use client";
// Ported from the Rijan Bhattarai portfolio hero (same author): the two words rise letter by
// letter in the centre, spread to the screen edges, then travel to the top-left / bottom-right
// corners while the photo opens from a pill to full bleed. Then the tagline and buttons fade up.
// html.intro-run is set before paint by the boot script in layout.tsx.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { hotel, telLink } from "@/content/site";
import { img } from "@/lib/images";

const C = {
  words: ["Hotel", "Pashupati"],
  lineWidth: 0.78,
  lineMaxPx: 1300,
  wordGap: 0.047,
  edgeDesktop: 48,
  edgeMobile: 22,
  letters: { fromYPercent: 42, fromSkewY: 2, duration: 0.9, stagger: 0.035, secondWordDelay: 0.23, ease: "power3.out" },
  startDelay: 0.15,
  hold: 0.15,
  spreadDuration: 1.2,
  travel: 1.5,
  uiIn: 0.7,
  uiStagger: 0.08,
  mobileTimeScale: 1.15,
  assetTimeoutMs: 1200,
  radiusPerPercent: 40,
};

function Letters({ word }: { word: string }) {
  return <>{Array.from(word).map((ch, i) => <span key={i} data-letter className="hh-l">{ch}</span>)}</>;
}
const settle = (p: Promise<unknown>, ms: number) => Promise.race([p.catch(() => undefined), new Promise((r) => setTimeout(r, ms))]);

export default function HomeHero({ tagline }: { tagline: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const w1 = useRef<HTMLSpanElement>(null);
  const w2 = useRef<HTMLSpanElement>(null);
  const ui = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-run")) return;
    // Arrived late or already scrolled: skip the intro.
    if (performance.now() > 2600 || window.scrollY > 0) {
      html.classList.remove("intro-run", "intro-ready", "intro-ui");
      return;
    }
    let cancelled = false;
    let kill = () => {};
    const blocked = Array.from(document.querySelectorAll<HTMLElement>("#main > :not(.hh), footer"));
    blocked.forEach((el) => (el.inert = true));
    const finish = () => {
      blocked.forEach((el) => (el.inert = false));
      html.classList.remove("intro-run", "intro-ready", "intro-ui");
    };

    (async () => {
      const { gsap } = await import("gsap");
      const im = media.current?.querySelector("img");
      await Promise.all([
        settle(document.fonts?.ready ?? Promise.resolve(), C.assetTimeoutMs),
        settle(im && !im.complete ? im.decode() : Promise.resolve(), C.assetTimeoutMs),
      ]);
      if (cancelled) return;

      const a = w1.current!, b = w2.current!;
      const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", stage.current);
      const uiEls = gsap.utils.toArray<HTMLElement>("[data-ui]", ui.current);
      const vw = window.innerWidth;
      const vh = stage.current!.clientHeight;
      const phone = vw < 768;
      const edge = phone ? C.edgeMobile : C.edgeDesktop;

      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const gap = vw * C.wordGap;
      const s = Math.min(1, (vw * C.lineWidth - gap) / (ra.width + rb.width), (C.lineMaxPx - gap) / (ra.width + rb.width));
      const lineW = (ra.width + rb.width) * s + gap;
      const left = (vw - lineW) / 2;
      const top = stage.current!.getBoundingClientRect().top;
      const centreA = { x: left - ra.left, y: vh / 2 - (ra.height * s) / 2 - (ra.top - top) };
      const centreB = { x: left + ra.width * s + gap - rb.left, y: vh / 2 - (rb.height * s) / 2 - (rb.top - top) };
      const edgeA = edge - ra.left;
      const edgeB = vw - edge - rb.width * s - rb.left;

      const mask = { p: 50 };
      const paint = () => { if (media.current) media.current.style.clipPath = `inset(${mask.p}% round ${mask.p * C.radiusPerPercent}px)`; };
      const L = C.letters;
      const lettersA = gsap.utils.toArray<HTMLElement>("[data-letter]", a);
      const lettersB = gsap.utils.toArray<HTMLElement>("[data-letter]", b);

      gsap.set([a, b], { transformOrigin: "0 0" });
      gsap.set(a, { ...centreA, scale: s });
      gsap.set(b, { ...centreB, scale: s });
      gsap.set(letters, { yPercent: L.fromYPercent, skewY: L.fromSkewY, opacity: 0 });
      gsap.set(media.current, { autoAlpha: 0 });
      paint();
      gsap.set(uiEls, { autoAlpha: 0, y: 14 });
      html.classList.add("intro-ready");

      const tl = gsap.timeline({
        delay: C.startDelay,
        onComplete: () => {
          gsap.set([a, b], { clearProps: "transform,transformOrigin" });
          gsap.set(letters, { clearProps: "transform,opacity" });
          gsap.set(media.current, { clearProps: "clipPath,visibility,opacity" });
          finish();
        },
      });
      const letterIn = { yPercent: 0, skewY: 0, opacity: 1, duration: L.duration, stagger: L.stagger, ease: L.ease };
      tl.to(lettersA, letterIn, 0)
        .to(lettersB, letterIn, L.secondWordDelay)
        .addLabel("spread", `+=${C.hold}`)
        .to(a, { x: edgeA, duration: C.spreadDuration, ease: "power2.inOut" }, "spread")
        .to(b, { x: edgeB, duration: C.spreadDuration, ease: "power2.inOut" }, "spread")
        .addLabel("travel", `spread+=${C.spreadDuration}`)
        .to([a, b], { x: 0, y: 0, scale: 1, duration: C.travel, ease: "power2.inOut" }, "travel")
        .to(mask, { p: 0, duration: C.travel, ease: "power2.inOut", onUpdate: paint }, "travel")
        .fromTo(media.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "none", immediateRender: false }, "travel+=0.05")
        .call(() => html.classList.add("intro-ui"), [], `travel+=${C.travel * 0.6}`)
        .to(uiEls, { autoAlpha: 1, y: 0, duration: C.uiIn, stagger: C.uiStagger, ease: "power2.out" }, `travel+=${C.travel * 0.6}`);
      if (phone) tl.timeScale(C.mobileTimeScale);

      const startW = vw;
      const onResize = () => Math.abs(window.innerWidth - startW) >= 40 && tl.progress(1);
      window.addEventListener("resize", onResize);
      kill = () => { window.removeEventListener("resize", onResize); tl.progress(1).kill(); };
    })();

    return () => { cancelled = true; kill(); finish(); };
  }, []);

  return (
    <section ref={root} className="hh" aria-labelledby="home-h">
      <div ref={stage} className="hh-stage">
        <div ref={media} data-intro className="hh-media">
          <Image src={img.exterior} alt="Hotel Pashupati on the Mahendra Highway in Chandrapur, Rautahat" fill priority fetchPriority="high" sizes="100vw" placeholder="blur" style={{ objectFit: "cover" }} />
          <div className="hh-shade" />
        </div>
        <h1 id="home-h" className="sr-only">Hotel Pashupati: timeless elegance and luxury stay in Chandrapur, Rautahat</h1>
        <div aria-hidden="true">
          <span ref={w1} data-intro className="hh-w hh-w1"><Letters word={C.words[0]} /></span>
          <span ref={w2} data-intro className="hh-w hh-w2"><Letters word={C.words[1]} /></span>
        </div>
        <div ref={ui} data-intro className="hh-ui">
          <p data-ui>{tagline}</p>
          <div data-ui className="row">
            <Link className="btn light-solid" href="/book">Book a stay <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 9l6-6M4 3h5v5" /></svg></Link>
            <a className="btn ghost light" href={telLink(hotel.phones.hotel.tel)}>Call {hotel.phones.hotel.display}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
