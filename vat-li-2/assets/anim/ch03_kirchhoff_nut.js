/* Hoạt hình ch03 bài 7: định luật Kirchhoff về nút và giải mạch hai vòng ba nhánh */
GeoAnim.register('ch03_kirchhoff_nut', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var e1 = 12, e2 = 4, R1 = 2, R2 = 2, R3 = 3;
    var I3 = (e1 / R1 + e2 / R2) / (1 + R3 / R1 + R3 / R2), I1 = (e1 - I3 * R3) / R1, I2 = (e2 - I3 * R3) / R2;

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

    function vn(x, d) { return S.fmt(x, d).replace('{,}', ','); }
    function sn(x, d) { return (x < 0 ? '-' : '') + vn(Math.abs(x), d); }
    function pl(a) { return a.map(function (p) { return S.polyline(p, { color: K.grey, width: 3 }); }); }
    // ---- phần 1: một nút
    var iA = 3, iB = 2, oA = 1.5, oB = iA + iB - oA;
    var node = S.point([0, 0], { color: K.white, r: 9 });
    var a1 = S.arrow([-6, 2.2], [-0.5, 0.35], { color: K.orange, width: 2 + 1.2 * iA }), a2 = S.arrow([-6, -2.2], [-0.5, -0.35], { color: K.orange, width: 2 + 1.2 * iB });
    var o1 = S.arrow([0.5, 0.35], [6, 2.2], { color: K.orange, width: 2 + 1.2 * oA }), o2 = S.arrow([0.5, -0.35], [6, -2.2], { color: K.yellow, width: 2 + 1.2 * oB });
    var t1 = S.tex([-5.4, 2.9], '3\\ \\text{A}', { color: K.orange }), t2 = S.tex([-5.4, -2.9], '2\\ \\text{A}', { color: K.orange });
    var t3 = S.tex([5.4, 2.9], '1{,}5\\ \\text{A}', { color: K.orange }), t4 = S.tex([5.4, -2.9], 'I_x', { color: K.yellow });
    var inT = S.text([-3.6, 0.3], '<b>vào</b>', { color: K.grey, size: 0.85 }), outT = S.text([3.6, 0.3], '<b>ra</b>', { color: K.grey, size: 0.85 });
    var s1 = S.tex([0, 3.95], '\\sum I_{\\text{vào}} = \\sum I_{\\text{ra}}', { color: K.yellow, size: 1.2 });
    var s2 = S.tex([0, 3.95], '3 + 2 = 1{,}5 + I_x\\ \\Rightarrow\\ I_x = ' + vn(oB, 1) + '\\ \\text{A}', { color: K.yellow, size: 1.2 });
    var part1 = [node, a1, a2, o1, o2, t1, t2, t3, t4, inT, outT];
    // ---- phần 2: mạch hai vòng
    var wires = pl([[[-5, -2.2], [-5, -1.18]], [[-5, -0.82], [-5, 0.5]], [[-5, 1.5], [-5, 2.2], [5, 2.2], [5, 1.5]], [[5, -2.2], [5, -1.18]], [[5, -0.82], [5, 0.5]], [[-5, -2.2], [5, -2.2]], [[0, 2.2], [0, 0.5]], [[0, -0.5], [0, -2.2]]]);
    var c1 = cell(-5, -1.0, true, K.green), c2 = cell(5, -1.0, true, K.green);
    var q1 = rect(-5, 1.0, 0.55, 1.0, K.purple), q2 = rect(5, 1.0, 0.55, 1.0, K.teal), q3 = rect(0, 0, 0.55, 1.0, K.pink);
    var nA = S.point([0, 2.2], { color: K.white, r: 6, label: 'A', labelDir: [0.1, 0.45] }), nB = S.point([0, -2.2], { color: K.white, r: 6, label: 'B', labelDir: [0.1, -0.5] });
    var lab = [S.tex([-6.3, -1.0], '\\varepsilon_1 = 12\\ \\text{V}', { color: K.green, size: 0.75 }), S.tex([-6.2, 1.0], 'R_1 = 2\\ \\Omega', { color: K.purple, size: 0.75 }),
      S.tex([6.5, -1.0], '\\varepsilon_2 = 4\\ \\text{V}', { color: K.green, size: 0.75 }), S.tex([6.5, 1.0], 'R_2 = 2\\ \\Omega', { color: K.teal, size: 0.75 }), S.tex([-1.2, 0], 'R_3 = 3\\ \\Omega', { color: K.pink, size: 0.75 })];
    var w = S.value(0);
    function up1() { return (1 - w.s.v) + w.s.v * I1; } function up2() { return (1 - w.s.v) + w.s.v * I2; } function up3() { return -(1 - w.s.v) - w.s.v * I3; }
    function ar(x, f, col) { return S.arrow(function () { return [x, -0.6 * f()]; }, function () { return [x, 0.6 * f()]; }, { color: col, width: 4 }); }
    var b1 = ar(-4.2, up1, K.orange), b2 = ar(4.2, up2, function () { return w.s.v > 0.5 && up2() < 0 ? K.red : K.orange; }), b3 = ar(0.85, up3, K.orange);
    var n1 = S.tex([-3.5, 0], 'I_1', { color: K.orange }), n2 = S.tex([3.5, 0], 'I_2', { color: K.orange }), n3 = S.tex([1.5, 0], 'I_3', { color: K.orange });
    var eqN = S.tex([0, 3.95], 'I_1 + I_2 = I_3', { color: K.yellow, size: 1.2 });
    var loopL = S.polygon([[-5, -2.2], [0, -2.2], [0, 2.2], [-5, 2.2]], { color: K.teal, width: 0, fill: K.teal, fillOpacity: 0.1 });
    var loopR = S.polygon([[0, -2.2], [5, -2.2], [5, 2.2], [0, 2.2]], { color: K.pink, width: 0, fill: K.pink, fillOpacity: 0.1 });
    var eqL = S.tex([-3.4, 3.95], '\\varepsilon_1 - I_1R_1 - I_3R_3 = 0', { color: K.teal, size: 0.8 }), eqR = S.tex([3.4, 3.95], '\\varepsilon_2 - I_2R_2 - I_3R_3 = 0', { color: K.pink, size: 0.8 });
    var sol = S.tex([0, 3.95], 'I_3 = \\dfrac{12/2 + 4/2}{1 + 3/2 + 3/2} = ' + vn(I3, 0) + '\\ \\text{A}', { color: K.yellow, size: 1.0 });
    var v1 = S.tex([-4.5, -3.5], 'I_1 = ' + sn(I1, 0) + '\\ \\text{A}', { color: K.orange, size: 1.0 }), v2 = S.tex([0, -3.5], 'I_2 = ' + sn(I2, 0) + '\\ \\text{A}', { color: K.red, size: 1.0 }), v3 = S.tex([4.5, -3.5], 'I_3 = ' + sn(I3, 0) + '\\ \\text{A}', { color: K.orange, size: 1.0 });
    var chk = S.tex([0, 3.95], 'I_1 + I_2 = ' + sn(I1, 0) + ' + (' + sn(I2, 0) + ') = ' + sn(I1 + I2, 0) + ' = I_3', { color: K.yellow, size: 1.0 });
    var outer = e1 - I1 * R1 + I2 * R2 - e2;
    var chk2 = S.tex([0, -4.4], '\\text{vòng ngoài: } 12 - 2\\cdot' + sn(I1, 0) + ' + 2\\cdot(' + sn(I2, 0) + ') - 4 = ' + vn(outer, 0), { color: K.white, size: 0.85 });
    var fin = S.tex([0, 3.95], '\\sum I_{\\text{vào}} = \\sum I_{\\text{ra}},\\qquad \\sum \\Delta V = 0', { color: K.yellow, size: 1.2 });
    S.step('Tại một <b>nút</b> (chỗ nối từ ba dây trở lên), điện tích không tích tụ. Hai dây đưa dòng vào $3$ A và $2$ A; một dây đưa ra $1{,}5$ A. Dây còn lại đưa ra bao nhiêu?',
      [S.create(node), S.create([a1, a2, o1, o2], { delay: 0.4 }), S.fadeIn([t1, t2, t3, t4, inT, outT], { delay: 1.2 })]);
    S.step('<b>Định luật nút</b>: tổng dòng vào bằng tổng dòng ra (bảo toàn điện tích). Ở đây $3 + 2 = 1{,}5 + I_x$, suy ra $I_x = ' + vn(oB, 1) + '$ A.',
      [S.write(s1), S.write(s2, { delay: 1.6 }), S.fadeOut(s1, { delay: 1.4, dur: 0.3 }), S.retex(t4, 'I_x = ' + vn(oB, 1) + '\\ \\text{A}', { delay: 1.8 }), S.indicate(o2, { delay: 2, dur: 1.2 })], { wait: 0.8 });
    S.step('Áp dụng cho mạch có hai nút $A$, $B$ và ba nhánh: $\\varepsilon_1 = 12$ V, $R_1 = 2\\ \\Omega$; $\\varepsilon_2 = 4$ V, $R_2 = 2\\ \\Omega$; nhánh giữa $R_3 = 3\\ \\Omega$.',
      [S.fadeOut(part1.concat([s2]), { dur: 0.6 }), S.lag(S.create(wires, { dur: 1 }), 0.1, 0.7), S.create([c1, c2, q1, q2, q3], { delay: 1.4 }), S.create([nA, nB], { delay: 1.8 }), S.fadeIn(lab, { delay: 2 })]);
    S.step('Chọn chiều dòng giả định: $I_1$, $I_2$ đi lên (vào nút $A$), $I_3$ đi xuống qua $R_3$.',
      [S.create([b1, b2, b3]), S.fadeIn([n1, n2, n3], { delay: 0.5 })]);
    S.step('Phương trình <b>nút</b> tại $A$: dòng vào $I_1 + I_2$ bằng dòng ra $I_3$.',
      [S.write(eqN), S.indicate(nA, { delay: 0.8 })]);
    S.step('Hai phương trình <b>vòng</b>, cho vòng trái và vòng phải. Ba ẩn, ba phương trình: giải được.',
      [S.fadeOut(eqN, { dur: 0.4 }), S.fadeIn([loopL, loopR], { delay: 0.3 }), S.write(eqL, { delay: 0.6 }), S.write(eqR, { delay: 1.4 })], { wait: 0.8 });
    S.step('Giải hệ: $I_3 = ' + vn(I3, 0) + '$ A, $I_1 = ' + vn(I1, 0) + '$ A, $I_2 = ' + sn(I2, 0) + '$ A. <b>Dòng âm</b>: dòng thật qua nhánh $2$ đi <b>xuống</b> (nguồn $\\varepsilon_2$ bị nạp).',
      [S.fadeOut([eqL, eqR, loopL, loopR], { dur: 0.5 }), S.write(sol, { delay: 0.5 }), S.set(w, { v: 1 }, { dur: 3, delay: 1, ease: 'inOut' }), S.fadeIn([v1, v2, v3], { delay: 1.5 })], { wait: 1 });
    S.step('Kiểm tra: tại nút $A$, $I_1 + I_2 = 3 + (-1) = 2 = I_3$; vòng ngoài đi qua cả hai nguồn cũng cho tổng bằng $0$.',
      [S.fadeOut(sol, { dur: 0.4 }), S.write(chk, { delay: 0.5 }), S.write(chk2, { delay: 1.5 })], { wait: 1 });
    S.step('Tổng kết: <b>nút</b> — bảo toàn điện tích; <b>vòng</b> — bảo toàn năng lượng. Hai quy tắc đủ để giải mọi mạch nhiều nhánh.',
      [S.fadeOut([chk, chk2], { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.8, dur: 1.2 })], { wait: 1.5 });
  }
});
