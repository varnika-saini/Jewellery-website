import Image from "next/image";

// Instagram-style gallery. Replace these image URLs with links to your own
// photos (or files in /public/products/) and point the heading link at your
// real Instagram profile.
const photos = [
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=60",
  "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=500&q=60",
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=60",
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=60",
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=60",
  "https://images.unsplash.com/photo-1620656798579-1984d9e87df7?auto=format&fit=crop&w=500&q=60",
];

export default function InstagramGallery() {
  return (
    <section className="container-page py-14 sm:py-20">
      <div className="mb-10 text-center">
        <h2 className="section-title">Follow us @fioree</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Tag us in your photos for a chance to be featured.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-6">
        {photos.map((src, i) => (
          <a
            key={src}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden rounded-xl bg-blush"
            aria-label="View on Instagram"
          >
            <Image
              src={src}
              alt={`Instagram photo ${i + 1}`}
              fill
              sizes="(max-width: 768px) 33vw, 16vw"
              className="object-cover transition duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
