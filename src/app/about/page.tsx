import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind Fioree — handmade jewellery crafted with love, one delicate piece at a time.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-blush via-cream to-pink-soft/40 py-16 sm:py-20">
        <div className="container-page max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
            Our Story
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">
            Crafted with love, made to be treasured
          </h1>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted">
            Fioree began at a small kitchen table with a handful of beads and a
            big dream — to make beautiful, affordable jewellery that feels as
            special as the people who wear it.
          </p>
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-soft">
          <Image
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=70"
            alt="Handmade jewellery being crafted"
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold text-ink">
            Every piece tells a story
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            We believe jewellery should be personal. That&apos;s why each piece
            is handmade in small batches, using carefully chosen materials and
            warm rose gold finishes that last.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            From the first sketch to the final polish, our pieces are made
            slowly and intentionally — so you can wear them every day and pass
            them on for years to come.
          </p>
        </div>
      </section>

      <section className="bg-blush/40 py-16">
        <div className="container-page grid gap-8 text-center sm:grid-cols-3">
          {[
            { title: "Handmade", text: "Every piece crafted by hand in small batches." },
            { title: "Thoughtful", text: "Quality materials chosen to last and last." },
            { title: "For everyone", text: "Beautiful design at a price that feels fair." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-rose-gold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16 text-center">
        <h2 className="text-3xl font-semibold text-ink">
          Ready to find your favourite?
        </h2>
        <div className="mt-6">
          <Link href="/shop" className="btn-primary">
            Explore the Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
