import type { Metadata } from "next";

const siteName = "QRFree";
const baseUrl = "https://qrfree.io.vn";

/** A unique, crawlable PNG preview URL for each page and locale. */
export function createOgImageUrl(path: string, locale: "vi" | "en" = "vi"): string {
  const imageUrl = new URL("/api/og", baseUrl);
  imageUrl.searchParams.set("path", path || "/");
  imageUrl.searchParams.set("locale", locale);
  imageUrl.searchParams.set("v", "2");
  return imageUrl.toString();
}

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const cleanTitle = title.replace(/\s*\|\s*QRFree$/, "");
  const normalizedPath = path === "/" ? "" : path;
  const url = `${baseUrl}${normalizedPath || "/"}`;
  const englishUrl = `${baseUrl}/en${normalizedPath}`;
  const imageUrl = createOgImageUrl(path, "vi");
  const isArticle = normalizedPath.startsWith("/blog/");

  return {
    title: cleanTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        "vi-VN": url,
        "en-US": englishUrl,
        "x-default": url,
      },
    },
    openGraph: {
      title: cleanTitle,
      description,
      url,
      siteName,
      locale: "vi_VN",
      alternateLocale: ["en_US"],
      type: isArticle ? "article" : "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${cleanTitle} — QRFree`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description,
      images: [imageUrl],
    },
  };
}
