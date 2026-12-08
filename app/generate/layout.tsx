import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Tạo mã QR miễn phí: đơn giản hoặc có thống kê | QRFree",
  "Tạo QR đơn giản cho website, Wi-Fi, văn bản, danh bạ hoặc ví crypto; hoặc tạo QR website có thống kê lượt mở. Tùy chỉnh màu, logo, khung rồi tải PNG hoặc PDF.",
  "/generate",
);

export default function GenerateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
