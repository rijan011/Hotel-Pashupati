import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hotel Pashupati, Chandrapur",
    short_name: "Hotel Pashupati",
    description: "Rooms, restaurant and Pashupati Hall on the Mahendra Highway, Chandrapur, Rautahat.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f1e7",
    theme_color: "#110e0b",
    icons: [
      { src: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/favicon-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
    shortcuts: [
      { name: "Book a room", url: "/book" },
      { name: "Order food", url: "/restaurant/menu" },
    ],
  };
}
