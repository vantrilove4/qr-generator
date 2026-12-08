
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Điều khoản sử dụng QRFree | Tạo và quét mã QR",
  "Các điều khoản áp dụng khi tạo, quét mã QR và sử dụng dịch vụ rút gọn link trên QRFree.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="mb-4 text-3xl font-bold">
        Điều khoản sử dụng
      </h1>

      <p>
        Khi sử dụng QR Generator, bạn đồng ý không sử dụng dịch vụ vào các mục đích
        bất hợp pháp, gây hại hoặc vi phạm quyền của người khác.
      </p>

      <p className="mt-4">
        Chúng tôi không chịu trách nhiệm đối với nội dung được người dùng tạo ra
        thông qua mã QR.
      </p>

      {/* Nút quay về trang chủ */}
      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex items-center rounded-lg bg-cyan-500 px-5 py-3 font-medium text-black transition hover:bg-cyan-400"
        >
          ← Quay về trang chủ
        </Link>
      </div>
    </main>
  );
}
