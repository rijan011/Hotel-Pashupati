import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { hotel, reviews } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph, reviewSchema } from "@/lib/schema";

export const metadata = meta("Hotel Pashupati Reviews: 4.6★ on Google", "What guests say about Hotel Pashupati in Chandrapur, Rautahat: rated 4.6 out of 5 on Google for rooms, food, staff and events.", "/reviews");

export default function Reviews() {
  return (
    <>
      <JsonLd data={graph(crumbs([["Reviews", "/reviews"]]), ...reviewSchema())} />
      <PageHero kicker="Guest reviews" title={<>{hotel.rating.value} out of 5 <em className="accent">on Google</em></>} lede={`From ${hotel.rating.count} public Google reviews. Stayed with us? Your review helps other travellers find us.`} image={img.reception} crumbs={[["Reviews", "/reviews"]]} />
      <section className="section">
        <div className="wrap grid g2">
          {reviews.map((r, i) => (
            <figure className="review" key={r.name} data-reveal style={{ ["--d" as string]: i % 2 }}>
              <span className="stars" aria-label={`${r.stars} out of 5`}>{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</span>
              <blockquote>“{r.text}”</blockquote>
              <figcaption className="muted">{r.name} · Google</figcaption>
            </figure>
          ))}
        </div>
        <div className="wrap row" style={{ marginTop: "2rem" }}><a className="btn brass" href={hotel.mapsUrl} target="_blank" rel="noopener">Read all & write a review on Google</a></div>
      </section>
    </>
  );
}
