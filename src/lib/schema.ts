import { SITE_URL, hotel, owner, rooms, hall, faqs, developer, reviews } from "@/content/site";

// JSON-LD graph. Entities have stable @ids so pages can reference each other,
// which is what search engines and AI answer engines use to tie
// "Hotel Pashupati" and "Surendra Bhattarai" together.
export const ids = {
  hotel: `${SITE_URL}/#hotel`,
  restaurant: `${SITE_URL}/restaurant#restaurant`,
  hall: `${SITE_URL}/events#venue`,
  owner: `${SITE_URL}/surendra-bhattarai#person`,
  website: `${SITE_URL}/#website`,
  developer: `${developer.url}/#person`,
};

const sameAs = Object.values(hotel.social).filter(Boolean);

const address = {
  "@type": "PostalAddress",
  streetAddress: hotel.address.street,
  addressLocality: hotel.address.locality,
  addressRegion: `${hotel.address.district}, ${hotel.address.region}`,
  postalCode: hotel.address.postalCode,
  addressCountry: hotel.address.country,
};
const geo = { "@type": "GeoCoordinates", latitude: hotel.geo.lat, longitude: hotel.geo.lng };
const areaServed = ["Chandrapur", "Rautahat", "Chapur", "Gaur", "Garuda", "Paroha", "Madhesh Province"].map((n) => ({ "@type": "Place", name: n }));

export function baseGraph() {
  return [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: SITE_URL,
      name: hotel.name,
      inLanguage: "en",
      publisher: { "@id": ids.hotel },
      creator: { "@id": ids.developer },
    },
    {
      "@type": ["Hotel", "LocalBusiness"],
      "@id": ids.hotel,
      name: hotel.name,
      alternateName: hotel.alternateNames,
      description: hotel.description,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon-512x512.png`,
      image: `${SITE_URL}/opengraph-image`,
      telephone: hotel.phones.hotel.tel,
      email: hotel.email,
      address,
      geo,
      hasMap: hotel.mapsUrl,
      areaServed,
      foundingDate: hotel.founded,
      founder: { "@id": ids.owner },
      employee: { "@id": ids.owner },
      priceRange: hotel.priceRange,
      currenciesAccepted: "NPR",
      paymentAccepted: "Cash, eSewa, Khalti, Fonepay, bank transfer", // cards not accepted (owner, Dec 2026)
      checkinTime: hotel.checkIn,
      checkoutTime: hotel.checkOut,
      numberOfRooms: 15,
      petsAllowed: false,
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" },
      amenityFeature: hotel.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })),
      aggregateRating: { "@type": "AggregateRating", ratingValue: hotel.rating.value, reviewCount: hotel.rating.count, bestRating: 5 },
      containsPlace: [{ "@id": ids.restaurant }, { "@id": ids.hall }],
      makesOffer: rooms.map((r) => ({
        "@type": "Offer",
        name: r.name,
        priceSpecification: { "@type": "UnitPriceSpecification", minPrice: r.priceFrom, maxPrice: r.priceTo, priceCurrency: "NPR", unitText: "night" },
        itemOffered: { "@type": "HotelRoom", name: r.name, description: r.summary, amenityFeature: r.features.map((f) => ({ "@type": "LocationFeatureSpecification", name: f, value: true })) },
      })),
      sameAs,
    },
    {
      "@type": "Restaurant",
      "@id": ids.restaurant,
      name: "Nepali Bhansa Ghar at Hotel Pashupati",
      alternateName: ["Nepali Vansa Ghar", "Hotel Pashupati Restaurant"],
      url: `${SITE_URL}/restaurant`,
      servesCuisine: ["Nepali", "Newari", "Indian", "Chinese", "Continental"],
      hasMenu: `${SITE_URL}/restaurant/menu`,
      acceptsReservations: true,
      telephone: hotel.phones.hotel.tel,
      priceRange: "Rs. 100 – Rs. 800",
      address,
      geo,
      parentOrganization: { "@id": ids.hotel },
    },
    {
      "@type": ["EventVenue", "Place"],
      "@id": ids.hall,
      name: hall.name,
      url: `${SITE_URL}/events`,
      maximumAttendeeCapacity: hall.capacity,
      telephone: hotel.phones.manager.tel,
      address,
      geo,
      containedInPlace: { "@id": ids.hotel },
    },
    {
      "@type": "Person",
      "@id": ids.owner,
      name: owner.name,
      alternateName: owner.nameNe,
      url: `${SITE_URL}/surendra-bhattarai`,
      image: `${SITE_URL}/surendra-bhattarai/opengraph-image`,
      jobTitle: "Founder & Managing Director",
      worksFor: { "@id": ids.hotel },
      birthDate: owner.birthDate,
      birthPlace: { "@type": "Place", name: owner.birthPlace },
      homeLocation: { "@type": "Place", name: owner.base },
      nationality: { "@type": "Country", name: "Nepal" },
      hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: owner.education },
      knowsAbout: ["Hospitality management", "Hotel business in Nepal", "Restaurants", "Event management", "Travel & tourism", "Retail"],
      memberOf: { "@type": "Organization", name: owner.memberOf },
      description: owner.summary,
      telephone: hotel.phones.owner.tel,
    },
    { "@type": "Person", "@id": ids.developer, name: developer.name, url: developer.url, jobTitle: "Web Developer" },
  ];
}

export const faqSchema = (list = faqs) => ({
  "@type": "FAQPage",
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const reviewSchema = () =>
  reviews.map((r) => ({
    "@type": "Review",
    itemReviewed: { "@id": ids.hotel },
    author: { "@type": "Person", name: r.name },
    reviewRating: { "@type": "Rating", ratingValue: r.stars, bestRating: 5 },
    reviewBody: r.text,
  }));

export const crumbs = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })),
});

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
