export const dynamic = "force-static";

const baseUrl = "https://regalspabangalore.in/"; // Replace with your actual domain

export default function sitemap() {
  const pages = [
    "",
    "/about",
    "/service",
    "/offers",
    "/gallery",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/testimonials",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency:
      page === ""
        ? "daily"
        : page === "/offers"
        ? "weekly"
        : "monthly",
    priority:
      page === ""
        ? 1.0
        : page === "/service" || page === "/contact"
        ? 0.9
        : 0.8,
  }));
}