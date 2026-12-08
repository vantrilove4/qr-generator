
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Chính sách bảo mật QRFree | Dữ liệu QR và link",
  "Tìm hiểu dữ liệu được xử lý trên trình duyệt hoặc lưu khi dùng QR có thống kê lượt mở và công cụ rút gọn link của QRFree.",
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-bold text-center">
        🛡️ Chính Sách Bảo Mật / Privacy Policy
      </h1>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          1. Giới thiệu / Introduction
        </h2>

        <p>
          <strong>VI:</strong> Trang web <b>QRFree.io.vn</b> cam kết bảo vệ
          quyền riêng tư của người dùng.
        </p>

        <p>
          <strong>EN:</strong> <b>QRFree.io.vn</b> is committed to protecting
          the privacy of our users.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          2. Chúng tôi thu thập gì? / What information we collect?
        </h2>

        <p>
          <strong>VI:</strong> Chúng tôi thu thập dữ liệu phi cá nhân phục vụ
          thống kê và cải thiện dịch vụ.
        </p>

        <p>
          <strong>EN:</strong> We collect non-personal data for analytics and
          service improvement.
        </p>

        <ul className="ml-6 list-disc">
          <li>Loại mã QR được tạo / QR types generated</li>
          <li>Trình duyệt & thiết bị / Browser & device info</li>
          <li>Số lượt tạo QR / QR generation count</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          3. Lưu trữ dữ liệu / Data Storage
        </h2>

        <p>
          <strong>VI:</strong> QR đơn giản được tạo trên thiết bị và lịch sử được
          lưu cục bộ; nội dung QR đơn giản không được gửi lên máy chủ.
        </p>

        <p>
          <strong>EN:</strong> Simple QR Codes are generated on your device and
          their history is stored locally. Their content is not sent to our server.
        </p>

        <p>
          <strong>VI:</strong> QR có thống kê lưu URL đích, số lượt mở và thời
          điểm mở gần nhất để chuyển hướng và hiển thị thống kê.
        </p>

        <p>
          <strong>EN:</strong> A tracked QR Code stores its destination URL, open
          count, and most recent open time to handle redirects and show statistics.
        </p>

        <p>
          <strong>VI:</strong> Nếu bạn dùng công cụ rút gọn link, URL đích sẽ
          được lưu trong cơ sở dữ liệu để liên kết tiếp tục hoạt động; hệ thống
          cũng ghi nhận số lượt mở. Link không tự hết hạn.
        </p>

        <p>
          <strong>EN:</strong> If you use the link shortener, the destination
          URL is stored in our database so the link keeps working. We also
          record its click count. Short links do not expire automatically.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          4. Bảo mật / Security
        </h2>

        <p>
          <strong>VI:</strong> Website sử dụng HTTPS và các biện pháp bảo mật
          tiêu chuẩn.
        </p>

        <p>
          <strong>EN:</strong> We use HTTPS and standard security measures.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          5. Liên hệ / Contact
        </h2>

        <p>
          Email:{" "}
          <a
            href="mailto:nvantri93@gmail.com"
            className="font-medium text-cyan-600 hover:underline dark:text-cyan-400"
          >
            nvantri93@gmail.com
          </a>
        </p>
      </section>

      {/* Nút quay về trang chủ */}
      <div className="pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-medium text-black transition hover:bg-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay về trang chủ
        </Link>
      </div>
    </div>
  );
}

