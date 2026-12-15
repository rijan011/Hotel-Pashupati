import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Bolts from "@/components/Bolts";

export default function PageHero({ kicker, title, lede, image, crumbs, seed = 3 }: { kicker: string; title: React.ReactNode; lede?: string; image?: StaticImageData; crumbs: [string, string][]; seed?: number }) {
  return (
    <section className={`page-hero${image ? "" : " no-img"}`}>
      <Bolts seed={seed} count={2} />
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
