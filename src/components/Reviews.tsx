import { reviews, hotel } from "@/content/site";
export default function Reviews() {
  return (
    <div className="reviews" tabIndex={0} aria-label="Guest reviews from Google">
      {reviews.map((r) => (
        <figure className="review" key={r.name}>
          <span className="stars" aria-label={`${r.stars} out of 5 stars`}>{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</span>
          <blockquote>“{r.text}”</blockquote>
          <figcaption className="muted">{r.name} · Google review · <a href={hotel.mapsUrl} target="_blank" rel="noopener">verify</a></figcaption>
        </figure>
      ))}
    </div>
  );
}
