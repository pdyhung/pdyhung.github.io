/* Hoạt hình ch03 bài 1: cờ lê. Đổi điểm đặt s và góc a của lực F = 80 N; cánh tay đòn d và mômen M_O cập nhật. */
GeoAnim.register('ch03_co_le', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, F = 80, k = 24, O = [-5.2, -0.6], s = S.value(0.25), a = S.value(-90), tr = S.value(0);
    var u = function () { return [Math.cos(a.s.v * D), Math.sin(a.s.v * D)]; }, A = function () { return [O[0] + k * s.s.v, O[1]]; };
    var P = function () { var p = A(), v = u(); return [p[0] + tr.s.v * v[0], p[1] + tr.s.v * v[1]]; };
    var H = function () { var p = A(), v = u(), t = (O[0] - p[0]) * v[0] + (O[1] - p[1]) * v[1]; return [p[0] + t * v[0], p[1] + t * v[1]]; };
    var d = function () { return s.s.v * Math.abs(Math.sin(a.s.v * D)); }, M = function () { return s.s.v * F * Math.sin(a.s.v * D); };
    var can = S.polygon([[O[0] - 0.4, O[1] - 0.22], [O[0] + 6.5, O[1] - 0.22], [O[0] + 6.5, O[1] + 0.22], [O[0] - 0.4, O[1] + 0.22]], { color: K.grey, fill: K.grey, fillOpacity: 0.3 });
    var oc = S.polygon([0, 1, 2, 3, 4, 5].map(function (i) { return [O[0] + 0.55 * Math.cos(i * 60 * D), O[1] + 0.55 * Math.sin(i * 60 * D)]; }), { color: K.white, fill: K.grey, fillOpacity: 0.5 });
    var dO = S.point(O, { color: K.white, label: 'O', labelDir: [-0.85, -0.55] });
    var lf = S.arrow(P, function () { var p = P(), v = u(); return [p[0] + 2.4 * v[0], p[1] + 2.4 * v[1]]; }, { color: K.blue, width: 6 });
    var nf = S.tex(function () { var p = P(), v = u(); return [p[0] + 2.4 * v[0] + 0.55, p[1] + 2.4 * v[1]]; }, '\\vec F', { color: K.blue });
    var dA = S.point(A, { color: K.orange, r: 6, label: 'A', labelDir: [0.35, 0.45] });
    var line = S.segment(function () { var p = A(), v = u(); return [p[0] - 7 * v[0], p[1] - 7 * v[1]]; }, function () { var p = A(), v = u(); return [p[0] + 4 * v[0], p[1] + 4 * v[1]]; }, { color: K.muted, width: 1.8, dash: 7 });
    var arm = S.segment(O, H, { color: K.yellow, width: 5 }), nd = S.tex(function () { var h = H(), v = u(); return [(O[0] + h[0]) / 2 + 0.45 * v[0], (O[1] + h[1]) / 2 + 0.45 * v[1]]; }, 'd', { color: K.yellow, size: 1.1, visible: function () { return d() > 0.04; } });
    var arc = S.polyline(function () { var m = M(), pts = [], i, n = 24, g; for (i = 0; i <= n; i++) { g = m < 0 ? 140 - 200 * i / n : 40 + 200 * i / n; pts.push([O[0] + 1.15 * Math.cos(g * D), O[1] + 1.15 * Math.sin(g * D)]); } var e = pts[n], g1 = (m < 0 ? -60 : 240) * D, t = m < 0 ? [Math.sin(g1), -Math.cos(g1)] : [-Math.sin(g1), Math.cos(g1)], q = [-t[1], t[0]]; pts.push([e[0] - 0.35 * t[0] + 0.2 * q[0], e[1] - 0.35 * t[1] + 0.2 * q[1]], e, [e[0] - 0.35 * t[0] - 0.2 * q[0], e[1] - 0.35 * t[1] - 0.2 * q[1]]); return pts; }, { color: K.purple, width: 4, visible: function () { return Math.abs(M()) > 0.3; } });
    var t0 = S.tex([3.9, 3.9], function () { return 'F = 80\\text{ N}, \\quad OA = ' + S.fmt(s.s.v, 2) + '\\text{ m}'; }, { color: K.white, size: 0.85 });
    var t1 = S.tex([3.9, 2.8], function () { return 'd = ' + S.fmt(d(), 3) + '\\text{ m}'; }, { color: K.yellow, size: 0.95 });
    var t2 = S.tex([3.9, 1.7], function () { var m = M(); return '|M_O| = F\\,d = ' + S.fmt(Math.abs(m), 1) + '\\ \\text{N}\\cdot\\text{m}'; }, { color: K.purple, size: 0.95 });
    var fin = S.tex([4.2, -4.3], 'M_O = \\pm F\\,d = \\pm F\\,r\\sin\\theta', { color: K.yellow, size: 1.1 });
    S.step('Một cờ lê ôm đai ốc ở $O$. Tay đặt ở $A$ và ấn xuống với lực $80$ N.', [S.create(can), S.create(oc, { delay: 0.4 }), S.create(dO, { delay: 0.6 }), S.create(dA, { delay: 0.8 }), S.create(lf, { delay: 1 }), S.write(nf, { delay: 1.4 }), S.write(t0, { delay: 1.4 })]);
    S.step('Đai ốc bị quay <b>cùng chiều kim đồng hồ</b>. Khả năng làm quay ấy gọi là mômen đối với $O$.', [S.create(arc), S.write(t2, { delay: 0.5 })]);
    S.step('Kéo dài lực thành <b>đường tác dụng</b>. Cánh tay đòn $d$ là khoảng cách vuông góc từ $O$ đến đường ấy.', [S.create(line), S.create(arm, { delay: 0.8 }), S.write(nd, { delay: 1.4 }), S.write(t1, { delay: 1.4 })]);
    S.step('Đặt tay gần đai ốc hơn: $d$ ngắn đi, mômen giảm theo đúng tỉ lệ.', [S.set(s, { v: 0.1 }, { dur: 2.5, ease: 'inOut' })]);
    S.step('Đưa tay ra cuối cán rồi ấn nghiêng. Độ lớn lực giữ nguyên nhưng $d$ ngắn lại.', [S.set(s, { v: 0.25 }, { dur: 1.2 }), S.set(a, { v: -40 }, { dur: 2, delay: 1.3 })]);
    S.step('Trượt lực dọc đường tác dụng: $d$ không đổi, mômen không đổi.', [S.set(tr, { v: -2.6 }, { dur: 2 }), S.set(tr, { v: 0 }, { dur: 1.5, delay: 2.4 })]);
    S.step('Xoay lực cho đường tác dụng đi qua $O$: $d = 0$. Lực chỉ ép vào đai ốc, không quay được.', [S.set(a, { v: -180 }, { dur: 3, ease: 'inOut' })]);
    S.step('Muốn vặn mạnh nhất, hãy đặt tay xa và đẩy <b>vuông góc</b> với cán.', [S.set(a, { v: -90 }, { dur: 1.8 }), S.write(fin, { delay: 1.2 }), S.indicate(fin, { delay: 2.8 })], { wait: 1 });
  }
});
