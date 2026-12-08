import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { owner, hotel, telLink, SITE_URL } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph, ids, faqSchema } from "@/lib/schema";

export const metadata = meta(
  "Surendra Bhattarai: Founder of Hotel Pashupati, Chandrapur | Biography",
  "Surendra Bhattarai (b. 1979, Morang) is a Nepalese entrepreneur and hotelier, founder of Hotel Pashupati in Chandrapur, Rautahat, Hotel Aarohi and Yasoda Travels & Tours.",
  "/surendra-bhattarai",
  true,
);

const timeline = [
  ["1979", "Born on 4 April in Bayarban-07, Morang, eastern Nepal."],
  ["BBS", "Completes a Bachelor of Business Studies, then chooses business over a salaried job."],
  ["2008", "Opens Hotel Pashupati on Ashar 15, 2065 B.S., on the Mahendra Highway in Chandrapur, Rautahat."],
  ["2015", "Supports relief and market recovery in Rautahat after the 2072 B.S. Gorkha earthquake."],
  ["2020", "Helps vulnerable local families during the COVID-19 lockdowns."],
  ["Today", "Runs a group of hotel, restaurant, events, travel and retail businesses and is a member of the Hotel Entrepreneurs Association of Rautahat."],
];

const q = [
  { q: "Who is Surendra Bhattarai?", a: owner.summary },
  { q: "What businesses does Surendra Bhattarai own?", a: `His businesses include ${owner.ventures.map((v) => v.name).join(", ")}.` },
  { q: "When did Surendra Bhattarai start Hotel Pashupati?", a: `He founded Hotel Pashupati on ${hotel.foundedBs} (2008) in Chandrapur, Rautahat.` },
  { q: "Where is Surendra Bhattarai from?", a: `He was born on ${owner.birthDateText} in ${owner.birthPlace}, and lives and works in ${owner.base}.` },
  { q: "How can I contact Surendra Bhattarai?", a: `For business enquiries, call ${hotel.phones.owner.display} or email ${hotel.email}.` },
];

export default function Owner() {
  const profile = { "@type": "ProfilePage", "@id": `${SITE_URL}/surendra-bhattarai#page`, url: `${SITE_URL}/surendra-bhattarai`, name: `${owner.name}: biography`, mainEntity: { "@id": ids.owner }, about: { "@id": ids.owner }, dateModified: "2026-12-08" };
  return (
    <>
      <JsonLd data={graph(profile, crumbs([[owner.name, "/surendra-bhattarai"]]), faqSchema(q))} />
      <section className="page-hero" data-progress="top" style={{ paddingBottom: "5rem" }}>
        <div className="wrap split">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/ {owner.name}</span></nav>
            <p className="kicker">Founder & Managing Director</p>
            <h1>{owner.name}</h1>
            <p className="lede" style={{ color: "#d9cdb8" }}>{owner.summary}</p>
            <p className="display" lang="ne" style={{ fontSize: "1.6rem", color: "var(--brass-2)" }}>{owner.nameNe}</p>
            <a className="btn brass" href={telLink(hotel.phones.owner.tel)}>Business contact · {hotel.phones.owner.display}</a>
          </div>
          <div className="tilt3d" data-progress><div className="frame" style={{ aspectRatio: "4 / 5", maxWidth: 440, marginInline: "auto" }}><Image src={img.owner} alt="Portrait of Surendra Bhattarai, founder of Hotel Pashupati, Chandrapur" priority sizes="(max-width: 900px) 90vw, 440px" placeholder="blur" /></div></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <article className="prose">
            <h2 style={{ marginTop: 0 }}>Biography</h2>
            <p><strong>Surendra Bhattarai</strong> ({owner.nameNe}) is a Nepalese entrepreneur, hotel owner and hospitality businessman, best known as the founder of <Link href="/">Hotel Pashupati</Link> in Chandrapur, Rautahat. Since opening the hotel in 2008 he has grown it into a group of businesses in hotels, restaurants, events, travel and retail.</p>
            <h2>Early life and education</h2>
            <p>He was born on {owner.birthDateText} in Bayarban-07, Morang, into a family that valued honesty and hard work. He earned a Bachelor of Business Studies (BBS), studying management, finance and marketing, and then chose to build his own business rather than take a salaried job.</p>
            <h2>Founding Hotel Pashupati</h2>
            <p>On {hotel.foundedBs} he opened Hotel Pashupati on the Mahendra Highway in Chandrapur. The idea was simple: highway travellers, business visitors and local families needed a clean, dependable place to sleep, eat and celebrate. He started with limited resources, reinvested steadily instead of expanding fast, and built trust one guest at a time. The hotel now has AC rooms and suites, the <Link href="/restaurant">Nepali Bhansa Ghar</Link> restaurant and <Link href="/events">Pashupati Hall</Link>.</p>
            <h2>A growing group of businesses</h2>
            <p>Hotel Pashupati became the base for more ventures serving Rautahat and travellers on the highway:</p>
            <ul>{owner.ventures.map((v) => <li key={v.name}><strong>{v.name}</strong>: {v.kind}</li>)}</ul>
            <h2>Leadership and values</h2>
            <p>His approach is to put customers first, build long relationships, keep business ethical, create local jobs and keep improving service. In his words, the goal is “{owner.vision.replace(/\.$/, "")}.”</p>
            <h2>Community work</h2>
            <p>After the 2072 B.S. earthquake he helped with relief and with getting local markets running again, and during the COVID-19 pandemic he supported low-income families in the area. He is a member of the <strong>{owner.memberOf}</strong>.</p>
          </article>
          <aside className="panel" style={{ position: "sticky", top: 100 }}>
            <h2 style={{ fontSize: "1.6rem" }}>Quick facts</h2>
            <dl className="facts">
              <dt>Name</dt><dd>{owner.name}</dd>
              <dt>Born</dt><dd>{owner.birthDateText}</dd>
              <dt>Birthplace</dt><dd>{owner.birthPlace}</dd>
              <dt>Based in</dt><dd>{owner.base}</dd>
              <dt>Education</dt><dd>{owner.education}</dd>
              <dt>Known for</dt><dd>Founder of Hotel Pashupati (2008)</dd>
              <dt>Industries</dt><dd>Hotels, restaurants, events, travel, retail</dd>
              <dt>Member of</dt><dd>{owner.memberOf}</dd>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <p className="kicker">Timeline</p>
          <h2>From Morang to the Mahendra Highway</h2>
          <div className="grid g3" style={{ marginTop: "2.5rem" }}>
            {timeline.map(([y, t], i) => <div key={y} data-reveal style={{ ["--d" as string]: i, borderTop: "1px solid rgba(255,255,255,.18)", paddingTop: "1.2rem" }}><b className="display" style={{ fontSize: "2.4rem", color: "var(--brass-2)" }}>{y}</b><p className="muted">{t}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Businesses</p>
          <h2>The {owner.name} group</h2>
          <div className="grid g4" style={{ marginTop: "2rem" }}>
            {owner.ventures.map((v, i) => (
              <article className="card" key={v.name} data-reveal style={{ ["--d" as string]: i % 4 }}>
                <div className="media"><Image src={img[v.img as keyof typeof img]} alt={`${v.name}, a business of ${owner.name}`} sizes="(max-width: 640px) 100vw, 25vw" placeholder="blur" /></div>
                <div className="card-body"><h3 style={{ margin: 0, fontSize: "1.3rem" }}>{v.name}</h3><p>{v.kind}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt"><div className="wrap" style={{ maxWidth: 860 }}><h2>About {owner.name}: FAQ</h2><Faq list={q} /></div></section>
    </>
  );
}
