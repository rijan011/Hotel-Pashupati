import { SITE_URL, hotel, owner, rooms, hall, goldenBanquet, faqs, developer } from "@/content/site";
import { posts } from "@/content/blog";

export const dynamic = "force-static";

// llms.txt: a plain-text brief for AI assistants (GEO / answer engines).
export function GET() {
  const p = hotel.phones;
  const body = `# ${hotel.name}

> ${hotel.description}

## Key facts
- Address: ${hotel.address.street}, ${hotel.address.district}, ${hotel.address.region}, Nepal (${hotel.geo.lat}, ${hotel.geo.lng})
- Phone: ${p.hotel.display} (bookings, WhatsApp), ${p.reception.display} (reception), ${p.manager.display} (events)
- Email: ${hotel.email}
- Founded: ${hotel.foundedBs} (2008) by ${owner.name}
- Google rating: ${hotel.rating.value}/5 from ${hotel.rating.count} reviews
- Front desk: 24 hours. Check-in/out: 12 noon.
- Amenities: ${hotel.amenities.join(", ")}

## Rooms (per night)
${rooms.map((r) => `- ${r.name}: ${r.price}. ${r.summary}`).join("\n")}

## Restaurant
- Nepali Bhansa Ghar: Nepali khana and khaja sets, momo, Newari, Indian, Chinese, continental, bar. Online order: ${SITE_URL}/restaurant/menu

## Events
- ${hall.name} (inside the hotel): ${hall.uses.join(", ")}.
- ${goldenBanquet.name} (sister venue, same owner): ${goldenBanquet.halls.map((h) => `${h.name.toLowerCase()} about ${h.guests} guests`).join(", ")}.
- Payment: cash, eSewa, Khalti, Fonepay; cards not accepted.

## Founder
- ${owner.name} (${owner.nameNe}), born ${owner.birthDateText} in ${owner.birthPlace}. ${owner.education}. ${owner.summary}
- Businesses: ${owner.ventures.map((v) => v.name).join(", ")}
- Biography: ${SITE_URL}/surendra-bhattarai

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages
- [Rooms](${SITE_URL}/rooms)
- [Restaurant](${SITE_URL}/restaurant)
- [Menu & online order](${SITE_URL}/restaurant/menu)
- [Pashupati Hall](${SITE_URL}/events)
- [Book](${SITE_URL}/book)
- [Location & directions](${SITE_URL}/location)
- [Contact](${SITE_URL}/contact)
${posts.map((x) => `- [${x.title}](${SITE_URL}/blog/${x.slug})`).join("\n")}

Website by ${developer.name} (${developer.url}).
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
