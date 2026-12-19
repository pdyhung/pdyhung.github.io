/* Hoạt hình ch04 bài 1: đoạn dầm chịu hai mômen ngược chiều cong thành cung tròn; mặt cắt vẫn phẳng; ε = −y/ρ */
GeoAnim.register('ch04_uon_thuan_tuy', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var cx = -2.2, L = 7, hh = 1.0, y0 = 0.4;
    var k = S.value(0);                          // độ cong (1/đơn vị vẽ)
    /* điểm của thớ cách trục y, ở hoành độ chưa biến dạng s ∈ [−L/2, L/2] */
    function P(s, y) {
      var kk = k.s.v;
      if (kk < 1e-4) return [cx + s, y0 + y];
      var R = 1 / kk, t = s * kk;
      return [cx + (R - y) * Math.sin(t), y0 + R - (R - y) * Math.cos(t)];
    }
    function fiber(y) { return function () { var p = []; for (var i = 0; i <= 40; i++) p.push(P(-L / 2 + L * i / 40, y)); return p; }; }
    var top = S.path(fiber(hh), { color: K.white, width: 2.5 });
    var bot = S.path(fiber(-hh), { color: K.white, width: 2.5 });
    var na = S.path(fiber(0), { color: K.orange, width: 2, dash: 6 });
    var secs = [-1, -0.5, 0, 0.5, 1].map(function (f) {
      return S.path(function () { return [P(f * L / 2, -hh), P(f * L / 2, hh)]; }, { color: K.yellow, width: 2 });
    });
    var mL = S.path(function () { var p = [], c = P(-L / 2, 0); for (var i = 0; i <= 20; i++) { var a = Math.PI * 0.6 - 1.2 * Math.PI * i / 20; p.push([c[0] - 0.6 + 0.9 * Math.cos(a), c[1] + 1.5 * Math.sin(a)]); } return p; }, { color: K.red, width: 3, arrow: true });
    var mR = S.path(function () { var p = [], c = P(L / 2, 0); for (var i = 0; i <= 20; i++) { var a = Math.PI * 0.4 + 1.2 * Math.PI * i / 20; p.push([c[0] + 0.6 - 0.9 * Math.cos(a), c[1] + 1.5 * Math.sin(a)]); } return p; }, { color: K.red, width: 3, arrow: true });
    var lM1 = S.tex([cx - L / 2 - 1.6, y0 + 1.6], 'M', { color: K.red });
    var lM2 = S.tex([cx + L / 2 + 1.6, y0 + 1.6], 'M', { color: K.red });
    var lna = S.text([cx, -3.4], 'mặt trung hòa', { color: K.orange, size: 0.8 });
    /* biểu đồ biến dạng ở bên phải */
    var ex = 5.8, ey = 0.4;
    var ax = S.segment([ex, ey - 1.6], [ex, ey + 1.6], { color: K.grey, width: 2 });
    var tri1 = S.polygon([[ex, ey], [ex - 1.4, ey + 1.2], [ex, ey + 1.2]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2 });
    var tri2 = S.polygon([[ex, ey], [ex + 1.4, ey - 1.2], [ex, ey - 1.2]], { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2 });
    var lc = S.text([ex - 1.6, ey + 1.7], 'nén', { color: K.blue, size: 0.8 });
    var lt = S.text([ex + 1.6, ey - 1.7], 'kéo', { color: K.orange, size: 0.8 });
    var feps = S.tex([ex, -2.6], '\\varepsilon_x = -\\dfrac{y}{\\rho}', { color: K.white, size: 1.1 });
    var fm = S.tex([ex, -3.8], '\\varepsilon_m = \\dfrac{c}{\\rho}', { color: K.yellow, size: 0.9 });
    S.step('Đoạn dầm thẳng có mặt cắt đối xứng. Vẽ thớ trên, thớ dưới và năm <b>mặt cắt ngang</b> (vạch vàng).',
      [S.create([top, bot]), S.create(secs, { delay: 0.5 })], { wait: 0.3 });
    S.step('Đặt hai mômen $M$ bằng nhau, ngược chiều ở hai đầu. Đoạn dầm chịu <b>uốn thuần túy</b> và cong thành cung tròn.',
      [S.create([mL, mR]), S.write([lM1, lM2], { delay: 0.4 }), S.set(k, { v: 0.16 }, { dur: 2.5, delay: 0.8 })]);
    S.step('Mặt cắt ngang vẫn <b>phẳng</b>, chỉ xoay quanh một đường. Thớ trên ngắn lại, thớ dưới dài ra; ở giữa có lớp thớ giữ nguyên chiều dài: <b>mặt trung hòa</b>.',
      [S.create(na), S.write(lna, { delay: 0.5 })]);
    S.step('Độ dãn của mỗi thớ tỉ lệ với khoảng cách $y$ tới mặt trung hòa. Biểu đồ biến dạng là đường thẳng: nén phía trên, kéo phía dưới.',
      [S.create(ax), S.create([tri1, tri2], { delay: 0.3 }), S.write([lc, lt], { delay: 0.8 })]);
    S.step('Gọi $\\rho$ là bán kính cong của mặt trung hòa, ta có $\\varepsilon_x = -y/\\rho$; lớn nhất ở thớ xa nhất: $\\varepsilon_m = c/\\rho$.',
      [S.write(feps), S.write(fm, { delay: 1 })], { wait: 1 });
  }
});
