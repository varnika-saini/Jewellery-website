import Image from "next/image";

// Instagram-style gallery. Swap these for any photos in /public/image/ and
// point the links at your real Instagram profile.
const INSTAGRAM_URL = "https://instagram.com/fioree_jewellery";
const photos = [
  "/image/image9.jpg",
  "/image/image7.jpg",
  "/image/image2.jpg",
  "/image/image13.jpg",
  "/image/image5.jpg",
  "/image/image15.jpg",
];

export default function InstagramGallery() {
  return (
    <section className="container-page py-14 sm:py-20">
      <div className="mb-10 text-center">
        <h2 className="section-title">Follow us @fioree_jewellery</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Tag us in your photos for a chance to be featured.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-6">
        {photos.map((src, i) => (
          <a
            key={src}
            href={INSTAGRAM_URL}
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
