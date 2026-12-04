"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import VisitorCounter from "@/components/VisitorCounter";

export default function SiteFooter() {
  const pathname = usePathname() || "/";
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");

  // The two home pages keep their own original footers.
  if (pathname === "/" || pathname === "/en") return null;

  const links = isEnglish
    ? [
        { href: "/en/generate", label: "Create QR" },
        { href: "/en/scan", label: "Scan QR" },
        { href: "/en/shorten", label: "Shorten link" },
        { href: "/en/blog", label: "Blog" },
        { href: "/en/about", label: "About" },
        { href: "/en/contact", label: "Contact" },
        { href: "/en/privacy", label: "Privacy" },
        { href: "/en/terms", label: "Terms" },
      ]
    : [
        { href: "/about", label: "Giới thiệu" },
        { href: "/contact", label: "Liên hệ" },
        { href: "/privacy", label: "Bảo mật" },
        { href: "/terms", label: "Điều khoản" },
        { href: "/blog", label: "Blog" },
        { href: "/shorten", label: "Rút gọn link" },
      ];

  return (
    <footer className={isEnglish ? "border-t border-slate-800 px-5 py-8 text-center text-sm text-slate-500" : "bg-slate-950 px-5 py-9 text-center text-sm text-slate-400 sm:px-8"}>
      {isEnglish ? (
        <>
          <Link href="/en" className="text-lg font-extrabold text-white">QR<span className="text-cyan-400">Free</span></Link>
          <p className="mt-2">Create QR Codes, scan them, and shorten links for free</p>
        </>
      ) : (
        <p>© 2026 QRFree.io.vn · Tạo và quét mã QR miễn phí</p>
      )}
      <nav aria-label={isEnglish ? "Additional links" : "Liên kết bổ sung"} className={isEnglish ? "mt-4 flex flex-wrap justify-center gap-5" : "mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2"}>
        {links.map((link) => <Link key={link.href} href={link.href} className="transition hover:text-slate-300">{link.label}</Link>)}
      </nav>
      {isEnglish ? (
        <p className="mt-6 text-xs text-slate-600">© 2026 QRFree.io.vn · Made with ❤️ by TriNguyen</p>
      ) : <>
        <p className="mt-5 text-xs text-slate-600">Made with ❤️ by TriNguyen</p>
        <VisitorCounter />
      </>}
    </footer>
  );
}
