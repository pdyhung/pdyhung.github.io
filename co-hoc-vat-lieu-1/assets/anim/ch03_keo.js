/* Hoạt hình ch03 bài 1: thí nghiệm kéo mẫu thép — mẫu giãn, điểm chạy trên đường cong. */
GeoAnim.register('ch03_keo', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var EY = 250 / 200000, MOC = [[0, 0], [EY, 1.6], [0.015, 3.4], [0.2, 7.8], [0.26, 9.4]];
    var xs = function (e) { for (var i = 1; i < MOC.length; i++) if (e <= MOC[i][0] + 1e-12) { var a = MOC[i - 1], b = MOC[i]; return a[1] + (b[1] - a[1]) * (e - a[0]) / (b[0] - a[0]); } return 9.4; };
    var O = [-2.6, -3.2], Y = function (s) { return s / 400 * 6.2; };
    var P = function (e) { return [O[0] + xs(e), O[1] + Y(VL.cong.thep(Math.min(e, 0.26)))]; };
    var u = S.value(0);   // vị trí dọc trục (đơn vị trục đã giãn), 0..9.4
    var eOf = function (x) { for (var i = 1; i < MOC.length; i++) if (x <= MOC[i][1] + 1e-9) { var a = MOC[i - 1], b = MOC[i]; return a[0] + (b[0] - a[0]) * (x - a[1]) / (b[1] - a[1]); } return 0.26; };
    var e = function () { return eOf(u.s.v); };
    var ax = S.arrow(O, [7.5, O[1]], { color: K.grey, width: 3 }), ay = S.arrow(O, [O[0], 3.9], { color: K.grey, width: 3 });
    var te = S.tex([7.75, O[1]], '\\varepsilon', { color: K.white }), ts = S.tex([O[0] + 0.45, 3.9], '\\sigma', { color: K.blue });
    var pts = function () { var L = [], i, v = u.s.v; for (i = 0; i <= 200; i++) L.push(P(eOf(v * i / 200))); return L; };
    var cong = S.polyline(pts, { color: K.blue, width: 4 });
    var cham = S.point(function () { return P(e()); }, { color: K.yellow, r: 7 });
    /* mẫu kéo */
    var cx = -5.6;
    var mau = S.polygon(function () {
      var v = u.s.v, h = 1.5 + 0.11 * v, b = 0.42 - 0.008 * v, c = v > 7.8 ? (v - 7.8) / 1.6 * 0.65 : 0, R = [], L = [], j;
      R.push([cx + 0.9, h + 0.85], [cx + 0.9, h + 0.35]);
      for (j = 0; j <= 30; j++) { var y = h - 2 * h * j / 30; R.push([cx + b * (1 - c * Math.exp(-Math.pow(y / (0.28 * h), 2))), y]); }
      R.push([cx + 0.9, -h - 0.35], [cx + 0.9, -h - 0.85]);
      for (j = R.length - 1; j >= 0; j--) L.push([2 * cx - R[j][0], R[j][1]]);
      return R.concat(L);
    }, { color: K.white, fill: K.teal, fillOpacity: 0.25 });
    var top = function () { return 1.5 + 0.11 * u.s.v + 0.85; };
    var f1 = S.arrow(function () { return [cx, top()]; }, function () { return [cx, top() + 0.9]; }, { color: K.blue, width: 6 });
    var f2 = S.arrow(function () { return [cx, -top()]; }, function () { return [cx, -top() - 0.9]; }, { color: K.blue, width: 6 });
    var tF = S.tex(function () { return [cx + 0.45, top() + 0.55]; }, 'F', { color: K.blue });
    var so = S.tex([2.3, 4.6], function () { return '\\varepsilon = ' + S.fmt(e() * 100, 2) + '\\%,\\quad \\sigma = ' + S.fmt(VL.cong.thep(Math.min(e(), 0.26)), 0) + '\\ \\text{MPa}'; }, { color: K.yellow });
    var vach = function (x) { return S.segment([O[0] + x, O[1]], [O[0] + x, P(eOf(x))[1]], { color: K.grey, width: 2, dash: 6 }); };
    var v1 = vach(1.6), v2 = vach(3.4), v3 = vach(7.8);
    var n1 = S.text([O[0] + 0.85, -3.75], 'đàn hồi', { color: K.green, size: 0.85 }), n2 = S.text([O[0] + 2.55, -3.75], 'chảy', { color: K.orange, size: 0.85 }),
      n3 = S.text([O[0] + 5.6, -3.75], 'tái bền', { color: K.purple, size: 0.85 }), n4 = S.text([O[0] + 8.6, -3.75], 'thắt', { color: K.red, size: 0.85 });
    var dut = S.tex(function () { var q = P(0.26); return [q[0], q[1] + 0.55]; }, '\\times', { color: K.red, size: 1.6 });
    var trucNote = S.text([2.1, -4.6], 'Trục ε được giãn ở đoạn đầu cho dễ nhìn', { color: K.grey, size: 0.75 });
    var gion = S.polyline([O, [O[0] + 0.35, O[1] + 1.2], [O[0] + 0.8, O[1] + 2.1], [O[0] + 1.3, O[1] + 2.64]], { color: K.red, width: 4, dash: 8 });
    var tg = S.text([O[0] + 0.2, 1.6], 'vật liệu giòn', { color: K.red, size: 0.85, anchor: 'left' });
    S.step('Kẹp mẫu thép vào máy rồi kéo từ từ. Máy đo lực $F$, đầu đo đo độ giãn.', [S.create(mau), S.create([f1, f2, ax, ay], { delay: 0.5 }), S.write([te, ts, tF], { delay: 0.9 }), S.show([cong, cham]), S.write(so, { delay: 1.2 }), S.write(trucNote, { delay: 1.4 })]);
    S.step('<b>Đàn hồi:</b> $\\sigma$ tỉ lệ thuận với $\\varepsilon$. Bỏ lực thì mẫu trở về chiều dài cũ.', [S.set(u, { v: 1.6 }, { dur: 2.5 }), S.create(v1, { delay: 2.4 }), S.write(n1, { delay: 2.4 })]);
    S.step('<b>Thềm chảy:</b> lực gần như không tăng mà mẫu vẫn giãn tiếp.', [S.set(u, { v: 3.4 }, { dur: 2.5, ease: 'linear' }), S.create(v2, { delay: 2.4 }), S.write(n2, { delay: 2.4 })]);
    S.step('<b>Tái bền:</b> thép cứng lại, muốn giãn thêm phải tăng lực. Đỉnh là giới hạn bền $\\sigma_b$.', [S.set(u, { v: 7.8 }, { dur: 3.5, ease: 'linear' }), S.create(v3, { delay: 3.4 }), S.write(n3, { delay: 3.4 })]);
    S.step('<b>Thắt cổ chai:</b> một chỗ co lại rất nhanh. Lực giảm dần.', [S.set(u, { v: 9.4 }, { dur: 3 }), S.write(n4, { delay: 2.6 })]);
    S.step('Mẫu <b>đứt</b> tại chỗ thắt, sau khi đã giãn khoảng $26\\%$.', [S.write(dut), S.indicate(so, { delay: 0.5 })]);
    S.step('So sánh: vật liệu <b>giòn</b> (gang, bê tông) đứt đột ngột khi biến dạng còn rất nhỏ (đường đỏ vẽ định tính).', [S.create(gion, { dur: 1.5 }), S.write(tg, { delay: 1.2 })], { wait: 1 });
    S.step('Vật liệu <b>dẻo</b> giãn nhiều trước khi đứt, nên công trình có dấu hiệu báo trước.', [S.indicate(cong, { color: K.green })], { wait: 1.5 });
  }
});
