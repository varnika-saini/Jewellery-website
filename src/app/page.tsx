import Hero from "@/components/Hero";
import ProductRow from "@/components/ProductRow";
import Reviews from "@/components/Reviews";
import InstagramGallery from "@/components/InstagramGallery";
import Newsletter from "@/components/Newsletter";
import { getFeaturedProducts, getBestSellers } from "@/data/products";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const bestSellers = getBestSellers();

  return (
    <>
      <Hero />
      <ProductRow
        title="Featured Products"
        subtitle="Handpicked pieces our customers can't stop loving."
        products={featured}
        viewAllHref="/shop"
      />
      <ProductRow
        title="Best Sellers"
        subtitle="The favourites — tried, loved and reordered."
        products={bestSellers}
        viewAllHref="/shop"
      />
      <Reviews />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
