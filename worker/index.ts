// Cloudflare Worker in front of insurancepurse.com.
//
// Paths the new static site owns (listed at build time in static-paths.json)
// are served from the ASSETS binding. Every other request — the quote forms
// (/<type>/form), the /flow steps they POST to, /unsubscribe, /opt-out, the
// platform's own CSS/JS and anything we don't know about — passes through
// untouched to the lead platform, which stays the origin behind the zone's
// existing DNS records. No platform changes needed.
//
// Rollback: remove this Worker's routes and the platform serves everything again.
import staticPaths from "./static-paths.json";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

/** Off the real domain (workers.dev preview, local dev) there is no origin behind
 *  the Worker, so pass-through requests go to the live site instead. */
const LIVE = "https://insurancepurse.com";
const onZone = (host: string) => host === "insurancepurse.com" || host.endsWith(".insurancepurse.com");

const OURS = new Set<string>(staticPaths);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // www and the retired WordPress blog point at the new site.
    if (url.hostname === "www.insurancepurse.com") {
      url.hostname = "insurancepurse.com";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    if (url.hostname === "blog.insurancepurse.com") {
      return Response.redirect("https://insurancepurse.com/guides", 301);
    }

    const path = url.pathname.length > 1 ? url.pathname.replace(/\/$/, "") : "/";
    const isRead = request.method === "GET" || request.method === "HEAD";
    const preview = !onZone(url.hostname);

    // Old URLs that have a new home.
    const moved = isRead ? MOVED[path] ?? (path.startsWith("/blog/") ? "/guides" : undefined) : undefined;
    if (moved) return Response.redirect(new URL(moved, url).toString(), 301);

    let response =
      isRead && OURS.has(path) ? await env.ASSETS.fetch(request) : await toPlatform(request, preview);
    // The platform answers unknown paths with its old-styled "Error 404" page and a
    // 200 status. Show our own 404 page instead, with a real 404 status.
    if (request.method === "GET" && (await isPlatform404(response))) {
      const page = await env.ASSETS.fetch(new Request(new URL("/404", url)));
      response = new Response(page.body, { status: 404, headers: page.headers });
    }
    if (!preview) return response;
    // Keep the preview out of search engines.
    const marked = new Response(response.body, response);
    marked.headers.set("X-Robots-Tag", "noindex, nofollow");
    return marked;
  },
};

const MOVED: Record<string, string> = {
  "/blog": "/guides",
  "/index.html": "/",
  "/index": "/",
  "/post/best-insurance-companies-of-2023": "/guides", // hidden guide (src/data/posts.ts)
};

async function isPlatform404(response: Response): Promise<boolean> {
  if (response.status !== 200) return false;
  if (!(response.headers.get("content-type") ?? "").includes("text/html")) return false;
  const head = (await response.clone().text()).slice(0, 4000);
  return /<title>\s*Error 404 - Insurance Purse/i.test(head);
}

function toPlatform(request: Request, preview: boolean): Promise<Response> {
  if (preview) {
    const url = new URL(request.url);
    const target = new URL(LIVE);
    url.protocol = target.protocol;
    url.host = target.host;
    url.port = ""; // drop the local dev port
    // Forward only ordinary browser headers, not the preview's host/cf-* headers.
    const headers = new Headers();
    for (const name of ["accept", "accept-language", "content-type", "cookie", "referer", "user-agent"]) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }
    const hasBody = request.method !== "GET" && request.method !== "HEAD";
    return fetch(url, { method: request.method, headers, body: hasBody ? request.body : undefined, redirect: "manual" });
  }
  // On a route, fetch(request) goes to the zone's origin (the platform server).
  return fetch(request, { redirect: "manual" });
}
