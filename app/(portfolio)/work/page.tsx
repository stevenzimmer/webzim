import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ProjectFrame } from "@/components/portfolio/ui";
import { features } from "@/lib/data";
import { caseStudies, caseStudyPath } from "@/lib/portfolio-content";
import { portfolioMetadata } from "@/lib/portfolio-seo";

const description =
  "Case studies on local e-commerce, AI-assisted review, and launch engineering, with the decisions and tradeoffs behind each build.";

export const metadata = portfolioMetadata({
  path: "/work",
  title: "Work & Case Studies | Steven Zimmer",
  description,
});

const loom = features.find(({ title }) => title === "Loom Launch Systems");
const otherWork = features.filter(
  ({ title, description, bullets }) =>
    title !== loom?.title &&
    title !== "Benji Bakes E-Commerce Website" &&
    (description || bullets),
);

export default function WorkPage() {
  return (
    <div className="portfolio-wrap pb-16 pt-10 sm:pb-24 sm:pt-16">
      <header className="mb-8 sm:mb-10">
        <h1 className="portfolio-title">Work</h1>
        <p className="portfolio-lede mt-5 max-w-2xl">{description}</p>
      </header>

      <section aria-labelledby="case-studies">
        <div className="section-heading">
          <h2 id="case-studies">Case studies</h2>
        </div>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {caseStudies.map(({ image, slug, title, category, summary }) => (
            <li key={slug}>
              <article className="portfolio-card h-full">
                <Link
                  href={caseStudyPath(slug)}
                  className="group block rounded-md"
                >
                  <ProjectFrame
                    image={image}
                    sizes="(min-width: 1280px) 350px, (min-width: 768px) 29vw, calc(100vw - 78px)"
                  />
                  <p className="portfolio-label mt-5">{category}</p>
                  <h3 className="portfolio-subtitle mt-2 group-hover:text-[#2343c2] group-hover:underline">
                    {title}
                  </h3>
                  <p className="portfolio-copy mt-3">{summary}</p>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="client-work" className="mt-12 sm:mt-16">
        <div className="section-heading">
          <h2 id="client-work">Other client work</h2>
        </div>
        {loom && (
          <article className="portfolio-card mt-6 grid items-center gap-4 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="portfolio-label">Launch engineering</p>
              <h3 className="portfolio-subtitle mt-2">{loom.title}</h3>
              <p className="portfolio-copy mt-2">{loom.description}</p>
            </div>
            {loom.href && (
              <a className="portfolio-link" href={loom.href}>
                Visit Loom <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </article>
        )}
        <details className="portfolio-details mt-4">
          <summary>More client work</summary>
          <ul className="grid gap-6 pb-6 pt-3 md:grid-cols-2">
            {otherWork.map(({ title, description, bullets, href }) => (
              <li key={title}>
                <h3 className="text-lg font-semibold">
                  {href ? (
                    <a className="portfolio-link" href={href}>
                      {title}
                    </a>
                  ) : (
                    title
                  )}
                </h3>
                {description && (
                  <p className="portfolio-copy mt-2">{description}</p>
                )}
                {bullets?.length ? (
                  <ul className="portfolio-copy mt-2 list-disc space-y-1 pl-5">
                    {bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </details>
      </section>
    </div>
  );
}
