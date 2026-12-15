import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/lib/images";

// Photos on a 3D helix. Motion.tsx sets --p (0..1) while the section is pinned;
// CSS turns the helix and slides the two title lines past each other.
export default function Spiral() {
  const shots = gallery.filter((g) => !/menu/.test(g.alt)).slice(0, 10);
  return (
    <section className="spiral" data-progress="pin" aria-labelledby="spiral-h">
      <div className="spiral-stage">
        <h2 className="spiral-title" id="spiral-h"><b className="sr-only">Hotel Pashupati gallery: </b><span>Stay · Dine</span><span>Celebrate</span></h2>
        <div className="helix" style={{ ["--n" as string]: shots.length }}>
          {shots.map((g, i) => (
            <figure key={i} style={{ ["--i" as string]: i }}>
              <Image src={g.src} alt={g.alt} sizes="240px" placeholder="blur" />
              <figcaption>{g.alt.split(/ at | on |, /)[0]}</figcaption>
            </figure>
          ))}
        </div>
        <div className="spiral-foot"><Link className="btn" href="/gallery">Open the gallery</Link></div>
      </div>
    </section>
  );
}
