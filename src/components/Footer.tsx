import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-pink-soft/60 bg-blush/40">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-rose-gold">
            Fioree
          </h3>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Handmade jewellery crafted with love — delicate pieces in soft pink
            and rose gold, made to be treasured.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-ink">
            Shop
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/shop" className="transition hover:text-rose-gold">
                All Products
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=Earrings"
                className="transition hover:text-rose-gold"
              >
                Earrings
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=Necklaces"
                className="transition hover:text-rose-gold"
              >
                Necklaces
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=Rings"
                className="transition hover:text-rose-gold"
              >
                Rings
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-ink">
            Company
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/about" className="transition hover:text-rose-gold">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-rose-gold">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-ink">
            Follow
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <a
                href="https://instagram.com/fioree_jewellery"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-rose-gold"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-rose-gold"
              >
                Pinterest
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-pink-soft/60 py-6">
        <p className="container-page text-center text-xs text-muted">
          © {new Date().getFullYear()} Fioree Jewellery. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
