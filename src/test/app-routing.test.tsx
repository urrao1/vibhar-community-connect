import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { getRouter } from "@/router";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("preserves nginx directory URLs instead of redirecting away from their trailing slash", () => {
    const router = getRouter();
    expect(router.buildLocation({ to: "/alerts/" }).pathname).toBe("/alerts/");
    expect(router.buildLocation({ to: "/alerts" }).pathname).toBe("/alerts");
    expect(router.matchRoutes("/alerts/").at(-1)?.routeId).toBe("/alerts");
  });
});
