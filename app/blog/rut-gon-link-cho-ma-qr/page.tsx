import LinkShortenerArticle from "@/components/link-shortener-article";
import { createPageMetadata } from "@/lib/seo";
import { linkShortenerArticles } from "@/lib/link-shortener-articles";

const article = linkShortenerArticles.find((item) => item.slug === "rut-gon-link-cho-ma-qr")!;

export const metadata = createPageMetadata(article.title, article.description, `/blog/${article.slug}`);

export default function Page() {
  return <LinkShortenerArticle article={article} />;
}
