// Hoạt hình ch02 bài 2: thí nghiệm kéo — mẫu thép dài ra, thắt lại rồi đứt; điểm chạy trên biểu đồ σ–ε qua các miền đàn hồi, chảy dẻo, tái bền, thắt.
GeoAnim.register('ch02_b2', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var u = S.value(0);                        // vị trí trên trục ε của đồ thị (0 → 5,6)
    function sig(x) {
      if (x <= 0.35) return 3.2 * x / 0.35;
      if (x <= 0.45) return 3.2 + 0.25 * (x - 0.35) / 0.1;
      if (x <= 1.6) return 3.45;
      if (x <= 4.2) { var a = (4.2 - x) / 2.6; return 3.45 + 1.55 * (1 - a * a); }
      var b = (x - 4.2) / 1.4; return 5.0 - 1.0 * b * b;
    }
    var gx = -0.4, gy = -3.7, sx = 1.25, sy = 1.15;
    function G(x, y) { return [gx + x * sx, gy + y * sy]; }
    var ax = S.arrow(G(0, 0), G(5.9, 0), { color: K.white, width: 2 }), ay = S.arrow(G(0, 0), G(0, 6.9), { color: K.white, width: 2 });
    var lx = S.tex(G(5.8, -0.45), '\\varepsilon', { color: K.white }), ly = S.tex(G(-0.4, 6.6), '\\sigma', { color: K.white });
    var curve = S.path(function () { var P = [], n = 120, e = u.get(); for (var i = 0; i <= n; i++) { var x = e * i / n; P.push(G(x, sig(x))); } return P; }, { color: K.blue, width: 4 });
    var dot = S.point(function () { var e = u.get(); return G(e, sig(e)); }, { color: K.yellow, r: 8 });
    // mẫu thử
    var cx = -5.2;
    function half() { var e = u.get(); return 1.6 + 0.25 * e; }
    function width(y) {
      var e = u.get(), w = 0.55 * (1 - 0.02 * Math.min(e, 4.2));
      if (e > 4.2) w -= 0.32 * ((e - 4.2) / 1.4) * Math.exp(-(y * y) / 0.18);
      return Math.max(w, 0.05);
    }
    var spec = S.polygon(function () {
      var L = half(), P = [], n = 40, i, y;
      P.push([cx - 0.95, -L - 1.4], [cx + 0.95, -L - 1.4], [cx + 0.95, -L - 0.4]);
      for (i = 0; i <= n; i++) { y = -L + 2 * L * i / n; P.push([cx + width(y), y]); }
      P.push([cx + 0.95, L + 0.4], [cx + 0.95, L + 1.4], [cx - 0.95, L + 1.4], [cx - 0.95, L + 0.4]);
      for (i = n; i >= 0; i--) { y = -L + 2 * L * i / n; P.push([cx - width(y), y]); }
      P.push([cx - 0.95, -L - 0.4]);
      return P;
    }, { color: K.white, width: 2, fill: K.grey, fillOpacity: 0.35 });
    var fU = S.arrow(function () { return [cx, half() + 1.4]; }, function () { return [cx, half() + 2.5]; }, { color: K.red, width: 4 });
    var fD = S.arrow(function () { return [cx, -half() - 1.4]; }, function () { return [cx, -half() - 2.5]; }, { color: K.red, width: 4 });
    var crack = S.segment([cx - 0.7, 0], [cx + 0.7, 0], { color: K.red, width: 5 });
    var tE = S.tex(G(0.9, 2.0), '\\sigma = E\\varepsilon', { color: K.yellow, size: 0.9 });
    var tY = S.tex(G(1.05, 3.95), '\\sigma_Y', { color: K.yellow, size: 0.9 });
    var tU = S.tex(G(4.2, 5.45), '\\sigma_u', { color: K.yellow, size: 0.9 });
    var z1 = S.text(G(0.25, -0.35), 'đàn hồi', { color: K.grey, size: 0.7 }), z2 = S.text(G(1.05, -0.35), 'chảy', { color: K.grey, size: 0.7 }),
        z3 = S.text(G(2.9, -0.35), 'tái bền', { color: K.grey, size: 0.7 }), z4 = S.text(G(4.9, -0.35), 'thắt', { color: K.grey, size: 0.7 });
    var tF = S.text(G(5.6, 3.6), 'đứt', { color: K.red, size: 0.85 });
    S.step('Mẫu thép được kẹp hai đầu và kéo chậm. Máy ghi lực $P$ và độ giãn $\\delta$ của đoạn đo; ta vẽ $\\sigma = P/A_0$ theo $\\varepsilon = \\delta/L_0$ để kết quả không phụ thuộc kích thước mẫu.', [S.create([spec, ax, ay]), S.write([lx, ly], { delay: 0.4 }), S.create([fU, fD], { delay: 0.6 }), S.fadeIn([curve, dot], { delay: 0.8 })]);
    S.step('Miền <b>đàn hồi tuyến tính</b>: ứng suất tỉ lệ với biến dạng, độ dốc là mô đun đàn hồi $E$ (định luật Hooke). Thôi kéo thì mẫu trở về như cũ.', [S.set(u, { v: 0.35 }, { dur: 2 }), S.write(tE, { delay: 1.2 }), S.write(z1, { delay: 1.5 })]);
    S.step('Đến <b>giới hạn chảy</b> $\\sigma_Y$, biến dạng tăng mạnh mà lực gần như không tăng: vật liệu <b>chảy dẻo</b>, để lại biến dạng dư vĩnh viễn.', [S.set(u, { v: 1.6 }, { dur: 2.4 }), S.write(tY, { delay: 0.4 }), S.write(z2, { delay: 1.2 })]);
    S.step('<b>Tái bền</b> (hóa cứng biến dạng): vật liệu lại cứng lên, ứng suất tăng tới <b>giới hạn bền</b> $\\sigma_u$, giá trị lớn nhất mẫu chịu được.', [S.set(u, { v: 4.2 }, { dur: 3 }), S.write(z3, { delay: 1 }), S.write(tU, { delay: 2.6 })]);
    S.step('Sau đó mẫu <b>thắt</b> lại ở một chỗ, diện tích thật giảm nhanh nên lực (và ứng suất kĩ thuật) giảm, cho tới khi mẫu <b>đứt</b>.', [S.set(u, { v: 5.6 }, { dur: 2.6 }), S.write(z4, { delay: 0.8 }), S.create(crack, { delay: 2.6 }), S.write(tF, { delay: 2.7 })], { wait: 1.5 });
  }
});
