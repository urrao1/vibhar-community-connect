import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = process.env.STATIC_SOURCE
  ? resolve(process.env.STATIC_SOURCE)
  : join(root, "dist", "client");
const destination = process.env.STATIC_DESTINATION
  ? resolve(process.env.STATIC_DESTINATION)
  : join(root, "dist", "static");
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

// Keep the framework's client/server output and publishing metadata untouched.
const sourceWithinDestination = relative(destination, source);
if (sourceWithinDestination === "" || !sourceWithinDestination.startsWith("..")) {
  throw new Error("Static destination must not contain the build source directory.");
}

for (const route of routes) {
  const htmlFile =
    route === "/" ? join(source, "index.html") : join(source, route.slice(1), "index.html");
  if (!existsSync(htmlFile)) {
    throw new Error(`Missing prerendered page: ${route} (${htmlFile})`);
  }
}

rmSync(destination, { recursive: true, force: true });
cpSync(source, destination, { recursive: true });
console.log(`Static site exported to ${destination} with ${routes.length} prerendered pages.`);
