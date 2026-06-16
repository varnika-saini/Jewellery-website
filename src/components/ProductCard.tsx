"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/data/products";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  /** Set true only for above-the-fold cards to preload their image. */
  priority?: boolean;
}) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-soft">
      <Link
        href={`/product/${product.id}`}
        className="relative block aspect-square overflow-hidden bg-blush"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
          priority={priority}
          loading={priority ? undefined : "lazy"}
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-rose-gold backdrop-blur">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link href={`/product/${product.id}`} className="flex-1">
          <h3 className="font-serif text-lg font-medium leading-snug text-ink transition group-hover:text-rose-gold">
            {product.name}
          </h3>
        </Link>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-lg font-semibold text-ink">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="rounded-full bg-rose-gold px-4 py-2 text-xs font-medium text-white transition hover:bg-pink-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold focus-visible:ring-offset-2"
            aria-label={`Add ${product.name} to cart`}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
