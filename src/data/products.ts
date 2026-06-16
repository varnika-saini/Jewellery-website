// ============================================================================
//  PRODUCTS  —  THIS IS THE ONLY FILE YOU NEED TO EDIT TO MANAGE YOUR SHOP.
// ============================================================================
//
//  HOW TO CHANGE A PRICE:
//    Find the product below and change the `price` number. Save the file.
//
//  HOW TO ADD A NEW PRODUCT:
//    Copy one whole { ... } block, paste it, and give it a NEW unique `id`.
//    Change the name, price, image, category, and description.
//
//  HOW TO USE YOUR OWN PHOTO INSTEAD OF THE DEMO PHOTOS:
//    1. Put your image file inside the folder:  public/products/
//    2. Set image to the path, e.g.  image: "/products/my-ring.jpg"
//    (The demo uses full https:// links from Unsplash so the site looks
//     good right away. Local paths starting with "/" work the same way.)
//
//  Prices are shown in Indian Rupees (₹). Change the currency in
//  src/lib/format.ts if you sell in another currency.
// ============================================================================

export type Category =
  | "Earrings"
  | "Necklaces"
  | "Rings"
  | "Bracelets"
  | "Anklets";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: Category;
  description: string;
  /** Show this product in the "Featured" row on the home page. */
  featured?: boolean;
  /** Show this product in the "Best Sellers" row on the home page. */
  bestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Rose Gold Petal Studs",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=70",
    category: "Earrings",
    description:
      "Delicate handcrafted petal studs finished in warm rose gold. Lightweight and perfect for everyday elegance.",
    featured: true,
    bestSeller: true,
  },
  {
    id: 2,
    name: "Pearl Drop Earrings",
    price: 1599,
    image:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=70",
    category: "Earrings",
    description:
      "Freshwater-style pearl drops on a slim rose gold hook. A timeless piece for weddings and evenings out.",
    featured: true,
  },
  {
    id: 3,
    name: "Dainty Heart Necklace",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=70",
    category: "Necklaces",
    description:
      "A tiny hand-shaped heart pendant on a fine chain. Layer it or wear it alone for a soft, romantic look.",
    featured: true,
    bestSeller: true,
  },
  {
    id: 4,
    name: "Layered Coin Necklace",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=70",
    category: "Necklaces",
    description:
      "Two delicate chains with engraved coin charms, handmade to add gentle dimension to any neckline.",
    bestSeller: true,
  },
  {
    id: 5,
    name: "Minimal Stacking Ring",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=70",
    category: "Rings",
    description:
      "A slim, comfortable band designed for stacking. Mix and match for your own signature combination.",
    featured: true,
  },
  {
    id: 6,
    name: "Rose Quartz Solitaire Ring",
    price: 2199,
    image:
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=70",
    category: "Rings",
    description:
      "A soft pink rose quartz set in a hand-finished rose gold band — a calm, feminine statement piece.",
    bestSeller: true,
  },
  {
    id: 7,
    name: "Beaded Charm Bracelet",
    price: 1099,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=70",
    category: "Bracelets",
    description:
      "Hand-strung blush beads with a tiny rose gold charm. Adjustable fit for every wrist.",
    featured: true,
  },
  {
    id: 8,
    name: "Fine Chain Bracelet",
    price: 1399,
    image:
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=70",
    category: "Bracelets",
    description:
      "An everyday fine chain bracelet with a secure clasp. Subtle shine that pairs with everything.",
  },
  {
    id: 9,
    name: "Delicate Star Anklet",
    price: 999,
    image:
      "https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=800&q=70",
    category: "Anklets",
    description:
      "A barely-there anklet scattered with tiny stars. Handmade to catch the light as you move.",
    bestSeller: true,
  },
  {
    id: 10,
    name: "Pearl Bead Anklet",
    price: 1199,
    image:
      "https://images.unsplash.com/photo-1576022162028-7808c2bb9c1f?auto=format&fit=crop&w=800&q=70",
    category: "Anklets",
    description:
      "Soft pearl-style beads on a delicate chain — a gentle finishing touch for summer days.",
  },
  {
    id: 11,
    name: "Hammered Hoop Earrings",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=70",
    category: "Earrings",
    description:
      "Lightweight hammered hoops with a handmade texture that catches the light beautifully.",
    featured: true,
  },
  {
    id: 12,
    name: "Twin Pendant Necklace",
    price: 2099,
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=70",
    category: "Necklaces",
    description:
      "Two slim pendants on a single chain for an effortless layered look without the tangle.",
  },
];

// ---------------------------------------------------------------------------
//  Helper functions used across the site. You normally do not need to edit
//  these — they just read from the `products` list above.
// ---------------------------------------------------------------------------

export const categories: Category[] = [
  "Earrings",
  "Necklaces",
  "Rings",
  "Bracelets",
  "Anklets",
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.bestSeller);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
