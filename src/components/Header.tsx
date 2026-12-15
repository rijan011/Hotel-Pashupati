"use client";
// Navigation ported from the Rijan Bhattarai portfolio (same author): serif wordmark on the
// left (hidden over the home hero, where the giant name already sits) and a compact glass
// pill of links on the right. Each word turns into an icon on hover; the dark "Book now"
// button rolls its letters.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { hotel, telLink } from "@/content/site";

const links = [
  { href: "/rooms", label: "Rooms", icon: <path d="M3 18V7m0 7h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01" /> },
  { href: "/restaurant", label: "Restaurant", icon: <path d="M7 3v8m-3-8v5a3 3 0 0 0 6 0V3M7 11v10m10-18c-2 0-3 3-3 6s1 4 3 4v8" /> },
  { href: "/events", label: "Hall", icon: <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6" /> },
  { href: "/gallery", label: "Gallery", icon: <path d="M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9.5a1 1 0 1 0 0-.01" /> },
  { href: "/surendra-bhattarai", label: "Founder", icon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0" /> },
];
const menuExtra = [
  { href: "/restaurant/menu", label: "Order food" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function RollText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" style={{ display: "inline-flex" }}>
        {Array.from(text).map((c, i) => (
          <span key={i} className="roll-char" data-c={c} style={{ ["--i" as string]: i }}>{c === " " ? " " : c}</span>
        ))}
      </span>
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.7);
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    menuButton.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const showMark = !isHome || pastHero || open;
  // Inner pages open on a dark band: the wordmark starts light, then sits on the paper band once scrolled.
  const onPaper = open || (isHome ? pastHero : scrolled);

  return (
    <>
      <div aria-hidden="true" className="nav-band" data-on={showMark && onPaper && !open} />
      <div className="nav-mark-wrap">
        <Link href="/" aria-label="Hotel Pashupati, home" className="nav-mark" data-on={showMark} data-light={!onPaper}>Hotel Pashupati</Link>
      </div>
      <header className="header">
        <nav aria-label="Primary" className="glass nav-pill">
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className="icon-swap nav-link">
                  <span className="icon-swap-text">{l.label}</span>
                  <svg aria-hidden="true" className="icon-swap-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{l.icon}</svg>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/book" className="roll-host nav-cta">
            <RollText text="Book now" />
            <svg aria-hidden="true" viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 9 9 3M4 3h5v5" /></svg>
          </Link>
          <button ref={menuButton} type="button" className="nav-menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open} className="glass glass-strong nav-sheet">
        <ul>
          {[...links, ...menuExtra].map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close} aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="nav-sheet-foot">
          <p>Mahendra Highway, Chandrapur, Rautahat</p>
          <a href={telLink(hotel.phones.hotel.tel)}>{hotel.phones.hotel.display}</a>
        </div>
      </div>
    </>
  );
}
