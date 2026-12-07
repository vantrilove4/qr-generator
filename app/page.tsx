import Link from "next/link";
import Image from "next/image";
import VisitorCounter from "@/components/VisitorCounter";
import { createPageMetadata } from "@/lib/seo";
import { ArrowRight, Link2, QrCode, ScanLine, ShieldCheck, WifiOff } from "lucide-react";

export const metadata = createPageMetadata(
  "QRFree - Tạo mã QR miễn phí, quét QR và rút gọn link",
  "Tạo mã QR cho website, Wi-Fi, văn bản và danh thiếp; quét QR bằng camera, ảnh hoặc màn hình; rút gọn link miễn phí với QRFree.",
  "/",
);

const tools = [
  {
    href: "/generate",
    title: "Tạo mã QR miễn phí",
    description: "Tạo QR cho website, Wi-Fi, văn bản, danh thiếp hoặc ví crypto. Đổi màu, thêm logo, tạo khung rồi tải PNG hoặc PDF.",
    action: "Tạo mã QR",
    Icon: QrCode,
    accent: "cyan",
  },
  {
    href: "/scan",
    title: "Quét mã QR trực tuyến",
    description: "Đọc QR bằng camera, ảnh tải lên, ảnh đã sao chép hoặc chọn trực tiếp một vùng trên màn hình.",
    action: "Quét mã QR",
    Icon: ScanLine,
    accent: "blue",
  },
  {
    href: "/shorten",
    title: "Rút gọn link miễn phí",
    description: "Tạo URL ngắn để chia sẻ gọn hơn hoặc đưa vào mã QR. Không cần tài khoản; link không tự hết hạn.",
    action: "Rút gọn link",
    Icon: Link2,
    accent: "violet",
  },
] as const;

const guides = [
  { href: "/blog/qrcode-la-gi", title: "QR Code là gì? Cách hoạt động và cách tạo" },
  { href: "/blog/cach-tao-ma-qr-wifi", title: "Cách tạo mã QR Wi-Fi để chia sẻ mạng" },
  { href: "/blog/rut-gon-link-cho-ma-qr", title: "Có nên rút gọn link trước khi tạo mã QR?" },
];

const faqs = [
  {
    question: "QRFree có miễn phí và cần đăng ký không?",
    answer: "Các công cụ tạo QR, quét QR và rút gọn link hiện có thể dùng miễn phí, không cần tạo tài khoản.",
  },
  {
    question: "Tôi có thể tạo mã QR khi mất mạng không?",
    answer: "Có. Hãy mở công cụ tạo QR khi đang có mạng để lưu công cụ vào thiết bị. Sau đó, bạn có thể tạo và tải mã QR ngoại tuyến. Bộ đếm lượt dùng cần kết nối Internet.",
  },
  {
    question: "QRFree hỗ trợ quét mã QR bằng cách nào?",
    answer: "Bạn có thể dùng camera, tải ảnh QR lên, dán ảnh đã sao chép hoặc chọn vùng chứa mã trên màn hình. Mở trang Quét QR để chọn cách phù hợp.",
  },
  {
    question: "Link rút gọn có đổi được địa chỉ đích hoặc tự hết hạn không?",
    answer: "Hiện link không tự hết hạn, nhưng chưa hỗ trợ sửa địa chỉ đích sau khi tạo. Nếu cần dùng địa chỉ khác, hãy tạo một link rút gọn mới.",
  },
  {
    question: "QRFree lưu dữ liệu tôi nhập như thế nào?",
    answer: "Nội dung dùng để tạo hoặc quét mã QR được xử lý trong trình duyệt. Riêng URL đích của link rút gọn được lưu trên máy chủ để link chuyển hướng hoạt động.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="QRFree - Trang chủ">
            <Image src="/makeqr.png" alt="" width={42} height={42} className="h-10 w-10 rounded-xl object-cover" />
            <span className="text-xl font-extrabold tracking-tight">QR<span className="text-cyan-400">Free</span></span>
          </Link>
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex">
            <Link href="/generate" className="transition hover:text-white">Tạo QR</Link>
            <Link href="/scan" className="transition hover:text-white">Quét QR</Link>
            <Link href="/shorten" className="transition hover:text-white">Rút gọn link</Link>
            <Link href="/blog" className="transition hover:text-white">Cẩm nang QR</Link>
          </nav>
          <Link href="/generate" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 sm:px-5">
            Bắt đầu miễn phí <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-indigo-500/15 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3.5 py-2 text-sm font-semibold text-cyan-200">
              <ShieldCheck size={16} /> Bộ công cụ miễn phí · Không cần đăng ký
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Tạo mã QR, quét mã
              <span className="mt-2 block text-cyan-300">và rút gọn link</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Tạo QR cho website, Wi-Fi, văn bản và danh thiếp; quét mã từ camera, ảnh hoặc màn hình; rút gọn URL để chia sẻ dễ dàng hơn.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/generate" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-300">
                <QrCode size={19} /> Tạo mã QR miễn phí
              </Link>
              <Link href="/shorten" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-white/40 hover:bg-white/10">
                <Link2 size={18} /> Rút gọn link
              </Link>
            </div>
            <p className="mt-5 text-sm text-slate-400">
              Cần đọc mã? <Link href="/scan" className="font-semibold text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white">Mở công cụ quét QR</Link>
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-sm text-slate-300">
              <span>✓ Tạo QR ngay trên thiết bị</span>
              <span>✓ Tùy chỉnh logo và màu sắc</span>
              <span>✓ Có thể tạo QR ngoại tuyến</span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-lg">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-black/20 backdrop-blur sm:p-5">
              <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-xl sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold">Mã QR tĩnh</p>
                    <p className="mt-1 text-sm text-slate-500">Một mã, nhiều cách sử dụng</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">Sẵn sàng quét</span>
                </div>
                <Image src="/qr-demo.png" alt="Ví dụ mã QR được tạo bằng QRFree" width={320} height={320} fetchPriority="high" className="mx-auto mt-4 aspect-square w-full max-w-[320px] rounded-2xl object-contain" />
                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  <div className="rounded-xl bg-cyan-50 px-3 py-2.5 text-center text-xs font-semibold text-cyan-900">URL & website</div>
                  <div className="rounded-xl bg-blue-50 px-3 py-2.5 text-center text-xs font-semibold text-blue-900">Wi-Fi & văn bản</div>
                  <div className="rounded-xl bg-violet-50 px-3 py-2.5 text-center text-xs font-semibold text-violet-900">Danh thiếp</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tools-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-700">Công cụ QRFree</p>
            <h2 id="tools-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Mọi thứ bạn cần cho mã QR và đường dẫn</h2>
            <p className="mt-4 leading-7 text-slate-600">Chọn công cụ phù hợp, thực hiện ngay trên trình duyệt và không cần tạo tài khoản.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tools.map(({ href, title, description, action, Icon, accent }) => {
              const colors = accent === "cyan"
                ? { icon: "bg-cyan-100 text-cyan-800", border: "hover:border-cyan-300", action: "text-cyan-800" }
                : accent === "blue"
                ? { icon: "bg-blue-100 text-blue-800", border: "hover:border-blue-300", action: "text-blue-800" }
                : { icon: "bg-violet-100 text-violet-800", border: "hover:border-violet-300", action: "text-violet-800" };
              return (
                <Link key={href} href={href} className={`group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-7 ${colors.border}`}>
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${colors.icon}`}><Icon size={24} /></span>
                  <h3 className="mt-5 text-xl font-bold tracking-tight">{title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-600">{description}</p>
                  <span className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${colors.action}`}>{action}<ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="create-qr-heading" className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-10">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-800">Bắt đầu trong vài bước</p>
            <h2 id="create-qr-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Cách tạo mã QR miễn phí</h2>
            <p className="mt-4 leading-7 text-slate-600">Chọn loại nội dung, thiết kế mã theo nhu cầu rồi tải xuống và quét thử trước khi chia sẻ.</p>
            <Link href="/generate" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-bold text-white transition hover:bg-slate-800">Mở công cụ tạo QR <ArrowRight size={16} /></Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3">
            <li className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="text-sm font-extrabold text-cyan-700">01</span>
              <h3 className="mt-3 text-lg font-bold">Nhập nội dung</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Dùng URL, Wi-Fi, văn bản, thông tin liên hệ hoặc địa chỉ ví.</p>
            </li>
            <li className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="text-sm font-extrabold text-cyan-700">02</span>
              <h3 className="mt-3 text-lg font-bold">Tùy chỉnh mã</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Chọn màu, thêm logo và khung để mã phù hợp với mục đích sử dụng.</p>
            </li>
            <li className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="text-sm font-extrabold text-cyan-700">03</span>
              <h3 className="mt-3 text-lg font-bold">Tải và quét thử</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Tải PNG hoặc PDF, sau đó quét lại để kiểm tra nội dung trước khi in.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div aria-hidden="true" className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-violet-300/20 blur-3xl" />
          <div className="relative flex items-start gap-4 sm:gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-800 sm:h-14 sm:w-14"><Link2 size={25} /></div>
            <div className="max-w-3xl">
              <p className="text-sm font-bold text-violet-800">Chia sẻ gọn hơn</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Rút gọn link để gửi hoặc đưa vào mã QR</h2>
              <p className="mt-3 leading-7 text-slate-600">Tạo đường dẫn ngắn không cần đăng nhập. URL đích được lưu để chuyển hướng hoạt động; link không tự hết hạn và hiện chưa hỗ trợ đổi đích sau khi tạo.</p>
            </div>
          </div>
          <Link href="/shorten" className="relative mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 font-bold text-white transition hover:bg-violet-800 lg:mt-0">Rút gọn link miễn phí <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="bg-emerald-950 px-5 py-14 text-white sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/20 bg-emerald-200/10 text-emerald-200"><WifiOff size={24} /></div>
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-emerald-200">Hỗ trợ ngoại tuyến</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Tạo và tải mã QR cả khi mất mạng</h2>
              <p className="mt-3 leading-7 text-emerald-50/80">Mở công cụ tạo QR khi còn kết nối để lưu vào thiết bị. Sau đó, bạn có thể tạo và tải mã ngoại tuyến. Tính năng rút gọn link và bộ đếm cần Internet.</p>
            </div>
          </div>
          <Link href="/generate" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-200/30 bg-emerald-200/10 px-5 py-3 font-bold text-emerald-50 transition hover:bg-emerald-200/20">Tạo QR ngoại tuyến <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section aria-labelledby="guides-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-700">Tìm hiểu thêm</p>
              <h2 id="guides-heading" className="mt-2 text-3xl font-extrabold tracking-tight">Cẩm nang tạo và sử dụng mã QR</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-800 hover:text-cyan-950">Xem tất cả bài viết <ArrowRight size={16} /></Link>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {guides.map((guide) => (
              <Link key={guide.href} href={guide.href} className="group rounded-2xl border border-slate-200 p-5 transition hover:border-cyan-300 hover:bg-cyan-50/50">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">Cẩm nang QR</span>
                <h3 className="mt-3 font-bold leading-6 text-slate-900 group-hover:text-cyan-800">{guide.title}</h3>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-800">Đọc bài viết <ArrowRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-800">Câu hỏi thường gặp</p>
            <h2 id="faq-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Dùng QRFree như thế nào?</h2>
          </div>
          <div className="mt-8 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-5 sm:px-7">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none pr-8 font-bold text-slate-900 marker:hidden">{faq.question}<span aria-hidden="true" className="float-right text-cyan-700 transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-3xl leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-5 py-9 text-center text-sm text-slate-400 sm:px-8">
        <Link href="/" className="text-lg font-extrabold text-white">QR<span className="text-cyan-400">Free</span></Link>
        <p className="mt-2">Tạo QR, quét mã và rút gọn link miễn phí</p>
        <nav aria-label="Liên kết bổ sung" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3">
          <Link href="/generate" className="hover:text-white">Tạo QR</Link>
          <Link href="/scan" className="hover:text-white">Quét QR</Link>
          <Link href="/shorten" className="hover:text-white">Rút gọn link</Link>
          <Link href="/blog" className="hover:text-white">Blog</Link>
          <Link href="/about" className="hover:text-white">Giới thiệu</Link>
          <Link href="/contact" className="hover:text-white">Liên hệ</Link>
          <Link href="/privacy" className="hover:text-white">Bảo mật</Link>
          <Link href="/terms" className="hover:text-white">Điều khoản</Link>
        </nav>
        <p className="mt-6 text-xs text-slate-600">© 2026 QRFree.io.vn · Made with ❤️ by TriNguyen</p>
        <VisitorCounter />
      </footer>
    </main>
  );
}
