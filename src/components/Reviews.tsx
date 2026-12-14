import { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";

export type Review = {
  id: string;
  reviewer_name: string;
  reviewer_photo_url?: string;
  company_name?: string;
  review_text: string;
  rating?: number | null;
  project_slug?: string;
  project_title?: string;
  company_link?: string;
  facebook_link?: string;
  other_link?: string;
};

const FEED = "https://aiman-portfolio-ssr.vercel.app/api/public/reviews";
let cache: Review[] | null = null;

export function useReviews(): Review[] {
  const [reviews, setReviews] = useState<Review[]>(cache ?? []);
  useEffect(() => {
    let live = true;
    fetch(FEED)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (live && Array.isArray(d?.reviews)) {
          cache = d.reviews;
          setReviews(d.reviews);
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return reviews;
}

function ReviewCard({ review }: { review: Review }) {
  const links = [
    review.company_link && { label: review.company_name || "Company", href: review.company_link },
    review.facebook_link && { label: "Facebook", href: review.facebook_link },
    review.other_link && { label: "Link", href: review.other_link },
  ].filter(Boolean) as { label: string; href: string }[];
  return (
    <article className="flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-7">
      {review.rating ? (
        <p className="flex gap-1 text-orange" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </p>
      ) : null}
      <p className="mt-4 leading-relaxed text-ink/85">“{review.review_text}”</p>
      <div className="mt-auto flex items-center gap-3 pt-6">
        {review.reviewer_photo_url ? (
          <img src={review.reviewer_photo_url} alt={review.reviewer_name} loading="lazy"
            className="h-11 w-11 rounded-full object-cover" />
        ) : (
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-beige font-bold text-ink">
            {review.reviewer_name.charAt(0)}
          </span>
        )}
        <div>
          <p className="font-bold tracking-[-0.02em]">{review.reviewer_name}</p>
          {(review.company_name || review.project_title) && (
            <p className="font-mono text-xs text-grey">
              {[review.company_name, review.project_title].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>
      {links.length > 0 && (
        <p className="mt-4 flex flex-wrap gap-4 border-t border-line pt-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4 hover:text-orange">
              {l.label} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </p>
      )}
    </article>
  );
}

/* Reviews from the server-side portfolio admin. Hidden entirely when
   there are none — no placeholder, no invented testimonials. */
export default function Reviews({ projectSlug }: { projectSlug?: string }) {
  const all = useReviews();
  const reviews = projectSlug ? all.filter((r) => r.project_slug === projectSlug) : all;
  if (!reviews.length) return null;
  return (
    <section id="reviews" className="scroll-mt-6 px-2 pt-24 sm:px-4 sm:pt-32">
      <p className="mono-label text-orange-dark">— Reviews</p>
      <h2 className="mt-3 text-5xl font-bold tracking-[-0.04em] sm:text-6xl lg:text-[64px]">
        What clients say
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
    </section>
  );
}
