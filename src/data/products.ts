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
//  YOUR PHOTOS:
//    Your photos live in the folder  public/image/  and are used below as
//    "/image/imageN.jpg". To add a new photo, drop the file into public/image/
//    and point `image` at it, e.g.  image: "/image/image17.jpg"
//
//  Prices are shown in Indian Rupees (₹). Change the currency in
//  src/lib/format.ts if you sell in another currency.
// ============================================================================

export type Category = "Earrings" | "Necklaces" | "Rings" | "Bracelets";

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
    name: "Crimson Orchid Drop Earrings",
    price: 1499,
    image: "/image/image1.jpg",
    category: "Earrings",
    description:
      "Hand-shaped crimson orchids with pearl and crystal accents on a delicate gold wire vine. A bold, romantic statement piece.",
    featured: true,
    bestSeller: true,
  },
  {
    id: 2,
    name: "Pastel Garden Necklace",
    price: 2499,
    image: "/image/image2.jpg",
    category: "Necklaces",
    description:
      "A handcrafted garland of coral, lilac and gold resin blooms — a one-of-a-kind centrepiece for special occasions.",
    featured: true,
    bestSeller: true,
  },
  {
    id: 3,
    name: "Scarlet Rose Stud Earrings",
    price: 1199,
    image: "/image/image3.jpg",
    category: "Earrings",
    description:
      "Deep scarlet roses with pearl centres and emerald-green leaves, finished with sparkling crystal buds.",
    featured: true,
  },
  {
    id: 4,
    name: "Seafoam Bloom Hoops",
    price: 1399,
    image: "/image/image4.jpg",
    category: "Earrings",
    description:
      "Soft seafoam-green petals and pearls set on a fine gold hoop — light, airy and effortlessly elegant.",
    featured: true,
  },
  {
    id: 5,
    name: "Rosé Petal Necklace",
    price: 2299,
    image: "/image/image5.jpg",
    category: "Necklaces",
    description:
      "Blush pink petals and gilded leaves hand-wired into a delicate floral necklace that catches the light.",
    bestSeller: true,
  },
  {
    id: 6,
    name: "Ruby Bloom Studs",
    price: 999,
    image: "/image/image6.jpg",
    category: "Earrings",
    description:
      "Glossy ruby-red double blooms with crystal centres on a warm gold finish — a timeless festive favourite.",
    bestSeller: true,
  },
  {
    id: 7,
    name: "Iridescent Petal Hoops",
    price: 1599,
    image: "/image/image7.jpg",
    category: "Earrings",
    description:
      "Pearlescent flowers in soft blue and lilac, framed by an iridescent beaded hoop. Dreamy and unique.",
    featured: true,
  },
  {
    id: 8,
    name: "Cherry Blossom Earrings",
    price: 1299,
    image: "/image/image8.jpg",
    category: "Earrings",
    description:
      "Pink-tipped white petals with fresh green leaves and a tiny pearl drop — a soft nod to spring blossoms.",
    featured: true,
  },
  {
    id: 9,
    name: "Sunset Floral Hoops",
    price: 1699,
    image: "/image/image9.jpg",
    category: "Earrings",
    description:
      "Warm orange, pink and gold petals tumble from a slim hoop — a vivid, hand-painted sunset for your ears.",
    bestSeller: true,
  },
  {
    id: 10,
    name: "Daisy Petal Studs",
    price: 1099,
    image: "/image/image12.jpg",
    category: "Earrings",
    description:
      "Translucent pink blooms with crystal centres and beaded tassels that sway gently as you move.",
    featured: true,
  },
  {
    id: 11,
    name: "Limelight Floral Set",
    price: 2799,
    image: "/image/image11.jpg",
    category: "Necklaces",
    description:
      "A matching necklace and earring set in lime green and coral, strung with pearls — handmade to turn heads.",
  },
  {
    id: 12,
    name: "Watercolour Bloom Ring",
    price: 899,
    image: "/image/image13.jpg",
    category: "Rings",
    description:
      "An adjustable statement ring of pastel watercolour petals and crystals — a tiny garden for your hand.",
    featured: true,
  },
  {
    id: 13,
    name: "Wildflower Hand Bracelet",
    price: 1799,
    image: "/image/image15.jpg",
    category: "Bracelets",
    description:
      "A trailing vine of multicolour blooms hand-wired into a delicate bracelet — playful and full of colour.",
    bestSeller: true,
  },
  {
    id: 14,
    name: "Blush Lily Statement Earrings",
    price: 1899,
    image: "/image/image14.jpg",
    category: "Earrings",
    description:
      "Oversized blush-pink lilies with beaded stamens and jade leaves — our boldest, most romantic earrings.",
    featured: true,
    bestSeller: true,
  },
  {
    id: 15,
    name: "Scarlet Tassel Necklace",
    price: 2199,
    image: "/image/image16.jpg",
    category: "Necklaces",
    description:
      "A vivid scarlet bloom on a fine gold chain with flowing gold tassels — striking against any outfit.",
    featured: true,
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
