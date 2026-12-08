import { faqs } from "@/content/site";
export default function Faq({ list = faqs }: { list?: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {list.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
