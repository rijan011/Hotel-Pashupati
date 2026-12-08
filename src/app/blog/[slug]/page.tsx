import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { posts } from "@/content/blog";
import { SITE_URL, hotel } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph, ids } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return { ...meta(p.title, p.description, `/blog/${p.slug}`, true), openGraph: { type: "article", title: p.title, description: p.description, url: `/blog/${p.slug}`, publishedTime: p.date } };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const article = { "@type": "Article", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, url: `${SITE_URL}/blog/${p.slug}`, image: `${SITE_URL}${img[p.img].src}`, author: { "@id": ids.hotel }, publisher: { "@id": ids.hotel }, about: { "@id": ids.hotel }, mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`, speakable: { "@type": "SpeakableSpecification", cssSelector: [".answer"] } };
  return (
    <>
      <JsonLd data={graph(article, crumbs([["Guides", "/blog"], [p.title, `/blog/${p.slug}`]]))} />
      <PageHero kicker="Travel guide" title={p.title} image={img[p.img]} crumbs={[["Guides", "/blog"]]} />
      <section className="section">
        <article className="wrap prose">
          <p className="answer lede" style={{ borderLeft: "2px solid var(--brass)", paddingLeft: "1.2rem" }}><strong>Short answer:</strong> {p.answer}</p>
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
          <p className="muted" style={{ marginTop: "2.5rem", fontSize: "0.9rem" }}>Written by the team at {hotel.name}, Chandrapur. Updated <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>.</p>
          <div className="row"><Link className="btn brass" href="/book">Book a room</Link><Link className="link-arrow" href="/blog">More guides</Link></div>
        </article>
      </section>
    </>
  );
}
