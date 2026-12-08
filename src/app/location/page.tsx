import Link from "next/link";
import PageHero from "@/components/PageHero";
import MapBlock from "@/components/MapBlock";
import JsonLd from "@/components/JsonLd";
import { hotel } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph } from "@/lib/schema";

export const metadata = meta("How to Reach Chandrapur, Rautahat: Directions to Hotel Pashupati", "Directions to Hotel Pashupati on the Mahendra Highway, Chandrapur-4, Rautahat, by road from Kathmandu, Birgunj, Hetauda, Janakpur and Simara airport.", "/location");

// TODO(owner): confirm travel times; they are approximate.
const routes = [
  { from: "Kathmandu", how: "Either take the BP Highway via Sindhuli to Bardibas and turn west on the Mahendra Highway, or come down through Hetauda to Pathlaiya and turn east through Nijgadh. Around 5 to 7 hours by car or bus." },
  { from: "Birgunj", how: "North to Pathlaiya, then east on the Mahendra Highway through Nijgadh to Chandrapur. About 1.5 to 2 hours." },
  { from: "Hetauda", how: "South to Pathlaiya, then east on the Mahendra Highway. About 1.5 to 2 hours." },
  { from: "Simara Airport", how: "The nearest domestic airport, with flights from Kathmandu. From Simara, drive east via Pathlaiya to Chandrapur, roughly 1 to 1.5 hours." },
  { from: "Janakpur & the east", how: "Head west on the Mahendra Highway through Bardibas and Lalbandi to Chandrapur." },
  { from: "Gaur (Rautahat HQ)", how: "Drive north to the Mahendra Highway at Chandrapur, roughly 1 to 1.5 hours." },
];

export default function Location() {
  return (
    <>
      <JsonLd data={graph(crumbs([["Location", "/location"]]))} />
      <PageHero kicker="Location" title={<>On the highway in <em className="accent">Chandrapur</em></>} lede={`${hotel.address.street}, ${hotel.address.district}, ${hotel.address.region}. Easy to spot, with free parking for cars and buses.`} image={img.exterior} crumbs={[["Location", "/location"]]} />
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2>Getting here</h2>
            {routes.map((r) => <div className="dish" key={r.from} style={{ display: "block" }}><h3>From {r.from}</h3><p className="muted">{r.how}</p></div>)}
            <p className="muted" style={{ marginTop: "1rem", fontSize: "0.88rem" }}>Travel times are approximate and depend on traffic and road works.</p>
          </div>
          <div style={{ position: "sticky", top: 100 }}>
            <MapBlock />
            <div className="row" style={{ marginTop: "1rem" }}><a className="btn" href={hotel.mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a><Link className="link-arrow" href="/blog/mahendra-highway-stopover-chandrapur">Highway stopover guide</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
