"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, hotel, telLink } from "@/content/site";
import { img } from "@/lib/images";

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setSolid(y > 40);
      setHidden(y > 400 && y > last);
      last = y;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <header className="header" data-solid={solid} data-hidden={hidden && !open}>
        <div className="header-in">
          <Link href="/" className="brand" aria-label="Hotel Pashupati home">
            <Image src={img.logo} alt="" width={40} height={40} priority />
            <span><b>Hotel Pashupati</b><small>Chandrapur · Rautahat</small></span>
          </Link>
          <nav className="nav" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>{n.label}</Link>
            ))}
          </nav>
          <div className="row">
            <a className="btn ghost small hide-sm light" style={solid ? { color: "var(--ink)", ["--bg" as string]: "var(--ink)" } : undefined} href={telLink(hotel.phones.hotel.tel)}>{hotel.phones.hotel.display}</a>
            <Link className="btn brass small hide-sm" href="/book">Book a stay</Link>
            <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><span /><span /></button>
          </div>
        </div>
      </header>
      <div className="drawer" data-open={open} aria-hidden={!open} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        <button className="menu-btn close" aria-label="Close menu" onClick={() => setOpen(false)} style={{ display: "block", color: "#f3ead9" }}>✕</button>
        <Link href="/">Home</Link>
        {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        <Link href="/restaurant/menu">Order food</Link>
        <Link href="/blog">Travel guides</Link>
        <div className="row" style={{ marginTop: "auto" }}>
          <Link className="btn brass" href="/book">Book a stay</Link>
          <a className="btn ghost light" href={telLink(hotel.phones.hotel.tel)}>Call {hotel.phones.hotel.display}</a>
        </div>
      </div>
    </>
  );
}
