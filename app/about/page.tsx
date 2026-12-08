
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Giới thiệu QRFree | Tạo, quét QR và rút gọn link",
  "Tìm hiểu QRFree và các công cụ tạo mã QR, quét QR, rút gọn link miễn phí cùng cách xử lý dữ liệu của dịch vụ.",
  "/about",
);

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-6 text-3xl font-bold">
        Giới thiệu
      </h1>

      <div className="space-y-4 text-muted-foreground leading-7">
        <p>
          <strong>QRFree.io.vn</strong> cung cấp công cụ tạo mã QR, quét mã QR
          và rút gọn link miễn phí, giúp người dùng chia sẻ thông tin cho học tập,
          công việc và nhu cầu cá nhân.
        </p>

        <p>
          Bạn có thể tạo QR đơn giản cho URL, văn bản, Wi-Fi, danh bạ vCard và
          địa chỉ ví crypto, hoặc tạo QR website có thống kê lượt mở. Mã có thể
          tùy chỉnh màu, logo, khung và tải xuống dưới dạng PNG hoặc PDF.
        </p>

        <p>
          Bạn có thể quét mã bằng camera, tải ảnh lên, dán ảnh từ clipboard hoặc
          chọn vùng trên màn hình. Công cụ rút gọn link giúp chia sẻ URL ngắn gọn hơn.
        </p>

        <p>
          Chúng tôi hướng đến việc xây dựng một dịch vụ đơn giản, dễ sử dụng,
          bảo mật và hoàn toàn miễn phí cho cộng đồng người dùng Việt Nam.
        </p>
      </div>

      <div className="mt-10 rounded-xl border p-6">
        <h2 className="mb-3 text-xl font-semibold">
          Sứ mệnh của chúng tôi
        </h2>

        <p className="text-muted-foreground leading-7">
          Mang công nghệ mã QR đến gần hơn với mọi người thông qua một nền tảng
          miễn phí, thân thiện và đáng tin cậy.
        </p>
      </div>

      {/* Nút quay về trang chủ */}
      <div className="mt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-medium text-black transition hover:bg-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay về trang chủ
        </Link>
      </div>
    </main>
  );
}

