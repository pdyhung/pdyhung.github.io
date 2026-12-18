# LuyenNoi — luyện nói tiếng Anh với giám khảo AI

Web tĩnh (HTML/JS thuần, không cần build), chạy trên GitHub Pages cùng họ với NgheSongNgu.

- **Phiên âm IPA**: dưới từng từ của transcript (lời bạn nói) và câu mẫu shadowing có IPA giọng Anh Anh. Từ mới được AI tra một lần rồi lưu trong trình duyệt; tắt được trong Cài đặt.

## Bốn chế độ
- **Thi thử IELTS Speaking**: Part 1, cue card Part 2 (1 phút chuẩn bị, tự dừng ở 2:00), Part 3 có câu hỏi vặn theo câu trả lời. Cuối bài chấm band 4 tiêu chí (FC, LR, GRA, P), ưu tiên luyện, từ vựng nên học, nhận xét từng câu.
- **Luyện từng câu**: chọn Part và chủ đề (ngân hàng câu hỏi có sẵn hoặc AI viết câu mới), trả lời, nhận sửa ngữ pháp, từ vựng, phát âm, câu mẫu; trả lời lại để so điểm.
- **Shadowing (nói theo)**: nghe từng câu mẫu (có đọc chậm, ẩn chữ, nói cùng lúc khi đeo tai nghe), nói lại; app so từng từ với câu mẫu, tô màu đúng / gần đúng / sai / bỏ sót / thừa, chấm % khớp và so nhịp nói với mẫu. Nguồn câu: đoạn có sẵn, đoạn tự dán, AI viết theo chủ đề, hoặc câu trả lời gợi ý từ phần nhận xét (nút "🗣 Nói theo"). Nút "🔍 Nhận xét" cho từng câu: AI chỉ ra âm sai, trọng âm, nối âm, ngữ điệu và cách sửa (Gemini nghe cả bản ghi). Xong đoạn, AI ước lượng band Phát âm và Trôi chảy kèm việc nên luyện tiếp.
- **Trò chuyện tự do**: nói chuyện qua lại, AI sửa nhanh một lỗi quan trọng mỗi lượt, kết thúc thì chấm điểm.

## Cách hoạt động
1. Trình duyệt ghi âm (MediaRecorder).
2. **Groq Whisper** (`whisper-large-v3-turbo`) chuyển giọng nói thành chữ, có mốc thời gian từng từ → app tự đo tốc độ (từ/phút), số lần ngừng, từ đệm (um, uh…), lặp từ. Không có key Groq thì Gemini chép lời thay.
3. **Gemini** hoặc **Groq** (chọn trong ⚙ Cài đặt) đóng vai giám khảo và chấm. Khi giám khảo là Gemini, file ghi âm được gửi kèm để nhận xét phát âm sát hơn.
4. Câu hỏi được đọc to bằng giọng của trình duyệt (miễn phí), hoặc Gemini TTS / Groq Orpheus nếu muốn giọng tự nhiên hơn.

Nếu một model quá tải hoặc hết lượt, app tự thử model khác rồi chuyển sang nhà cung cấp còn lại.

## API key và quyền riêng tư
- Nhập key trong **⚙ Cài đặt**. Key chỉ lưu trong `localStorage` của trình duyệt (khoá `ln.settings`), chỉ gửi thẳng tới `generativelanguage.googleapis.com` và `api.groq.com`. Không có máy chủ trung gian, key không nằm trong mã nguồn.
- Nếu đã nhập key ở NgheSongNgu (cùng tên miền), có nút lấy lại key đó.
- Lịch sử (`ln.history`) chỉ lưu chữ và điểm, tối đa 60 lần, không lưu file ghi âm.
- Chưa có key: app chạy **chế độ minh hoạ** với câu trả lời và điểm mẫu.

Lấy key miễn phí: Gemini ở https://aistudio.google.com/apikey, Groq ở https://console.groq.com/keys.

## Tệp
- `index.html`, `app.css`, `icon.svg`
- `src/core.js` — hàm thuần: cài đặt, tính band, đo độ trôi chảy, prompt, WAV, thông báo lỗi
- `src/topics.js` — ngân hàng câu hỏi Part 1/2/3 và chủ đề trò chuyện
- `src/services.js` — gọi Gemini/Groq, chuyển giọng nói thành chữ, ghi âm, đọc to, lịch sử
- `src/demo.js` — dữ liệu chế độ minh hoạ
- `src/ui.js`, `src/settings.js`, `src/app.js` — giao diện

Band là ước lượng của AI để luyện tập, không thay cho giám khảo thật.
- **Bạn đang ở đâu:** mọi phần chấm (từng câu, cả bài, shadowing) hiện band trên thang IELTS so với mục tiêu, mô tả band đó nghĩa là gì và cần làm gì để lên nửa band tiếp theo. Trang chủ và Lịch sử có thẻ ước lượng trình độ hiện tại từ 8 lần luyện có chấm gần nhất.
