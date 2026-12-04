export type LinkArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  intro: string;
  sections: { heading: string; body: string[]; bullets?: string[] }[];
  faq: { question: string; answer: string }[];
};

export const linkShortenerArticles: LinkArticle[] = [
  {
    slug: "rut-gon-link-la-gi",
    title: "Rút gọn link là gì? Cách hoạt động và khi nào nên dùng",
    description: "Tìm hiểu link rút gọn hoạt động qua chuyển hướng URL ra sao, lợi ích, giới hạn và cách chọn dịch vụ phù hợp.",
    category: "Rút gọn link",
    readTime: "6 phút đọc",
    intro: "Link rút gọn là một địa chỉ ngắn trỏ tới một URL khác. Khi người nhận mở link, dịch vụ sẽ tra đích đã lưu rồi chuyển trình duyệt đến trang ban đầu. Cách này giúp chia sẻ địa chỉ gọn hơn, nhưng cũng tạo thêm một bước phụ thuộc vào dịch vụ chuyển hướng.",
    sections: [
      {
        heading: "Link rút gọn khác gì URL gốc?",
        body: [
          "URL gốc có thể gồm tên miền, đường dẫn và nhiều tham số theo dõi. Khi đường dẫn được rút gọn, dịch vụ tạo một mã nhận diện ngắn và lưu mối liên hệ giữa mã đó với URL đích. Người dùng chia sẻ địa chỉ ngắn; máy chủ đọc mã rồi gửi phản hồi chuyển hướng.",
          "Link ngắn không làm trang đích nhỏ hơn hoặc nhanh hơn. Nó chỉ thay đổi địa chỉ người dùng gửi đi. Người nhận vẫn đến URL gốc và vẫn chịu các yêu cầu đăng nhập, quyền truy cập hoặc trạng thái hoạt động của trang đó.",
        ],
      },
      {
        heading: "Một lần mở link diễn ra như thế nào?",
        body: [
          "Thông thường, quá trình gồm ba bước: người tạo gửi URL để dịch vụ lưu lại; dịch vụ cấp một đường dẫn có mã riêng; khi có người mở đường dẫn, dịch vụ tra mã và trả về lệnh chuyển đến trang đích. Nếu dịch vụ hoặc dữ liệu ánh xạ không còn hoạt động, link ngắn có thể không mở được dù URL gốc vẫn tồn tại.",
          "Một số dịch vụ dùng chuyển hướng tạm thời, một số dùng chuyển hướng lâu dài. Loại phản hồi có thể ảnh hưởng đến cache và cách công cụ tìm kiếm xử lý URL, vì vậy không nên mặc định mọi link rút gọn đều có cùng hành vi.",
        ],
      },
      {
        heading: "Khi nào nên rút gọn link?",
        body: [
          "Link ngắn hữu ích trong tin nhắn, bài đăng có giới hạn ký tự, tài liệu in, slide và mã QR. Địa chỉ gọn cũng dễ đọc thành tiếng và ít chiếm chỗ trong bố cục. Với chiến dịch tiếp thị, bạn có thể giữ các tham số UTM trong URL đích rồi thử link sau khi tạo để chắc rằng thông tin chiến dịch vẫn còn.",
          "Nếu đang dùng URL trong mã QR, một đích ngắn hơn đôi khi giúp mã chứa ít dữ liệu hơn. Tuy vậy, kích thước in, độ tương phản, vùng trắng xung quanh và chất lượng ảnh vẫn quyết định khả năng quét; link ngắn không thay thế việc thử mã trên điện thoại.",
        ],
      },
      {
        heading: "Những giới hạn cần cân nhắc",
        body: [
          "Người nhận khó biết trước trang đích chỉ bằng cách nhìn link ngắn. Họ phải tin tưởng tên miền của dịch vụ và người gửi. Ngoài ra, nếu dịch vụ ngừng hoạt động hoặc xóa dữ liệu, các link đã in trên bao bì hay tài liệu có thể mất tác dụng.",
          "QRFree hiện tạo link ngắn không cần tài khoản và không tự đặt ngày hết hạn. Công cụ chưa hỗ trợ đổi URL đích sau khi tạo, bí danh tùy chỉnh hoặc trang quản lý các link đã tạo. Vì vậy, hãy lưu lại link gốc và link ngắn ở nơi riêng nếu cần dùng lâu dài.",
        ],
      },
    ],
    faq: [
      { question: "Rút gọn link có làm thay đổi nội dung trang không?", answer: "Không. Link ngắn chỉ chuyển người mở đến URL đích; nội dung và quyền truy cập vẫn do trang đích quyết định." },
      { question: "Link rút gọn có giúp SEO tăng hạng không?", answer: "Bản thân việc rút gọn link không đảm bảo tăng thứ hạng. Hãy dùng URL chuẩn, nội dung hữu ích và liên kết nội bộ phù hợp; link rút gọn chủ yếu phục vụ chia sẻ và chuyển hướng." },
      { question: "Tôi có thể đổi đích link QRFree sau khi tạo không?", answer: "Hiện công cụ chưa hỗ trợ sửa URL đích. Nếu nhập nhầm hoặc muốn dùng trang khác, hãy tạo link rút gọn mới." },
    ],
  },
  {
    slug: "cach-rut-gon-link",
    title: "Cách rút gọn link miễn phí và kiểm tra trước khi chia sẻ",
    description: "Hướng dẫn rút gọn URL, giữ tham số cần thiết, thử chuyển hướng và dùng link ngắn trong bài đăng hoặc mã QR.",
    category: "Hướng dẫn",
    readTime: "5 phút đọc",
    intro: "Rút gọn URL chỉ mất vài bước, nhưng kiểm tra đường dẫn đích trước khi chia sẻ sẽ tránh gửi nhầm trang hoặc làm mất tham số chiến dịch. Hướng dẫn dưới đây áp dụng cho link website, trang sản phẩm, tài liệu công khai và đường dẫn sự kiện.",
    sections: [
      {
        heading: "Bước 1: Chuẩn bị URL đích",
        body: [
          "Mở thử trang bạn muốn chia sẻ và sao chép đúng địa chỉ trên thanh trình duyệt. Nếu URL có tham số UTM hoặc mã nhận diện chiến dịch, giữ nguyên các tham số cần thiết. Đừng rút gọn một trang yêu cầu quyền quản trị rồi kỳ vọng người nhận sẽ xem được; hãy kiểm tra bằng cửa sổ riêng tư hoặc thiết bị chưa đăng nhập.",
          "Chỉ dùng URL đầy đủ bắt đầu bằng http:// hoặc https://. Trước khi gửi, kiểm tra tên miền, đường dẫn và nội dung trang để chắc chắn đó là đích bạn muốn mọi người mở.",
        ],
      },
      {
        heading: "Bước 2: Tạo và sao chép link ngắn",
        body: [
          "Mở công cụ rút gọn link QRFree, dán URL vào ô nhập rồi chọn Rút gọn link. Khi đường dẫn mới xuất hiện, dùng nút sao chép để lưu vào clipboard. Không cần đăng nhập để tạo link.",
          "Bạn có thể bắt đầu tại trang rút gọn link miễn phí. Trong môi trường local, link sẽ mang tên máy chủ local và chỉ mở được trên máy đang chạy dự án; để chia sẻ công khai, hãy tạo link từ phiên bản website đã deploy.",
        ],
      },
      {
        heading: "Bước 3: Mở thử trước khi phát hành",
        body: [
          "Dán link ngắn vào thanh địa chỉ hoặc gửi cho một thiết bị khác để kiểm tra. Xác nhận rằng trình duyệt đến đúng trang, trang tải được và không yêu cầu quyền truy cập ngoài dự kiến. Nếu URL gốc có tham số theo dõi, hãy kiểm tra chúng vẫn có mặt ở địa chỉ cuối cùng.",
          "Nếu trang đích sai, công cụ hiện không cho sửa URL đã lưu. Tạo link mới với địa chỉ chính xác, kiểm tra lại rồi thay link cũ trong bài đăng, tài liệu hoặc thiết kế QR của bạn.",
        ],
      },
      {
        heading: "Dùng link ngắn trong mã QR",
        body: [
          "Sau khi kiểm tra link, bạn có thể dán nó vào công cụ tạo QR, tải ảnh mã về rồi quét thử trên một điện thoại khác. Nếu mã được in, hãy in mẫu ở kích thước dự kiến và thử quét trong điều kiện ánh sáng thực tế.",
          "Lưu riêng URL gốc cùng link ngắn để sau này biết mã đang trỏ đến đâu. QRFree không có danh sách quản lý link cá nhân hoặc công cụ đổi đích, nên đừng chỉ dựa vào lịch sử clipboard.",
        ],
      },
    ],
    faq: [
      { question: "Có cần cài ứng dụng để rút gọn link không?", answer: "Không. Bạn có thể dùng công cụ trên trình duyệt; cần kết nối Internet để lưu link và chuyển hướng." },
      { question: "Link ngắn có giữ được UTM không?", answer: "Có nếu URL đích bạn nhập đã chứa UTM. Sau khi tạo, mở link ngắn và kiểm tra URL cuối cùng trước khi chia sẻ." },
      { question: "Tôi nhập sai URL thì sửa link hiện có được không?", answer: "Hiện chưa có chức năng sửa đích. Hãy tạo link khác với URL đúng và thay bản cũ ở các nơi bạn đã chia sẻ." },
    ],
  },
  {
    slug: "rut-gon-link-cho-ma-qr",
    title: "Có nên rút gọn link trước khi tạo mã QR?",
    description: "Tìm hiểu khi nào dùng URL ngắn trong QR, ảnh hưởng đến mật độ mã và cách kiểm tra để mã vẫn quét tốt.",
    category: "QR và link ngắn",
    readTime: "6 phút đọc",
    intro: "Nếu URL đích dài, bạn có thể cân nhắc rút gọn trước khi tạo mã QR. Cách này làm nội dung được mã hóa ngắn hơn trong một số trường hợp, nhưng không biến QR tĩnh thành QR có thể sửa đích. Hãy hiểu rõ điểm khác nhau trước khi in mã lên vật liệu cần dùng lâu dài.",
    sections: [
      {
        heading: "URL trong QR ảnh hưởng đến mã ra sao?",
        body: [
          "QR Code lưu nội dung thành các ô vuông. URL càng dài thường cần nhiều dữ liệu hơn; tùy nội dung và chế độ mã hóa, bộ tạo có thể phải dùng phiên bản QR lớn hơn hoặc bố trí dày hơn. Mã dày đặc có thể khó quét hơn khi in nhỏ, nhưng độ tương phản, vùng trắng, bề mặt in và chất lượng camera cũng rất quan trọng.",
          "Rút gọn URL có thể giảm lượng dữ liệu trong mã, song không đảm bảo lần quét nào cũng nhanh hơn. Luôn thử file cuối và bản in mẫu trên thiết bị thật.",
        ],
      },
      {
        heading: "Link ngắn không đồng nghĩa QR động",
        body: [
          "QR tĩnh chứa URL ngắn. Khi quét, điện thoại mở URL đó, rồi dịch vụ link ngắn chuyển tiếp đến trang gốc. Hình QR không thay đổi; việc chuyển tiếp phụ thuộc vào dịch vụ còn lưu ánh xạ giữa mã và URL đích.",
          "Một số nền tảng cho phép chủ link đổi đích sau khi in, nhưng đó là tính năng riêng của nền tảng. QRFree hiện chưa hỗ trợ sửa URL đích của link đã tạo. Vì vậy, không nên chọn link ngắn QRFree với giả định rằng bạn có thể cập nhật đích về sau.",
        ],
      },
      {
        heading: "Quy trình tạo QR bằng link rút gọn",
        body: [
          "Trước tiên, chuẩn bị URL công khai và kiểm tra quyền xem. Rút gọn link, mở thử link ngắn để xác nhận đúng đích. Tiếp theo, dán link ngắn vào công cụ tạo QR, xuất PNG hoặc PDF và quét thử từ một thiết bị khác.",
          "Nếu in lên menu, tờ rơi hoặc bao bì, đặt lời hướng dẫn ngắn bên cạnh QR và bảo đảm kích thước đủ lớn. Giữ bản ghi gồm URL gốc, link ngắn, vị trí sử dụng và ngày kiểm tra để dễ xử lý khi cần cập nhật ấn phẩm.",
        ],
      },
      {
        heading: "Khi nào nên dùng URL gốc thay vì link ngắn?",
        body: [
          "Dùng URL gốc khi địa chỉ đã ngắn, tên miền có độ tin cậy cao hoặc người quét cần nhìn thấy tên miền trước khi mở. Dùng link ngắn khi URL dài, khó đọc hoặc khi thiết kế QR cần giảm dữ liệu được mã hóa.",
          "Với QR trên tài liệu dài hạn, cân nhắc rằng link ngắn phụ thuộc vào dịch vụ chuyển hướng. QRFree không tự hết hạn link, nhưng hiện không có giao diện đổi đích hoặc quản lý link; hãy giữ URL gốc và kiểm tra dịch vụ định kỳ.",
        ],
      },
    ],
    faq: [
      { question: "Rút gọn link có luôn làm QR dễ quét hơn không?", answer: "Không đảm bảo. URL ngắn giảm dữ liệu trong một số trường hợp, nhưng kích thước, độ tương phản, vùng trắng và chất lượng in vẫn rất quan trọng." },
      { question: "QR tạo từ link QRFree có đổi được trang đích sau khi in không?", answer: "Hiện không. QR sẽ chứa link ngắn đã tạo, nhưng công cụ chưa cho sửa đích của link đó." },
      { question: "Có thể dùng URL gốc trong QR không?", answer: "Có. Nếu URL đã gọn hoặc bạn muốn người quét nhìn thấy trực tiếp tên miền đích, có thể đưa URL gốc vào QR." },
    ],
  },
  {
    slug: "link-rut-gon-co-an-toan-khong",
    title: "Link rút gọn có an toàn không? Cách kiểm tra trước khi nhấp",
    description: "Biết link rút gọn che giấu điều gì, nhận diện dấu hiệu đáng ngờ và giảm rủi ro khi mở link hoặc quét QR.",
    category: "Bảo mật link",
    readTime: "7 phút đọc",
    intro: "Link rút gọn không tự an toàn hay nguy hiểm. Nó là một bước chuyển hướng, nên người xem thường khó biết trang cuối trước khi mở. Hãy kiểm tra nguồn gửi, tên miền hiển thị và nội dung trang đích trước khi đăng nhập hoặc cung cấp dữ liệu cá nhân.",
    sections: [
      {
        heading: "Vì sao link ngắn cần được kiểm tra?",
        body: [
          "Địa chỉ ngắn thường không thể hiện rõ tên miền và đường dẫn cuối. Kẻ xấu có thể tận dụng điều đó để dẫn đến trang giả mạo, tải tệp không mong muốn hoặc yêu cầu người dùng nhập thông tin. QR Code cũng có rủi ro tương tự vì điện thoại có thể mở trình duyệt ngay sau khi quét.",
          "Một link rút gọn hợp lệ chỉ chứng minh dịch vụ đã tạo đường dẫn chuyển hướng; nó không chứng minh trang đích an toàn, chính chủ hay còn hoạt động.",
        ],
      },
      {
        heading: "Các bước kiểm tra link trước khi mở",
        body: [
          "Đầu tiên, xác nhận bạn đang chờ link đó và người gửi là nguồn đáng tin cậy. Nhìn kỹ tên miền rút gọn, nhất là ký tự dễ nhầm hoặc tên miền lạ. Nếu nội dung tin nhắn gây áp lực như “xác minh ngay” hay “tài khoản sắp khóa”, hãy tự mở ứng dụng hoặc website chính thức thay vì bấm link.",
          "Sau khi mở, kiểm tra tên miền trên thanh địa chỉ trước khi đăng nhập, thanh toán hoặc tải tệp. Dùng HTTPS không đủ để xác nhận một trang là chính chủ; nhiều website giả mạo cũng có thể dùng chứng chỉ HTTPS.",
        ],
        bullets: [
          "Không nhập mật khẩu, mã OTP hoặc thông tin ngân hàng chỉ vì một QR yêu cầu.",
          "Không mở tệp không mong đợi từ trang chuyển hướng.",
          "Khi không chắc, liên hệ người gửi qua kênh khác để xác nhận.",
        ],
      },
      {
        heading: "Nếu bạn là người tạo link",
        body: [
          "Dùng link rút gọn cho nội dung minh bạch và có quyền chia sẻ. Trước khi phát hành, mở thử trên thiết bị khác, kiểm tra tên miền đích và giữ lại URL gốc. Với mã QR đặt nơi công cộng, kiểm tra định kỳ để bảo đảm nhãn dán không bị thay bằng mã khác.",
          "QRFree chuyển link đến URL bạn nhập, nhưng không xác minh danh tính chủ website hoặc đánh giá nội dung trang đích. URL gốc được lưu trên máy chủ để link hoạt động; bất kỳ ai có link ngắn đều có thể mở đích đó.",
        ],
      },
      {
        heading: "Khi nào nên bỏ qua một link?",
        body: [
          "Bỏ qua nếu link đến từ người lạ, tên miền không liên quan, lời nhắn thúc ép hoặc trang yêu cầu bí mật không cần thiết. Nếu bạn đã nhập mật khẩu trên trang đáng ngờ, hãy tự truy cập dịch vụ chính thức để đổi mật khẩu và làm theo hướng dẫn bảo mật của dịch vụ đó.",
        ],
      },
    ],
    faq: [
      { question: "Có thể biết chính xác URL đích chỉ bằng cách nhìn link ngắn không?", answer: "Thường là không. Hãy chỉ mở link từ nguồn tin cậy, kiểm tra tên miền sau khi chuyển hướng và không nhập thông tin nhạy cảm khi còn nghi ngờ." },
      { question: "QRFree có quét virus hoặc xác minh website đích không?", answer: "Không. Công cụ rút gọn chỉ chuyển hướng đến URL người tạo nhập; nó không chứng nhận website đó an toàn." },
      { question: "Quét QR có an toàn hơn bấm link không?", answer: "Không nhất thiết. QR có thể chứa URL độc hại như bất kỳ link nào; hãy xem địa chỉ trước khi mở và kiểm tra trang đích." },
    ],
  },
  {
    slug: "link-rut-gon-co-het-han-khong",
    title: "Link rút gọn có hết hạn không? Phân biệt hết hạn và đổi đích",
    description: "Tìm hiểu thời hạn link rút gọn, điều gì xảy ra khi dịch vụ ngừng hoạt động và cách quản lý QR đã in.",
    category: "Rút gọn link",
    readTime: "6 phút đọc",
    intro: "Không có câu trả lời chung cho mọi dịch vụ: link có thể hết hạn theo cài đặt, gói dịch vụ hoặc chính sách của nhà cung cấp. Ngoài thời hạn, cần phân biệt việc link còn mở được với khả năng thay URL đích — hai chức năng khác nhau.",
    sections: [
      {
        heading: "Link hết hạn và link đổi đích khác nhau thế nào?",
        body: [
          "Thời hạn xác định link còn được dịch vụ xử lý đến khi nào. Đổi đích là thay URL mà mã ngắn chuyển đến. Một dịch vụ có thể cho phép link tồn tại lâu nhưng không cho sửa đích, hoặc cho sửa đích trong khi vẫn áp dụng ngày hết hạn.",
          "QRFree hiện không tự đặt ngày hết hạn cho link, nhưng cũng chưa hỗ trợ sửa URL đích sau khi tạo. Không hết hạn tự động không đồng nghĩa với cam kết dịch vụ sẽ tồn tại vĩnh viễn; link vẫn phụ thuộc vào website và cơ sở dữ liệu chuyển hướng.",
        ],
      },
      {
        heading: "Điều gì có thể khiến link ngừng hoạt động?",
        body: [
          "URL gốc có thể bị xóa, đổi quyền truy cập hoặc chuyển sang địa chỉ khác. Dịch vụ tạo link ngắn cũng có thể thay đổi chính sách hoặc ngừng hoạt động. Vì thế, hãy giữ URL gốc và không coi link ngắn là bản sao lưu của nội dung.",
          "Nếu bạn dùng link trong QR đã in, QR vẫn chứa đúng địa chỉ ngắn ban đầu. Khi link đó không còn được xử lý, việc in lại QR bằng cùng một ảnh sẽ không sửa được vấn đề.",
        ],
      },
      {
        heading: "Cách quản lý link dùng lâu dài",
        body: [
          "Trước khi phát hành, lưu URL gốc và link ngắn trong tài liệu của dự án. Ghi chú nơi đặt mã QR, người phụ trách, ngày kiểm tra gần nhất và thông tin liên hệ cần thay thế khi đích đổi. Thử link trên thiết bị chưa đăng nhập và kiểm tra lại định kỳ.",
          "QRFree hiện không có bảng quản lý hoặc chức năng sửa đích. Nếu URL gốc thay đổi, tạo link mới, tạo lại QR và cập nhật các tài liệu đang sử dụng. Với ấn phẩm khó thay thế, hãy cân nhắc dùng URL ổn định hoặc dịch vụ có tính năng đổi đích rõ ràng trước khi in.",
        ],
      },
      {
        heading: "Chọn dịch vụ theo thời gian sử dụng",
        body: [
          "Cho một tin nhắn ngắn hạn, một link đơn giản có thể đủ. Với menu, nhãn sản phẩm, tài liệu đào tạo hoặc biển hiệu, hãy đánh giá khả năng quản lý, chỉnh sửa, xuất báo cáo, sao lưu và điều khoản duy trì link — không chỉ nhìn vào độ ngắn của URL.",
          "Nếu không chắc bạn cần thay đổi đích sau này, đừng in hàng loạt trước khi xác nhận giới hạn của dịch vụ. Tạo thử một mã, quét lại và xác nhận luồng hoạt động phù hợp với thời gian sử dụng dự kiến.",
        ],
      },
    ],
    faq: [
      { question: "Link rút gọn QRFree có ngày hết hạn không?", answer: "Hiện link không tự hết hạn theo thời gian, nhưng vẫn phụ thuộc vào việc dịch vụ và URL đích tiếp tục hoạt động." },
      { question: "Không hết hạn có nghĩa là link dùng vĩnh viễn không?", answer: "Không. Điều đó chỉ có nghĩa link không tự bị xóa theo bộ hẹn giờ hiện tại; không nên xem đây là bảo đảm vĩnh viễn." },
      { question: "Có thể giữ nguyên QR nhưng thay website mở ra không?", answer: "QRFree hiện chưa cho sửa đích link đã tạo. Khi URL đích thay đổi, hãy tạo link mới và cập nhật mã QR cùng các bản in liên quan." },
    ],
  },
];
