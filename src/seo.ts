import type { Metadata } from "next";

export const siteOrigin = "https://4thgenracing.com";

export const publicPaths = [
  "/",
  "/dynasty",
  "/dynasty/adriano",
  "/dynasty/ademaro",
  "/dynasty/emanuele",
  "/dynasty/filippo",
  "/number-6",
  "/archive",
  "/contact"
] as const;

export function pageMetadata(
  path: (typeof publicPaths)[number],
  { title, description }: { title: string; description: string }
): Metadata {
  const url = siteOrigin + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: path === "/" ? "4th Gen Racing | Massa Racing Dynasty" : `${title} | 4th Gen Racing`,
      description,
      url,
      siteName: "4th Gen Racing",
      images: [
        {
          url: `${siteOrigin}/images/monza-banking-hero.jpg`,
          width: 1200,
          height: 630,
          alt: "Historic Number 6 racing image"
        }
      ],
      type: "website"
    }
  };
}
