import LinkShortener from "@/components/link-shortener";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Rút gọn link miễn phí không cần đăng nhập | QRFree",
  "Rút gọn URL dài thành liên kết dễ chia sẻ hoặc đưa vào mã QR. Tạo link miễn phí, không cần tài khoản; kiểm tra đường dẫn đích trước khi gửi.",
  "/shorten",
);

export default function ShortenPage() {
  return <LinkShortener />;
}
