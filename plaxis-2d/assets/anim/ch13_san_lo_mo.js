/* Sàn có lỗ mở làm hệ chống: lực chảy qua các dải đặc, EA tương đương = Ec·t·(1 − tỉ lệ lỗ), mặt cắt yếu nhất */
GeoAnim.register('ch13_san_lo_mo', {
  bbox: [-14, 9, 14, -9],
  build: function (S, K) {
    var D = window.DA2W, a = 9, b = 12, nx = 2, ny = 2, sc = 0.3, lo = nx * ny * a * b / (D.B * D.Lp), lc = ny * b / D.Lp, ea = D.eaSan(lo, D.sanDay, D.EcSan), k = ea / (D.B / 2), kt = D.kThep(5);
    var W = D.Lp * sc / 2, Hh = D.B * sc / 2, gx = (D.Lp - ny * b) / (ny + 1), gy = (D.B - nx * a) / (nx + 1);
    function box(x0, x1, y0, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var slab = box(-W, W, Hh, -Hh, { color: K.white, fill: K.purple, fillOpacity: 0.3, width: 2 });
    var wT = S.segment([-W, Hh + 0.15], [W, Hh + 0.15], { color: K.white, width: 8 }), wB = S.segment([-W, -Hh - 0.15], [W, -Hh - 0.15], { color: K.white, width: 8 });
    var tT = S.tex([0, Hh + 0.9], '\\text{tường vây}', { color: K.muted, size: 1.2 }), tB = S.tex([0, -Hh - 0.9], '\\text{tường vây}', { color: K.muted, size: 1.2 });
    var ops = [], i, j;
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) { var x0 = -W + (gx + j * (b + gx)) * sc, y0 = Hh - (gy + i * (a + gy)) * sc; ops.push(box(x0, x0 + b * sc, y0, y0 - a * sc, { color: K.white, fill: '#0e1420', fillOpacity: 1, width: 2, dash: 6 })); }
    var fl = [], xs = []; for (j = 0; j <= ny; j++) xs.push(-W + (gx / 2 + j * (b + gx)) * sc);
    xs.forEach(function (x) { fl.push(S.arrow([x, Hh + 0.1], [x, -Hh - 0.1], { color: K.yellow, width: 3 })); });
    var ycut = Hh - (gy + a / 2) * sc, cut = S.segment([-W - 0.5, ycut], [W + 0.5, ycut], { color: K.red, dash: 8, width: 3 });
    var solid = []; for (j = 0; j <= ny; j++) { var xa = j === 0 ? -W : -W + (gx + (j - 1) * (b + gx) + b) * sc, xb = j === ny ? W : -W + (gx + j * (b + gx)) * sc; solid.push(S.segment([xa, ycut], [xb, ycut], { color: K.green, width: 7 })); }
    var e1 = S.tex([0, -7.9], 'EA_{td}=E_c\\,t\\,(1-\\lambda)=' + S.fmt(D.EcSan / 1e7, 1) + '\\cdot10^{7}\\cdot' + S.fmt(D.sanDay, 2) + '\\cdot' + S.fmt(1 - lo, 2) + '=' + S.fmt(ea / 1e6, 1) + '\\cdot10^{6}\\ \\mathrm{kN/m}', { color: K.green, size: 1.27 });
    var e2 = S.tex([0, -8.6], 'k=\\dfrac{EA_{td}}{B/2}=' + S.fmt(k, 0) + '\\ \\mathrm{kN/m/m}\\ \\ (\\times' + S.fmt(k / kt, 1) + '\\ \\text{thanh chống thép})', { color: K.yellow, size: 1.27 });
    var e3 = S.tex([0, -7.9], '\\text{mặt cắt yếu nhất còn }' + S.fmt(100 * (1 - lc), 0) + '\\%\\ \\text{bề rộng, không phải }' + S.fmt(100 * (1 - lo), 0) + '\\%', { color: K.red, size: 1.27 });
    var tl = S.tex([0, 7.6], '\\lambda=' + S.fmt(lo * 100, 0) + '\\%\\ \\text{(diện tích lỗ / diện tích sàn)}', { color: K.white, size: 1.35 });
    S.step('Sàn tầng hầm trên mặt bằng 60 × 36 m, hai cạnh dài tựa vào hai tường vây. Sàn chịu nén theo phương ngắn khi chống tường.', [S.fadeIn(slab), S.create([wT, wB], { delay: 0.4 }), S.fadeIn([tT, tB], { delay: 0.8 })]);
    S.step('Sàn phải chừa <b>lỗ mở</b> để chuyển đất và vật liệu lên xuống: bốn lỗ, mỗi lỗ 9 × 12 m, tổng bằng 20 % diện tích.', [S.fadeIn(ops, { dur: 0.8 }), S.write(tl, { delay: 0.8 })]);
    S.step('Lực nén từ tường vào sàn không đi qua lỗ. Nó <b>dồn vào các dải đặc</b> giữa các lỗ (mũi tên vàng).', [S.lag(fl.map(function (f) { return S.create(f); }), 0.3)]);
    S.step('Khi tính 2D, ta thay sàn có lỗ bằng một tấm đặc có độ cứng nén giảm: $EA_{td} = E_c t (1-\\lambda)$. Đây là gần đúng theo diện tích.', [S.write(e1)]);
    S.step('Độ cứng lò xo mỗi mét tường: $k = EA_{td}/(B/2)$. Vẫn lớn hơn nhiều so với một thanh chống thép cách 5 m.', [S.write(e2)]);
    S.step('Nhưng dọc <b>mặt cắt đi qua hàng lỗ</b> (nét đỏ) chỉ còn các đoạn xanh là bê tông. Ứng suất ở đó cao hơn giá trị trung bình, phải kiểm tra riêng.', [S.fadeOut([e1, e2]), S.create(cut), S.create(solid, { delay: 0.5 }), S.write(e3, { delay: 0.8 })]);
    S.step('Ghi nhớ: dùng $\\lambda$ theo diện tích để lấy độ cứng cho mô hình; dùng tỉ lệ ở mặt cắt yếu nhất để kiểm tra ứng suất và cốt thép quanh lỗ.', [S.indicate(e3), S.indicate(solid, { delay: 0.6 })], { wait: 1 });
  }
});
