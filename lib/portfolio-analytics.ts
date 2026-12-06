const WEBDEVZIM_GA4_ID = "G-SPY0LGHY4Q";

export function portfolioGa4Id(
  vercelEnvironment: string | undefined,
  measurementId: string | undefined,
): string | null {
  const id = (measurementId ?? WEBDEVZIM_GA4_ID).trim();
  return vercelEnvironment === "production" && id && /^G-[A-Z0-9]+$/.test(id)
    ? id
    : null;
}

export function canLoadPortfolioGa4(
  hostname: string,
  globalPrivacyControl = false,
): boolean {
  return hostname === "webdevzim.com" && !globalPrivacyControl;
}

type PortfolioClickEvent =
  | { name: "contact_click" }
  | { name: "resume_click" }
  | { name: "case_study_click"; caseStudy: string };

export function portfolioClickEvent(
  href: string,
  origin: string,
): PortfolioClickEvent | null {
  const url = URL.canParse(href, origin) ? new URL(href, origin) : null;
  if (!url) return null;
  if (url.protocol === "mailto:") return { name: "contact_click" };
  if (url.origin !== origin) return null;
  if (url.pathname === "/steven-zimmer-resume.pdf") {
    return { name: "resume_click" };
  }

  const caseStudy = /^\/work\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/.exec(
    url.pathname,
  )?.[1];
  return caseStudy ? { name: "case_study_click", caseStudy } : null;
}
