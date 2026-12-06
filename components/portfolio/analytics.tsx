"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import {
  canLoadPortfolioGa4,
  portfolioClickEvent,
} from "@/lib/portfolio-analytics";

type PrivacyNavigator = Navigator & { globalPrivacyControl?: boolean };
type AnalyticsWindow = Window & {
  gtag?: (
    command: "event",
    eventName: string,
    parameters: Record<string, string>,
  ) => void;
};

export function PortfolioAnalytics({
  measurementId,
}: {
  measurementId: string | null;
}) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (measurementId) {
      setEnabled(
        canLoadPortfolioGa4(
          window.location.hostname,
          (navigator as PrivacyNavigator).globalPrivacyControl,
        ),
      );
    }
  }, [measurementId]);

  useEffect(() => {
    if (!measurementId || !enabled) return;
    const sendTo = measurementId;

    function trackActivation(domEvent: MouseEvent) {
      if (domEvent.type === "auxclick" && domEvent.button !== 1) return;
      const anchor =
        domEvent.target instanceof Element
          ? domEvent.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (!anchor) return;

      const event = portfolioClickEvent(anchor.href, window.location.origin);
      if (!event) return;

      // Do not send the raw destination, mailto address, or query parameters.
      const parameters: Record<string, string> = { send_to: sendTo };
      if (event.name === "case_study_click") {
        parameters.case_study = event.caseStudy;
      }
      (window as AnalyticsWindow).gtag?.("event", event.name, parameters);
    }

    document.addEventListener("click", trackActivation, true);
    document.addEventListener("auxclick", trackActivation, true);
    return () => {
      document.removeEventListener("click", trackActivation, true);
      document.removeEventListener("auxclick", trackActivation, true);
    };
  }, [enabled, measurementId]);

  if (!measurementId || !enabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="portfolio-ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(measurementId)}, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });`}
      </Script>
    </>
  );
}
