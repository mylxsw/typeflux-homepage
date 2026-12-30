# Typeflux Homepage

The website for [Typeflux](https://typeflux.app), the open-source AI layer for
the Mac (AI agent, launcher, voice typing, screenshots and recording, clipboard
history). The macOS app lives in [mylxsw/typeflux](https://github.com/mylxsw/typeflux).

The site is a React + Vite app, deployed to Cloudflare as static assets
(`wrangler.jsonc`), in five languages (English, 简体中文, 繁體中文, 日本語, 한국어).

| Route | Purpose | Source |
|---|---|---|
| `/` | Product page | `src/components/home/` (copy per locale in `home/copy/`, app facts such as default shortcuts in `home/homeModel.js`) |
| `/compare` | Typeflux and Typeflux Classic feature comparison | `src/components/ComparePage.jsx` |
| `/releases` | Download links and release history | `src/content/releases/` (one Markdown file per version) |
| `/blog` | Guides and articles | `src/content/blog/` |
| `/privacy`, `/terms` | Legal pages | `src/components/` |
| `/billing/plans` and result pages | Plans and Stripe checkout, opened from the app with a token | `src/components/billing/` |
| `/account` | Web account: membership, credits, usage, security | `src/components/account/` |
| `/login` | Browser-to-app sign-in (disabled by default) | `src/components/auth/` |

Public pages are prerendered and use extensionless URLs without trailing
slashes. Only published translations appear in the blog and its language
switcher. A blog index exists when its language has at least one published
article. The privacy policy and terms use the original English text and
declare its language in the page.

Known account, billing and sign-in routes load a client entry and return
`X-Robots-Tag: noindex, nofollow`. Unknown paths return 404. Locale prefixes
such as `/zh-CN/releases` select the language. API calls go to
[typeflux-api](https://github.com/mylxsw/typeflux-api).

When the app's features or default shortcuts change, update `homeModel.js` and
every locale under `home/copy/` together.

## SEO release checks

With dependencies installed and the release candidate already built, run
`npm run verify:seo:local`. The command serves the existing `dist` through
the pinned local Wrangler, checks HTTP responses, and stops Wrangler. Its
upstream responses are simulated, including tracked download and outbound
redirects.

After deployment, keep the same checkout and `dist` and run
`node scripts/verify-seo.mjs --origin https://typeflux.app`. The command uses
the built HTML to verify that deployed public pages contain the expected
localized body. It issues read-only requests and does not follow redirects.
Omitting `--origin` checks `https://typeflux.app`. Any failed check exits
with a nonzero status.

Blog Markdown needs a title, description, date and body per language. An
explicit `languages` list limits which complete translations can publish.
English is the `x-default` when available. Otherwise the first published
language in site language order is the default.

## Local development

Start the API and its PostgreSQL/Redis dependencies in a separate terminal:

```sh
cd ../typeflux-api
test -f .env || cp .env.example .env
make dev
```

Use Node.js 24.21.0 (LTS) and npm 11.19.0, as pinned in `.nvmrc` and
`package.json`. Run `nvm install && nvm use` before installing dependencies.
Other Node/npm versions are rejected by `.npmrc`.

Then start the homepage from this directory:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5174 or http://localhost:5174. The development server
listens on IPv4 loopback and exits if port 5174 is already occupied.

Requests to `/api`, `/d/`, and `/go/` are forwarded to `http://127.0.0.1:8080`,
preserving paths, query parameters, and authorization headers. Other paths,
including `/billing/plans`, are served by the homepage.

The defaults work without an environment file. To use a different local API,
copy `.env.example` to `.env.local` and change `VITE_API_PROXY_TARGET`, then
restart the homepage. Keep `VITE_API_BASE_URL` empty to use the proxy; setting
it to an absolute URL makes the browser call that server directly.

Check connectivity:

```sh
curl --noproxy '*' http://127.0.0.1:5174/api/v1/healthz
curl --noproxy '*' http://localhost:5174/api/v1/app/releases/latest
```

Both requests should return JSON. Billing endpoints require a valid token from
the local API. Open billing from the locally configured app; a missing or
expired token produces a 401 response. When testing the app-to-browser billing
flow, set `BILLING_PLANS_PAGE_URL=http://127.0.0.1:5174/billing/plans` in the API's
local `.env` and restart the API.

## Validation

Cloudflare runs the Worker before assets so plain HTTP requests to typeflux.app
receive a permanent HTTPS redirect with the path and query preserved. This
uses a Worker invocation for asset requests too. The Worker serves public
files via the assets binding and returns 404 for missing pages. Legal links
use the original English documents. Older locale-prefixed legal links redirect
to the originals. Only published languages belong in the sitemap.
Locale-prefixed `/go/*` and `/d/*` links are also forwarded without the locale,
so previously broken links still work. Redirect responses retain their status and
Location header; the worker must not follow them.
App-issued billing tokens use these endpoints even when the website header
shows a signed-in account. Web sessions use `/api/v1/auth/web/account/*`.
After deploying, verify both entry paths in the browser. An unauthenticated
`GET /api/v1/billing/plans` must return a JSON 401, never the homepage HTML.

```sh
npm test
npm run build
```

`npm test` runs once and exits; use `npm run test:watch` for interactive work.
Use `npm ci` to reproduce the lockfile, and `npm audit` plus
`npm audit --omit=dev` to check build/test and production dependencies separately.
Vitest 4 supplies jsdom storage globals without Node webstorage workarounds.
Tests use at most two workers to limit jsdom memory and CPU contention in CI.

### BuildBerth for local and agent builds

Put [BuildBerth](https://github.com/mylxsw/buildberth/tree/aaece2a) at revision
`aaece2a` on `PATH`. Run the following command from the root of a clean Git
worktree.

```sh
./scripts/build-with-buildberth.sh
```

The first build runs `npm ci --prefer-offline`. Later worktrees reuse the
successful install in the homepage slot when the install inputs match.
Changes to the lockfile, manifest, or Node/npm install environment trigger
a fresh install. A failed build also triggers a fresh install on the next
run. Every run calls `npm run build`, including SSR and prerendering.
The command prints the slot's `dist/` path on success.

Worktrees and Typeflux Dashboard can share the download cache shown by
`npm config get cache`. To choose another location, set `npm_config_cache`
to the same absolute path for both projects. To force a clean install and
run any install audit enabled in npm's configuration, use
`BUILDBERTH_NPM_CLEAN=1 ./scripts/build-with-buildberth.sh`.

BuildBerth uses committed files. Run `npm ci && npm run build` in your
worktree for uncommitted changes, `.env.local`, or a worktree-local `dist/`
for preview and SEO checks. Use the existing release workflow for deployment.

## Browser-to-App sign-in

See [the web authentication deployment guide](docs/web-app-auth.md) for the
feature gate, HTTPS same-origin proxy, dedicated auth shell, security headers,
API dependency and validation. Browser sign-in is disabled by default.
