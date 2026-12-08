"use client";
import { useEffect, useMemo, useState } from "react";
import type { MenuSection } from "@/content/menu";
import { hotel, telLink, waLink } from "@/content/site";
import { summarize } from "@/lib/summary";

const rs = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;
const KEY = "hp-cart";

export default function MenuBrowser({ sections }: { sections: MenuSection[] }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<"all" | "food" | "drinks">("all");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"dine-in" | "pickup" | "delivery" | "room">("pickup");
  const [st, setSt] = useState<{ s: "idle" | "busy" | "ok" | "err"; msg?: string; ref?: string; wa?: string }>({ s: "idle" });

  // Restore a saved cart after hydration; persist only on user changes.
  useEffect(() => { const id = requestAnimationFrame(() => { try { setCart(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch {} }); return () => cancelAnimationFrame(id); }, []);
  const save = (c: Record<string, number>) => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} return c; };
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; }, [open]);

  const index = useMemo(() => new Map(sections.flatMap((s) => s.items).map((i) => [i.id, i])), [sections]);
  const shown = useMemo(() => {
    const n = q.trim().toLowerCase();
    return sections
      .filter((s) => group === "all" || s.group === group)
      .map((s) => ({ ...s, items: n ? s.items.filter((i) => i.name.toLowerCase().includes(n) || s.title.toLowerCase().includes(n)) : s.items }))
      .filter((s) => s.items.length);
  }, [sections, q, group]);

  const lines = Object.entries(cart).flatMap(([id, qty]) => { const i = index.get(id); return i && qty > 0 ? [{ ...i, qty }] : []; });
  const count = lines.reduce((t, l) => t + l.qty, 0);
  const total = lines.reduce((t, l) => t + l.qty * l.price, 0);
  const set = (id: string, d: number) => setCart((c) => { const n = Math.max(0, Math.min(50, (c[id] ?? 0) + d)); const x = { ...c, [id]: n }; if (!n) delete x[id]; return save(x); });

  async function place(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const payload = { ...f, type: "order", mode, items: lines.map((l) => ({ id: l.id, qty: l.qty })) };
    const wa = waLink(summarize({ ...f, type: "order", mode, total, lines: lines.map((l) => ({ name: l.name, qty: l.qty, price: l.price })) }));
    setSt({ s: "busy" });
    try {
      const res = await fetch("/api/requests", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const out = await res.json();
      if (res.ok) { setSt({ s: "ok", ref: out.ref, wa }); setCart(save({})); }
      else setSt({ s: "err", msg: out.error, wa: out.fallback ? wa : undefined });
    } catch { setSt({ s: "err", msg: "No connection.", wa }); }
  }

  return (
    <>
      <div className="menu-tools">
        <div className="wrap" style={{ display: "grid", gap: "0.6rem" }}>
          <div className="row" style={{ flexWrap: "nowrap" }}>
            <label className="field" style={{ flex: 1 }}><span className="sr-only">Search the menu</span>
              <input type="search" placeholder="Search momo, khana set, lassi…" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <div className="seg" role="group" aria-label="Filter">
              {(["all", "food", "drinks"] as const).map((g) => <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} style={{ textTransform: "capitalize" }}>{g}</button>)}
            </div>
          </div>
          <nav className="chips" aria-label="Menu sections">{shown.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</nav>
        </div>
      </div>

      <div className="wrap" style={{ paddingBottom: "8rem" }}>
        {!shown.length && <p className="notice" style={{ marginTop: "2rem" }}>Nothing matches “{q}”. Ask us, the kitchen can often make it.</p>}
        {shown.map((s) => (
          <section key={s.id} id={s.id} className="menu-sec" style={{ scrollMarginTop: 200 }}>
            <h2>{s.title}</h2>
            <div className="menu-list">
              {s.items.map((i) => (
                <div className="mi" key={i.id}>
                  <span>{i.name}</span>
                  <b>{rs(i.price)}</b>
                  {cart[i.id] ? (
                    <span className="qty"><button type="button" aria-label={`Remove one ${i.name}`} onClick={() => set(i.id, -1)}>−</button><output>{cart[i.id]}</output><button type="button" aria-label={`Add one ${i.name}`} onClick={() => set(i.id, 1)}>+</button></span>
                  ) : (
                    <button type="button" className="btn ghost small" style={{ minHeight: 34 }} aria-label={`Add ${i.name}`} onClick={() => set(i.id, 1)}>Add</button>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
        <p className="muted" style={{ marginTop: "2rem", fontSize: "0.88rem" }}>Prices in Nepali rupees and may change. Alcohol is served only to guests aged 18 and over.</p>
      </div>

      {count > 0 && !open && (
        <div className="cart-bar" role="region" aria-label="Your order">
          <span><b>{count}</b> item{count > 1 ? "s" : ""} · {rs(total)}</span>
          <button className="btn brass small" onClick={() => { setSt({ s: "idle" }); setOpen(true); }}>Review order</button>
        </div>
      )}

      {open && (
        <div className="sheet" role="dialog" aria-modal="true" aria-label="Your order" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div data-lenis-prevent>
            <div className="row" style={{ justifyContent: "space-between" }}><h2 style={{ margin: 0 }}>Your order</h2><button className="btn ghost small" onClick={() => setOpen(false)}>Close</button></div>
            {st.s === "ok" ? (
              <div className="notice ok" role="status" style={{ marginTop: "1rem" }}>
                <h3>Order sent{st.ref ? ` · #${st.ref}` : ""}</h3>
                <p>The kitchen has your order. We will call to confirm the time{mode === "delivery" ? " and delivery charge" : ""}.</p>
                <a className="btn small" href={st.wa} target="_blank" rel="noopener">Also send on WhatsApp</a>
              </div>
            ) : (
              <>
                {lines.map((l) => (
                  <div className="mi" key={l.id}><span>{l.name}</span><span className="qty"><button type="button" onClick={() => set(l.id, -1)} aria-label="Less">−</button><output>{l.qty}</output><button type="button" onClick={() => set(l.id, 1)} aria-label="More">+</button></span><b>{rs(l.qty * l.price)}</b></div>
                ))}
                <p className="row" style={{ justifyContent: "space-between", margin: "1rem 0" }}><span>Total</span><b className="price">{rs(total)}</b></p>
                <form className="form" onSubmit={place}>
                  <div className="seg" role="group" aria-label="How do you want it?">
                    {([["pickup", "Pickup"], ["dine-in", "Dine-in"], ["delivery", "Delivery (Chandrapur)"], ["room", "To my room"]] as const).map(([m, l]) => <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{l}</button>)}
                  </div>
                  <div className="two">
                    <label className="field">Name<input name="name" required autoComplete="name" /></label>
                    <label className="field">Phone<input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
                  </div>
                  {mode === "delivery" && <label className="field">Delivery address<input name="address" required autoComplete="street-address" /></label>}
                  {mode === "room" && <label className="field">Room number<input name="address" required /></label>}
                  <label className="field">Note for the kitchen (optional)<input name="message" placeholder="Less spicy, no onion…" /></label>
                  <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  {st.s === "err" && <div className="notice err" role="alert">{st.msg} {st.wa && <>Send it on <a href={st.wa} target="_blank" rel="noopener">WhatsApp</a> or call <a href={telLink(hotel.phones.hotel.tel)}>{hotel.phones.hotel.display}</a>.</>}</div>}
                  <button className="btn brass" disabled={st.s === "busy"}>{st.s === "busy" ? "Sending…" : `Place order · ${rs(total)}`}</button>
                  <p className="muted" style={{ fontSize: "0.82rem", margin: 0 }}>Pay at the counter or on delivery.</p>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
