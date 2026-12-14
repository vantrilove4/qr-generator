"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Check, Copy, Link2, QrCode, Scissors } from "lucide-react";
import { getToolUsageCount } from "@/lib/tool-usage-counters";

export default function LinkShortener() {
  const pathname = usePathname();
  const isEnglish = pathname.startsWith("/en/");
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [shortLinksCreated, setShortLinksCreated] = useState<number | null>(null);

  useEffect(() => {
    setNotFound(new URLSearchParams(window.location.search).get("notFound") === "1");
  }, []);

  useEffect(() => {
    let cancelled = false;
    void getToolUsageCount("short_links_created").then((count) => {
      if (!cancelled && count !== null) setShortLinksCreated(count);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const copy = isEnglish
    ? {
        badge: "Free link shortener",
        title: "Turn a long link into a short one",
        intro: "Create a short, shareable link in seconds. No account or sign-in required.",
        input: "Long URL",
        placeholder: "https://example.com/a/long/link",
        submit: "Shorten link",
        working: "Creating link…",
        output: "Your short link",
        linksCreated: "short links created",
        copy: "Copy link",
        copied: "Copied",
        invalid: "Enter a complete link starting with https:// or http://.",
        failure: "We couldn't create the link. Please try again in a moment.",
        missing: "This short link could not be found. It may have been removed.",
        privacy: "No account is needed. Anyone with the short link can open its destination.",
        stored: "Links are stored in QRFree's database and do not expire automatically.",
        qrTitle: "Use it in a QR Code",
        qrText: "Add the short link to a QR Code and share it in print or online.",
        qrAction: "Create a QR Code",
        guidePrompt: "Want to learn how short links work?",
        guideAction: "Read the guide",
        secure: "Only http:// and https:// links are supported.",
      }
    : {
        badge: "Công cụ rút gọn link miễn phí",
        title: "Biến link dài thành liên kết ngắn",
        intro: "Tạo liên kết gọn để chia sẻ chỉ trong vài giây. Không cần tài khoản hay đăng nhập.",
        input: "Đường dẫn cần rút gọn",
        placeholder: "https://example.com/duong-dan-that-dai",
        submit: "Rút gọn link",
        working: "Đang tạo liên kết…",
        output: "Link rút gọn của bạn",
        linksCreated: "link rút gọn đã tạo",
        copy: "Sao chép link",
        copied: "Đã sao chép",
        invalid: "Hãy nhập đường dẫn đầy đủ bắt đầu bằng https:// hoặc http://.",
        failure: "Chưa tạo được link. Vui lòng thử lại sau ít phút.",
        missing: "Không tìm thấy link này. Có thể liên kết đã bị xóa.",
        privacy: "Không cần tài khoản. Bất kỳ ai có link rút gọn đều có thể mở đường dẫn đích.",
        stored: "Liên kết được lưu trong cơ sở dữ liệu QRFree và không tự hết hạn.",
        qrTitle: "Dùng link trong mã QR",
        qrText: "Thêm link rút gọn vào mã QR để chia sẻ trên bản in hoặc trực tuyến.",
        qrAction: "Tạo mã QR",
        guidePrompt: "Muốn hiểu link rút gọn hoạt động thế nào?",
        guideAction: "Đọc hướng dẫn",
        secure: "Chỉ hỗ trợ đường dẫn http:// và https://.",
      };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setShortUrl("");
    setCopied(false);

    let parsed: URL;
    try {
      parsed = new URL(url.trim());
    } catch {
      setError(copy.invalid);
      return;
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      setError(copy.invalid);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/short-links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: parsed.href }),
      });
      const result: { path?: string } = await response.json();
      if (!response.ok || !result.path) throw new Error("create_failed");
      setShortUrl(`${window.location.origin}${result.path}`);
      const count = await getToolUsageCount("short_links_created");
      if (count !== null) setShortLinksCreated(count);
    } catch {
      setError(copy.failure);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyLink() {
    if (!shortUrl) return;
    try {
      await navigator.clipboard.writeText(shortUrl);
    } catch {
      const field = document.createElement("textarea");
      field.value = shortUrl;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#e0f2fe,_#f8fafc_55%)] px-4 py-10 text-slate-900 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="mx-auto mt-10 max-w-2xl text-center sm:mt-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-sm font-semibold text-cyan-800 shadow-sm">
            <Scissors size={16} /> {copy.badge}
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl">{copy.title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">{copy.intro}</p>
        </header>

        <section className="mt-9 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <label htmlFor="long-url" className="block text-sm font-semibold text-slate-800">{copy.input}</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="long-url"
                type="url"
                inputMode="url"
                autoComplete="url"
                maxLength={2048}
                required
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder={copy.placeholder}
                aria-describedby="url-help"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-base outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
              />
              <button type="submit" disabled={isSubmitting} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-cyan-600 px-5 py-3.5 font-bold text-white shadow-sm transition hover:bg-cyan-700 disabled:cursor-wait disabled:opacity-60">
                <Link2 size={18} /> {isSubmitting ? copy.working : copy.submit}
              </button>
            </div>
            <p id="url-help" className="text-xs leading-5 text-slate-500">{copy.secure}</p>
          </form>

          <p className="mt-4 text-center text-sm text-slate-500">
            {shortLinksCreated === null ? "—" : shortLinksCreated.toLocaleString(isEnglish ? "en-US" : "vi-VN")} {copy.linksCreated}
          </p>

          {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
          {notFound && <p role="status" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">{copy.missing}</p>}

          {shortUrl && (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
              <label htmlFor="short-url" className="block text-sm font-semibold text-emerald-900">{copy.output}</label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <input id="short-url" readOnly value={shortUrl} onFocus={(event) => event.currentTarget.select()} className="min-w-0 flex-1 rounded-xl border border-emerald-200 bg-white px-4 py-3 font-semibold text-emerald-800 outline-none" />
                <button type="button" onClick={copyLink} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800">
                  {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? copy.copied : copy.copy}
                </button>
              </div>
            </div>
          )}
        </section>

        <div className="mt-5 grid gap-3 text-sm leading-6 text-slate-600 sm:grid-cols-2">
          <p className="rounded-2xl border border-slate-200 bg-white/80 p-4">{copy.privacy}</p>
          <p className="rounded-2xl border border-slate-200 bg-white/80 p-4">{copy.stored}</p>
        </div>

        <section className="mt-8 flex flex-col gap-4 rounded-3xl border border-indigo-200 bg-indigo-50/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-indigo-100 p-2.5 text-indigo-700"><QrCode size={22} /></div>
            <div>
              <h2 className="font-bold text-slate-900">{copy.qrTitle}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">{copy.qrText}</p>
            </div>
          </div>
          <Link href={isEnglish ? "/en/generate" : "/generate"} className="inline-flex shrink-0 items-center justify-center rounded-xl bg-indigo-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-800">{copy.qrAction}</Link>
        </section>
        <p className="mt-5 text-center text-sm text-slate-500">{copy.guidePrompt} <Link href={isEnglish ? "/en/blog/rut-gon-link-la-gi" : "/blog/rut-gon-link-la-gi"} className="font-semibold text-cyan-800 underline underline-offset-2 hover:text-cyan-950">{copy.guideAction}</Link></p>
      </div>
    </main>
  );
}
