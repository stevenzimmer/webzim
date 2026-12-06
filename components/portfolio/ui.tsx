import type { ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  caseStudies,
  contactEmail,
  consultingPath,
} from "@/lib/portfolio-content";

type ProjectImage = (typeof caseStudies)[number]["image"];

export function ProjectFrame({
  image,
  priority = false,
  sizes = "(min-width: 1100px) 980px, calc(100vw - 40px)",
}: {
  image: ProjectImage;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className="project-frame">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="h-auto w-full rounded border border-[#d9d6ca]"
        priority={priority}
        sizes={sizes}
      />
    </div>
  );
}

export function TextLink({
  href,
  children,
  direction = "right",
}: {
  href: string;
  children: ReactNode;
  direction?: "left" | "right" | "down";
}) {
  const Icon = { left: ArrowLeft, right: ArrowRight, down: ArrowDown }[
    direction
  ];
  return (
    <Link href={href} className="portfolio-link">
      {direction === "left" && <Icon size={17} aria-hidden="true" />}
      {children}
      {direction !== "left" && <Icon size={17} aria-hidden="true" />}
    </Link>
  );
}

export function EmailLink({ consulting = false }: { consulting?: boolean }) {
  const subject = consulting ? "?subject=AI%20consulting%20inquiry" : "";

  return (
    <a className="portfolio-button" href={`mailto:${contactEmail}${subject}`}>
      Email Steven <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

export function TechList({
  items,
  label,
}: {
  items: string[];
  label?: string;
}) {
  const list = (
    <ul
      aria-label={label ?? "Technologies"}
      className="flex min-w-0 flex-wrap gap-x-3 gap-y-1 font-code text-sm text-[#51564b]"
    >
      {items.map((item, index) => (
        <li
          key={item}
          className={label ? "inline-flex items-baseline gap-3" : undefined}
        >
          {label && index > 0 && <span aria-hidden="true">·</span>}
          {item}
        </li>
      ))}
    </ul>
  );

  return label ? (
    <div className="flex items-baseline gap-x-3">
      <span
        aria-hidden="true"
        className="shrink-0 font-code text-sm font-semibold"
      >
        {label}
      </span>
      {list}
    </div>
  ) : (
    list
  );
}

export function ArticleLayout({
  back,
  category,
  title,
  description,
  children,
}: {
  back: { href: string; label: string };
  category?: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <article className="portfolio-wrap pb-16 pt-10 sm:pb-24 sm:pt-16">
      <header className="article-column mb-9 sm:mb-12">
        <TextLink href={back.href} direction="left">
          {back.label}
        </TextLink>
        {category && <p className="portfolio-label mt-9">{category}</p>}
        <h1 className="portfolio-title mt-4 text-balance">{title}</h1>
        <p className="portfolio-lede mt-5">{description}</p>
      </header>
      {children}
    </article>
  );
}

export function ArticleSections({
  sections,
}: {
  sections: (typeof caseStudies)[number]["sections"];
}) {
  return (
    <div className="space-y-9">
      {sections.map(({ title, paragraphs, image }) => {
        const portrait = image && image.height > image.width;

        return (
          <section key={title}>
            <div className="article-column">
              <h2 className="portfolio-subtitle">{title}</h2>
              {paragraphs.map((paragraph) => (
                <p
                  className="mt-3 text-base leading-8 text-[#43473d]"
                  key={paragraph}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            {image && (
              <figure
                className={
                  portrait
                    ? "mx-auto mt-6 max-w-[420px]"
                    : "mx-auto mt-6 max-w-[980px]"
                }
              >
                <a className="block rounded-xl" href={image.src}>
                  <ProjectFrame
                    image={image}
                    sizes={
                      portrait
                        ? "(min-width: 460px) 420px, calc(100vw - 40px)"
                        : undefined
                    }
                  />
                </a>
                <figcaption className="mt-3 text-sm text-[#51564b]">
                  {image.caption}
                </figcaption>
              </figure>
            )}
          </section>
        );
      })}
    </div>
  );
}

export function PortfolioFooter() {
  return (
    <footer className="border-t border-[#d9d7cc]">
      <div className="portfolio-wrap flex flex-col justify-between gap-5 py-7 text-sm text-[#51564b] sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Web Dev Zim LLC</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <Link className="hover:underline" href={consultingPath}>
              AI Consulting
            </Link>
          </li>
          <li>
            <a className="hover:underline" href="/steven-zimmer-resume.pdf">
              Résumé
            </a>
          </li>
          <li>
            <a
              className="hover:underline"
              href="https://github.com/stevenzimmer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              className="hover:underline"
              href="https://www.linkedin.com/in/webdevzim/"
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
