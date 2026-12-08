import Link from "next/link";
import { hotel, telLink, waLink } from "@/content/site";

const I = {
  call: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  wa: <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6L3 21zM9 9.5c.5 2.5 3 5 5.5 5.5l1.2-1.4-1.8-1-.9.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.9-1-1.8L9 9.5z" />,
  bed: <path d="M3 18V7m0 7h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01" />,
  food: <path d="M7 3v8m-3-8v5a3 3 0 0 0 6 0V3M7 11v10m10-18c-2 0-3 3-3 6s1 4 3 4v8" />,
};
const Svg = ({ d }: { d: React.ReactNode }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;

export default function Dock() {
  return (
    <nav className="dock" aria-label="Quick actions">
      <a href={telLink(hotel.phones.hotel.tel)}><Svg d={I.call} />Call</a>
      <a href={waLink()} target="_blank" rel="noopener"><Svg d={I.wa} />WhatsApp</a>
      <Link href="/restaurant/menu"><Svg d={I.food} />Order</Link>
      <Link href="/book" className="primary"><Svg d={I.bed} />Book</Link>
    </nav>
  );
}
