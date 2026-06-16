import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blush via-cream to-pink-soft/40">
      <div className="container-page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up text-center lg:text-left">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-gold">
            Handmade with love
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
            Delicate jewellery for everyday{" "}
            <span className="text-rose-gold">elegance</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted lg:mx-0">
            Discover our collection of handcrafted earrings, necklaces and rings
            in soft pink and warm rose gold — made to be treasured for years.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href="/shop" className="btn-primary">
              Shop the Collection
            </Link>
            <Link href="/about" className="btn-outline">
              Our Story
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl shadow-soft">
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=70"
            alt="Handmade rose gold jewellery collection"
            fill
            sizes="(max-width: 1024px) 90vw, 450px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
