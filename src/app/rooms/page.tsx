import Link from "next/link";
import PageHero from "@/components/PageHero";
import RoomCards from "@/components/RoomCards";
import JsonLd from "@/components/JsonLd";
import { hotel } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph } from "@/lib/schema";

export const metadata = meta("Rooms & Accommodations in Chandrapur from Rs. 1,000", "Room prices at Hotel Pashupati, Chandrapur: Non-AC Rs. 1,000, AC Rs. 1,600, Deluxe Rs. 1,800, Super Deluxe Rs. 2,200, Suite Rs. 2,800. Wi-Fi, free parking.", "/rooms");

export default function Rooms() {
  return (
    <>
      <JsonLd data={graph(crumbs([["Rooms", "/rooms"]]))} />
      <PageHero kicker="Rooms & accommodations" title={<>Rooms & executive suites from <em className="accent">Rs. 1,000</em></>} lede="Five room types from non-AC to the Super Deluxe Suite, all with an attached bathroom, Wi-Fi, 24-hour water and a front desk that never closes." image={img.deluxe} crumbs={[["Rooms", "/rooms"]]} />
      <section className="section"><div className="wrap"><RoomCards headingLevel={2} /></div></section>
      <section className="section alt">
        <div className="wrap grid g3">
          <div><h2 style={{ fontSize: "1.8rem" }}>Included with every room</h2><ul className="ticks">{hotel.amenities.map((a) => <li key={a}>{a}</li>)}</ul></div>
          <div><h2 style={{ fontSize: "1.8rem" }}>Check-in & policies</h2><ul className="ticks"><li>Check-in and check-out at 12 noon</li><li>Valid photo ID (citizenship, licence or passport) for every adult</li><li>Early check-in or late check-out on request</li><li>No payment needed to send a booking request</li></ul></div>
          <div><h2 style={{ fontSize: "1.8rem" }}>Group or long stay?</h2><p className="muted">Wedding parties, project teams and drivers on long routes get special rates. Call {hotel.phones.hotel.display} or send a request.</p><Link className="btn brass" href="/book">Send a booking request</Link></div>
        </div>
      </section>
    </>
  );
}
