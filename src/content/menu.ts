import raw from "@/assets/menu-data.json";

export type MenuItem = { id: string; name: string; price: number; category: string };
export type MenuSection = { id: string; title: string; group: "food" | "drinks"; items: MenuItem[] };

// Order and grouping of the public menu. Categories not listed here (tobacco,
// service lines, room charges) never reach the website.
const ORDER: [string, string, "food" | "drinks"][] = [
  ["KHANA SET", "Nepali Khana Sets", "food"],
  ["KHAJA SET", "Khaja Sets", "food"],
  ["MOMO", "Momo", "food"],
  ["BREAKFAST", "Breakfast", "food"],
  ["SOUP", "Soups", "food"],
  ["SALADS", "Salads", "food"],
  ["SNACKS", "Snacks & Starters", "food"],
  ["CHICKEN ITEMS", "Chicken", "food"],
  ["MUTTON ITEMS", "Mutton", "food"],
  ["FISH ITEMS", "Fish", "food"],
  ["EGG ITEMS", "Egg", "food"],
  ["VEG ITEMS", "Vegetarian", "food"],
  ["RICE & BREAD", "Rice & Bread", "food"],
  ["FRIED RICE & BIRYANI", "Fried Rice & Biryani", "food"],
  ["FRIED RICE", "Fried Rice", "food"],
  ["NOODLES & PASTA", "Noodles & Pasta", "food"],
  ["CHOWMIN & THUKPA", "Chowmein & Thukpa", "food"],
  ["ROLLS & INDO-CHINESE", "Rolls & Indo-Chinese", "food"],
  ["BAKERY & FAST FOOD", "Bakery & Fast Food", "food"],
  ["DESSERTS", "Desserts", "food"],
  ["HOT DRINKS", "Tea & Coffee", "drinks"],
  ["COLD BEVERAGES", "Cold Beverages", "drinks"],
  ["DRINKS", "Lassi & Juice", "drinks"],
  ["BEER", "Beer", "drinks"],
  ["WINE", "Wine", "drinks"],
  ["WHISKY", "Whisky", "drinks"],
  ["VODKA", "Vodka", "drinks"],
  ["RUM", "Rum", "drinks"],
  ["GIN", "Gin", "drinks"],
  ["OTHER SPIRITS", "Other Spirits", "drinks"],
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const tidy = (s: string) => s.replace(/\s+/g, " ").trim().replace(/\bkhaja\b/g, "Khaja");

const items = (raw as { name: string; category: string; price: number }[]).filter((x) => x.price > 0);

export const menu: MenuSection[] = ORDER.map(([cat, title, group]) => ({
  id: slug(title),
  title,
  group,
  items: items
    .filter((x) => x.category === cat)
    .map((x) => ({ id: slug(`${cat}-${x.name}`), name: tidy(x.name), price: x.price, category: title })),
})).filter((s) => s.items.length > 0);

export const signatureDishes = [
  { name: "Pashupati Special Khana", price: 500, note: "Our house thali: rice, dal, seasonal tarkari, meat curry, achar and ghee." },
  { name: "Mutton Khana Set", price: 450, note: "Slow-cooked khasi curry with the full Nepali khana spread." },
  { name: "Chicken Jhol Momo", price: 190, note: "Steamed momo in a warm, tangy sesame-tomato jhol." },
  { name: "Chicken Khana Set", price: 350, note: "Everyday favourite of highway travellers. Ready fast." },
];

export const npr = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;
