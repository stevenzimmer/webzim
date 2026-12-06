import { describe, expect, test } from "vitest";
import {
  canLoadPortfolioGa4,
  portfolioClickEvent,
  portfolioGa4Id,
} from "@/lib/portfolio-analytics";

describe("portfolio GA4", () => {
  test("only enables a valid GA4 Measurement ID in Vercel production", () => {
    expect(portfolioGa4Id("production", " G-EXAMPLE123 ")).toBe("G-EXAMPLE123");
    expect(portfolioGa4Id("preview", "G-EXAMPLE123")).toBeNull();
    expect(portfolioGa4Id(undefined, "G-EXAMPLE123")).toBeNull();
    expect(portfolioGa4Id("production", undefined)).toBe("G-SPY0LGHY4Q");
    expect(portfolioGa4Id("production", "off")).toBeNull();
    expect(portfolioGa4Id("production", "123456789")).toBeNull();
    expect(portfolioGa4Id("production", "GTM-EXAMPLE")).toBeNull();
    expect(portfolioGa4Id("production", "G-A;alert(1)")).toBeNull();
  });

  test("only loads on the canonical host and honors Global Privacy Control", () => {
    expect(canLoadPortfolioGa4("webdevzim.com")).toBe(true);
    expect(canLoadPortfolioGa4("webdevzim.com", true)).toBe(false);
    expect(canLoadPortfolioGa4("localhost")).toBe(false);
    expect(canLoadPortfolioGa4("webzim.vercel.app")).toBe(false);
    expect(canLoadPortfolioGa4("ttb.webdevzim.com")).toBe(false);
  });
});

describe("portfolio click events", () => {
  const origin = "https://webdevzim.com";

  test("classifies meaningful clicks without returning addresses or query strings", () => {
    expect(
      portfolioClickEvent("mailto:owner@example.com?subject=Hi", origin),
    ).toEqual({ name: "contact_click" });
    expect(
      portfolioClickEvent("/steven-zimmer-resume.pdf?from=footer", origin),
    ).toEqual({ name: "resume_click" });
    expect(
      portfolioClickEvent("/work/salted-focaccia?ref=email#details", origin),
    ).toEqual({ name: "case_study_click", caseStudy: "salted-focaccia" });
  });

  test("ignores generic or external navigation", () => {
    expect(portfolioClickEvent("/work", origin)).toBeNull();
    expect(portfolioClickEvent("/ai-consulting", origin)).toBeNull();
    expect(portfolioClickEvent("/work/example/nested", origin)).toBeNull();
    expect(
      portfolioClickEvent("https://example.com/work/demo", origin),
    ).toBeNull();
    expect(portfolioClickEvent("https://[", origin)).toBeNull();
  });
});
