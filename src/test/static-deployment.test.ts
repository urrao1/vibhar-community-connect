import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const routes = [
  "/",
  "/about",
  "/services",
  "/communities",
  "/alerts",
  "/join",
  "/community-enrollment",
  "/contact",
];
const readProjectFile = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("Static nginx deployment", () => {
  it("prerenders every public page", () => {
    const config = readProjectFile("vite.config.ts");
    for (const route of routes) expect(config).toContain(`{ path: "${route}" }`);
    expect(config).toContain("prerender: { enabled: true, autoStaticPathsDiscovery: false }");
  });

  it("checks every page before exporting the nginx directory", () => {
    const exporter = readProjectFile("scripts/export-static.mjs");
    for (const route of routes) expect(exporter).toContain(`"${route}"`);
    expect(exporter).toContain('join(root, "dist")');
  });

  it("exports all prerendered pages into a clean static directory", () => {
    const temporary = mkdtempSync(join(tmpdir(), "vibhar-static-"));
    const source = join(temporary, "source");
    const destination = join(temporary, "dist");
    try {
      for (const route of routes) {
        const html = join(source, route === "/" ? "index.html" : route.slice(1), "index.html");
        mkdirSync(dirname(html), { recursive: true });
        writeFileSync(html, `<html><body>${route}</body></html>`);
      }
      writeFileSync(join(source, "favicon.svg"), "<svg xmlns='http://www.w3.org/2000/svg' />");

      execFileSync(process.execPath, [resolve("scripts/export-static.mjs")], {
        env: { ...process.env, STATIC_SOURCE: source, STATIC_DESTINATION: destination },
        stdio: "pipe",
      });

      for (const route of routes) {
        const html = join(destination, route === "/" ? "index.html" : route.slice(1), "index.html");
        expect(existsSync(html)).toBe(true);
      }
      expect(existsSync(join(destination, "favicon.svg"))).toBe(true);
    } finally {
      rmSync(temporary, { recursive: true, force: true });
    }
  });
});
