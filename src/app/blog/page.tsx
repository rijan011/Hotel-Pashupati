import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { posts } from "@/content/blog";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";

export const metadata = meta("Chandrapur & Rautahat Travel Guides", "Local guides to Chandrapur and Rautahat: where to stay, where to eat, wedding venues and Mahendra Highway travel tips, from Hotel Pashupati.", "/blog");

export default function Blog() {
  return (
    <>
      <PageHero kicker="Travel guides" title={<>Local know-how for <em className="accent">Rautahat</em></>} lede="Practical guides from the people who have hosted travellers in Chandrapur since 2008." image={img.side} crumbs={[["Guides", "/blog"]]} />
      <section className="section">
        <div className="wrap grid g2">
          {posts.map((p, i) => (
            <article className="card" key={p.slug} data-reveal style={{ ["--d" as string]: i % 2 }}>
              <div className="media"><Image src={img[p.img]} alt="" sizes="(max-width: 640px) 100vw, 50vw" placeholder="blur" /></div>
              <div className="card-body"><h2 style={{ fontSize: "1.6rem", margin: 0 }}><Link href={`/blog/${p.slug}`} style={{ textDecoration: "none" }}>{p.title}</Link></h2><p>{p.description}</p><Link className="link-arrow" href={`/blog/${p.slug}`} style={{ marginTop: "auto" }}>Read guide</Link></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
