// Customer reviews. Edit the list below to add your real customer testimonials.
const reviews = [
  {
    name: "Priya S.",
    text: "The petal studs are even prettier in person. So light I forget I'm wearing them!",
    rating: 5,
  },
  {
    name: "Ananya R.",
    text: "Beautiful packaging and the rose gold finish is gorgeous. Will buy again.",
    rating: 5,
  },
  {
    name: "Meera K.",
    text: "Bought the heart necklace as a gift and she absolutely loved it. Lovely quality.",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section className="bg-blush/40 py-14 sm:py-20">
      <div className="container-page">
        <div className="mb-10 text-center">
          <h2 className="section-title">Loved by our customers</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Real words from people who wear Fioree every day.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex gap-0.5 text-rose-gold" aria-hidden="true">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-rose-gold">
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9L12 2.5z" />
    </svg>
  );
}
