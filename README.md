# insurancepurse.com (static)

Astro rebuild of insurancepurse.com in the Arroyo Media corporate style.

- `npm run dev` — local preview. Set `PUBLIC_PLATFORM_ORIGIN=https://insurancepurse.com` so the
  quote, unsubscribe and opt-out links reach the live platform while testing.
- `npm run build` — static site in `dist/`.

The quote forms (`/<type>/form`, which posts to `/flow`), `/unsubscribe` and `/opt-out` stay on the
lead platform; they carry TrustedForm, Jornaya LeadiD and the TCPA consent text. Routing those paths
to the platform is handled by the Worker (`worker/index.ts`): the paths listed at build time in
`worker/static-paths.json` are served from `dist/`; every other request passes through to the platform.

- `npm run build` must run before `wrangler dev` or `wrangler deploy` (it writes static-paths.json).
- Local test of the whole thing: `npm run build && npx wrangler dev`. Off the real domain (local, workers.dev)
  the Worker passes platform requests to https://insurancepurse.com and adds a noindex header.

## Go-live (agreed steps only)
1. `npm run build && npx wrangler deploy` with the routes still commented out (workers.dev preview).
2. Uncomment the routes in `wrangler.jsonc` and deploy again. That's the switch; DNS doesn't change.
3. Rollback: delete the routes (dashboard or re-deploy with them commented) and the platform serves everything again.

Content: `src/data/posts.json` and `src/data/legal/*.json` come from `~/Projects/insurancepurse-build/extract.py`.
Medicare copy in `src/data/medicare.ts` is kept word for word from the old pages (they carry SMID IDs);
change it only with compliance sign-off.


## Worker extras

- `/blog`, `/blog/*` → 301 `/guides`; `/index.html` → 301 `/`.
- The platform answers unknown paths with its old "Error 404" page and a 200 status. The Worker
  detects that page (by its `<title>`) and serves our own `404` page with a real 404 status
  instead. If the platform renames that title, update `isPlatform404` in `worker/index.ts`.
- `public/favicon.ico` wraps the 32px and 48px PNG icons.

## Live

Live on insurancepurse.com, www and blog since 2026-12-11 (Worker routes in `wrangler.jsonc`).
Rollback: comment out `routes` and run `npx wrangler deploy`. DNS and the platform origin are unchanged.
Note: the zone's own cache rules already cached some platform pages (e.g. /unsubscribe, /opt-out) before go-live.
