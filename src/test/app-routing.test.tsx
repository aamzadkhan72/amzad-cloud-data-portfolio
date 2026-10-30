import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { certifications, education, profile } from "@/data/profile";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(["/", "/about", "/projects", "/resume", "/contact"])(
    "matches a page for %s instead of falling back to not found",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );
});

// The owner asked that nothing unconfirmed be invented: these stay empty
// (rendered as placeholders) until real details are supplied.
describe("Unconfirmed details stay as placeholders", () => {
  it("has no invented certifications", () => {
    expect(certifications.every((c) => c.name === null && c.issuer === null)).toBe(true);
  });
  it("has no invented education", () => {
    expect(education.every((e) => e.degree === null && e.institution === null)).toBe(true);
  });
  it("has no invented contact links", () => {
    expect([profile.email, profile.githubUrl, profile.linkedinUrl, profile.resumeUrl]).toEqual([
      null,
      null,
      null,
      null,
    ]);
  });
});
