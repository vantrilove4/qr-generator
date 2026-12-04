import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogPostFaq, BlogPostSeo } from "@/components/blog-post";
import type { LinkArticle } from "@/lib/link-shortener-articles";

export default function LinkShortenerArticle({ article }: { article: LinkArticle }) {
  const path = `/blog/${article.slug}`;
  const metadata = { title: article.title, description: article.description };

  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <div className="relative z-10 mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <BlogPostSeo metadata={metadata} path={path} currentTitle={article.title} />

        <header className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-white/[0.04] to-transparent p-6 sm:p-10">
          <span className="rounded-full bg-cyan-500/10 px-4 py-1.5 text-sm font-semibold text-cyan-300">{article.category}</span>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-5 text-sm text-slate-400">QRFree · {article.readTime}</p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{article.intro}</p>
        </header>

        <nav aria-label="Mục lục bài viết" className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
          <h2 className="font-bold">Trong bài viết</h2>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {article.sections.map((section, index) => (
              <li key={section.heading}>
                <a href={`#section-${index + 1}`} className="text-sm leading-6 text-cyan-200 underline decoration-cyan-200/30 underline-offset-4 hover:text-white">{section.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mx-auto mt-10 max-w-3xl space-y-10">
          {article.sections.map((section, index) => (
            <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-8 border-b border-white/10 pb-8">
              <h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">{section.heading}</h2>
              <div className="space-y-4">
                {section.body.map((paragraph) => <p key={paragraph} className="leading-8 text-slate-300">{paragraph}</p>)}
              </div>
              {section.bullets && <ul className="mt-5 list-disc space-y-2 pl-6 leading-7 text-slate-300">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </article>

        <div className="mx-auto max-w-3xl">
          <BlogPostFaq items={article.faq} />
          <section className="mt-12 rounded-3xl border border-violet-400/20 bg-violet-400/10 p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Thử rút gọn link của bạn</h2>
            <p className="mt-3 leading-7 text-slate-300">Tạo link ngắn miễn phí, mở thử để kiểm tra URL đích rồi dùng để chia sẻ hoặc đưa vào mã QR.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/shorten" className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 font-bold text-white transition hover:bg-violet-400">Rút gọn link <ArrowRight size={16} /></Link>
              <Link href="/generate" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 font-bold text-white transition hover:bg-white/5">Tạo mã QR <ArrowRight size={16} /></Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
