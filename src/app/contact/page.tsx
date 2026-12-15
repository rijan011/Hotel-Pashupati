import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import MapBlock from "@/components/MapBlock";
import JsonLd from "@/components/JsonLd";
import { hotel, telLink, waLink } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph } from "@/lib/schema";

export const metadata = meta("Contact & Location: Hotel in Chandrapur, Rautahat", "Hotel Pashupati phone numbers: 985-5085204 (bookings), 055-540204 (reception), 984-2621833 (events). Address: Mahendra Highway, Chandrapur-4, Rautahat, Nepal.", "/contact");

export default function Contact() {
  return (
    <>
      <JsonLd data={graph(crumbs([["Contact", "/contact"]]), { "@type": "ContactPage", name: "Contact Hotel Pashupati", about: { "@id": "https://hotelpashupati.com.np/#hotel" } })} />
      <PageHero kicker="Contact" title={<>Call, WhatsApp or <em className="accent">drop in</em></>} lede="The front desk is open 24 hours, every day of the year." image={img.reception} crumbs={[["Contact", "/contact"]]} />
      <section className="section">
        <div className="wrap grid g4">
          {Object.values(hotel.phones).map((p) => (
            <a key={p.tel} href={telLink(p.tel)} className="card" style={{ textDecoration: "none" }} data-reveal>
              <div className="card-body"><span className="kicker" style={{ margin: 0 }}>{p.label}</span><b className="display" style={{ fontSize: "1.8rem" }}>{p.display}</b></div>
            </a>
          ))}
        </div>
        <div className="wrap row" style={{ marginTop: "1.4rem" }}>
          <a className="btn brass" href={waLink()} target="_blank" rel="noopener">WhatsApp {hotel.phones.hotel.display}</a>
          <a className="btn ghost" href={`mailto:${hotel.email}`}>{hotel.email}</a>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2>Hotel Pashupati</h2>
            <address style={{ fontStyle: "normal" }} className="lede">{hotel.address.street}, {hotel.address.district} {hotel.address.postalCode}, {hotel.address.region}, Nepal</address>
            <div style={{ marginTop: "1.5rem" }}><MapBlock /></div>
          </div>
          <div className="panel"><h2 style={{ fontSize: "1.8rem" }}>Send us a message</h2><RequestForm initial="contact" /></div>
        </div>
      </section>
    </>
  );
}
