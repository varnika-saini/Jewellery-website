import type { MetadataRoute } from "next";

// Web App Manifest — lets Android users "Add to Home Screen" / install the
// site as an app, with the right name, colors and icons.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fioree — Handmade Jewellery",
    short_name: "Fioree",
    description:
      "Premium handmade jewellery in soft pink and rose gold. Crafted with love.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8FD",
    theme_color: "#7C6BB0",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      // Maskable copies let Android crop the icon to its system shape cleanly.
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
