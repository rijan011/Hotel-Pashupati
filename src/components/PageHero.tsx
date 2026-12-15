import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export default function PageHero({ kicker, title, lede, image, crumbs }: { kicker: string; title: React.ReactNode; lede?: string; image?: StaticImageData; crumbs: [string, string][] }) {
  return (
    <section className={`page-hero${image ? "" : " no-img"}`}>
      <div className="wrap">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map(([n, h]) => <span key={h}>/ <Link href={h}>{n}</Link></span>)}
          </nav>
          <p className="kicker">{kicker}</p>
          <h1 style={{ maxWidth: "16ch" }}>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
        </div>
        {image && <div className="ph"><Image src={image} alt="" priority sizes="(max-width: 860px) 100vw, 45vw" placeholder="blur" /></div>}
      </div>
    </section>
  );
}
