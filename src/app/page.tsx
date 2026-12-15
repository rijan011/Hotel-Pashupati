import Image from "next/image";
import Link from "next/link";
import { hotel, owner, hall, rooms, faqs, telLink } from "@/content/site";
import { signatureDishes, npr } from "@/content/menu";
import { img } from "@/lib/images";
import { faqSchema, reviewSchema, graph } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import HomeHero from "@/components/HomeHero";
import Showcase from "@/components/showcase/Showcase";
import RoomCards from "@/components/RoomCards";
import Reviews from "@/components/Reviews";
import Faq from "@/components/Faq";
import MapBlock from "@/components/MapBlock";

const showcase = [
  { src: img.exterior.src, alt: "Hotel Pashupati building, Chandrapur", title: "Hotel Pashupati", sub: "Mahendra Highway, Chandrapur", href: "/about" },
  { src: img.suite.src, alt: "Super Deluxe Suite", title: "Super Deluxe Suite", sub: "Rs. 2,800 / night", href: "/rooms#super-deluxe-suite" },
  { src: img.hallWedding.src, alt: "Wedding in Pashupati Hall", title: "Pashupati Hall", sub: "Weddings & events", href: "/events" },
  { src: img.deluxe.src, alt: "Deluxe AC room", title: "Deluxe AC Room", sub: "Rs. 1,800 / night", href: "/rooms#deluxe-ac" },
  { src: img.thali.src, alt: "Nepali Bhansa Ghar restaurant", title: "Nepali Vansa Ghar", sub: "Restaurant & bar", href: "/restaurant" },
  { src: img.reception.src, alt: "24-hour reception", title: "24-hour reception", sub: "Call 985-5085204", href: "/contact" },
  { src: img.hall.src, alt: "Pashupati Hall set up for an event", title: "Events", sub: "Seminars & parties", href: "/events" },
  { src: img.standard.src, alt: "Standard room", title: "Standard Room", sub: "From Rs. 1,000", href: "/rooms" },
  { src: img.side.src, alt: "Free parking", title: "Free parking", sub: "Cars & buses", href: "/location" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={graph(faqSchema(faqs.slice(0, 7)), ...reviewSchema())} />

      <HomeHero tagline={`Timeless elegance on the Mahendra Highway, Chandrapur, Rautahat. Rooms from ${npr(rooms[0].priceFrom)}, Nepali Vansa Ghar and Pashupati Hall.`} />

      <div className="quick wrap">
        <form action="/book" aria-label="Check availability">
          <label>Check-in<input type="date" name="checkIn" /></label>
          <label>Check-out<input type="date" name="checkOut" /></label>
          <label>Room<select name="roomType">{rooms.map((r) => <option key={r.slug}>{r.name}</option>)}</select></label>
          <label>Guests<input type="number" name="guests" min={1} max={20} defaultValue={2} /></label>
          <button className="btn brass">Check availability</button>
        </form>
      </div>

      <section className="section">
        <div className="wrap split">
          <div data-reveal>
            <p className="kicker">Best hotel near Chandrapur, Rautahat</p>
            <h2>Timeless elegance, <em className="accent">honest comfort</em></h2>
            <p className="lede muted">Founded by {owner.name} on {hotel.foundedBs}, Hotel Pashupati has grown into a landmark on the Chandrapur stretch of the Mahendra Highway. It is where Rautahat holds its weddings, where business visitors stay, and where bus travellers stop for a good khana set.</p>
            <ul className="ticks">
              <li>Right on the Mahendra Highway, Chandrapur-4, with free parking for cars and buses</li>
              <li>AC and non-AC rooms, all with attached bathrooms and Wi-Fi</li>
              <li>Nepali Bhansa Ghar restaurant and bar, open to everyone</li>
              <li>Pashupati Hall for weddings and events</li>
            </ul>
            <Link className="link-arrow" href="/about">Our story</Link>
          </div>
          <div className="stack" data-progress data-reveal>
            <div className="frame a"><Image src={img.reception} alt="Hotel Pashupati reception, open 24 hours" sizes="(max-width: 900px) 80vw, 40vw" placeholder="blur" /></div>
            <div className="frame b"><Image src={img.suite} alt="Super Deluxe Suite at Hotel Pashupati" sizes="(max-width: 900px) 50vw, 25vw" placeholder="blur" /></div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div>{[0, 1].map((k) => <span key={k} style={{ display: "contents" }}>{["Rooms", "Nepali Bhansa Ghar", "Pashupati Hall", "Weddings", "Seminars", "Khana sets", "Momo", "Since 2065 B.S."].map((t) => <span key={t + k}>{t}</span>)}</span>)}</div></div>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div><p className="kicker">Rooms & suites</p><h2>Designed for rest & luxury</h2></div>
            <p className="muted" style={{ maxWidth: "40ch" }}>Every room is cleaned daily and has an attached bathroom, Wi-Fi and 24-hour water. Check-in is at 12 noon.</p>
          </div>
          <RoomCards />
        </div>
      </section>

      <Showcase
        line1="Stay, dine"
        line2="& celebrate"
        subtitle={"Explore Hotel Pashupati\nrooms, food and hall\nin Chandrapur."}
        link={{ href: "/gallery", label: "Open the gallery" }}
        items={showcase}
      />

      <section className="section dark">
        <div className="wrap split rev">
          <div data-reveal>
            <p className="kicker">Restaurant & bar</p>
            <h2>Nepali Vansa Ghar & <em className="accent">continental cuisine</em></h2>
            <p className="lede muted">Khana sets, khaja, momo, Newari dishes and Indian, Chinese and continental favourites, cooked fresh every day. Eat in, take away, or order online.</p>
            <div style={{ margin: "2rem 0" }}>
              {signatureDishes.map((d) => (
                <div className="dish" key={d.name}><div><h3>{d.name}</h3><p className="muted">{d.note}</p></div><b className="price">{npr(d.price)}</b></div>
              ))}
            </div>
            <div className="row"><Link className="btn brass" href="/restaurant/menu">See the full menu & order</Link><Link className="btn ghost" href="/restaurant">About the restaurant</Link></div>
          </div>
          <div data-progress>
            <div className="frame parallax" data-reveal="clip" style={{ aspectRatio: "4 / 5" }}><Image src={img.thali} alt="Nepali Bhansa Ghar restaurant, part of Hotel Pashupati, Chandrapur" sizes="(max-width: 900px) 100vw, 45vw" placeholder="blur" /></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div data-progress>
            <div className="frame parallax" data-reveal="clip" style={{ aspectRatio: "5 / 4" }}><Image src={img.hall} alt="Pashupati Hall wedding and event venue in Chandrapur, Rautahat" sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" /></div>
          </div>
          <div data-reveal>
            <p className="kicker">Pashupati Hall</p>
            <h2>Weddings, bratabandha and seminars, <em className="accent">all done for you</em></h2>
            <p className="lede muted">A large hall on the highway with stage, sound, lighting and food from our own kitchen. Our manager plans it with you from the menu to the seating.</p>
            <ul className="tags">{hall.uses.map((u) => <li key={u}>{u}</li>)}</ul>
            <div className="row" style={{ marginTop: "1rem" }}><Link className="btn" href="/events">Plan an event</Link><a className="link-arrow" href={telLink(hotel.phones.manager.tel)}>Call the manager</a></div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap split rev">
          <div>
            <div className="frame" data-reveal="clip" style={{ aspectRatio: "4 / 5", maxWidth: 460 }}><Image src={img.owner} alt={`${owner.name}, founder and managing director of Hotel Pashupati`} sizes="(max-width: 900px) 100vw, 460px" placeholder="blur" /></div>
          </div>
          <div data-reveal>
            <p className="kicker">Our founder</p>
            <h2>{owner.name}</h2>
            <p className="lede">{owner.summary}</p>
            <blockquote className="display" style={{ fontSize: "1.5rem", margin: "1.5rem 0", paddingLeft: "1.2rem", borderLeft: "2px solid var(--brass)" }}>“{owner.vision}”</blockquote>
            <Link className="link-arrow" href={`/${owner.slug}`}>Read his story</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div><p className="kicker">Verified Google business reviews</p><h2>{hotel.rating.value} stars from our guests</h2></div>
            <div className="row"><Link className="link-arrow" href="/reviews">All reviews</Link><a className="btn ghost small" href={hotel.mapsUrl} target="_blank" rel="noopener">Review us on Google</a></div>
          </div>
          <Reviews />
        </div>
      </section>

      <section className="section alt">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div data-reveal>
            <p className="kicker">Good to know</p>
            <h2>Frequently asked questions</h2>
            <p className="muted">Can&apos;t find your answer? Call {hotel.phones.hotel.display}, day or night.</p>
            <Link className="link-arrow" href="/faq">All questions</Link>
          </div>
          <Faq list={faqs.slice(0, 7)} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div data-reveal>
            <p className="kicker">Find Hotel Pashupati on Google Maps</p>
            <h2>On the Mahendra Highway, Chandrapur-4</h2>
            <p className="lede muted">You can&apos;t miss us driving through Chandrapur (Chapur) in Rautahat. It&apos;s about 1.5 to 2 hours by road from Birgunj and from Hetauda.</p>
            <div className="row"><a className="btn" href={hotel.mapsUrl} target="_blank" rel="noopener">Get directions</a><Link className="link-arrow" href="/location">How to reach us</Link></div>
          </div>
          <MapBlock />
        </div>
      </section>
    </>
  );
}
