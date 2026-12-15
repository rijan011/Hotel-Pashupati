import PageHero from "@/components/PageHero";
import BookingFlow from "@/components/BookingFlow";
import RequestForm from "@/components/RequestForm";
import { hotel, telLink, waLink } from "@/content/site";
import { meta } from "@/lib/seo";

export const metadata = meta("Book a Room in Chandrapur, Rautahat", "Book Hotel Pashupati, Chandrapur in three steps: pick dates, choose a room from Rs. 1,000 and confirm. No advance payment. Tables and Pashupati Hall too.", "/book");

export default function Book() {
  return (
    <>
      <PageHero kicker="Bookings" title={<>Book direct, <em className="accent">pay at the hotel</em></>} lede="Three quick steps. We call you to confirm, with no advance payment and no booking fees." crumbs={[["Book", "/book"]]} seed={5} />
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="panel"><h2 style={{ fontSize: "1.9rem" }}>Book a room</h2><BookingFlow /></div>
          <div>
            <p className="kicker">Prefer to talk?</p>
            <h2 style={{ fontSize: "2rem" }}>We pick up 24 hours a day</h2>
            <ul className="ticks">
              {Object.values(hotel.phones).map((p) => <li key={p.tel}><a href={telLink(p.tel)}><b>{p.display}</b></a> · {p.label}</li>)}
            </ul>
            <a className="btn" href={waLink("Namaste! I'd like to book a room at Hotel Pashupati.")} target="_blank" rel="noopener">Book on WhatsApp</a>
          </div>
        </div>
      </section>
      <section className="section alt" id="other">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <p className="kicker">Tables & events</p>
            <h2 style={{ fontSize: "2rem" }}>Reserve a table or Pashupati Hall</h2>
            <p className="muted">Tell us the date and number of guests and the manager will call you back.</p>
          </div>
          <div className="panel"><RequestForm initial="table" only={["table", "hall", "contact"]} /></div>
        </div>
      </section>
    </>
  );
}
