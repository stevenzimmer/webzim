import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

import {
  EmailLink,
  ProjectFrame,
  TechList,
  TextLink,
} from "@/components/portfolio/ui";
import { certifications, dictSkills, projects } from "@/lib/data";
import {
  caseStudies,
  caseStudyPath,
  consultingPath,
} from "@/lib/portfolio-content";
import { portfolioMetadata } from "@/lib/portfolio-seo";

export const metadata = portfolioMetadata({
  path: "/",
  title: "Steven Zimmer | Full-Stack & AI Engineer",
  description:
    "Steven Zimmer builds web products, AI workflows, and content platforms. Explore selected engineering work and AI consulting for greater Sacramento businesses.",
  image: caseStudies[0].image,
});

const logos = [
  { name: "Stanford Medicine", src: "/logos/stanford-med-logo.png" },
  { name: "Nue", src: "/logos/nue-logo-dark.png" },
  { name: "BloomTech", src: "/logos/bloomtech-logo-dark.png" },
  { name: "Punchcut", src: "/logos/punchcut-logo.png" },
  { name: "Prokeep", src: "/logos/prokeep-logo.png" },
  { name: "Armory", src: "/logos/armory-logo-blue.png" },
];

export default function Home() {
  const [salted, ttb, benji] = caseStudies;

  return (
    <>
      <section
        className="portfolio-wrap hero-grid"
        aria-labelledby="hero-title"
      >
        <div>
          <h1 className="portfolio-title hero-title" id="hero-title">
            Full-stack engineer building web products and AI workflows
            <span className="text-[#2343c2]">.</span>
          </h1>
          <p className="portfolio-lede mt-5 max-w-xl">
            I build sites teams can run, connect the systems behind them, and
            use AI to make everyday work easier.
          </p>
          <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a href="#work" className="portfolio-button">
              See selected work <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <TextLink href={consultingPath}>AI consulting</TextLink>
          </div>
        </div>
        <div className="hero-portrait">
          <Image
            src="/steven-zimmer-headshot.jpg"
            alt="Steven Zimmer"
            width={659}
            height={659}
            className="h-auto w-full rounded-md"
            priority
            sizes="(min-width: 1024px) 380px, (min-width: 360px) 270px, calc(100vw - 56px)"
          />
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="work-title"
        className="portfolio-wrap portfolio-section"
      >
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <TextLink href="/work">View all work</TextLink>
        </div>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          <article className="portfolio-card feature-card lg:col-span-2">
            <div className="feature-card__copy">
              <p className="portfolio-label">{salted.category}</p>
              <h3 className="portfolio-subtitle mt-3">{salted.title}</h3>
              <p className="portfolio-copy mt-3">{salted.summary}</p>
              <div className="mt-6">
                <TextLink href={caseStudyPath(salted.slug)}>
                  Read the Salted case study
                </TextLink>
              </div>
            </div>
            <div className="feature-card__image">
              <ProjectFrame
                image={salted.detailImage ?? salted.image}
                sizes="(min-width: 1024px) 350px, calc(100vw - 90px)"
              />
            </div>
          </article>
          <article className="portfolio-card portfolio-card--blue">
            <p className="portfolio-label">{ttb.category}</p>
            <h3 className="portfolio-subtitle mt-3">{ttb.title}</h3>
            <p className="portfolio-copy mt-3">{ttb.summary}</p>
            <div className="mt-6">
              <TextLink href={caseStudyPath(ttb.slug)}>
                Read the TTB case study
              </TextLink>
            </div>
          </article>
        </div>
        <article className="portfolio-card mt-4 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="portfolio-label">{benji.category}</p>
            <h3 className="portfolio-subtitle mt-2">{benji.title}</h3>
            <p className="portfolio-copy mt-2 max-w-2xl">{benji.summary}</p>
            <div className="mt-5">
              <TextLink href={caseStudyPath(benji.slug)}>
                Read the Benji Bakes case study
              </TextLink>
            </div>
          </div>
          {benji.logo && (
            <Image
              src={benji.logo.src}
              alt=""
              width={benji.logo.width}
              height={benji.logo.height}
              sizes="120px"
              className="h-auto w-[120px]"
            />
          )}
        </article>
      </section>

      <section
        className="portfolio-wrap portfolio-section"
        aria-labelledby="clients"
      >
        <h2 id="clients" className="portfolio-label">
          Selected teams and clients
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#d9d7cc] bg-[#d9d7cc] sm:grid-cols-3 lg:grid-cols-6">
          {logos.map(({ name, src }) => (
            <li
              key={name}
              className="grid min-h-24 place-items-center bg-[#fffdf8] px-3"
            >
              <Image
                src={src}
                alt={name}
                width={160}
                height={90}
                sizes="160px"
                className="h-20 w-36 object-contain"
              />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="consulting-title"
        className="portfolio-wrap portfolio-section"
      >
        <div className="consulting-panel">
          <div>
            <p className="portfolio-label text-white/90">Greater Sacramento</p>
            <h2
              id="consulting-title"
              className="font-editorial mt-3 max-w-xl text-balance text-4xl font-semibold leading-none tracking-tight sm:text-5xl"
            >
              AI consulting for businesses
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-white/90">
              We start with one task that takes too much time, then build a
              prototype around the tools you already use.
            </p>
          </div>
          <Link
            href={consultingPath}
            className="portfolio-button portfolio-button--light"
          >
            Explore AI consulting <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        id="projects"
        className="portfolio-wrap portfolio-section"
        aria-labelledby="projects-title"
      >
        <div className="section-heading">
          <h2 id="projects-title">Projects</h2>
        </div>
        <article className="portfolio-card mt-7">
          <p className="portfolio-label">OpenAI integration</p>
          <h3 className="portfolio-subtitle mt-3">ZimGPT</h3>
          <p className="portfolio-copy mt-3 max-w-2xl">
            A React chat interface backed by a server-side OpenAI completion
            route. The server keeps the API key private and returns a structured
            error if a model request fails.
          </p>
          <div className="mt-5">
            <TextLink href="/zimgpt">Try ZimGPT</TextLink>
          </div>
        </article>
        <details className="portfolio-details mt-4">
          <summary>More projects and demos</summary>
          <ul className="grid gap-6 pb-6 pt-3 sm:grid-cols-2">
            {projects
              .filter(({ title }) => title !== "ZimGPT")
              .map(({ title, description, bullets, href }) => (
                <li key={title}>
                  <h3 className="text-lg font-semibold">
                    {href ? (
                      <Link className="portfolio-link" href={href}>
                        {title}
                      </Link>
                    ) : (
                      title
                    )}
                  </h3>
                  <p className="portfolio-copy mt-2">
                    {description || bullets?.[0]}
                  </p>
                </li>
              ))}
          </ul>
        </details>
      </section>

      <section
        className="portfolio-wrap portfolio-section"
        aria-labelledby="engineering-title"
      >
        <div className="section-heading">
          <h2 id="engineering-title">Engineering background</h2>
          <a className="portfolio-link" href="/steven-zimmer-resume.pdf">
            View résumé <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <details id="skills" className="portfolio-details mt-7">
          <summary>Engineering toolbox</summary>
          <dl className="grid gap-6 pb-6 pt-3 sm:grid-cols-2">
            {Object.entries(dictSkills).map(([category, tools]) => (
              <div key={category}>
                <dt className="mb-2 font-semibold">{category}</dt>
                <dd>
                  <TechList items={tools} />
                </dd>
              </div>
            ))}
          </dl>
        </details>
        <details id="certifications" className="portfolio-details mt-4">
          <summary>Certifications</summary>
          <ul className="space-y-3 pb-6 pt-3">
            {certifications.map(({ link, title }) => (
              <li key={link}>
                <a className="portfolio-link" href={link}>
                  {title}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section
        id="contact"
        className="portfolio-wrap portfolio-section pb-16 sm:pb-24"
        aria-labelledby="contact-title"
      >
        <div className="portfolio-card flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 id="contact-title" className="portfolio-subtitle">
              Have a project in mind?
            </h2>
            <p className="portfolio-copy mt-2">
              Tell me what you’re building or which part of your workflow needs
              attention.
            </p>
          </div>
          <EmailLink />
        </div>
      </section>
    </>
  );
}
