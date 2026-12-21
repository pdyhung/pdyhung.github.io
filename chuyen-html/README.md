# ChuyenHTML — chuyển Word, PDF, ảnh sang trang HTML

Trang web tĩnh, chạy hoàn toàn trên trình duyệt: mở một file Word (.docx), PDF, .txt hoặc ảnh → nhận về nội dung HTML đọc được, có mục lục, chế độ sáng/tối và chỉnh cỡ chữ. File không được gửi đi đâu.

- **Word (.docx):** giữ đề mục, đoạn văn, danh sách, bảng, hình, công thức toán (chuyển sang MathML) và chú thích cuối trang.
- **PDF:** đoán tiêu đề theo cỡ chữ và chữ đậm, dựng lại đoạn văn, danh sách, bảng đơn giản và hình. PDF quét (không có lớp chữ) được giữ thành ảnh từng trang. Có chế độ "giữ nguyên từng trang".
- **Ảnh (.png, .jpg, .webp…):** đọc chữ tiếng Việt và tiếng Anh trong ảnh (OCR bằng Tesseract.js), dàn thành tiêu đề, đoạn, danh sách và bảng đơn giản. Chọn được nhiều ảnh (ghép theo thứ tự tên file) hoặc dán ảnh bằng Ctrl+V. Có thể chỉ chèn ảnh, hoặc kèm ảnh gốc. Lần đầu đọc chữ tải khoảng 8 MB.
- **Kết quả:** sửa trực tiếp, tải trang HTML độc lập, tải riêng phần nội dung, sao chép mã, in.

Chưa hỗ trợ: file .doc cũ (lưu lại thành .docx), màu chữ và phông chữ, bảng PDF phức tạp, công thức trong PDF được vẽ bằng nét, nhận dạng chữ cho PDF quét, chữ viết tay và công thức trong ảnh.

Không cần cài đặt hay build: mở qua máy chủ web bất kỳ (GitHub Pages, `python3 -m http.server`). Không mở thẳng file `index.html` vì trình duyệt chặn module khi mở từ ổ đĩa.

Thư viện kèm theo trong `vendor/`: [mammoth.js](https://github.com/mwilson/mammoth.js) 1.13.1 (BSD-2) [PDF.js](https://github.com/mozilla/pdf.js) 6.5.438 (Apache-2.0) và [Tesseract.js](https://github.com/naptha/tesseract.js) 7.0.0 kèm dữ liệu tiếng Việt, tiếng Anh (Apache-2.0).
