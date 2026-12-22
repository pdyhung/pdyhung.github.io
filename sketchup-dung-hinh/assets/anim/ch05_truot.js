/* ch05_truot.js — Follow Me: mặt cắt trượt theo đường dẫn (vẽ kiểu trục đo). */
GeoAnim.register('ch05_truot', {
  bbox: [-8, 5.2, 8, -5],
  build: function (S, K) {
    var t = S.value(0);
    function iso(x, y, z) { return [x * 0.95 - y * 0.62, x * 0.3 + y * 0.45 + z * 0.95]; }
    var L = 6, D = 4, H = 2.6, x0 = -0.6, y0 = -0.4;
    function V(x, y, z) { var p = iso(x - L / 2, y - D / 2, z); return [p[0] + x0, p[1] - 2.2 + y0]; }
    var prof = [[0, 0], [0.22, 0], [0.22, 0.2], [0.45, 0.2], [0.55, 0.38], [0.8, 0.45], [0.8, 0.7], [0, 0.7]];
    var path = [[0, 0], [L, 0], [L, D]];
    /* mặt cắt tại chiều dài s trên đường dẫn: chạy cạnh trước rồi cạnh phải; góc cắt vát 45° */
    function ring(s) {
      return prof.map(function (q) {
        var u = q[0], z = H + q[1];
        if (s <= L) return V(s * (L + u) / L, -u, z);
        return V(L + u, -u + (s - L) * (D + u) / D, z);
      });
    }
    var box = [S.polygon([V(0, 0, 0), V(L, 0, 0), V(L, 0, H), V(0, 0, H)], { color: K.white, fill: K.grey, fillOpacity: 0.25, width: 2 }),
      S.polygon([V(L, 0, 0), V(L, D, 0), V(L, D, H), V(L, 0, H)], { color: K.white, fill: K.grey, fillOpacity: 0.15, width: 2 }),
      S.polygon([V(0, 0, H), V(L, 0, H), V(L, D, H), V(0, D, H)], { color: K.white, fill: K.grey, fillOpacity: 0.1, width: 2 })];
    var pl = S.polyline(path.map(function (p) { return V(p[0], p[1], H); }), { color: K.blue, width: 6 });
    function strip(i, side) {
      var j = (i + 1) % prof.length;
      return S.polygon(function () {
        var a = ring(side ? L : 0), b = ring(side ? Math.max(L, t.s.v) : Math.min(t.s.v, L));
        return [a[i], b[i], b[j], a[j]];
      }, { color: K.green, fill: K.green, fillOpacity: 0.3, width: 1.5, visible: function () { return t.s.v > (side ? L + 0.01 : 0.01); } });
    }
    var front = prof.map(function (q, i) { return strip(i, false); });
    var side = prof.map(function (q, i) { return strip(i, true); });
    var miter = S.polygon(function () { return ring(L); }, { color: K.purple, width: 2, visible: function () { return t.s.v >= L; } });
    var face = S.polygon(function () { return ring(t.s.v); }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 3 });
    var lab = S.tex([-7.6, 4.6], function () { return 's = ' + S.fmt(t.s.v, 1) + '\\ \\text{m}'; }, { anchor: 'left', color: K.yellow, size: 1 });
    S.step('Một khối hộp. Mặt cắt phào (vàng) đặt ở đầu một cạnh đỉnh, <b>vuông góc</b> với cạnh đó.', [S.create(box), S.create(face, { delay: 0.8 })]);
    S.step('Bước 1: <b>chọn đường dẫn</b> trước (xanh dương): hai cạnh đỉnh.', [S.create(pl)]);
    S.step('Bước 2 và 3: chạy <b>Follow Me</b> rồi bấm vào mặt cắt. Mặt cắt trượt dọc cạnh, để lại mặt bên.', [S.show(front), S.show(side), S.show(miter), S.write(lab), S.set(t, { v: L }, { dur: 3 })]);
    S.step('Tới góc, SketchUp cắt vát (mòi) theo đường phân giác, rồi đi tiếp cạnh sau.', [S.indicate(miter), S.set(t, { v: L + D }, { dur: 2.5, delay: 1 })]);
    S.step('Đường dẫn khép kín quanh một mặt: chỉ cần chọn mặt đó, rồi Follow Me và bấm mặt cắt.', [S.indicate(pl)]);
    S.step('Ghi nhớ ba bước: <b>đường dẫn → Follow Me → mặt cắt</b>.', [S.write(S.tex([2, -4.4], '\\text{đường dẫn} \\to \\text{Follow Me} \\to \\text{mặt cắt}', { color: K.yellow, size: 0.95 }))]);
  }
});
