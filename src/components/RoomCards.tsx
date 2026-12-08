import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/content/site";
import { img } from "@/lib/images";

export default function RoomCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <div className="grid g3">
      {rooms.map((r, i) => (
        <div className="tilt3d" data-progress key={r.slug}>
          <article className="card" id={r.slug} data-reveal style={{ ["--d" as string]: i, height: "100%" }}>
            <div className="media"><Image src={img[r.img]} alt={`${r.name} at Hotel Pashupati, Chandrapur`} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" placeholder="blur" /></div>
            <div className="card-body">
              <p className="price">{r.price} <small>/ night</small></p>
              <H style={{ margin: 0 }}>{r.name}</H>
              <p>{r.summary}</p>
              <ul className="tags">{r.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <p style={{ fontSize: "0.85rem" }}>Best for: {r.bestFor}</p>
              <div className="row" style={{ marginTop: "auto", paddingTop: "0.6rem" }}>
                <Link className="btn small" href={`/book?roomType=${encodeURIComponent(r.name)}`}>Book this room</Link>
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
