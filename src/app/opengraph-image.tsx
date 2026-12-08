import { og, ogSize } from "@/lib/og";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Hotel Pashupati, Chandrapur, Rautahat";
export default function Image() {
  return og("Chandrapur · Rautahat · Since 2008", "Hotel Pashupati", "Rooms from Rs. 1,000 · Nepali Bhansa Ghar · Pashupati Hall");
}
