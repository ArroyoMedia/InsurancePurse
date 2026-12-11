import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://insurancepurse.com",
  // Old URLs have no trailing slash (/auto-insurance, /post/slug), so keep them that way.
  trailingSlash: "never",
  build: { format: "file" },
});
