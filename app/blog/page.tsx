import { createPageMetadata } from "@/lib/seo";
import BlogIndex from "@/components/blog-index";

export const metadata = createPageMetadata(
  "Hướng dẫn về mã QR và cách rút gọn link",
  "Đọc hướng dẫn tạo, quét mã QR, rút gọn link và kiểm tra liên kết an toàn trước khi chia sẻ.",
  "/blog",
);

export default function BlogPage() {
  return <BlogIndex />;
}
