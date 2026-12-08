import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export default function PageHero({ kicker, title, lede, image, crumbs }: { kicker: string; title: React.ReactNode; lede?: string; image?: StaticImageData; crumbs: [string, string][] }) {
  return (
    <section className="page-hero" data-progress="top">
      {image && <div className="bg"><Image src={image} alt="" priority sizes="100vw" placeholder="blur" /></div>}
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map(([n, h]) => <span key={h}>/ <Link href={h}>{n}</Link></span>)}
        </nav>
        <p className="kicker">{kicker}</p>
        <h1 style={{ maxWidth: "18ch" }}>{title}</h1>
        {lede && <p className="lede" style={{ color: "#d9cdb8" }}>{lede}</p>}
      </div>
    </section>
  );
}
