# ChuyenHTML — chuyển Word, PDF sang trang HTML

Trang web tĩnh, chạy hoàn toàn trên trình duyệt: mở một file Word (.docx), PDF hoặc .txt → nhận về nội dung HTML đọc được, có mục lục, chế độ sáng/tối và chỉnh cỡ chữ. File không được gửi đi đâu.

- **Word (.docx):** giữ đề mục, đoạn văn, danh sách, bảng, hình, công thức toán (chuyển sang MathML) và chú thích cuối trang.
- **PDF:** đoán tiêu đề theo cỡ chữ và chữ đậm, dựng lại đoạn văn, danh sách, bảng đơn giản và hình. PDF quét (không có lớp chữ) được giữ thành ảnh từng trang. Có chế độ "giữ nguyên từng trang".
- **Kết quả:** sửa trực tiếp, tải trang HTML độc lập, tải riêng phần nội dung, sao chép mã, in.

Chưa hỗ trợ: file .doc cũ (lưu lại thành .docx), màu chữ và phông chữ, bảng PDF phức tạp, công thức trong PDF được vẽ bằng nét, nhận dạng chữ (OCR).

Không cần cài đặt hay build: mở qua máy chủ web bất kỳ (GitHub Pages, `python3 -m http.server`). Không mở thẳng file `index.html` vì trình duyệt chặn module khi mở từ ổ đĩa.

Thư viện kèm theo trong `vendor/`: [mammoth.js](https://github.com/mwilson/mammoth.js) 1.13.1 (BSD-2) và [PDF.js](https://github.com/mozilla/pdf.js) 6.5.438 (Apache-2.0).
