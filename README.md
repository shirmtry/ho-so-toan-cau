# Hồ sơ Toàn cầu

[Kho hồ sơ](https://shirmtry.github.io/ho-so-toan-cau/) · [Thư viện video](https://shirmtry.github.io/ho-so-toan-cau/#video) · [Tra cứu quốc tế](https://shirmtry.github.io/ho-so-toan-cau/#quoc-te) · [Nguồn ảnh và trích đoạn](DATA_SOURCES.md)

Tra cứu bằng tiếng Việt theo tên, quốc gia, loại hồ sơ hoặc mốc năm. Có thể tìm không dấu, lọc hồ sơ có video, lưu trên thiết bị và gửi đường dẫn tới từng người hoặc sự kiện.

Đây là bộ sưu tập chọn lọc trên nhiều châu lục. Một số mục đề cập cùng một vụ án từ hồ sơ của những người khác nhau. Số hồ sơ không phải số vụ án độc lập. Mốc năm có thể là năm mở đầu hoặc năm điều tra tiêu biểu. Nhãn kết án thể hiện kết quả trong quá khứ. Vụ chưa phá án không gán ảnh hay danh tính suy đoán cho thủ phạm.

Kho sử dụng nguồn bách khoa để tra cứu, có ghi phiên bản và ảnh chụp phần mở đầu. Tên video, kênh và liên kết được đối chiếu qua YouTube oEmbed. Người xem mở video tại kênh đăng tải. Không lưu tệp MP4. Nội dung có thể đề cập bạo lực và mất mát.

Các [hồ sơ biên tập](data/cases.json) có tóm tắt, nguồn, ảnh chụp và video. [Chỉ mục sự kiện](data/catalog.json) được tổng hợp từ Wikidata theo mã Q, có năm và địa danh, gồm cả quốc gia lịch sử. Một mục có thể có nhiều chủ đề. Nhãn nguồn do cộng đồng cung cấp và có thể thay đổi. Một số mục trùng với hồ sơ chi tiết, do đó không cộng số lượng hai bộ dữ liệu. Dữ liệu có cấu trúc của Wikidata theo CC0. Ảnh xem trước video thuộc về từng kênh.

Chạy cục bộ với Node.js bằng node scripts/serve.mjs rồi mở http://127.0.0.1:4173. Trang tĩnh không cần cài thư viện để xem. Dùng node scripts/build.mjs sau khi cập nhật dữ liệu để tạo lại bảng nguồn và số liệu.

Có thể báo lỗi tại [Issues](https://github.com/shirmtry/ho-so-toan-cau/issues) kèm mã hồ sơ và nguồn đối chiếu công khai.

Mã giao diện theo MIT. Mỗi ảnh và tư liệu có quyền sử dụng riêng, được liệt kê trên trang nguồn tương ứng.
