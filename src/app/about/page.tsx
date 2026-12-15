import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { hotel, owner } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph } from "@/lib/schema";

export const metadata = meta("About Hotel Pashupati: Chandrapur's Hotel Since 2008", `The story of Hotel Pashupati, founded by ${owner.name} on ${hotel.foundedBs} on the Mahendra Highway in Chandrapur, Rautahat: rooms, Nepali restaurant and Pashupati Hall.`, "/about");

export default function About() {
  return (
    <>
      <JsonLd data={graph(crumbs([["About", "/about"]]), { "@type": "AboutPage", name: "About Hotel Pashupati", about: { "@id": "https://hotelpashupati.com.np/#hotel" } })} />
      <PageHero kicker="About us" title={<>A Chandrapur landmark <em className="accent">since 2065 B.S.</em></>} lede="Comfortable rooms, honest Nepali food and a hall for life's big days, on the Mahendra Highway in Rautahat." image={img.side} crumbs={[["About", "/about"]]} />
      <section className="section">
        <div className="wrap split">
          <div className="prose" data-reveal>
            <h2 style={{ marginTop: 0 }}>Our story</h2>
            <p>Hotel Pashupati opened on {hotel.foundedBs} (2008), founded by <Link href={`/${owner.slug}`}>{owner.name}</Link>, an entrepreneur from Morang who settled in Chandrapur. He saw that people travelling the Mahendra Highway, and families in Rautahat, needed somewhere clean and trustworthy to stay, eat and celebrate.</p>
            <p>Since then the hotel has grown into a full hospitality stop: five room types from non-AC to the Super Deluxe Suite, the Nepali Bhansa Ghar restaurant and bar, and Pashupati Hall for weddings and events. Golden Banquet, a separate venue, hosts the biggest weddings with halls for about 1,500 and 200 guests.</p>
            <h2>Who stays with us</h2>
            <ul><li>Travellers between Kathmandu, Birgunj, Hetauda and Janakpur</li><li>Government, NGO and business visitors to Rautahat</li><li>Wedding parties and families visiting relatives</li><li>Drivers and tour groups who need safe parking</li></ul>
          </div>
          <div className="stack" data-progress>
            <div className="frame a"><Image src={img.exterior} alt="Hotel Pashupati building, Chandrapur" sizes="(max-width: 900px) 80vw, 40vw" placeholder="blur" /></div>
            <div className="frame b"><Image src={img.dining} alt="Hotel Pashupati restaurant menu" sizes="(max-width: 900px) 50vw, 25vw" placeholder="blur" /></div>
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap stats">
          <div><b>2008</b><span className="muted">Founded</span></div>
          <div><b>15+</b><span className="muted">Rooms & suites</span></div>
          <div><b>1,500</b><span className="muted">Guests at Golden Banquet</span></div>
          <div><b>{hotel.rating.value}★</b><span className="muted">Google rating</span></div>
        </div>
      </section>
    </>
  );
}
