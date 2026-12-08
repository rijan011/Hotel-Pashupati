import Image from "next/image";
import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import { hall, hotel, telLink } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph, faqSchema } from "@/lib/schema";

export const metadata = meta("Wedding & Party Hall in Rautahat, Chandrapur", `Pashupati Hall at Hotel Pashupati, Chandrapur: wedding, reception, bratabandha, seminar and party venue in Rautahat inside the hotel, with catering, stage, sound and parking.`, "/events");

const q = [
  { q: "How many guests does Pashupati Hall hold?", a: `Call the manager on 984-2621833 for the current seating plan. For very large weddings, our sister venue Golden Banquet has a main hall for about 1,500 guests and a small hall for about 200.` },
  { q: "Do you provide food for weddings and events?", a: "Yes. All catering comes from the Hotel Pashupati kitchen: Nepali, Indian and continental menus, veg and non-veg, priced per plate." },
  { q: "Can guests stay at the hotel?", a: "Yes. Wedding parties and seminar guests can book rooms at Hotel Pashupati, upstairs from the hall, at group rates." },
  { q: "How do I book the hall?", a: `Call the manager on ${hotel.phones.manager.display} or send an enquiry on this page. We recommend booking 1 to 3 months ahead for wedding season (Mangsir, Magh, Falgun and Baisakh).` },
];

export default function Events() {
  return (
    <>
      <JsonLd data={graph(crumbs([["Pashupati Hall", "/events"]]), faqSchema(q))} />
      <PageHero kicker="Pashupati Hall" title={<>The wedding & event hall of <em className="accent">Rautahat</em></>} lede={`A hall inside the hotel, food from our own kitchen, rooms upstairs and parking outside, all on the Mahendra Highway in Chandrapur.`} image={img.hallWedding} crumbs={[["Pashupati Hall", "/events"]]} />
      <section className="section">
        <div className="wrap split">
          <div className="tilt3d" data-progress><div className="frame parallax" data-reveal="clip" style={{ aspectRatio: "5 / 4" }}><Image src={img.hall} alt="Pashupati Hall decorated for an event, Chandrapur" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" /></div></div>
          <div data-reveal>
            <p className="kicker">What we host</p>
            <h2>One place for the whole celebration</h2>
            <ul className="tags">{hall.uses.map((u) => <li key={u}>{u}</li>)}</ul>
            <h3 style={{ marginTop: "1.6rem" }}>Included</h3>
            <ul className="ticks">{hall.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <a className="btn" href={telLink(hotel.phones.manager.tel)}>Call the manager · {hotel.phones.manager.display}</a>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div><p className="kicker">Check a date</p><h2>Tell us about your event</h2><p className="muted">We reply within a few hours with availability and a per-plate price.</p><Faq list={q} /></div>
          <div className="panel"><RequestForm initial="hall" lockType /></div>
        </div>
      </section>
    </>
  );
}
