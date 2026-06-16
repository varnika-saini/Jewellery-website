import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Product } from "@/data/products";

// Reusable section that renders a titled grid of products. Used for both
// "Featured Products" and "Best Sellers" on the home page.
export default function ProductRow({
  title,
  subtitle,
  products,
  viewAllHref,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref?: string;
}) {
  if (products.length === 0) return null;

  return (
    <section className="container-page py-14 sm:py-20">
      <div className="mb-10 text-center">
        <h2 className="section-title">{title}</h2>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-muted">{subtitle}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {products.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={i < 2}
          />
        ))}
      </div>

      {viewAllHref && (
        <div className="mt-10 text-center">
          <Link href={viewAllHref} className="btn-outline">
            View All
          </Link>
        </div>
      )}
    </section>
  );
}
