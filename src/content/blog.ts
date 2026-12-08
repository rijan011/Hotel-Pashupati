// Short, answer-first guides. Each opens with a direct answer so search
// engines and AI assistants can quote it, then adds local detail.
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  img: "exterior" | "thali" | "hall" | "side";
  answer: string;
  sections: { h: string; p?: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "where-to-stay-in-chandrapur-rautahat",
    title: "Where to Stay in Chandrapur, Rautahat: A Local Hotel Guide",
    description: "How to choose a hotel in Chandrapur (Chapur), Rautahat: prices, AC rooms, parking and what to check before you book on the Mahendra Highway.",
    date: "2026-12-08",
    img: "exterior",
    answer: "For most travellers the best place to stay in Chandrapur, Rautahat is on the Mahendra Highway itself, where hotels have parking, restaurants and easy onward travel. Hotel Pashupati (4.6★ on Google, open since 2008) has non-AC rooms from Rs. 1,000 and AC rooms from Rs. 1,600 a night, with a restaurant and event hall on site.",
    sections: [
      { h: "What a night costs in Chandrapur", p: ["Budget rooms with a fan usually cost around Rs. 1,000 a night. Air-conditioned rooms, which you will want from April to September, are typically Rs. 1,500 to 2,500. Suites and larger rooms go higher."] },
      { h: "What to check before you book", list: ["Air conditioning: the Terai is hot and humid for half the year.", "Attached bathroom and 24-hour water.", "Safe parking if you travel by car, bike or bus.", "Food on site, so you are not driving around late at night.", "Power backup during load cuts.", "A front desk that answers the phone at night."] },
      { h: "Why stay on the highway", p: ["Chandrapur grew along the Mahendra Highway, so staying on the highway means you can leave early without crossing town, and buses stop right outside. It also means more choice of food and fuel at any hour."] },
      { h: "Staying at Hotel Pashupati", p: ["Hotel Pashupati is on the highway at Chandrapur-4. Every room has an attached bathroom and Wi-Fi, parking is free and guarded, and the Nepali Bhansa Ghar restaurant is downstairs. You can book online at hotelpashupati.com.np/book or call 985-5085204."] },
    ],
  },
  {
    slug: "best-food-in-chandrapur-rautahat",
    title: "Where to Eat in Chandrapur: Khana Sets, Momo and Local Favourites",
    description: "A guide to eating in Chandrapur, Rautahat: what to order, what it costs and where highway travellers stop for a proper Nepali khana set.",
    date: "2026-12-08",
    img: "thali",
    answer: "In Chandrapur, the classic meal is a Nepali khana set (rice, dal, tarkari, achar and a curry) for about Rs. 250 to 500. Nepali Bhansa Ghar at Hotel Pashupati on the Mahendra Highway serves khana sets, khaja sets, momo, Newari dishes, Indian and Chinese food and has a bar, and you can order online.",
    sections: [
      { h: "What to order", list: ["Khana set: the full Nepali meal, refilled until you are full. Veg from around Rs. 250, mutton or fish around Rs. 450.", "Khaja set: beaten rice (chiura) with meat or veg fry, soybeans and achar, a classic afternoon snack.", "Momo: steamed, fried, chilli (C) or jhol, from around Rs. 120 a plate.", "Chowmein and thukpa: quick and filling for the road.", "Lassi: the best thing to drink in the Terai heat."] },
      { h: "Eating on a highway journey", p: ["If you are on a bus or long drive, a khana set is the safest choice: it is cooked fresh in big batches and served fast. Call ahead and the kitchen can have it ready when you arrive."] },
      { h: "Nepali Bhansa Ghar at Hotel Pashupati", p: ["The hotel restaurant has more than 150 dishes and drinks, with prices on the website. Order for pickup, dine-in, delivery around Chandrapur or room service at hotelpashupati.com.np/restaurant/menu, or call 985-5085204."] },
    ],
  },
  {
    slug: "wedding-venues-in-rautahat",
    title: "Planning a Wedding in Rautahat: Venue Checklist and Costs",
    description: "How to choose a wedding or bratabandha venue in Rautahat and Chandrapur: capacity, catering, parking, rooms for guests and when to book.",
    date: "2026-12-08",
    img: "hall",
    answer: "When choosing a wedding venue in Rautahat, check capacity, in-house catering, parking, rooms for out-of-town guests and power backup, and book 1 to 3 months ahead in peak lagan season. Pashupati Hall at Hotel Pashupati in Chandrapur hosts weddings, receptions and bratabandha with catering and rooms in the same building, and its sister venue Golden Banquet has halls for about 1,500 and 200 guests.",
    sections: [
      { h: "The venue checklist", list: ["Capacity for your guest list, plus space for food service.", "Catering by the venue, priced per plate, so one team is responsible for food.", "Stage, sound and lighting included or available.", "Parking for cars, jeeps and buses.", "Rooms for relatives travelling from Kathmandu, Birgunj or India.", "Generator or inverter backup."] },
      { h: "When to book", p: ["Wedding season follows the lagan dates, mostly in Mangsir, Magh, Falgun and Baisakh. Good venues fill up early on the best dates, so book as soon as your date is fixed."] },
      { h: "Pashupati Hall", p: ["Pashupati Hall is on the Mahendra Highway in Chandrapur, with food from the Hotel Pashupati kitchen, rooms upstairs and free parking. Call the manager on 984-2621833 or check a date at hotelpashupati.com.np/events."] },
    ],
  },
  {
    slug: "mahendra-highway-stopover-chandrapur",
    title: "Breaking Your Mahendra Highway Journey in Chandrapur",
    description: "Driving or busing the East-West (Mahendra) Highway? Why Chandrapur, Rautahat is a good place to stop for food or a night, and tips for the road.",
    date: "2026-12-08",
    img: "side",
    answer: "Chandrapur in Rautahat sits on the Mahendra (East-West) Highway between Pathlaiya and Bardibas, which makes it a natural place to stop for a meal or a night on long trips across the Terai. Hotel Pashupati, right on the highway, has guarded parking, a 24-hour front desk, a restaurant and rooms from Rs. 1,000.",
    sections: [
      { h: "Why stop in Chandrapur", p: ["It is roughly halfway between the Birgunj–Hetauda junction at Pathlaiya and Bardibas, so it splits many east–west drives into two manageable days. There is fuel, food and accommodation along the highway."] },
      { h: "Tips for the road", list: ["Avoid driving the Terai stretch late at night: trucks, animals and unlit sections are common.", "In the monsoon, check river crossings and diversions before you leave.", "Carry water and take breaks every two hours in the summer heat.", "Call your hotel ahead if you will arrive after 10 pm."] },
      { h: "A night at Hotel Pashupati", p: ["Pull into the hotel's free parking, eat at Nepali Bhansa Ghar and leave early the next morning. Book at hotelpashupati.com.np/book or call 985-5085204."] },
    ],
  },
];
