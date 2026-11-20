import { canonicalHostRedirect } from "@goflag/next";

/**
 * Every permanent redirect `next.config.mjs` serves. A module of its own, in
 * `.mjs`, because `next.config` runs before any bundler and cannot import
 * `site.ts`, which imports `content-collections`.
 *
 * `www.goflag.tech` answers with a 308 to the same path and query on the apex,
 * the host every canonical names, instead of serving a second copy of the site.
 * Next serves it because Kamal has no setting for kamal-proxy's
 * `canonical_host`, which is also why `www` stays in `proxy.hosts`
 * (`config/deploy.yml`): kamal-proxy neither routes a host nor gets its
 * certificate unless it is listed there.
 *
 * `baseUrl` is fixed at `next build`: Next writes redirects into its routes
 * manifest then. On develop it names `develop.goflag.tech`, whose `www` has no
 * DNS record, so the rule never fires there.
 *
 * @param {string} baseUrl the site's origin, `NEXT_PUBLIC_WEBSITE_FRONTEND_URL`
 */
export function permanentRedirects(baseUrl) {
  // First, so that a retired URL on `www` reaches the apex before its new path.
  return [canonicalHostRedirect(baseUrl)];
}
