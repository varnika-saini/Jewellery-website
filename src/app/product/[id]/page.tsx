import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import { formatPrice } from "@/lib/format";
import {
  getProductById,
  getRelatedProducts,
  products,
} from "@/data/products";

// Pre-render every product page at build time → instant loads, great SEO.
export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const product = getProductById(Number(params.id));
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(Number(params.id));
  if (!product) notFound();

  const related = getRelatedProducts(product);

  // Structured data helps Google show rich product results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.image,
    description: product.description,
    category: product.category,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="container-page py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-6 text-sm text-muted">
        <Link href="/" className="transition hover:text-rose-gold">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/shop" className="transition hover:text-rose-gold">
          Shop
        </Link>{" "}
        / <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-blush shadow-soft">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm font-medium uppercase tracking-wide text-rose-gold">
            {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-ink">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 leading-relaxed text-muted">
            {product.description}
          </p>

          <AddToCart product={product} />

          <ul className="mt-8 space-y-2 text-sm text-muted">
            <li>✓ Handmade to order with care</li>
            <li>✓ Free shipping on orders over {formatPrice(2000)}</li>
            <li>✓ Easy 7-day returns</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-semibold text-ink">
            You may also like
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
