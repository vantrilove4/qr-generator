"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

const toolPaths = ["/generate", "/scan", "/shorten"] as const;

export default function ToolNavigation() {
  const pathname = usePathname() || "/";
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const localPath = pathname.replace(/^\/en(?=\/|$)/, "") || "/";

  const isHome = localPath === "/";
  const showNavigationBrand = !isHome && localPath !== "/generate";
  if (!isHome && !toolPaths.includes(localPath as (typeof toolPaths)[number])) return null;

  const links = isHome
    ? isEnglish
      ? [
          { href: "/en", label: "Home", active: true },
          { href: "/en/generate", label: "Create QR", active: false },
          { href: "/en/scan", label: "Scan QR", active: false },
          { href: "/en/shorten", label: "Shorten link", active: false },
          { href: "/en/blog", label: "QR guides", active: false },
        ]
      : [
          { href: "/", label: "Trang chủ", active: true },
          { href: "/generate", label: "Tạo QR", active: false },
          { href: "/scan", label: "Quét QR", active: false },
          { href: "/shorten", label: "Rút gọn link", active: false },
          { href: "/blog", label: "Cẩm nang QR", active: false },
        ]
    : isEnglish
    ? [
        { href: "/en", label: "Home", active: localPath === "/" },
        { href: "/en/generate", label: "Create QR", active: localPath === "/generate" },
        { href: "/en/scan", label: "Scan QR", active: localPath === "/scan" },
        { href: "/en/shorten", label: "Shorten link", active: localPath === "/shorten" },
      ]
    : [
        { href: "/", label: "Trang chủ", active: localPath === "/" },
        { href: "/generate", label: "Tạo mã QR", active: localPath === "/generate" },
        { href: "/scan", label: "Quét mã QR", active: localPath === "/scan" },
        { href: "/shorten", label: "Tạo Link rút gọn", active: localPath === "/shorten" },
      ];

  const linkClass = (active: boolean) =>
    `inline-flex min-h-9 items-center justify-center rounded-full px-3 py-2 text-xs font-semibold transition sm:text-sm ${
      active
        ? "bg-slate-900 text-white shadow-sm"
        : "text-slate-700 hover:bg-slate-100 hover:text-cyan-800"
    }`;

  return (
    <nav
      aria-label={isEnglish ? "Main navigation" : "Điều hướng chính"}
      className="flex min-w-0 flex-1 items-center gap-2"
    >
      {showNavigationBrand && (
        <Link
          href={isEnglish ? "/en" : "/"}
          aria-label={isEnglish ? "QRFree home" : "QRFree trang chủ"}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl px-1 py-1 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600"
        >
          <Image src="/makeqr.png" alt="" width={36} height={36} className="h-9 w-9 rounded-xl object-cover" />
          <span className="text-base font-bold tracking-tight text-slate-900">QRFree</span>
        </Link>
      )}

      <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 md:flex lg:gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.active ? "page" : undefined}
            className={linkClass(link.active)}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <details className="group relative ml-auto w-fit md:hidden">
        <summary className="inline-flex min-h-9 cursor-pointer list-none items-center gap-2 rounded-full border border-slate-300/70 bg-white/95 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 [&::-webkit-details-marker]:hidden">
          <Menu aria-hidden="true" size={16} />
          {isEnglish ? "Menu" : "Menu"}
        </summary>
        <div className="absolute right-0 top-full z-50 mt-2 grid w-52 gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.active ? "page" : undefined}
              className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                link.active
                  ? "bg-slate-900 text-white"
                  : "text-slate-700 hover:bg-slate-100 hover:text-cyan-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </details>
    </nav>
  );
}
