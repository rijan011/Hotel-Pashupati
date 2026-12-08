// Kept free of the menu import so client bundles stay small.
type R = { type: string; name?: string; phone?: string; roomType?: string; checkIn?: string; checkOut?: string; date?: string; time?: string; eventType?: string; guests?: number; mode?: string; address?: string; message?: string; total?: number; lines?: { name: string; qty: number; price: number }[] };

export function summarize(r: R) {
  const L = [`Hotel Pashupati: ${r.type.toUpperCase()} request`, `Name: ${r.name ?? ""}`, `Phone: ${r.phone ?? ""}`];
  if (r.roomType) L.push(`Room: ${r.roomType}`);
  if (r.checkIn) L.push(`Check-in: ${r.checkIn}${r.checkOut ? `, check-out: ${r.checkOut}` : ""}`);
  if (r.date) L.push(`Date: ${r.date}${r.time ? ` ${r.time}` : ""}`);
  if (r.eventType) L.push(`Event: ${r.eventType}`);
  if (r.guests) L.push(`Guests: ${r.guests}`);
  if (r.mode) L.push(`Mode: ${r.mode}`);
  if (r.address) L.push(`Address: ${r.address}`);
  r.lines?.forEach((l) => L.push(`• ${l.qty} × ${l.name} (Rs. ${l.price * l.qty})`));
  if (r.total) L.push(`Total: Rs. ${r.total}`);
  if (r.message) L.push(`Note: ${r.message}`);
  return L.join("\n");
}
