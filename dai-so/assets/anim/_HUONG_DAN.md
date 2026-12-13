# Hoạt hình kiểu video giảng toán — hướng dẫn viết cảnh

Mục đích: mỗi bài có một **cảnh hoạt hình** (như video giảng toán): nền tối, nét vẽ hiện dần, hình biến đổi mượt,
màu nhất quán cho từng đại lượng, phụ đề từng bước có công thức. Người học bấm ▶, tua, đi từng bước, đổi tốc độ, bật đọc lời 🔈.
Động cơ: `book/assets/js/anim.js` (KHÔNG sửa). Cảnh mẫu bắt buộc đọc: `D:/z_test/12_claude/geometry_all/book/assets/anim/ch09_pythagore.js` (có `S.graph` cho đồ thị hàm).

## 1. Gắn vào bài
- Tệp cảnh: `book/assets/anim/chNN_ten.js` (tiền tố chNN_ bắt buộc).
- Trong `tools/src/chNN.js`: thêm `anims: ['chNN_ten']` vào `C.lesson({...})`, và đặt `K.anim('chNN_ten', 'Tiêu đề (có thể có $…$)')` vào thân bài,
  thường ngay sau định nghĩa/định lý chính ở mục "2. Kiến thức trọng tâm" (trước phần Khám phá có widget).
- Chạy `node tools/src/chNN.js` (cảnh báo nếu thiếu tệp/khai báo), rồi `node tools/check.js`.
- Kiểm thử: `node tools/test/anim-shot.js <thư_mục_chương>/<tệp>.html <thư mục ảnh> [rộng] ` → chụp ảnh cuối MỖI bước, in số bước, lỗi console.
  Xem ảnh bằng công cụ đọc ảnh; thử thêm rộng 390 (điện thoại).

## 2. Khung cảnh
```js
GeoAnim.register('chNN_ten', {
  bbox: [xmin, ymax, xmax, ymin],   // tọa độ toán, y hướng lên. Tỉ lệ rộng:cao nên ≈ 16:10 đến 4:3 (vd [-8, 5, 8, -5])
  grid: false, axes: false,          // axes: true | 'numbers' (có số trên trục); gridStep: 1
  build: function (S, K) { /* tạo đối tượng rồi gọi S.step(...) lần lượt */ }
});
```
Màu `K`: blue, yellow, green, red, orange, purple, teal, pink, white, grey, muted, text. Mỗi đại lượng một màu cố định suốt cảnh
(vd cạnh a xanh dương, b xanh lá, c vàng). Vàng = điều cần chú ý/kết quả.

## 3. Đối tượng (tất cả ẩn lúc đầu, trừ khi `{show: true}`)
Tọa độ ở đâu cũng có thể là: mảng `[x, y]` (cố định), **một đối tượng điểm** (bám theo điểm đó), hoặc **hàm** `() => [x, y]` (tính lại mỗi khung hình).
- `S.point(p, {color, r: 5, label: 'A', labelDir: [dx, dy]})` — nhãn KaTeX đặt lệch [dx,dy] đơn vị (mặc định [0.32, 0.32]).
- `S.segment(a, b, o)`, `S.arrow(a, b, o)` (vectơ), `S.line(a, b, o)` (đường thẳng kéo dài), `S.polyline(pts, o)`, `S.polygon(pts, o)`.
- `S.circle(c, r, o)` (r số hoặc hàm), `S.arc(c, r, độ0, độ1, o)` (độ, ngược chiều kim đồng hồ; các đối số có thể là hàm).
- `S.angle(B, A, C, {r: 0.6, color, label: '\\alpha', right: true, fill, ccw: true})` — góc tại đỉnh A giữa tia AB, AC (mặc định góc < 180°; `ccw: true`: quay ngược chiều kim đồng hồ từ AB tới AC, có thể > 180°). `m.measure()` trả số đo (độ).
- `S.ticks(a, b, n, o)` — n gạch đánh dấu đoạn bằng nhau.
- `S.polygon(hàm trả về mảng điểm, o)` / `S.polyline(...)` / `S.path(...)`: hình tự tính lại mỗi khung → cách dễ nhất cho hình chuyển động liên tục (kết hợp `S.value`).
- `S.graph(f, x0, x1, o)` — đồ thị y = f(x). `S.path(pts | hàm, o)`. `S.circlePts(c, r, rad0, rad1, n)` trả mảng điểm.
- `S.tex(p, 'LaTeX', {color, size: 1, anchor: 'center'|'left'|'right'})` — công thức (toàn bộ chuỗi là LaTeX). Chuỗi có thể là hàm → tự cập nhật.
- `S.text(p, 'Chữ thường có $x$', o)` — chữ thường, công thức trong $…$.
- `S.value(v0)` — biến số hoạt ảnh được (ValueTracker). Đọc `t.s.v`; đổi bằng `S.set(t, {v: 5})`. Kết hợp với điểm/hình dạng hàm để tạo hình **chuyển động liên tục**.
- `S.always(fn)` — chạy sau mỗi khung hình.
Tùy chọn nét chung: `color, width: 3 (0 = không viền), fill, fillOpacity: 0.35, dash: 8 (nét đứt, px), show, visible: () => true/false` (ẩn theo điều kiện); `color` cũng có thể là hàm (đổi màu theo trạng thái).
Số trong công thức: `S.fmt(x, 2)` → "3{,}46" (dấu phẩy thập phân kiểu VN, dùng trong LaTeX).

## 4. Hoạt ảnh (nhận một đối tượng hoặc **mảng** đối tượng; o = {dur: 1 (giây), delay: 0, ease: 'smooth'|'linear'|'inOut'|'out'})
- `S.create(x)` vẽ dần nét (rồi tô màu); điểm "nảy" ra; chữ hiện từ trái sang. `S.write(tex)` (chậm hơn, cho công thức).
- `S.fadeIn(x, {shift: [dx,dy], scale: 0.2})`, `S.fadeOut(x, {shift})`, `S.show(x)`, `S.hide(x)` (tức thì).
- `S.set(x, {color, fill, fillOpacity, width, opacity, pos, pts, v, size})` nội suy mọi thuộc tính.
- `S.transform(hình, ptsMới | hìnhKhác)` biến hình (lấy mẫu lại nên số điểm khác nhau vẫn được).
- `S.move(điểm|tex, [x,y])`, `S.shift(x, [dx,dy])`, `S.rotate(x, độ, tâm)` (quay theo cung tròn), `S.scale(x, k, tâm)` (vị tự).
- `S.indicate(x, {color})` nhấn mạnh (lóe vàng rồi trở lại). `S.retex(tex, 'LaTeX mới')` đổi công thức.
- `S.tween(function (t) {...}, o)` tùy ý — **chỉ gán giá trị tuyệt đối** (vd `m.s.pos = [...]`), không cộng dồn.
- `S.lag([anims...], 0.25, delay)` các hoạt ảnh bắt đầu lệch nhau 0,25 s (sau delay giây). `S.wait(giây)`.
- **Chỉ đối tượng tĩnh** (tọa độ mảng) mới move/shift/rotate/scale/transform được. Đối tượng tọa độ-hàm/bám-điểm: hãy di chuyển điểm hoặc đổi biến `S.value` mà nó phụ thuộc.

## 5. Bước
`S.step('Phụ đề, có $công thức$ và <b>đậm</b>', [hoạt ảnh…], {wait: giây, speak: 'lời đọc riêng'})`
— các hoạt ảnh trong một bước chạy CÙNG LÚC (dùng delay/lag để nối tiếp). Thời gian chờ đọc phụ đề được tính tự động.
Trong một bước, hai hoạt ảnh cùng đổi một thuộc tính của cùng đối tượng thì cái sau phải có delay ≥ dur của cái trước.

## 6. Kịch bản tốt (tinh thần "video giảng toán")
1. 6–10 bước, tổng 30–70 giây. Mỗi bước MỘT ý, phụ đề 1–2 câu ngắn, xưng hô thân thiện, tiếng Việt chuẩn SGK.
2. Bắt đầu từ hình cụ thể, trực giác (đếm ô, cắt ghép, kéo giãn, quay…) → mới đến công thức. Công thức xuất hiện SAU khi hình đã "nói".
3. Cho thấy điều **bất biến** khi hình thay đổi: dùng `S.value` + điểm/hình phụ thuộc để hình biến dạng liên tục trong khi số đo (S.tex dạng hàm) cập nhật.
4. Màu nhất quán giữa hình, nhãn, công thức và phụ đề. Không nhồi quá nhiều chữ trên khung hình; chữ dài để ở phụ đề.
5. Bước cuối: tổng kết công thức/định lý, nhấn mạnh bằng indicate.
6. Toán phải đúng; tính số bằng JS trong cảnh (đừng gõ tay số lẻ).
7. Không đặt nhãn chồng lên nhau hoặc chồng lên nét; kiểm tra ảnh ở rộng 1100 và 390.
