import { hotel } from "@/content/site";
export default function MapBlock() {
  return (
    <div className="frame" style={{ aspectRatio: "4 / 3", background: "var(--paper-2)" }}>
      <iframe title="Map: Hotel Pashupati, Mahendra Highway, Chandrapur" src={hotel.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ border: 0, width: "100%", height: "100%" }} />
    </div>
  );
}
