import Image from "next/image";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { gallery, img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph } from "@/lib/schema";
import { SITE_URL } from "@/content/site";

export const metadata = meta("Photos of Hotel Pashupati, Chandrapur", "Photos of Hotel Pashupati in Chandrapur, Rautahat: rooms, suites, restaurant, Pashupati Hall, reception and the hotel building on the Mahendra Highway.", "/gallery");

export default function Gallery() {
  return (
    <>
      <JsonLd data={graph(crumbs([["Gallery", "/gallery"]]), { "@type": "ImageGallery", name: "Hotel Pashupati photo gallery", url: `${SITE_URL}/gallery`, image: gallery.map((g) => ({ "@type": "ImageObject", contentUrl: `${SITE_URL}${g.src.src}`, caption: g.alt })) })} />
      <PageHero kicker="Gallery" title={<>A look <em className="accent">inside</em></>} lede="Real photos of our rooms, restaurant and hall. No stock images." image={img.side} crumbs={[["Gallery", "/gallery"]]} />
      <section className="section">
        <div className="wrap masonry">
          {gallery.map((g, i) => (
            <figure key={g.alt} data-reveal style={{ ["--d" as string]: i % 3 }}>
              <Image src={g.src} alt={g.alt} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" placeholder="blur" />
              <figcaption>{g.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
