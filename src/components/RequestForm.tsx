"use client";
import { useEffect, useRef, useState } from "react";
import { rooms, hotel, telLink, waLink } from "@/content/site";
import { summarize } from "@/lib/summary";
import type { RequestType } from "@/lib/request";

const TABS: { id: Exclude<RequestType, "order">; label: string }[] = [
  { id: "room", label: "Room" },
  { id: "table", label: "Table" },
  { id: "hall", label: "Pashupati Hall" },
  { id: "contact", label: "Question" },
];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

export default function RequestForm({ initial = "room", lockType = false, room, only }: { initial?: Exclude<RequestType, "order">; lockType?: boolean; room?: string; only?: Exclude<RequestType, "order">[] }) {
  const [type, setType] = useState(initial);
  const tabs = only ? TABS.filter((t) => only.includes(t.id)) : TABS;
  const ref = useRef<HTMLFormElement>(null);
  // Prefill from the home page quick-booking bar (/book?checkIn=...&roomType=...).
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const t = q.get("type");
    const id = requestAnimationFrame(() => {
      if (!lockType && !only && t && TABS.some((x) => x.id === t)) setType(t as typeof initial);
      requestAnimationFrame(() => q.forEach((v, k) => {
        const el = ref.current?.elements.namedItem(k);
        if (el && "value" in el) (el as unknown as HTMLInputElement).value = v;
      }));
    });
    return () => cancelAnimationFrame(id);
  }, [lockType, only]);
  const [state, setState] = useState<{ s: "idle" | "busy" | "ok" | "err"; msg?: string; ref?: string; wa?: string }>({ s: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const payload = { ...data, type };
    setState({ s: "busy" });
    const wa = waLink(summarize({ ...payload, type, guests: Number(data.guests) || undefined }));
    try {
      const res = await fetch("/api/requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const out = await res.json();
      if (res.ok) { setState({ s: "ok", ref: out.ref, wa }); form.reset(); }
      else setState({ s: "err", msg: out.error, wa: out.fallback ? wa : undefined });
    } catch { setState({ s: "err", msg: "No connection.", wa }); }
  }

  if (state.s === "ok")
    return (
      <div className="notice ok" role="status">
        <h3>Request received{state.ref ? ` · #${state.ref}` : ""}</h3>
        <p>Our front desk will call you shortly to confirm. For anything urgent call <a href={telLink(hotel.phones.hotel.tel)}>{hotel.phones.hotel.display}</a>.</p>
        <div className="row"><a className="btn small" href={state.wa} target="_blank" rel="noopener">Also send on WhatsApp</a><button className="btn ghost small" onClick={() => setState({ s: "idle" })}>New request</button></div>
      </div>
    );

  return (
    <form ref={ref} className="form" onSubmit={submit}>
      {!lockType && (
        <div className="seg" role="group" aria-label="What would you like to book?">
          {tabs.map((t) => <button type="button" key={t.id} aria-pressed={type === t.id} onClick={() => setType(t.id)}>{t.label}</button>)}
        </div>
      )}
      <div className="two">
        <label className="field">Full name<input name="name" required minLength={2} autoComplete="name" /></label>
        <label className="field">Phone / WhatsApp<input name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" /></label>
      </div>
      {type === "room" && (
        <>
          <label className="field">Room type
            <select name="roomType" defaultValue={room ?? rooms[1].name}>{rooms.map((r) => <option key={r.slug}>{r.name}</option>)}</select>
          </label>
          <div className="two">
            <label className="field">Check-in<input name="checkIn" type="date" required min={today()} /></label>
            <label className="field">Check-out<input name="checkOut" type="date" required min={today()} /></label>
          </div>
          <label className="field">Guests<input name="guests" type="number" min={1} max={20} defaultValue={2} /></label>
        </>
      )}
      {(type === "table" || type === "hall") && (
        <div className="two">
          <label className="field">Date<input name="date" type="date" required min={today()} /></label>
          {type === "table" ? <label className="field">Time<input name="time" type="time" required /></label>
            : <label className="field">Event type<select name="eventType"><option>Wedding / reception</option><option>Bratabandha / pasni</option><option>Seminar / meeting</option><option>Birthday / party</option><option>Other</option></select></label>}
        </div>
      )}
      {(type === "table" || type === "hall") && <label className="field">Number of guests<input name="guests" type="number" min={1} max={2000} required /></label>}
      {type === "contact" && <label className="field">Email (optional)<input name="email" type="email" autoComplete="email" /></label>}
      <label className="field">{type === "contact" ? "Your message" : "Anything we should know? (optional)"}<textarea name="message" rows={3} required={type === "contact"} /></label>
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state.s === "err" && (
        <div className="notice err" role="alert">
          {state.msg} {state.wa && <>You can send the same details on <a href={state.wa} target="_blank" rel="noopener">WhatsApp</a> or call <a href={telLink(hotel.phones.hotel.tel)}>{hotel.phones.hotel.display}</a>.</>}
        </div>
      )}
      <button className="btn brass" disabled={state.s === "busy"}>{state.s === "busy" ? "Sending…" : type === "contact" ? "Send message" : "Send booking request"}</button>
      <p className="muted" style={{ fontSize: "0.82rem", margin: 0 }}>No payment needed now. We confirm every request by phone.</p>
    </form>
  );
}
