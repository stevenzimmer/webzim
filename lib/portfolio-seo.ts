import type { Metadata } from "next";

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  image?: { src: string; alt: string; width: number; height: number };
  type?: "website" | "article";
};

export function portfolioMetadata({
  path,
  title,
  description,
  image,
  type = "website",
}: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Steven Zimmer",
      locale: "en_US",
      type,
      images: image
        ? [
            {
              url: image.src,
              alt: image.alt,
              width: image.width,
              height: image.height,
            },
          ]
        : undefined,
    },
    twitter: { card: image ? "summary_large_image" : "summary" },
  };
}
