import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shakuntala Palace Puri",
    short_name: "Shakuntala Palace",
    description:
      "Modern Indian coastal luxury boutique hotel on Gopal Ballabh Road, Swargadwar, Puri — 2 minutes from Golden Beach and 2 km from Shree Jagannath Temple.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#F7F3EC",
    theme_color: "#14262A",
    categories: ["travel", "hospitality", "lifestyle"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
      {
        src: "/icon.svg",
        sizes: "192x192",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
