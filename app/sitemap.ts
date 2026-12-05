import type { MetadataRoute } from "next";
import { DOMAIN } from "@/lib/constants";
import {
  caseStudies,
  caseStudyPath,
  consultingPath,
} from "@/lib/portfolio-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    consultingPath,
    "/work",
    ...caseStudies.map(({ slug }) => caseStudyPath(slug)),
    "/zimgpt",
    "/todos",
    "/floating-clock",
    "/tic-tac-toe",
    "/dog-breed-guessing-game",
  ];

  return paths.map((path) => ({ url: `${DOMAIN}${path}` }));
}
