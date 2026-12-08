import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createOgImageUrl } from "@/lib/seo";
import BlogIndex from "@/components/blog-index";
import QrGenerator from "@/components/qr-generator";
import QrScanner from "@/components/qr-scanner";
import LinkShortener from "@/components/link-shortener";
import {
  EnglishBlogArticle,
  EnglishHome,
  EnglishStaticPage,
  englishPosts,
} from "@/components/english-site";

const origin = "https://qrfree.io.vn";

const staticMetadata: Record<string, { title: string; description: string }> = {
  "": {
    title: "QR Code Generator, Scanner & Link Shortener | QRFree",
    description: "Create simple or tracked QR Codes, scan with a camera, image, or screen, and shorten links for free without signing up.",
  },
  generate: {
    title: "Free QR Code Generator: Static or Tracked QR | QRFree",
    description: "Create a simple QR Code for a website, text, Wi-Fi, contacts, or a crypto wallet, or make a tracked website QR that counts opens. Customize and download PNG or PDF.",
  },
  scan: {
    title: "Free Online QR Code Scanner",
    description: "Scan QR Codes with your camera, an uploaded or pasted image, or a selected area of your screen.",
  },
  shorten: {
    title: "Free Link Shortener | QRFree",
    description: "Turn a long URL into a short, shareable link for free. No account required. Create a link for sharing or use it in a QR Code.",
  },
  blog: {
    title: "QR Code and Link Shortening Guides",
    description: "Practical guides to creating and scanning QR Codes, shortening URLs, link safety, and common use cases.",
  },
  about: { title: "About QRFree | QR and Link Tools", description: "Learn about QRFree's browser-based QR generator and scanner, tracked QR open counts, and free link shortener." },
  contact: { title: "Contact QRFree | Help with QR and Links", description: "Contact QRFree with questions, bug reports, or suggestions about creating and scanning QR Codes or shortening links." },
  privacy: { title: "QRFree Privacy Policy | QR and Link Data", description: "See what QRFree processes in your browser and what is stored for tracked QR Codes, short links, and service analytics." },
  terms: { title: "QRFree Terms of Use | QR and Link Tools", description: "Read the terms for creating and scanning QR Codes, using tracked QR statistics, and shortening links with QRFree." },
};

function metadataFor(path: string): Metadata {
  const article = path.startsWith("blog/")
    ? englishPosts.find((post) => post.slug === path.slice("blog/".length))
    : undefined;
  const meta = article
    ? { title: article.title, description: article.description }
    : staticMetadata[path];
  if (!meta) return {};

  const canonical = `${origin}/en${path ? `/${path}` : ""}`;
  const vietnamese = `${origin}${path ? `/${path}` : "/"}`;
  const imageUrl = createOgImageUrl(path ? `/${path}` : "/", "en");
  const isArticle = path.startsWith("blog/");
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: { "en-US": canonical, "vi-VN": vietnamese, "x-default": vietnamese },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      siteName: "QRFree",
      locale: "en_US",
      alternateLocale: ["vi_VN"],
      type: isArticle ? "article" : "website",
      images: [{ url: imageUrl, width: 1200, height: 630, type: "image/png", alt: `${meta.title} — QRFree` }],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [imageUrl] },
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug = [] } = await params;
  return metadataFor(slug.join("/"));
}

export default async function EnglishRoute({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  const path = slug.join("/");

  if (!path) return <EnglishHome />;
  if (path === "generate") return <QrGenerator />;
  if (path === "shorten") return <LinkShortener />;
  if (path === "blog") return <BlogIndex />;
  if (path.startsWith("blog/")) {
    const post = englishPosts.find((item) => item.slug === path.slice("blog/".length));
    return post ? <EnglishBlogArticle post={post} /> : notFound();
  }
  if (path === "about" || path === "contact" || path === "privacy" || path === "terms") {
    return <EnglishStaticPage page={path} />;
  }
  if (path === "scan") {
    return (
      <main className="min-h-screen bg-[#f5f7fb]">
        <div className="mx-auto flex min-h-screen max-w-[1200px] items-start px-4 py-8 sm:px-6 lg:py-12">
          <div className="grid w-full items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">Free online QR Code scanner</h1>
              <p className="mt-5 max-w-sm text-base leading-7 text-zinc-500">Scan with your camera, upload or paste an image, or select the QR area on your screen.</p>
              <ul className="mt-7 space-y-3 text-sm text-zinc-600">
                <li className="flex items-center gap-2"><span className="text-emerald-600">✓</span> No sign-up required</li>
                <li className="flex items-center gap-2"><span className="text-emerald-600">✓</span> QR content is read in your browser</li>
                <li className="flex items-center gap-2"><span className="text-emerald-600">✓</span> Copy results with one click</li>
              </ul>
            </div>
            <QrScanner />
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "QRFree QR Code Scanner",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Web Browser",
          description: "Scan QR Codes online using your camera, an uploaded image, or a selected area of your screen.",
          url: `${origin}/en/scan`,
          inLanguage: "en-US",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }).replace(/</g, "\\u003c") }} />
      </main>
    );
  }
  return notFound();
}
