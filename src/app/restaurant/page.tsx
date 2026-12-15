import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import RequestForm from "@/components/RequestForm";
import { hotel } from "@/content/site";
import { signatureDishes, menu, npr } from "@/content/menu";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph } from "@/lib/schema";

export const metadata = meta("Authentic Restaurant & Dining in Chandrapur, Rautahat", "Nepali Bhansa Ghar at Hotel Pashupati, Chandrapur: Nepali khana and khaja sets, momo, Newari food, Indian, Chinese and continental dishes and a bar. Dine in, take away or order online.", "/restaurant");

export default function Restaurant() {
  const count = menu.reduce((t, s) => t + s.items.length, 0);
  return (
    <>
      <JsonLd data={graph(crumbs([["Restaurant", "/restaurant"]]))} />
      <PageHero kicker="Nepali Bhansa Ghar" title={<>Authentic Nepali & <em className="accent">continental dining</em></>} lede={`Over ${count} dishes and drinks, from a Rs. 250 veg khana set to the Pashupati Special. Open to everyone, not just hotel guests.`} image={img.dining} crumbs={[["Restaurant", "/restaurant"]]} />
      <section className="section">
        <div className="wrap split">
          <div data-reveal>
            <p className="kicker">House favourites</p>
            <h2>What to order first</h2>
            {signatureDishes.map((d) => <div className="dish" key={d.name}><div><h3>{d.name}</h3><p className="muted">{d.note}</p></div><b className="price">{npr(d.price)}</b></div>)}
            <div className="row" style={{ marginTop: "2rem" }}><Link className="btn brass" href="/restaurant/menu">Full menu & online order</Link></div>
          </div>
          <div className="tilt3d" data-progress><div className="frame parallax" data-reveal="clip" style={{ aspectRatio: "4 / 5" }}><Image src={img.thali} alt="Nepali Bhansa Ghar restaurant building on the Mahendra Highway, Chandrapur" sizes="(max-width: 900px) 100vw, 45vw" placeholder="blur" /></div></div>
        </div>
      </section>
      <section className="section dark">
        <div className="wrap grid g3">
          <div><p className="kicker">Cuisine</p><p>Nepali, Newari, Indian, Chinese and continental, plus breakfast, snacks, a bakery corner and a full bar.</p></div>
          <div><p className="kicker">Ways to eat</p><p>Dine in, take away, delivery around Chandrapur, or straight to your room if you are staying with us.</p></div>
          <div><p className="kicker">Parties</p><p>Birthday packages, family dinners and office lunches. For bigger groups, see <Link href="/events">Pashupati Hall</Link>.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div><p className="kicker">Reserve a table</p><h2>Coming with family or a group?</h2><p className="muted">Tell us when and how many, and we will have a table ready. Or call {hotel.phones.hotel.display}.</p></div>
          <div className="panel"><RequestForm initial="table" lockType /></div>
        </div>
      </section>
    </>
  );
}
