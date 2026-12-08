import type { NextConfig } from "next";

// Old static-site URLs -> new routes (301) so existing Google rankings carry over.
const legacy: [string, string][] = [
  ["/index.html", "/"], ["/rooms.html", "/rooms"], ["/restaurant.html", "/restaurant"], ["/menu.html", "/restaurant/menu"],
  ["/events.html", "/events"], ["/gallery.html", "/gallery"], ["/about.html", "/about"], ["/owner.html", "/surendra-bhattarai"],
  ["/contact.html", "/contact"], ["/location.html", "/location"], ["/reviews.html", "/reviews"], ["/blog.html", "/blog"],
  ["/owner", "/surendra-bhattarai"], ["/menu", "/restaurant/menu"], ["/hall", "/events"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75] },
  async redirects() {
    return [
      ...legacy.map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/:path*", has: [{ type: "host", value: "www.hotelpashupati.com.np" }], destination: "https://hotelpashupati.com.np/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ] },
    ];
  },
};

export default nextConfig;
