"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

export default function AddToCart({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <div className="flex items-center rounded-full border border-pink-soft">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="px-4 py-3 text-lg text-ink transition hover:text-rose-gold"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="min-w-10 text-center text-base font-medium">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity((q) => q + 1)}
          className="px-4 py-3 text-lg text-ink transition hover:text-rose-gold"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product, quantity)}
        className="btn-primary flex-1 sm:flex-none"
      >
        Add to Cart
      </button>
    </div>
  );
}
