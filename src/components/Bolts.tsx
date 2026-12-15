// Static golden lightning lines. Rendered on the server from a seed, so every
// section gets its own fixed, random-looking strikes with no JavaScript or animation.

type Pt = [number, number];

function rng(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function strike(r: () => number, start: Pt, angle: number, length: number, segs: number, depth: number, out: { d: string; main: boolean }[]) {
  const pts: Pt[] = [start];
  const step = length / segs;
  let [x, y] = start;
  let a = angle;
  for (let i = 0; i < segs; i++) {
    a = angle + (r() - 0.5) * 1.3; // sharp, Zeus-like kinks
    x += Math.cos(a) * step;
    y += Math.sin(a) * step;
    pts.push([x, y]);
    if (depth > 0 && i > 0 && i < segs - 1 && r() < 0.32) {
      const side = r() < 0.5 ? -1 : 1;
      strike(r, [x, y], angle + side * (0.5 + r() * 0.5), length * (0.25 + r() * 0.2), Math.max(3, Math.round(segs / 2)), depth - 1, out);
    }
  }
  out.push({ d: "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L"), main: depth === 2 });
}

export default function Bolts({ seed = 7, count = 3, soft = false }: { seed?: number; count?: number; soft?: boolean }) {
  const r = rng(seed * 9973);
  const out: { d: string; main: boolean }[] = [];
  for (let i = 0; i < count; i++) {
    // Start from the top or a side edge and strike inwards, at random fixed spots.
    const fromTop = r() < 0.6;
    const start: Pt = fromTop ? [80 + r() * 840, -20] : [r() < 0.5 ? -20 : 1020, 60 + r() * 500];
    const angle = fromTop ? Math.PI / 2 + (r() - 0.5) * 0.9 : start[0] < 0 ? 0.5 + r() * 0.5 : Math.PI - 0.5 - r() * 0.5;
    strike(r, start, angle, 380 + r() * 420, 9 + Math.floor(r() * 6), 2, out);
  }
  return (
    <svg className={`bolts${soft ? " soft" : ""}`} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {out.map((p, i) => <path key={i} d={p.d} className={p.main ? "main" : "branch"} />)}
    </svg>
  );
}
