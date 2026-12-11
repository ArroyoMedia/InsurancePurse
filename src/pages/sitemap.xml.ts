import { products } from "../data/products";
import posts from "../data/posts";

export const GET = () => {
  const paths = [
    "/",
    ...products.map((p) => `/${p.slug}`),
    "/medicare",
    "/guides",
    ...posts.map((p) => `/post/${p.slug}`),
    "/privacy-policy",
    "/terms-and-conditions",
    "/ca-privacy-policy",
  ];
  const urls = paths.map((p) => `  <url><loc>https://insurancepurse.com${p === "/" ? "/" : p}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
