import { ArticleLayout, EmailLink, TextLink } from "@/components/portfolio/ui";
import {
  caseStudies,
  caseStudyPath,
  consultingPath,
} from "@/lib/portfolio-content";
import { portfolioMetadata } from "@/lib/portfolio-seo";

const title = "AI Consulting for Greater Sacramento Businesses";
const description =
  "AI consulting for businesses. Work with me remotely or meet in person in Greater Sacramento or Placer County to improve a repetitive workflow.";

export const metadata = portfolioMetadata({
  path: consultingPath,
  title: `${title} | Steven Zimmer`,
  description,
});

const steps = [
  {
    title: "Pick one task worth improving",
    description:
      "We map how the work happens today, where time gets lost, and what a useful improvement would look like.",
  },
  {
    title: "Build a small working prototype",
    description:
      "I connect the tools you already use and try the workflow with representative examples. You can see the results before committing to a rollout.",
  },
  {
    title: "Decide where people review the work",
    description:
      "We identify which outputs can move forward, which need approval, and how to handle missing or ambiguous information.",
  },
];

const clientWork = caseStudies.filter(({ slug }) =>
  ["salted-focaccia", "benji-bakes"].includes(slug),
);

export default function ConsultingPage() {
  return (
    <ArticleLayout
      back={{ href: "/", label: "Home" }}
      category="Remote and in-person consulting"
      title={title}
      description="I help businesses use AI for repetitive work. We start with one task and build a prototype around the tools your team already uses."
    >
      <div className="article-column">
        <p className="portfolio-copy mb-5">
          We can work together remotely or meet in person if you’re in the
          Greater Sacramento area or Placer County.
        </p>
        <EmailLink consulting />
      </div>

      <section className="article-column mt-12 border-t border-[#d9d7cc] pt-8">
        <h2 className="portfolio-subtitle">How we work together</h2>
        <ol className="mt-5 list-decimal space-y-5 pl-6 marker:font-mono marker:text-[#2343c2]">
          {steps.map(({ title, description }) => (
            <li className="pl-1" key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="portfolio-copy mt-2">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="article-column mt-10 border-t border-[#d9d7cc] pt-8"
        aria-labelledby="client-work"
      >
        <h2 className="portfolio-subtitle" id="client-work">
          Recent client work
        </h2>
        <ul className="mt-5 space-y-5">
          {clientWork.map(({ slug, title, summary }) => (
            <li key={slug}>
              <TextLink href={caseStudyPath(slug)}>{title}</TextLink>
              <p className="portfolio-copy mt-2">{summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="article-column mt-10">
        <div className="portfolio-card">
          <h2 className="portfolio-subtitle">
            What would you like to spend less time on?
          </h2>
          <p className="portfolio-copy mb-5 mt-3">
            Tell me what the task involves, how often it comes up, and which
            tools your team uses today.
          </p>
          <EmailLink consulting />
        </div>
      </section>
    </ArticleLayout>
  );
}
