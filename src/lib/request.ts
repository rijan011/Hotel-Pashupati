import { menu } from "@/content/menu";

export const REQUEST_TYPES = ["room", "table", "hall", "order", "contact"] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

export type WebRequestInput = {
  type: RequestType;
  name: string;
  phone: string;
  email?: string;
  checkIn?: string;
  checkOut?: string;
  date?: string;
  time?: string;
  guests?: number;
  roomType?: string;
  eventType?: string;
  mode?: "dine-in" | "pickup" | "delivery" | "room";
  address?: string;
  message?: string;
  items?: { id: string; qty: number }[];
};

const priceIndex = new Map(menu.flatMap((s) => s.items).map((i) => [i.id, i]));
const s = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : undefined) || undefined;
const isDate = (v?: string) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v);

// Validates untrusted input and prices orders from the server-side menu, so
// the client can never set its own prices.
export function parseRequest(body: Record<string, unknown>) {
  const type = body.type as RequestType;
  if (!REQUEST_TYPES.includes(type)) return { error: "Unknown request type." } as const;
  const name = s(body.name, 80);
  const phone = s(body.phone, 20)?.replace(/[^\d+]/g, "");
  if (!name || name.length < 2) return { error: "Please enter your name." } as const;
  if (!phone || !/^\+?\d{7,15}$/.test(phone)) return { error: "Please enter a valid phone number." } as const;
  const email = s(body.email, 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please check your email address." } as const;
  const data: WebRequestInput = {
    type, name, phone, email,
    checkIn: s(body.checkIn, 10), checkOut: s(body.checkOut, 10), date: s(body.date, 10), time: s(body.time, 5),
    guests: Math.min(2000, Math.max(0, Number(body.guests) || 0)) || undefined,
    roomType: s(body.roomType, 60), eventType: s(body.eventType, 60), address: s(body.address, 240), message: s(body.message, 1500),
    mode: (["dine-in", "pickup", "delivery", "room"] as const).find((m) => m === body.mode),
  };
  if (![data.checkIn, data.checkOut, data.date].every(isDate)) return { error: "Please check the dates." } as const;
  if (data.checkIn && data.checkOut && data.checkOut <= data.checkIn) return { error: "Check-out must be after check-in." } as const;

  let lines: { name: string; qty: number; price: number }[] = [];
  if (type === "order") {
    const raw = Array.isArray(body.items) ? body.items.slice(0, 60) : [];
    lines = raw.flatMap((x: { id?: string; qty?: number }) => {
      const m = priceIndex.get(String(x?.id));
      const qty = Math.min(50, Math.max(0, Math.floor(Number(x?.qty) || 0)));
      return m && qty ? [{ name: m.name, qty, price: m.price }] : [];
    });
    if (!lines.length) return { error: "Your order is empty." } as const;
    if (data.mode === "delivery" && !data.address) return { error: "Please add a delivery address." } as const;
  }
  const total = lines.reduce((t, l) => t + l.qty * l.price, 0);
  return { data: { ...data, items: undefined, lines, total } } as const;
}

export type ParsedRequest = Exclude<ReturnType<typeof parseRequest>, { error: string }>["data"];

