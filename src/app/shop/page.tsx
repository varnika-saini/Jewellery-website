import type { Metadata } from "next";
import ShopClient from "@/components/ShopClient";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse our full collection of handmade earrings, necklaces, rings, bracelets and anklets. Filter by category and price.",
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  return (
    <div className="container-page py-12 sm:py-16">
      <header className="mb-10 text-center">
        <h1 className="section-title">Shop the Collection</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Handcrafted pieces made to be treasured. Use the filters to find your
          perfect match.
        </p>
      </header>

      <ShopClient products={products} initialCategory={searchParams.category} />
    </div>
  );
}
