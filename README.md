# Fioree — Handmade Jewellery Store 💎

A modern, fast, mobile-first jewellery e-commerce website built with
**Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

No database needed — all your products live in one simple file you can edit
yourself.

---

## 🟢 Run the website on your computer

Open a terminal in this folder and run these **two** commands the first time:

```bash
npm install        # downloads everything the site needs (only needed once)
npm run dev        # starts the website
```

Then open **http://localhost:3000** in your browser. 🎉

> The page updates automatically as you save changes. To stop the site, press
> `Ctrl + C` in the terminal.

---

## 💰 How to change prices and products (the important part!)

Everything about your products is in **one file**:

```
src/data/products.ts
```

Open it in any text editor. Each product looks like this:

```ts
{
  id: 1,
  name: "Rose Gold Petal Studs",
  price: 1299,                       // 👈 change the price here
  image: "/products/product1.jpg",   // 👈 your photo (see below)
  category: "Earrings",
  description: "Delicate handcrafted petal studs…",
}
```

- **Change a price** → edit the `price` number and save.
- **Add a product** → copy a whole `{ ... }` block, paste it, and give it a new
  `id` number.
- **Show on the home page** → add `featured: true` or `bestSeller: true`.

## 🖼️ How to use your own photos

1. Put your image in the `public/products/` folder.
2. Set `image: "/products/your-photo.jpg"` in `products.ts`.

(See `public/products/README.txt` for photo tips.)

---

## 🚀 Put it online with Vercel (free)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, and click
   **"Add New → Project"**.
3. Select this repository and click **Deploy**. That's it!

After deploying, replace `https://your-store.vercel.app` with your real address
in these files (for correct SEO): `src/app/layout.tsx`, `src/app/sitemap.ts`,
`src/app/robots.ts`.

---

## ✨ What's included

| Pages | Features |
|-------|----------|
| Home (hero, featured, best sellers, reviews, Instagram, newsletter) | Add to cart |
| Shop (search + category + price filters) | Remove / update quantity |
| Product details (+ related products) | Cart total, saved between visits |
| About | Fully responsive (mobile → desktop) |
| Contact | SEO + sitemap + fast image loading |

Built to be fast even on slow internet — images are lazy-loaded and optimized,
fonts are self-hosted, and product pages are pre-built for instant loading.
