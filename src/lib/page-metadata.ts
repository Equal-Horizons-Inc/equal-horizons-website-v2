import type { Metadata } from "next";
import { SITE_URL } from "@/app/site-config";

export function pageMetadata({
  title,
  description,
  path,
  image = "/Media/Banner_bigger.png",
  imageAlt = "Equal Horizons",
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
}): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const imageUrl = new URL(image, SITE_URL).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      siteName: "Equal Horizons",
      title,
      description,
      url,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}
