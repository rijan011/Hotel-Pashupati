import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph, faqSchema } from "@/lib/schema";

export const metadata = meta("FAQ: Prices, Booking, Parking & Location", "Answers about Hotel Pashupati, Chandrapur: room prices, how to book, check-in times, restaurant, wedding hall, parking, owner and distance from Birgunj, Hetauda and Kathmandu.", "/faq");

export default function FaqPage() {
  return (
    <>
      <JsonLd data={graph(crumbs([["FAQ", "/faq"]]), faqSchema())} />
      <PageHero kicker="FAQ" title={<>Everything guests <em className="accent">ask us</em></>} image={img.side} crumbs={[["FAQ", "/faq"]]} />
      <section className="section"><div className="wrap" style={{ maxWidth: 860 }}><Faq /></div></section>
    </>
  );
}
