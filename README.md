# openharness.tech

The product site for [OpenHarness](https://github.com/openharness-dev/openharness): a static Next.js export served by Cloudflare (and, as a fallback, by nginx). The app itself (accounts, builder, dashboard) lives at [app.openharness.tech](https://app.openharness.tech), in the main repo.

## Develop

Node 22+.

```bash
npm ci
```

```bash
npm run dev    # http://localhost:3001
```

Links into the app point at `APP_URL` (default `http://localhost:3000`, where the main repo's dev server runs).

## Build

```bash
SITE_URL=https://openharness.tech APP_URL=https://app.openharness.tech npm run build
```

This writes the site to `out/`. Then `scripts/csp.mjs` removes the Next.js client runtime (the pages are plain HTML with nothing to hydrate) and writes the security headers for Cloudflare (`out/_headers`) and nginx (`build/security-headers.conf`). The Content-Security-Policy allows only the inline scripts it has hashed.

The build fails on an inline `style` attribute, which the policy blocks, and on a client component (`"use client"`), which would have no React to run it. Put interactive bits in `public/*.js`, like `theme.js`.

| Build variable | Meaning |
|---|---|
| `SITE_URL` | This site's URL (canonical links, Open Graph, sitemap) |
| `APP_URL` | The app's URL; every "Start building" and "Sign in" link goes there |
| `OPENHARNESS_GA_ID` | Optional GA4 Measurement ID (`G-…`); page views only |

They are read at build time, so changing one needs a rebuild.

## Deploy (Cloudflare)

Every push to `main` deploys `out/` to Cloudflare Workers static assets once CI passes (the `cloudflare` job, `wrangler.jsonc`). It needs these in the repository's **Settings → Secrets and variables → Actions**:

| Name | Kind | Value |
|---|---|---|
| `CLOUDFLARE_API_TOKEN` | Secret | An API token from the **Edit Cloudflare Workers** template, limited to this account and the `openharness.tech` zone |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | The account ID. The job is skipped until it is set |
| `OPENHARNESS_GA_ID` | Variable | Optional GA4 Measurement ID |

Cloudflare answers `openharness.tech` only while that DNS record is **Proxied**. Switching it to **DNS only** sends visitors back to the server behind the record.

## Deploy (Coolify, fallback)

1. New resource → this repository, **Dockerfile** build pack, branch `main`.
2. Domain `https://openharness.tech:8080`; 8080 is the container port. Add any other domain that should land on the site (`www.openharness.tech`, old domains) to the same resource: nginx answers them with a 301 to the same path on `SITE_URL`, over HTTPS with Coolify's certificate. (A registrar's "URL redirect" record usually can't do HTTPS, so browsers hang on it.)
3. Build variables: `SITE_URL=https://openharness.tech`, `APP_URL=https://app.openharness.tech`, and optionally `OPENHARNESS_GA_ID`. In Coolify, tick **Build Variable** for each.
4. DNS: an A record for `openharness.tech` pointing at the server.

The container is `nginx-unprivileged` (non-root, port 8080), with a health check at `/healthz`; it uses a few MB of memory.

## Brand assets

`src/app/icon.svg`, `favicon.ico`, `apple-icon.png` and `public/og.png` come from the main repo's `brand/build.py`. Regenerate there and copy them over.

## Contributing and license

Issues and pull requests are welcome. The contributing guide, code of conduct and security policy live in the main repository: [openharness-dev/openharness](https://github.com/openharness-dev/openharness/blob/main/CONTRIBUTING.md). Report security problems privately, as described in its [SECURITY.md](https://github.com/openharness-dev/openharness/blob/main/SECURITY.md).

Licensed under the [Apache License 2.0](LICENSE).
