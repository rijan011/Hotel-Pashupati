"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { rooms, hotel, telLink, waLink } from "@/content/site";
import { img } from "@/lib/images";
import { summarize } from "@/lib/summary";

// Room booking in three clear steps: when → which room → who.
// Nothing is charged online; the front desk confirms by phone.
// Local calendar dates (toISOString would shift a day in Nepal, UTC+5:45).
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (s: string, n: number) => { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return iso(d); };
const nightsOf = (a: string, b: string) => Math.max(0, Math.round((+new Date(b) - +new Date(a)) / 864e5));
const rs = (n: number) => "Rs. " + n.toLocaleString("en-IN");
const STEPS = ["Dates & guests", "Choose room", "Your details"];

export default function BookingFlow() {
  const today = iso(new Date());
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ checkIn: today, checkOut: addDays(today, 1), guests: 2, count: 1, room: rooms[1].name, name: "", phone: "", message: "" });
  const [st, setSt] = useState<{ s: "idle" | "busy" | "ok" | "err"; msg?: string; ref?: string; wa?: string }>({ s: "idle" });
  const set = (k: keyof typeof f, v: string | number) => setF((x) => ({ ...x, [k]: v }));

  // Prefill from the home page bar or a room's "Book" link (/book?roomType=...&checkIn=...).
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const id = requestAnimationFrame(() => setF((x) => ({
      ...x,
      room: rooms.find((r) => r.name === q.get("roomType"))?.name ?? x.room,
      checkIn: q.get("checkIn") || x.checkIn,
      checkOut: q.get("checkOut") || x.checkOut,
      guests: Number(q.get("guests")) || x.guests,
    })));
    return () => cancelAnimationFrame(id);
  }, []);

  const nights = nightsOf(f.checkIn, f.checkOut);
  const room = rooms.find((r) => r.name === f.room) ?? rooms[0];
  const total = room.priceFrom * nights * f.count;
  const datesOk = f.checkIn >= today && nights > 0;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const hp = (e.currentTarget as HTMLFormElement).elements.namedItem("company") as HTMLInputElement | null;
    const message = [`Rooms: ${f.count}`, `Nights: ${nights}`, `Estimate: ${rs(total)}`, f.message].filter(Boolean).join(". ");
    const payload = { type: "room", name: f.name, phone: f.phone, roomType: room.name, checkIn: f.checkIn, checkOut: f.checkOut, guests: f.guests, message, company: hp?.value ?? "" };
    const wa = waLink(summarize(payload));
    setSt({ s: "busy" });
    try {
      const res = await fetch("/api/requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const out = await res.json();
      setSt(res.ok ? { s: "ok", ref: out.ref, wa } : { s: "err", msg: out.error, wa: out.fallback ? wa : undefined });
    } catch { setSt({ s: "err", msg: "No connection.", wa }); }
  }

  const Summary = (
    <div className="summary" aria-live="polite">
      <div><span>{room.name}</span><span>{rs(room.priceFrom)} / night</span></div>
      <div><span>{f.checkIn} → {f.checkOut}</span><span>{nights} night{nights === 1 ? "" : "s"}</span></div>
      <div><span>{f.count} room{f.count > 1 ? "s" : ""} · {f.guests} guest{f.guests > 1 ? "s" : ""}</span><span /></div>
      <div className="tot"><span>Estimated total</span><b>{rs(total)}</b></div>
    </div>
  );

  if (st.s === "ok")
    return (
      <div className="notice ok" role="status">
        <h3>Booking request received{st.ref ? ` · #${st.ref}` : ""}</h3>
        <p>Our front desk will call {f.phone} shortly to confirm your {room.name} for {f.checkIn}. Pay at the hotel: cash, eSewa, Khalti or Fonepay.</p>
        <div className="row"><a className="btn small" href={st.wa} target="_blank" rel="noopener">Also send on WhatsApp</a><a className="btn ghost small" href={telLink(hotel.phones.hotel.tel)}>Call {hotel.phones.hotel.display}</a></div>
      </div>
    );

  return (
    <form className="form" onSubmit={send}>
      <ol className="steps">
        {STEPS.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={i < step ? "done" : undefined}>{s}</li>)}
      </ol>

      {step === 0 && (
        <>
          <div className="two">
            <label className="field">Check-in<input type="date" value={f.checkIn} min={today} required onChange={(e) => { set("checkIn", e.target.value); if (e.target.value >= f.checkOut) set("checkOut", addDays(e.target.value, 1)); }} /></label>
            <label className="field">Check-out<input type="date" value={f.checkOut} min={addDays(f.checkIn, 1)} required onChange={(e) => set("checkOut", e.target.value)} /></label>
          </div>
          <div className="two">
            <label className="field">Guests<input type="number" min={1} max={40} value={f.guests} onChange={(e) => set("guests", Math.max(1, Number(e.target.value) || 1))} /></label>
            <label className="field">Rooms<input type="number" min={1} max={15} value={f.count} onChange={(e) => set("count", Math.max(1, Number(e.target.value) || 1))} /></label>
          </div>
          {!datesOk && <p className="notice err" role="alert" style={{ margin: 0 }}>Check-out must be after check-in.</p>}
          <div className="nav-btns"><span /><button type="button" className="btn brass" disabled={!datesOk} onClick={() => setStep(1)}>Choose a room →</button></div>
        </>
      )}

      {step === 1 && (
        <>
          <fieldset className="pick" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="sr-only">Room type</legend>
            {rooms.map((r) => (
              <label key={r.slug}>
                <input type="radio" name="room" value={r.name} checked={f.room === r.name} onChange={() => set("room", r.name)} />
                <span className="media"><Image src={img[r.img]} alt="" sizes="96px" placeholder="blur" /></span>
                <span><b>{r.name}</b><small>{r.features.slice(0, 3).join(" · ")}</small></span>
                <span className="p">{rs(r.priceFrom)}<br /><small>/ night</small></span>
              </label>
            ))}
          </fieldset>
          {Summary}
          <div className="nav-btns"><button type="button" className="btn ghost" onClick={() => setStep(0)}>← Back</button><button type="button" className="btn brass" onClick={() => setStep(2)}>Continue →</button></div>
        </>
      )}

      {step === 2 && (
        <>
          {Summary}
          <div className="two">
            <label className="field">Full name<input value={f.name} onChange={(e) => set("name", e.target.value)} required minLength={2} autoComplete="name" /></label>
            <label className="field">Phone / WhatsApp<input value={f.phone} onChange={(e) => set("phone", e.target.value)} required type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" /></label>
          </div>
          <label className="field">Anything we should know? (optional)<textarea rows={2} value={f.message} onChange={(e) => set("message", e.target.value)} placeholder="Arrival time, extra bed…" /></label>
          <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {st.s === "err" && (
            <div className="notice err" role="alert">
              {st.msg} {st.wa && <>Send the same details on <a href={st.wa} target="_blank" rel="noopener">WhatsApp</a> or call <a href={telLink(hotel.phones.hotel.tel)}>{hotel.phones.hotel.display}</a>.</>}
            </div>
          )}
          <div className="nav-btns"><button type="button" className="btn ghost" onClick={() => setStep(1)}>← Back</button><button className="btn brass" disabled={st.s === "busy"}>{st.s === "busy" ? "Sending…" : "Confirm booking request"}</button></div>
          <p className="muted" style={{ fontSize: "0.82rem", margin: 0 }}>No payment now. We call to confirm, then you pay at the hotel (cash, eSewa, Khalti or Fonepay; no cards).</p>
        </>
      )}
    </form>
  );
}
