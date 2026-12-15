import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/content/site";
import { img } from "@/lib/images";

// One clean row per room: photo, what you get, price and a single action.
export default function RoomCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <div className="room-list">
      {rooms.map((r, i) => (
        <article className="room-row" id={r.slug} key={r.slug} data-reveal style={{ ["--d" as string]: i }}>
          <div className="media"><Image src={img[r.img]} alt={`${r.name} at Hotel Pashupati, Chandrapur`} sizes="(max-width: 860px) 100vw, 300px" placeholder="blur" /></div>
          <div>
            <H style={{ fontSize: "clamp(1.4rem, 2vw, 1.8rem)" }}>{r.name}</H>
            <p>{r.summary}</p>
            <ul className="tags">{r.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="act">
            <p className="price">{r.price} <small>/ night</small></p>
            <Link className="btn brass small" href={`/book?roomType=${encodeURIComponent(r.name)}`}>Book this room</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
