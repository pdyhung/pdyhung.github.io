# NgheSongNgu — nghe song ngữ Anh–Việt từ file MP3

Web app chạy trên máy: mở một file âm thanh (MP3, M4A, WAV, OGG…) → app tạo **transcript có mốc thời gian từng từ**, dịch từng câu sang ngôn ngữ còn lại (Anh ↔ Việt) và cho bạn luyện nghe như với phụ đề song ngữ.

## Chạy app

Cần Node.js 18 trở lên.

```
npm install        # chỉ để chạy test; app không cần thư viện nào khác
npm start          # mở http://localhost:5173
```

Mở **http://localhost:5173** bằng Chrome hoặc Edge (bản mới). Phải mở qua `npm start`, không mở thẳng file `index.html`.

## Tạo transcript — 3 cách

| Cách | Ưu | Nhược |
|---|---|---|
| **Nhanh – đám mây (mặc định)**: Groq `whisper-large-v3-turbo` | Bài 20 phút xong trong khoảng nửa phút, chất lượng tốt cả tiếng Việt | Cần API key Groq (miễn phí tại https://console.groq.com/keys); file âm thanh được gửi tới Groq |
| **Riêng tư – trên máy**: Whisper chạy trong trình duyệt (WebGPU) | File không rời khỏi máy, không cần key | Lần đầu tải mô hình 0,2–0,8 GB; chậm hơn; tiếng Việt nên chọn mức “Chính xác nhất” |
| **Nhập phụ đề có sẵn**: `.srt / .vtt / .lrc / .json` | Bỏ qua bước nhận dạng | Không có mốc thời gian từng từ (karaoke ước lượng) |

File lớn hơn ~24 MB được tự cắt thành đoạn 10 phút ở chỗ im lặng rồi gửi lần lượt. Có thể nghe ngay phần đã nhận dạng xong.

## Tính năng

- Phụ đề 2 dòng (gốc + dịch), tô sáng từng từ đang nói (karaoke); 4 chế độ: cả hai / chỉ gốc / chỉ dịch / che bản dịch.
- Bảng transcript tự cuộn, tìm kiếm, bấm câu để nhảy tới.
- Bấm từ → tra nghĩa (từ điển Wiktionary offline, phiên âm, phát âm); bôi đen cụm → dịch cụm. Có AI thì giải thích đúng nghĩa trong câu + chỉ ra cụm từ/thành ngữ.
- Rê chuột vào phụ đề thì tạm dừng; tự dừng cuối câu; lặp câu; lặp A–B; đổi tốc độ 0,5–2×.
- Thanh tua dạng sóng âm.
- Sửa transcript: sửa chữ, gộp/tách câu, chỉnh mốc đầu/cuối, ẩn câu rác (app tự ẩn các câu “ảo” kiểu “Thank you for watching” khi đoạn đó im lặng). Có hoàn tác.
- Xuất SRT / VTT / LRC / TXT song ngữ hoặc từng dòng; xuất/nhập JSON cả bài.
- Thư viện bài nghe, nhớ chỗ đang nghe dở.
- Chép chính tả (nút ✍ ở trang nghe hoặc trong thư viện): nghe từng câu rồi gõ lại; nghe lại bằng phím Ctrl, nghe chậm 0,75×, gợi ý chữ cái đầu. Chấm từng từ (đúng xanh, sai đỏ, thiếu gạch chân; không tính chữ hoa và dấu câu), cho điểm % mỗi câu. Từ gõ sai tự vào Sổ từ kèm câu gốc và nghĩa để ôn tập (tắt được).
- Sổ từ (riêng của app này) + ôn tập kiểu thẻ (Leitner), nghe lại đúng câu chứa từ. Nhập/xuất CSV qua lại với SubSongNgu và DocSongNgu.

### Phím tắt (trang nghe)

| Phím | Việc |
|---|---|
| Space | Phát / dừng |
| A / D | Câu trước / câu sau |
| S | Nghe lại câu hiện tại |
| Q | Bật/tắt tự dừng cuối câu |
| L | Lặp câu |
| V | Đổi chế độ phụ đề |
| ← / → | Lùi / tới 5 giây |
| [ / ] | Giảm / tăng tốc độ |
| Esc | Đóng thẻ tra từ |

Trang ôn tập: Space/Enter lật thẻ, 1 = Quên, 2 = Nhớ.

Trang chép chính tả: Ctrl (bấm rồi thả) nghe lại câu, Enter kiểm tra, Enter lần nữa sang câu sau.

## Dịch

Thứ tự mặc định: AI (nếu bật “dịch cả transcript bằng AI”) → bộ dịch có sẵn trong Chrome/Edge (chạy trên máy) → Google Dịch. Đổi trong ⚙ Cài đặt → Dịch. Phần đang nghe được dịch trước.

## Riêng tư

- Bài nghe, transcript, sổ từ chỉ lưu trong trình duyệt này (IndexedDB). Không có máy chủ riêng, không thu thập gì.
- Chỉ gửi đi: file âm thanh tới nhà cung cấp nhận dạng bạn chọn (sau khi bạn đồng ý), câu cần dịch tới dịch vụ dịch, và (khi bật AI) từ + câu chứa nó tới nhà cung cấp AI.
- API key chỉ lưu trong trình duyệt (localStorage).
- Trình duyệt có thể xóa dữ liệu khi thiếu chỗ: hãy xuất JSON/CSV để sao lưu.

## Giới hạn đã biết

- Gói miễn phí của Groq giới hạn số phút âm thanh mỗi giờ/ngày; khi vượt app tự đợi rồi thử lại.
- Whisper đôi khi “bịa” câu ở đoạn nhạc/im lặng: app tự ẩn phần lớn, phần còn lại dùng nút 🗑 Ẩn trong chế độ sửa.
- Chỉ hỗ trợ tiếng Anh và tiếng Việt.

## Dành cho người phát triển

- `npm test` — chạy test (vitest).
- `npm run vendor` — chép lại transformers.js vào `vendor/` sau khi nâng cấp gói.
- `npm run pack` — đóng gói thành `dist/nghesongngu-<version>.zip`.
- Cấu trúc: `src/core` (logic thuần, có test), `src/storage` (IndexedDB), `src/asr` (Groq/Whisper), `src/app` (dịch vụ, tác vụ), `src/ui` (giao diện).

## Giấy phép dữ liệu & thư viện

- Từ điển: dữ liệu Wiktionary, giấy phép **CC BY-SA 4.0** (xem `data/dict/LICENSE.md`).
- transformers.js: Apache-2.0. ONNX Runtime Web: MIT. Mô hình Whisper (OpenAI): MIT.
