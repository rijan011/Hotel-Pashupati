import Link from "next/link";
export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: "80svh", display: "grid", alignItems: "center" }}>
      <div className="wrap">
        <p className="kicker">404</p>
        <h1>This page has checked out</h1>
        <p className="lede" style={{ color: "#d9cdb8" }}>The page you were looking for has moved. Try one of these instead.</p>
        <div className="row"><Link className="btn brass" href="/">Home</Link><Link className="btn ghost light" href="/rooms">Rooms</Link><Link className="btn ghost light" href="/restaurant/menu">Menu</Link></div>
      </div>
    </section>
  );
}
