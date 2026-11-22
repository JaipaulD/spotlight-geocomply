import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("serves Spotlight at the home page and its existing direct route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/").map((match) => match.routeId)).toEqual([rootRouteId, "/"]);
    expect(router.matchRoutes("/spotlight").map((match) => match.routeId)).toEqual([rootRouteId, "/spotlight/"]);
    expect(router.matchRoutes("/spotlight/pick").map((match) => match.routeId)).toEqual([rootRouteId, "/spotlight/pick"]);
  });

  it("removes the old assessments page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/assessments").at(-1)?.routeId).toBe(rootRouteId);
  });
});
