import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "astro";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const SITE = "https://marctonimas.com";

// Reads the built site, not the source: a missing file or setting only shows up in the output.
describe("published pages", () => {
  let outDir: string;
  let files: string[];
  let paths: string[];

  const read = (file: string) => readFileSync(join(outDir, file), "utf8");
  const page = (path: string) => read(join(path, "index.html"));
  const find = (text: string, pattern: RegExp) => text.match(pattern)?.[1];
  const locations = (xml: string) => xml.match(/(?<=<loc>)[^<]+/g) ?? [];

  beforeAll(async () => {
    outDir = mkdtempSync(join(tmpdir(), "marctonimas-"));
    await build({ outDir, logLevel: "error" });
    files = readdirSync(outDir, { recursive: true, encoding: "utf8" });
    paths = files
      .filter((file) => file.endsWith("index.html"))
      .map((file) => `/${file.slice(0, -"index.html".length)}`);
  }, 60_000);

  afterAll(() => rmSync(outDir, { recursive: true, force: true }));

  // Astro drops the line break after a value. The next word then sticks to it: "3certificates".
  it("keep the space between a number and the next word", () => {
    for (const path of paths) {
      expect(page(path)).not.toMatch(/\d(certificate|Marc)/);
    }
  });

  it("give their own public address", () => {
    expect(paths).toContain("/es/background/");
    for (const path of paths) {
      const html = page(path);
      expect(find(html, /<link rel="canonical" href="([^"]+)"/)).toBe(`${SITE}${path}`);
      expect(find(html, /<meta property="og:url" content="([^"]+)"/)).toBe(`${SITE}${path}`);
    }
  });

  // Browsers block what the policy doesn't name. `astro dev` has no policy, so it can't show this.
  describe("have a content security policy that", () => {
    const readPolicy = (path: string) => {
      const html = page(path);
      const pattern = /<meta http-equiv="content-security-policy" content="([^"]+)">(.*)/s;
      // Browsers check only what comes after the policy.
      const [, policy = "", checked = html] = html.match(pattern) ?? [];
      return { policy, checked };
    };

    it("allows the scripts of the build and no others", async () => {
      for (const path of paths) {
        const { policy, checked } = readPolicy(path);
        expect(policy).toMatch(/script-src 'self'( 'sha256-[^']+')+;/);
        const inlineScripts = /<script(?![^>]*(?: src=|ld\+json))[^>]*>(.+?)<\/script>/gs;
        for (const [, script = ""] of checked.matchAll(inlineScripts)) {
          const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(script));
          expect(policy).toContain(`sha256-${Buffer.from(digest).toString("base64")}`);
        }
      }
    });

    it("allows every other site that pictures come from", () => {
      const otherSites = /(?<=<img[^>]* src(?:set)?="|url\()https?:\/\/[^/"]+/g;
      expect(page("/background/")).toMatch(otherSites);
      for (const path of paths) {
        const { policy, checked } = readPolicy(path);
        for (const site of checked.match(otherSites) ?? []) {
          expect(policy).toMatch(new RegExp(`img-src [^;]*${site}`));
        }
      }
    });
  });

  it("link to both languages at addresses that don't redirect", () => {
    for (const path of paths) {
      const english = path.replace(/^\/es\//, "/");
      const links = [
        ...page(path).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
      ];
      expect(links.map(([, lang, href]) => [lang, href])).toEqual([
        ["en", `${SITE}${english}`],
        ["es", `${SITE}/es${english}`],
        ["x-default", `${SITE}${english}`],
      ]);
    }
  });

  it("don't load ethers before the visitor connects a wallet", () => {
    const usesEthers = (file: string) => read(file).includes("could not coalesce error");
    expect(files.filter((file) => file.endsWith(".js")).some(usesEthers)).toBe(true);

    for (const path of ["/", "/es/"]) {
      const scripts = new Set(page(path).match(/(?<=(?:src|href)="\/)_astro\/[^"]+\.js/g));
      expect(scripts.size).toBeGreaterThan(0);
      // A Set also visits what is added during the loop, so this follows imports of imports.
      for (const script of scripts) {
        expect(usesEthers(script)).toBe(false);
        for (const [, name] of read(script).matchAll(/(?:from|import)\s*["'`]\.\/([^"'`]+)/g)) {
          scripts.add(`_astro/${name}`);
        }
      }
    }
  });

  it("share an image that exists", () => {
    for (const path of paths) {
      const html = page(path);
      const ogImage = find(html, /<meta property="og:image" content="([^"]+)"/);
      const twitterImage = find(html, /<meta name="twitter:image" content="([^"]+)"/);
      expect(files).toContain(ogImage?.replace(`${SITE}/`, ""));
      expect(files).toContain(twitterImage?.replace(`${SITE}/`, ""));
    }
  });

  it("send small pictures on the home page", () => {
    const kilobytes = (url: string) => statSync(join(outDir, url)).size / 1024;
    for (const path of ["/", "/es/"]) {
      const html = page(path);
      const pictures = [...html.matchAll(/<img[^>]*>/g)].flatMap(
        ([tag]) => tag.match(/\/[^\s"]+\.(?:png|jpe?g|webp)/g) ?? [],
      );
      const backgrounds = html.match(/(?<=background-image: url\()[^)]+/g) ?? [];
      expect(pictures.length).toBeGreaterThan(0);
      expect(backgrounds.length).toBeGreaterThan(0);
      expect(pictures.filter((url) => kilobytes(url) > 200)).toEqual([]);
      expect(backgrounds.filter((url) => kilobytes(url) > 5)).toEqual([]);
    }
  });

  it("are all in the sitemap that robots.txt names", () => {
    const index = find(read("robots.txt"), /^Sitemap: https:\/\/marctonimas\.com\/(.+)$/m) ?? "";
    expect(files).toContain(index);
    const listed = locations(read(index)).flatMap((url) => locations(read(url.replace(SITE, ""))));
    expect(listed.sort()).toEqual(paths.map((path) => `${SITE}${path}`).sort());
  });

  it("all give the same site name", () => {
    for (const file of files.filter((file) => file.endsWith(".html"))) {
      const html = read(file);
      expect(find(html, /"@type":"WebSite","name":"([^"]+)"/)).toBe("Marc Toni Mas");
      expect(find(html, /<meta property="og:site_name" content="([^"]+)"/)).toBe("Marc Toni Mas");
    }
  });

  // The host sends 404.html for every unknown address. Without it, visitors get the home page.
  it("include a not-found page in both languages, without an address of its own", () => {
    expect(files).toContain("404.html");
    const html = read("404.html");
    const main = find(html, /<main[^>]*>(.+)<\/main>/s);
    expect(main).toContain("Page not found");
    expect(main).toContain('href="/"');
    expect(main).toContain("Página no encontrada");
    expect(main).toContain('href="/es/"');
    expect(html).toContain('<meta name="robots" content="noindex"');
    expect(html).not.toMatch(/rel="canonical"|hreflang=|property="og:url"/);
  });
});
