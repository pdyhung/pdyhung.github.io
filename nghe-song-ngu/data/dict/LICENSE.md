# Dữ liệu từ điển Anh–Việt (offline)

Các file `*.json` trong thư mục này được tạo từ **Wiktionary** (dữ liệu Tiếng Anh–Tiếng Việt),
qua bản đóng gói StarDict của dự án [wiktionary_stardict](https://xxyzz.github.io/wiktionary_stardict/)
(bản chụp 2026-11-01).

- Nguồn gốc: các tác giả đóng góp cho Wiktionary — https://vi.wiktionary.org/
- Giấy phép: **Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)** —
  https://creativecommons.org/licenses/by-sa/4.0/deed.vi
- Thay đổi so với bản gốc: chuyển HTML sang JSON, chỉ giữ phiên âm IPA đầu tiên, tối đa 4 từ loại
  và 4 nghĩa cho mỗi từ loại, cắt nghĩa dài quá 120 ký tự, bỏ ví dụ, gộp các bài cùng từ, chia file
  theo 2 chữ cái đầu. Script tạo lại: `tools/build-dict.mjs`.

Dữ liệu đã chỉnh sửa này cũng được phát hành theo giấy phép **CC BY-SA 4.0**. Giấy phép này chỉ áp
dụng cho dữ liệu trong thư mục `data/dict/`, không áp dụng cho mã nguồn của extension.
