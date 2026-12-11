import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = process.env.STATIC_SOURCE
  ? resolve(process.env.STATIC_SOURCE)
  : join(root, ".output", "public");
const destination = process.env.STATIC_DESTINATION
  ? resolve(process.env.STATIC_DESTINATION)
  : join(root, "dist");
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

for (const route of routes) {
  const htmlFile = join(source, route === "/" ? "index.html" : route.slice(1), "index.html");
  if (!existsSync(htmlFile)) {
    throw new Error(`Missing prerendered page: ${route} (${htmlFile})`);
  }
}

rmSync(destination, { recursive: true, force: true });
cpSync(source, destination, { recursive: true });
console.log(`Static site exported to dist/ with ${routes.length} prerendered pages.`);
