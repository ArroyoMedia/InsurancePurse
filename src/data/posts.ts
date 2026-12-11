// Guides shown on the site. Every page imports posts from here, not posts.json,
// so a guide listed in HIDDEN disappears everywhere (lists, related guides,
// sitemap, its own page). Its old address is redirected in worker/index.ts.
import all from "./posts.json";

const HIDDEN = new Set([
  "best-insurance-companies-of-2023", // dated title; hidden 2026-12-10
]);

const posts = all.filter((p) => !HIDDEN.has(p.slug));
export default posts;
