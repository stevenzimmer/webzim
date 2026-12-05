import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Nav from "@/components/layout/Nav";

describe("Nav", () => {
  it("links to work, consulting, and contact", () => {
    render(<Nav editorial />);

    expect(
      screen.getByRole("link", { name: "Steven Zimmer" }).getAttribute("href"),
    ).toBe("/");

    const nav = within(screen.getByRole("navigation", { name: "Primary" }));
    for (const [name, href] of [
      ["Work", "/work"],
      ["AI Consulting", "/ai-consulting"],
      ["Contact", "/#contact"],
    ]) {
      expect(nav.getByRole("link", { name }).getAttribute("href")).toBe(href);
    }
  });
});
