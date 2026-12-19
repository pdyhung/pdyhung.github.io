# VideoSongNgu — xem video bất kỳ với phụ đề song ngữ Anh–Việt

Web app chạy trên máy: mở **một video bất kỳ** (file trên máy hoặc link trực tiếp) → app nghe lời nói, tạo **phụ đề có mốc thời gian từng từ**,
dịch từng câu sang ngôn ngữ còn lại (Anh ↔ Việt) và hiện **2 dòng phụ đề ngay trên video** — giống SubSongNgu trên YouTube, nhưng cho mọi video.

Dựa trên NgheSongNgu (nhận dạng, dịch, từ điển, sổ từ, AI) + phần hiển thị phụ đề trên video của SubSongNgu.

## Chạy app

Cần Node.js 18 trở lên.

```
npm install        # chỉ để chạy test; app không cần thư viện nào khác
npm start          # mở http://localhost:5174
```

Mở **http://localhost:5174** bằng Chrome hoặc Edge (bản mới). Phải mở qua `npm start`, không mở thẳng file `index.html`.

## Đưa video vào

- **Kéo thả / chọn file**: MP4, WebM (tốt nhất); MOV, MKV nếu trình duyệt phát được; file âm thanh cũng được.
- **Dán link trực tiếp tới file** (`https://…/video.mp4`): chỉ tải được khi máy chủ cho phép trang khác tải (CORS).
  Link YouTube / trang web / luồng HLS (.m3u8) không tải được — hãy tải video về máy rồi mở file
  (xem YouTube thì dùng extension SubSongNgu).

## Tạo phụ đề — 3 cách

| Cách | Ưu | Nhược |
|---|---|---|
| **Nhanh – đám mây (mặc định)**: Groq `whisper-large-v3-turbo` | Video 20 phút xong trong khoảng nửa phút | Cần API key Groq (miễn phí tại https://console.groq.com/keys); âm thanh của video được gửi tới Groq |
| **Riêng tư – trên máy**: Whisper trong trình duyệt (WebGPU) | Video không rời khỏi máy | Lần đầu tải mô hình 0,2–0,8 GB; chậm hơn |
| **Đã có phụ đề**: `.srt / .vtt / .lrc / .json` | Bỏ qua bước nhận dạng; chọn được 2 file (gốc + dịch) | Mốc từng từ là ước lượng |

App tách âm thanh từ video (16 kHz mono), cắt thành đoạn 10 phút ở chỗ im lặng rồi gửi lần lượt. Xem được ngay phần đã nhận dạng xong.

## Trang xem

- Phụ đề **2 dòng đè trên video** (gốc trắng + dịch vàng), tô sáng từng từ đang nói; cỡ chữ tự co giãn theo khung video.
- **Bấm vào từ** trên phụ đề → thẻ nghĩa (từ điển offline, IPA, phát âm, AI theo ngữ cảnh nếu bật). **Bôi đen** để dịch cụm.
- **Rê chuột vào phụ đề** → video tạm dừng để đọc. **Kéo nút ⠿** bên trái phụ đề để đổi vị trí.
- Bấm vào video: phát/dừng; **nhấp đúp** hoặc **F**: toàn màn hình (vẫn có phụ đề, nút điều khiển, tra từ).
- Bảng **transcript song ngữ** bên phải: tự cuộn, tìm kiếm, bấm câu để nhảy tới; chế độ sửa (sửa chữ, gộp/tách câu, chỉnh mốc, ẩn câu).
- Tự dừng cuối câu, lặp câu, lặp A–B, tốc độ 0,5–2×, thanh tua dạng sóng âm có vạch đầu câu.
- Xuất SRT / VTT / LRC / TXT song ngữ hoặc từng dòng; xuất/nhập JSON dự án (đọc được cả file dự án của NgheSongNgu).
- **Chép chính tả** (nút ✍ ở trang xem hoặc trong thư viện): xem/nghe từng câu rồi gõ lại; nghe lại bằng phím Ctrl hoặc bấm vào video, nghe chậm 0,75×, gợi ý chữ cái đầu, che hình khi video có phụ đề in sẵn. Chấm từng từ (đúng xanh, sai đỏ, thiếu gạch chân; không tính chữ hoa và dấu câu), cho điểm % mỗi câu. Từ gõ sai tự vào Sổ từ kèm câu gốc và nghĩa để ôn tập (tắt được).
- Sổ từ + ôn tập kiểu thẻ (Leitner), mở lại đúng đoạn video chứa từ.
- Cài đặt → Hiển thị: chế độ phụ đề, cỡ chữ, màu, **độ đậm nền phụ đề**, **vị trí phụ đề**.

### Phím tắt

| Phím | Việc |
|---|---|
| Space | Phát / dừng |
| A / D | Câu trước / câu sau |
| S | Nghe lại câu hiện tại |
| Q | Bật/tắt tự dừng cuối câu |
| L | Lặp câu |
| V | Ẩn/hiện dòng dịch |
| F | Toàn màn hình |
| M | Tắt/bật tiếng |
| ← / → | Lùi / tới 5 giây |
| [ / ] | Giảm / tăng tốc độ |
| Esc | Đóng thẻ tra từ |

Trang chép chính tả: Ctrl (bấm rồi thả) nghe lại câu, Enter kiểm tra, Enter lần nữa sang câu sau.

## Riêng tư

- Video, phụ đề, sổ từ chỉ lưu trong trình duyệt này (IndexedDB, cơ sở dữ liệu `videosongngu`). Không có máy chủ riêng.
- Chỉ gửi đi: âm thanh của video tới nhà cung cấp nhận dạng bạn chọn (sau khi bạn đồng ý), câu cần dịch tới dịch vụ dịch,
  và (khi bật AI) từ + câu chứa nó tới nhà cung cấp AI. API key chỉ lưu trong trình duyệt (localStorage).

## Giới hạn đã biết

- Chỉ hỗ trợ tiếng Anh và tiếng Việt.
- Định dạng trình duyệt không phát được (AVI, nhiều file MKV/HEVC) phải chuyển sang MP4 (H.264 + AAC) trước.
- Video rất dài / rất lớn (> 90 phút hoặc > 1,5 GB): trình duyệt có thể thiếu bộ nhớ khi tách âm thanh — nên cắt nhỏ hoặc dùng file phụ đề.
- Video được chép vào bộ nhớ trình duyệt: nhiều video lớn sẽ chiếm nhiều dung lượng (xóa video ở thư viện khi xong).
- Link trực tiếp chỉ tải được khi máy chủ bật CORS.

## Dành cho người phát triển

- `npm test` — chạy test (vitest). `npm run pack` — đóng gói thành `dist/videosongngu-<version>.zip`.
- Cấu trúc: `src/core` (logic thuần, có test), `src/storage` (IndexedDB), `src/asr` (Groq/Whisper), `src/app` (dịch vụ, tác vụ),
  `src/ui` (giao diện — `player-view.js`: video + phụ đề đè, `library.js`: nhập file/link).
- Lớp CSS dùng chung bắt đầu bằng `nsn-`, lớp riêng của phần video bắt đầu bằng `vsn-`.

## Giấy phép dữ liệu & thư viện

- Từ điển: dữ liệu Wiktionary, giấy phép **CC BY-SA 4.0**.
- transformers.js: Apache-2.0. ONNX Runtime Web: MIT. Mô hình Whisper (OpenAI): MIT.
