import Link from "next/link";
import { hotel, owner, developer, telLink, waLink } from "@/content/site";
import Bolts from "@/components/Bolts";

export default function Footer() {
  const p = hotel.phones;
  const social = Object.entries(hotel.social).filter(([, u]) => u);
  return (
    <footer className="footer">
      <Bolts seed={41} count={3} />
      <div className="wrap">
        <p className="kicker">Hotel Pashupati, since {hotel.foundedBs}</p>
        <h2>Stop for a night. Stay for the welcome.</h2>
        <div className="row">
          <Link className="btn brass" href="/book">Book a room</Link>
          <a className="btn ghost light" href={waLink()} target="_blank" rel="noopener">WhatsApp us</a>
        </div>
        <div className="footer-grid">
          <div>
            <h3>Find us</h3>
            <address style={{ fontStyle: "normal" }}>
              {hotel.name}<br />{hotel.address.street},<br />{hotel.address.district}, {hotel.address.region}, Nepal
            </address>
            <p style={{ marginTop: "1rem" }}><a href={hotel.mapsUrl} target="_blank" rel="noopener">Open in Google Maps →</a></p>
          </div>
          <div>
            <h3>Call</h3>
            <ul>{Object.values(p).map((x) => <li key={x.tel}><a href={telLink(x.tel)}>{x.display}</a> <span className="muted">· {x.label}</span></li>)}<li><a href={`mailto:${hotel.email}`}>{hotel.email}</a></li></ul>
          </div>
          <div>
            <h3>Stay & dine</h3>
            <ul>
              <li><Link href="/rooms">Rooms & suites</Link></li>
              <li><Link href="/restaurant">Nepali Bhansa Ghar</Link></li>
              <li><Link href="/restaurant/menu">Full menu & online order</Link></li>
              <li><Link href="/events">Pashupati Hall</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/reviews">Guest reviews</Link></li>
            </ul>
          </div>
          <div>
            <h3>About</h3>
            <ul>
              <li><Link href="/about">About the hotel</Link></li>
              <li><Link href={`/${owner.slug}`}>{owner.name}, founder</Link></li>
              <li><Link href="/location">How to reach Chandrapur</Link></li>
              <li><Link href="/blog">Travel guides</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              {social.map(([k, u]) => <li key={k}><a href={u} target="_blank" rel="noopener me" style={{ textTransform: "capitalize" }}>{k}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {hotel.name}, Chandrapur, Rautahat. Founded by {owner.name}.</span>
          <span>Website by <a href={developer.url} target="_blank" rel="noopener">{developer.name}</a></span>
        </div>
      </div>
    </footer>
  );
}
