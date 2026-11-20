import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { permanentRedirects } from "./redirects.mjs";

// The copy Next itself matches `redirects()` with; it ships without types.
const { match } = createRequire(import.meta.url)("next/dist/compiled/path-to-regexp") as {
  match: (pattern: string) => (path: string) => false | { params: Record<string, string> };
};

// What `next.config.mjs` gets in the production build (`config/deploy.yml`).
const [www] = permanentRedirects("https://goflag.tech");

describe("permanent redirects", () => {
  it("send every path of www to the same path of the apex, before any other redirect", () => {
    expect(www).toMatchObject({ destination: "https://goflag.tech/:path*", permanent: true });
    // Next compiles a `has` value as a regex anchored at both ends.
    const host = new RegExp(`^(?:${www?.has[0]?.value})$`);
    expect(host.test("www.goflag.tech")).toBe(true);
    expect(host.test("goflag.tech")).toBe(false);
    for (const p of ["/", "/en", "/fr/docs/next/hosts", "/sitemap.xml", "/robots.txt"]) {
      expect(match(www?.source ?? "")(p), p).toBeTruthy();
    }
  });

  it("keep www in the proxy's hosts, the only way it gets a certificate", () => {
    const deploy = readFileSync(
      join(import.meta.dirname, "../../../../../config/deploy.yml"),
      "utf8",
    );
    expect(deploy).toMatch(/^ {4}- www\.goflag\.tech$/m);
  });
});
