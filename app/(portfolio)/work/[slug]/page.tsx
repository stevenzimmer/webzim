import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArticleLayout,
  ArticleSections,
  ProjectFrame,
  TechList,
  TextLink,
} from "@/components/portfolio/ui";
import {
  caseStudies,
  caseStudyPath,
  consultingPath,
} from "@/lib/portfolio-content";
import { portfolioMetadata } from "@/lib/portfolio-seo";

type RouteProps = { params: { slug: string } };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: RouteProps): Metadata {
  const study = caseStudies.find(({ slug }) => slug === params.slug);
  if (!study) notFound();

  return portfolioMetadata({
    path: caseStudyPath(study.slug),
    title: `${study.seoTitle ?? `${study.title} Case Study`} | Steven Zimmer`,
    description: study.summary,
    image: study.image,
    type: "article",
  });
}

export default function CaseStudyPage({ params }: RouteProps) {
  const study = caseStudies.find(({ slug }) => slug === params.slug);
  if (!study) notFound();

  return (
    <ArticleLayout
      back={{ href: "/work", label: "All work" }}
      category={study.category}
      title={study.title}
      description={study.summary}
    >
      <figure className="mx-auto mb-10 max-w-[980px]">
        <ProjectFrame image={study.image} priority />
        <figcaption className="mt-3 text-sm text-[#51564b]">
          {study.image.caption}
        </figcaption>
      </figure>

      <ArticleSections sections={study.sections} />

      {study.detailImage && (
        <figure className="mx-auto mt-9 max-w-[980px]">
          <ProjectFrame image={study.detailImage} />
          <figcaption className="mt-3 text-sm text-[#51564b]">
            {study.detailImage.caption}
          </figcaption>
        </figure>
      )}

      <div className="article-column mb-8">
        {study.logo && (
          <Image
            src={study.logo.src}
            alt=""
            width={study.logo.width}
            height={study.logo.height}
            sizes="144px"
            className="mb-5 mt-6 h-auto w-36"
          />
        )}
        <TechList label="Built with" items={study.stack} />
        {study.demo && (
          <a className="portfolio-button mt-6" href={study.demo.href}>
            {study.demo.label} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>

      <section
        className="article-column mt-12 border-t border-[#d9d7cc] pt-6"
        aria-labelledby="related"
      >
        <h2 id="related" className="portfolio-subtitle mb-4">
          Explore further
        </h2>
        <ul className="space-y-3">
          {caseStudies
            .filter(({ slug }) => slug !== study.slug)
            .map(({ slug, title }) => (
              <li key={slug}>
                <TextLink href={caseStudyPath(slug)}>{title}</TextLink>
              </li>
            ))}
          <li>
            <TextLink href={consultingPath}>AI consulting</TextLink>
          </li>
        </ul>
      </section>
    </ArticleLayout>
  );
}
