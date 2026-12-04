import LinkShortener from "@/components/link-shortener";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Rút gọn link miễn phí, tạo liên kết ngắn | QRFree",
  "Rút gọn đường dẫn dài thành link ngắn miễn phí, không cần đăng nhập. Tạo liên kết để chia sẻ hoặc dùng trong mã QR.",
  "/shorten",
);

export default function ShortenPage() {
  return <LinkShortener />;
}
