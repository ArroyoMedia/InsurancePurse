// After `astro build`: list every URL the static site answers, so the Worker
// knows what is ours and sends everything else to the lead platform.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const paths = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else {
      const rel = "/" + relative(dist, full).split("\\").join("/");
      if (rel === "/index.html") paths.push("/");
      else if (rel.endsWith(".html")) paths.push(rel.slice(0, -5), rel);
      else paths.push(rel);
    }
  }
};
walk(dist);
writeFileSync(new URL("../worker/static-paths.json", import.meta.url), JSON.stringify(paths.sort(), null, 1));
console.log(`static-paths.json: ${paths.length} paths`);
