// Single source of truth for business facts. Every page, the JSON-LD,
// llms.txt and the sitemap read from here, so NAP data never drifts.

export const SITE_URL = "https://hotelpashupati.com.np";

export const hotel = {
  name: "Hotel Pashupati",
  alternateNames: ["Hotel Pashupati Chandrapur", "Hotel Pashupati Rautahat", "Hotel Pashupati Chapur"],
  tagline: "Rooms, Nepali kitchen and Pashupati Hall on the Mahendra Highway, Chandrapur",
  description:
    "Hotel Pashupati is a family-run hotel, restaurant and event hall on the Mahendra Highway in Chandrapur, Rautahat, Nepal. Founded by Surendra Bhattarai on Ashar 15, 2065 B.S. (2008), it offers AC and non-AC rooms from Rs. 1,000, the Nepali Bhansa Ghar restaurant and Pashupati Hall for weddings and seminars.",
  founded: "2008",
  foundedBs: "Ashar 15, 2065 B.S.",
  address: {
    street: "Mahendra Highway, Chandrapur-4",
    locality: "Chandrapur",
    district: "Rautahat",
    region: "Madhesh Province",
    postalCode: "44515",
    country: "NP",
    countryName: "Nepal",
  },
  geo: { lat: 27.1183059, lng: 85.3587245 },
  phones: {
    hotel: { label: "Hotel & bookings", display: "985-5085204", tel: "+9779855085204" },
    reception: { label: "Reception (landline)", display: "055-540204", tel: "+97755540204" },
    owner: { label: "Surendra Bhattarai, owner", display: "985-5041565", tel: "+9779855041565" },
    manager: { label: "Manager, events", display: "984-2621833", tel: "+9779842621833" },
  },
  whatsapp: "9779855085204",
  email: "hotelpashupati204@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/place/Hotel+Pashupati/@27.1183059,85.3587245,18z/data=!4m8!3m7!1s0x39eb621f12677c55:0x948182867c92fbc7!8m2!3d27.1183059!4d85.3587245!9m1!1b1!16s%2Fg%2F11gh_4x34q",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3551.1923395394774!2d85.3585027!3d27.1187512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb621f12677c55%3A0x948182867c92fbc7!2sHotel%20Pashupati!5e0!3m2!1sen!2snp!4v1786306809601!5m2!1sen!2snp",
  rating: { value: 4.6, count: 14 },
  priceRange: "Rs. 1,000 – Rs. 2,800",
  checkIn: "12:00",
  checkOut: "12:00",
  // TODO(owner): add real profile URLs; empty entries are skipped everywhere.
  social: { facebook: "", instagram: "", tiktok: "", youtube: "" } as Record<string, string>,
  amenities: [
    "Free Wi-Fi",
    "Free secure parking (cars, buses, bikes)",
    "24-hour front desk",
    "Room service",
    "Air-conditioned rooms",
    "On-site restaurant",
    "Event & wedding hall",
    "Power backup",
  ],
};

export const owner = {
  name: "Surendra Bhattarai",
  nameNe: "सुरेन्द्र भट्टराई",
  slug: "surendra-bhattarai",
  role: "Founder & Managing Director, Hotel Pashupati",
  birthDate: "1979-04-04",
  birthDateText: "4 April 1979",
  birthPlace: "Bayarban-07, Morang, Nepal",
  base: "Chandrapur, Rautahat, Nepal",
  education: "Bachelor of Business Studies (BBS)",
  memberOf: "Hotel Entrepreneurs Association of Rautahat",
  vision:
    "To strengthen Nepal's hospitality sector through quality service, ethical business practices and sustainable growth.",
  summary:
    "Surendra Bhattarai is a Nepalese entrepreneur and hotelier from Chandrapur, Rautahat. He founded Hotel Pashupati on Ashar 15, 2065 B.S. and has since built a group of hospitality, travel and retail businesses along the Mahendra Highway.",
  ventures: [
    { name: "Hotel Pashupati", kind: "Flagship hotel, restaurant and hall", img: "exterior" },
    { name: "Hotel Aarohi", kind: "Accommodation", img: "aarohi" },
    { name: "Pashupati Hall", kind: "Wedding & event venue", img: "hall" },
    { name: "Family Restaurant", kind: "Family dining & bar", img: "family" },
    { name: "Nepali Bhansa Ghar", kind: "Nepali kitchen", img: "thali" },
    { name: "Golden Banquet", kind: "Banquet venue with halls for about 1,500 and 200 guests", img: "golden" },
    { name: "Yasoda Travels & Tours", kind: "Travel, tickets & vehicle hire", img: "travels" },
    { name: "Extra Variety Department Store", kind: "Retail", img: "store" },
  ],
};

export const developer = { name: "Rijan Bhattarai", url: "https://rijanbhattarai.com.np" };

export type Room = {
  slug: string;
  name: string;
  price: string;
  priceFrom: number;
  priceTo: number;
  img: "standard" | "deluxe" | "suite";
  summary: string;
  features: string[];
  bestFor: string;
};

export const rooms: Room[] = [
  {
    slug: "standard-non-ac",
    name: "Standard Non-AC Room",
    price: "Rs. 1,000",
    priceFrom: 1000,
    priceTo: 1000,
    img: "standard",
    summary: "A clean, quiet budget room with fan cooling, an attached bathroom and Wi-Fi.",
    features: ["Attached bathroom", "Ceiling fan", "Free Wi-Fi", "24-hour water", "LED TV"],
    bestFor: "Highway travellers and solo guests on a budget",
  },
  {
    slug: "standard-ac",
    name: "Standard AC Room",
    price: "Rs. 1,600",
    priceFrom: 1600,
    priceTo: 1600,
    img: "deluxe",
    summary: "An air-conditioned room for the Terai heat, with TV, Wi-Fi and an attached bathroom.",
    features: ["Air conditioning", "LED TV", "Attached bathroom", "Free Wi-Fi", "Room service"],
    bestFor: "Travellers who want AC at a fair price",
  },
  {
    slug: "deluxe-ac",
    name: "Deluxe AC Room",
    price: "Rs. 1,800",
    priceFrom: 1800,
    priceTo: 1800,
    img: "deluxe",
    summary: "A roomier AC room with a flat-screen TV, work desk and room service.",
    features: ["Air conditioning", "Flat-screen TV", "Work desk", "Room service", "Free Wi-Fi"],
    bestFor: "Business visitors and families",
  },
  {
    slug: "super-deluxe",
    name: "Super Deluxe Room",
    price: "Rs. 2,200",
    priceFrom: 2200,
    priceTo: 2200,
    img: "suite",
    summary: "A larger AC room with extra space and seating, for a more comfortable stay.",
    features: ["Air conditioning", "Extra space", "Seating area", "Room service", "Free Wi-Fi"],
    bestFor: "Couples and longer stays",
  },
  {
    slug: "super-deluxe-suite",
    name: "Super Deluxe Suite",
    price: "Rs. 2,800",
    priceFrom: 2800,
    priceTo: 2800,
    img: "suite",
    summary: "Our best room, with a king-size bed, lounge seating and priority service.",
    features: ["King-size bed", "Lounge seating", "Air conditioning", "Priority service", "Free Wi-Fi"],
    bestFor: "VIP guests and special occasions",
  },
];

export const hall = {
  name: "Pashupati Hall",
  // TODO(owner): Pashupati Hall's own capacity is not confirmed, so no number is shown.
  uses: ["Weddings & receptions", "Bratabandha & pasni", "Corporate seminars", "Political & social programs", "Birthday & family parties"],
  features: ["Inside Hotel Pashupati", "Stage & lighting", "Sound system", "Full catering from our kitchen", "Decoration on request", "Free parking for guests"],
};

/** Sister venue (separate business, same owner). */
export const goldenBanquet = {
  name: "Golden Banquet",
  halls: [
    { name: "Main hall", guests: 1500 },
    { name: "Small hall", guests: 200 },
  ],
};

export const reviews = [
  { name: "Mishan Singh", when: "2026", stars: 5, text: "I truly enjoyed my stay at Hotel Pashupati. From the warm welcome at check-in to the comfortable and spotless room, everything felt relaxing and genuine. The staff were kind and attentive, and the food was fresh and delicious. It honestly felt like a home away from home." },
  { name: "Ujjwal Rupakheti", when: "2026", stars: 5, text: "I have visited there many times. Such a beautiful place, the staff are so welcoming. Best hotel to stay at Chapur. I love to go and eat there because the food is so good." },
  { name: "Bibek Acharya", when: "2025", stars: 4, text: "One of the best places around Chandrapur (Chapur) to stay, and spacious for official programs and events. Friendly staff and nice food." },
  { name: "Bibek Nature Admirer", when: "2024", stars: 5, text: "One of the good hotels at a budget price in Chandrapur." },
  { name: "Ranjeet Kumar", when: "2022", stars: 5, text: "I visited this hotel and had a better experience overall: service, cleanliness and comfort." },
  { name: "Aarjab Parajuli", when: "2023", stars: 5, text: "Perfect place for a night stay when you're travelling." },
  { name: "Kishor Thapa", when: "2026", stars: 5, text: "Great service and overview in Chandrapur." },
  { name: "Gracy Mainali", when: "2026", stars: 5, text: "Great hotel and staff, and a beautiful hotel." },
];

export const faqs = [
  { q: "Where is Hotel Pashupati located?", a: "Hotel Pashupati is on the Mahendra Highway in Chandrapur-4 (Chapur), Rautahat district, Madhesh Province, Nepal. It sits right on the highway, so it is easy to reach by bus, car or bike." },
  { q: "What is the best hotel in Chandrapur, Rautahat?", a: "Hotel Pashupati is one of the best-rated hotels in Chandrapur, with 4.6 stars on Google. It has been open since 2008 and puts AC rooms, a full restaurant and a large event hall under one roof on the Mahendra Highway." },
  { q: "How much does a room cost at Hotel Pashupati?", a: "Per night: Standard Non-AC Rs. 1,000, Standard AC Rs. 1,600, Deluxe AC Rs. 1,800, Super Deluxe Rs. 2,200 and Super Deluxe Suite Rs. 2,800. Every room has Wi-Fi and an attached bathroom. We accept cash and digital payments such as eSewa, Khalti and Fonepay; cards are not accepted." },
  { q: "How do I book a room?", a: "Call or WhatsApp 985-5085204, call the reception on 055-540204, or send a booking request from hotelpashupati.com.np/book. The front desk is open 24 hours." },
  { q: "Is there a restaurant at Hotel Pashupati?", a: "Yes. Nepali Bhansa Ghar, the hotel's restaurant, serves Nepali thali and khaja sets, momo, Newari food, Indian curries, Chinese and continental dishes, plus a bar. Non-guests are welcome, and you can order online." },
  { q: "Can I hold a wedding or seminar at Hotel Pashupati?", a: "Yes. Pashupati Hall hosts weddings, receptions, bratabandha, seminars and parties inside the hotel, with stage, sound, lighting and catering from the hotel kitchen. For very large weddings, our sister venue Golden Banquet has a hall for about 1,500 guests. Call the manager on 984-2621833." },
  { q: "Who owns Hotel Pashupati?", a: "Hotel Pashupati was founded on Ashar 15, 2065 B.S. by Surendra Bhattarai, a Nepalese entrepreneur from Chandrapur, Rautahat, who still runs it as Managing Director." },
  { q: "Is parking available?", a: "Yes, parking is free and secure for cars, SUVs, motorbikes and tour buses, and it is watched 24 hours a day." },
  { q: "What are the check-in and check-out times?", a: "Check-in and check-out are at 12 noon. Early check-in and late check-out depend on availability; call the front desk." },
  { q: "How far is Hotel Pashupati from Birgunj, Hetauda and Kathmandu?", a: "By road, Chandrapur is about 1.5 to 2 hours from Birgunj and from Hetauda, and 5 to 7 hours from Kathmandu, depending on traffic and the route." },
];

export const nav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/events", label: "Pashupati Hall" },
  { href: "/gallery", label: "Gallery" },
  { href: "/surendra-bhattarai", label: "Our Founder" },
  { href: "/contact", label: "Contact" },
];

export const telLink = (t: string) => `tel:${t}`;
export const waLink = (msg = "Namaste! I'd like to ask about Hotel Pashupati.") =>
  `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(msg)}`;
