import { og, ogSize } from "@/lib/og";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Surendra Bhattarai, founder of Hotel Pashupati";
export default function Image() {
  return og("Founder & Managing Director", "Surendra Bhattarai", "Founder of Hotel Pashupati, Chandrapur, Rautahat · since 2008");
}
