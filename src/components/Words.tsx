// Splits a headline into masked words that rise in one after another.
export default function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span className="hero-word" key={i}><span style={{ ["--i" as string]: i + start }}>{w}&nbsp;</span></span>
      ))}
    </>
  );
}
