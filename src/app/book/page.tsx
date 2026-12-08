import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import { hotel, telLink, waLink } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";

export const metadata = meta("Book a Room, Table or Hall", "Book Hotel Pashupati in Chandrapur, Rautahat: send a room, table or Pashupati Hall request online, or call 985-5085204. No advance payment needed.", "/book");

export default function Book() {
  return (
    <>
      <PageHero kicker="Bookings" title={<>Book directly, <em className="accent">best price</em></>} lede="Send a request and our front desk will call you to confirm. No payment, no booking fees." image={img.reception} crumbs={[["Book", "/book"]]} />
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="panel"><RequestForm /></div>
          <div>
            <p className="kicker">Prefer to talk?</p>
            <h2>We pick up 24 hours a day</h2>
            <ul className="ticks">
              {Object.values(hotel.phones).map((p) => <li key={p.tel}><a href={telLink(p.tel)}><b>{p.display}</b></a> · {p.label}</li>)}
            </ul>
            <a className="btn" href={waLink("Namaste! I'd like to book a room at Hotel Pashupati.")} target="_blank" rel="noopener">Book on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
