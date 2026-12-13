/* Hoạt hình ch03 bài 6: định luật Kirchhoff về vòng — đi hết một vòng, tổng các độ biến thiên điện thế bằng 0 */
GeoAnim.register('ch03_kirchhoff_vong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var e1 = 12, R1 = 2, R2 = 3, R3 = 3;

    function along(P, s) {   // vị trí tại độ dài cung s trên đường gấp khúc kín P
      var n = P.length, i, tot = 0, seg = [];
      for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(l); tot += l; }
      s = ((s % tot) + tot) % tot;
      for (i = 0; i < n; i++) { if (s <= seg[i] || i === n - 1) { var a = P[i], b = P[(i + 1) % n], t = s / seg[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } s -= seg[i]; }
    }
    function rect(cx, cy, w, h, col, o) { o = o || {}; return S.polygon([[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]], { color: col, fill: o.fill || K.bg || '#0f1117', fillOpacity: o.op == null ? 1 : o.op, width: 3 }); }
    function cell(x, y, up, col) {   // pin: gạch dài là cực +, vẽ nằm ngang (up=true) hoặc đứng
      var L1 = 0.5, L2 = 0.25, g = 0.18, r = [];
      if (up) { r.push(S.segment([x - L1, y + g], [x + L1, y + g], { color: col, width: 4 })); r.push(S.segment([x - L2, y - g], [x + L2, y - g], { color: col, width: 4 })); }
      else { r.push(S.segment([x - g, y - L1], [x - g, y + L1], { color: col, width: 4 })); r.push(S.segment([x + g, y - L2], [x + g, y + L2], { color: col, width: 4 })); }
      return r;
    }

    var e2 = S.value(4), sv = S.value(0);
    var P = [[-6.8, -2.4], [-6.8, 2.4], [-1.4, 2.4], [-1.4, -2.4]], TOT = 20.4;
    function cur() { return (e1 - e2.s.v) / (R1 + R2 + R3); }
    var EL = [[1.9, 2.9], [5.6, 6.6], [8.2, 9.2], [12.1, 13.1], [17.2, 18.2]];
    function dvs() { var I = cur(); return [e1, -I * R1, -e2.s.v, -I * R2, -I * R3]; }
    function V(s) { var d = dvs(), v = 0; for (var i = 0; i < 5; i++) v += d[i] * Math.max(0, Math.min(1, (s - EL[i][0]) / (EL[i][1] - EL[i][0]))); return v; }
    function vn(x, d) { return S.fmt(x, d).replace('{,}', ','); }
    function sg(x) { return (x >= 0 ? '+' : '-') + S.fmt(Math.abs(x), Math.abs(x - Math.round(x)) < 1e-9 ? 0 : 2); }
    function wirePts(a, b) { var p = [along(P, a)], c = [4.8, 10.2, 15.0], i; for (i = 0; i < 3; i++) if (c[i] > a + 1e-6 && c[i] < b - 1e-6) p.push(along(P, c[i])); p.push(along(P, b)); return p; }
    var segs = [[0, 1.9], [2.9, 5.6], [6.6, 8.2], [9.2, 12.1], [13.1, 17.2], [18.2, TOT - 1e-6]];
    var wires = segs.map(function (g) { return S.polyline(wirePts(g[0], g[1]), { color: K.grey, width: 3 }); });
    function res(i, col) { var a = along(P, EL[i][0]), b = along(P, EL[i][1]), h = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]); return rect((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, h ? 1.0 : 0.55, h ? 0.55 : 1.0, col); }
    function bat(i, up) {   // up: nguồn đi từ - sang + theo chiều đi
      var a = along(P, EL[i][0] + 0.3), b = along(P, EL[i][0] + 0.7), a0 = along(P, EL[i][0]), b0 = along(P, EL[i][1]);
      var dx = b0[0] - a0[0], dy = b0[1] - a0[1], n = [-dy / Math.hypot(dx, dy), dx / Math.hypot(dx, dy)];
      var l1 = up ? 0.28 : 0.55, l2 = up ? 0.55 : 0.28;
      return [S.segment([a[0] - n[0] * l1, a[1] - n[1] * l1], [a[0] + n[0] * l1, a[1] + n[1] * l1], { color: K.green, width: 4 }), S.segment([b[0] - n[0] * l2, b[1] - n[1] * l2], [b[0] + n[0] * l2, b[1] + n[1] * l2], { color: K.green, width: 4 })];
    }
    var bE1 = bat(0, true), bE2 = bat(2, false), rR1 = res(1, K.purple), rR2 = res(3, K.teal), rR3 = res(4, K.pink);
    var lE1 = S.tex([-5.55, 0], '\\varepsilon_1 = 12\\ \\text{V}', { color: K.green, size: 0.8 });
    var lE2 = S.tex([-2.9, 1.65], function () { return '\\varepsilon_2 = ' + vn(e2.s.v, 0) + '\\ \\text{V}'; }, { color: K.green, size: 0.8 });
    var lR1 = S.tex([-5.5, 1.65], 'R_1 = 2\\ \\Omega', { color: K.purple, size: 0.8 }), lR2 = S.tex([-2.55, 0], 'R_2 = 3\\ \\Omega', { color: K.teal, size: 0.8 }), lR3 = S.tex([-4.1, -1.65], 'R_3 = 3\\ \\Omega', { color: K.pink, size: 0.8 });
    var lA = S.tex([-7.35, -2.75], 'a', { color: K.white });
    var Ia = S.arrow([-6.8, -2.1], [-6.8, -1.0], { color: K.orange, width: 4 }), Il = S.tex([-6.2, -1.55], 'I', { color: K.orange });
    var eq0 = S.tex([-4.1, 3.95], 'I = \\dfrac{12 - 4}{2 + 3 + 3} = ' + vn(8 / 8, 0) + '\\ \\text{A}', { color: K.orange, size: 1.0 });
    var rule = S.tex([-4.1, 3.95], '\\sum \\Delta V = +\\varepsilon_1 - IR_1 - \\varepsilon_2 - IR_2 - IR_3 = 0', { color: K.yellow, size: 0.8 });
    var dyn = S.tex([-4.1, 3.95], function () { var I = cur(); return '\\varepsilon_2 = ' + vn(e2.s.v, 0) + '\\ \\text{V}\\ \\Rightarrow\\ I = ' + (I < -1e-9 ? '-' : '') + vn(Math.abs(I), 2) + '\\ \\text{A}'; }, { color: K.orange, size: 1.0 });
    var gx = function (s) { return 0.5 + 7.2 * s / TOT; }, gy = function (v) { return -2 + 0.45 * v; };
    var ax1 = S.arrow([0.5, -2], [7.9, -2], { color: K.grey, width: 2 }), ax2 = S.arrow([0.5, -2], [0.5, 3.8], { color: K.grey, width: 2 });
    var aV = S.tex([-0.1, 4.4], 'V\\ (\\text{V})', { color: K.teal, size: 0.9 }), aS = S.text([5.4, -4.6], 'vị trí dọc vòng', { color: K.grey, size: 0.8 });
    var tr = S.point(function () { return along(P, sv.s.v); }, { color: K.yellow, r: 8 });
    var trD = S.point(function () { return [gx(sv.s.v), gy(V(sv.s.v))]; }, { color: K.yellow, r: 7 });
    var path = S.path(function () { var p = [], n = 160, i; for (i = 0; i <= n; i++) { var s = sv.s.v * i / n; p.push([gx(s), gy(V(s))]); } return p; }, { color: K.teal, width: 3.5 });
    var dl = [0, 1, 2, 3, 4].map(function (i) {
      var c = (EL[i][0] + EL[i][1]) / 2;
      return S.tex(function () { var d = dvs()[i], v0 = V(EL[i][0]), v1 = V(EL[i][1]); return [gx(c), gy(Math.max(v0, v1)) + 0.5]; }, function () { return sg(dvs()[i]); },
        { color: function () { return dvs()[i] >= 0 ? K.green : K.red; }, size: 0.85, visible: function () { return sv.s.v >= EL[i][1] - 0.01; } });
    });
    var sum = S.tex([-3.5, -3.95], function () { var d = dvs(); return '\\sum \\Delta V = ' + d.map(function (x, i) { return (i ? sg(x) : S.fmt(x, 0)); }).join('') + ' = 0'; }, { color: K.yellow, size: 0.85 });
    var fin = S.tex([-4.1, 3.95], 'I = \\dfrac{\\varepsilon_1 - \\varepsilon_2}{\\sum R}', { color: K.yellow, size: 1.1 });
    S.step('Mạch một vòng có hai nguồn mắc <b>ngược chiều</b> ($\\varepsilon_1 = 12$ V, $\\varepsilon_2 = 4$ V) và ba điện trở. Tìm dòng điện $I$ bằng định luật vòng.',
      [S.lag(S.create(wires, { dur: 1 }), 0.12), S.create(bE1.concat(bE2), { delay: 0.6 }), S.create([rR1, rR2, rR3], { delay: 0.9 }), S.fadeIn([lE1, lE2, lR1, lR2, lR3], { delay: 1.5 })]);
    S.step('Chọn chiều dòng điện giả định (chiều kim đồng hồ) và đi vòng theo chiều đó, xuất phát từ điểm $a$. Đi một vòng thì điện thế quay về đúng chỗ cũ.',
      [S.create(Ia), S.fadeIn([Il, lA], { delay: 0.5 }), S.create(tr, { delay: 0.8 })]);
    S.step('Quy tắc dấu: qua nguồn từ $-$ sang $+$ thì điện thế <b>tăng</b> $+\\varepsilon$; qua điện trở theo chiều dòng thì <b>giảm</b> $-IR$. Ta sẽ vẽ điện thế $V$ theo vị trí.',
      [S.write(rule), S.create([ax1, ax2], { delay: 0.8 }), S.fadeIn([aV, aS], { delay: 1.2 }), S.create(trD, { delay: 1.4 })]);
    S.step('Cùng đi một vòng: qua $\\varepsilon_1$ điện thế <b>lên</b> $12$ V, qua $R_1$ xuống $2$ V, qua $\\varepsilon_2$ xuống $4$ V, rồi qua $R_2$, $R_3$ xuống thêm mỗi chỗ $3$ V.',
      [S.fadeOut(rule, { dur: 0.4 }), S.create(path, { dur: 0.1 }), S.fadeIn(dl, { dur: 0.1 }), S.set(sv, { v: TOT }, { dur: 10, delay: 0.4, ease: 'linear' })], { wait: 0.5 });
    S.step('Về lại $a$: điện thế trở về <b>đúng mức xuất phát</b>. Các bậc lên và bậc xuống bù trừ: $\\sum \\Delta V = 0$.',
      [S.write(sum), S.indicate(sum, { delay: 1, dur: 1.2 })], { wait: 0.8 });
    S.step('Từ $\\sum \\Delta V = 0$: $12 - 2I - 4 - 3I - 3I = 0$, vậy $I = \\dfrac{12 - 4}{2 + 3 + 3} = 1$ A, đúng như các bậc đã vẽ.',
      [S.write(eq0), S.indicate(Ia, { delay: 1, dur: 1.2 })], { wait: 0.6 });
    S.step('Tăng $\\varepsilon_2$ lên quá $\\varepsilon_1$: $I$ đổi dấu, dòng thực ngược chiều đã chọn (nguồn yếu bị nạp). Các bậc đổi theo nhưng tổng vẫn bằng $0$.',
      [S.fadeOut(eq0, { dur: 0.4 }), S.fadeIn(dyn, { delay: 0.5 }), S.set(e2, { v: 14 }, { dur: 4, delay: 0.5, ease: 'inOut' })], { wait: 1 });
    S.step('Tổng kết: <b>định luật vòng</b> $\\sum \\Delta V = 0$ chính là bảo toàn năng lượng cho một đơn vị điện tích. Với một vòng: $I = \\dfrac{\\varepsilon_1 - \\varepsilon_2}{\\sum R}$.',
      [S.fadeOut(dyn, { dur: 0.4 }), S.set(e2, { v: 4 }, { dur: 2.5, delay: 0.3 }), S.write(fin, { delay: 0.8 }), S.indicate(sum, { delay: 3, dur: 1.2 })], { wait: 1.5 });
  }
});
