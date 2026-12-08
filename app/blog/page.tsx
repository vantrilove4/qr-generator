import { createPageMetadata } from "@/lib/seo";
import BlogIndex from "@/components/blog-index";

export const metadata = createPageMetadata(
  "Cẩm nang mã QR và rút gọn link | QRFree",
  "Hướng dẫn tạo và quét mã QR, dùng Wi-Fi QR, chia sẻ thanh toán, bảo mật liên kết và rút gọn URL trước khi chia sẻ.",
  "/blog",
);

export default function BlogPage() {
  return <BlogIndex />;
}
