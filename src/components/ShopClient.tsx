"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { categories, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

export default function ShopClient({
  products,
  initialCategory,
}: {
  products: Product[];
  initialCategory?: string;
}) {
  const maxPrice = useMemo(
    () => Math.max(...products.map((p) => p.price), 0),
    [products]
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>(
    initialCategory && categories.includes(initialCategory as never)
      ? initialCategory
      : "All"
  );
  const [priceLimit, setPriceLimit] = useState(maxPrice);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);
      const matchesCategory = category === "All" || p.category === category;
      const matchesPrice = p.price <= priceLimit;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, search, category, priceLimit]);

  const filterTabs = ["All", ...categories];

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* Filters */}
      <aside className="space-y-8 lg:sticky lg:top-20 lg:self-start">
        <div>
          <label
            htmlFor="shop-search"
            className="mb-2 block text-sm font-semibold text-ink"
          >
            Search
          </label>
          <input
            id="shop-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jewellery…"
            className="w-full rounded-full border border-pink-soft bg-white px-4 py-2.5 text-sm outline-none transition focus:border-rose-gold focus:ring-2 focus:ring-rose-gold/30"
          />
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-ink">Category</h3>
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`rounded-full px-4 py-1.5 text-sm transition ${
                  category === tab
                    ? "bg-rose-gold text-white"
                    : "bg-white text-ink hover:bg-blush"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-ink">Max Price</h3>
          <input
            type="range"
            min={0}
            max={maxPrice}
            step={100}
            value={priceLimit}
            onChange={(e) => setPriceLimit(Number(e.target.value))}
            className="w-full accent-rose-gold"
            aria-label="Maximum price"
          />
          <p className="mt-2 text-sm text-muted">
            Up to {formatPrice(priceLimit)}
          </p>
        </div>
      </aside>

      {/* Results */}
      <div>
        <p className="mb-6 text-sm text-muted">
          {filtered.length} product{filtered.length === 1 ? "" : "s"}
        </p>
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center text-muted shadow-sm">
            No products match your filters. Try widening your search.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={i < 3}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
