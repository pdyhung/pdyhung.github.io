/* Hoạt hình ch03 bài 5: mạch hỗn hợp R1 nối tiếp (R2 // R3) — thu gọn rồi mở ra */
GeoAnim.register('ch03_mach_hon_hop', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var U = 12, R1 = 4, R2 = 6, R3 = 12;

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

    var R23 = R2 * R3 / (R2 + R3), Rt = R1 + R23, I = U / Rt, U1 = I * R1, U23 = U - U1, I2 = U23 / R2, I3 = U23 / R3;
    function vn(x, d) { return S.fmt(x, d).replace('{,}', ','); }
    function pl(a, o) { return a.map(function (p) { return S.polyline(p, { color: K.grey, width: 3 }); }); }
    var main = pl([[[-7, -0.48], [-7, -2.2], [2, -2.2], [2, -0.7]], [[-7, -0.12], [-7, 2.2], [-5, 2.2]], [[-3.4, 2.2], [2, 2.2], [2, 0.7]]]);
    var bat = cell(-7, -0.3, true, K.green), lE = S.tex([-6.0, -0.3], '12\\ \\text{V}', { color: K.green, size: 0.8 });
    var r1 = rect(-4.2, 2.2, 1.6, 0.6, K.purple), l1 = S.tex([-4.2, 2.95], 'R_1 = 4\\ \\Omega', { color: K.purple, size: 0.8 });
    var r2 = rect(2, 0, 0.6, 1.4, K.teal), l2 = S.tex([2.6, 0], 'R_2 = 6\\ \\Omega', { color: K.teal, size: 0.8, anchor: 'left' });
    var r3 = rect(5.4, 0, 0.6, 1.4, K.pink), l3 = S.tex([6.0, 0], 'R_3 = 12\\ \\Omega', { color: K.pink, size: 0.8, anchor: 'left' });
    var ext = pl([[[2, 2.2], [5.4, 2.2], [5.4, 0.7]], [[2, -2.2], [5.4, -2.2], [5.4, -0.7]]]);
    var nA = S.point([2, 2.2], { color: K.white, r: 5, label: 'A', labelDir: [-0.4, 0.4] }), nB = S.point([2, -2.2], { color: K.white, r: 5, label: 'B', labelDir: [-0.4, -0.45] });
    var blk = S.polygon([[1.2, -2.7], [7.7, -2.7], [7.7, 1.55], [1.2, 1.55]], { color: K.yellow, width: 2, dash: 7, fill: K.yellow, fillOpacity: 0.06 });
    var blkL = S.text([4.4, 1.95], 'cùng nối vào $A$ và $B$', { color: K.yellow, size: 0.8 });
    var f23 = S.tex([0, -3.6], '\\dfrac{1}{R_{23}} = \\dfrac{1}{6} + \\dfrac{1}{12} = \\dfrac{1}{' + vn(R23, 0) + '}\\ \\Rightarrow\\ R_{23} = ' + vn(R23, 0) + '\\ \\Omega', { color: K.yellow, size: 1.0 });
    var ftd = S.tex([0, -4.5], 'R_{\\text{td}} = R_1 + R_{23} = 4 + 4 = ' + vn(Rt, 0) + '\\ \\Omega,\\quad I = \\dfrac{12}{' + vn(Rt, 0) + '} = ' + vn(I, 1) + '\\ \\text{A}', { color: K.yellow, size: 1.0 });
    var Ia = S.arrow([-6.5, 2.2], [-5.6, 2.2], { color: K.orange, width: 4 }), Il = S.tex([-6.1, 2.8], 'I', { color: K.orange });
    var u1 = S.tex([-4.2, 1.45], 'U_1 = ' + vn(U1, 0) + '\\ \\text{V}', { color: K.green, size: 0.8 });
    var u23 = S.tex([2.6, -1.0], 'U_{23} = ' + vn(U23, 0) + '\\ \\text{V}', { color: K.green, size: 0.8, anchor: 'left' });
    var fU = S.tex([0, 3.95], 'U_1 = IR_1 = ' + vn(U1, 0) + '\\ \\text{V},\\quad U_{23} = 12 - U_1 = ' + vn(U23, 0) + '\\ \\text{V}', { color: K.green, size: 0.95 });
    var fI = S.tex([0, 3.95], 'I_2 = \\dfrac{U_{23}}{R_2} = ' + vn(I2, 0) + '\\ \\text{A},\\quad I_3 = \\dfrac{U_{23}}{R_3} = ' + vn(I3, 1) + '\\ \\text{A}', { color: K.orange, size: 0.95 });
    var a2 = S.arrow([1.4, 0.6], [1.4, 0.6 - 1.2 * I2], { color: K.orange, width: 4 }), al2 = S.tex([0.9, 0], 'I_2', { color: K.orange, size: 0.9 });
    var a3 = S.arrow([4.85, 0.6], [4.85, 0.6 - 1.2 * I3], { color: K.orange, width: 4 }), al3 = S.tex([4.5, 0], 'I_3', { color: K.orange, size: 0.9 });
    var chk = S.tex([0, 3.95], 'I_2 + I_3 = ' + vn(I2, 0) + ' + ' + vn(I3, 1) + ' = ' + vn(I2 + I3, 1) + '\\ \\text{A} = I', { color: K.yellow, size: 1.0 });
    var s1 = S.tex([0, 3.95], '\\text{nối tiếp: } R = \\sum R_i \\qquad \\text{song song: } \\dfrac{1}{R} = \\sum \\dfrac{1}{R_i}', { color: K.yellow, size: 1.0 });
    S.step('Mạch hỗn hợp: nguồn $12$ V, $R_1 = 4\\ \\Omega$ nối tiếp với hai điện trở $R_2 = 6\\ \\Omega$ và $R_3 = 12\\ \\Omega$. Làm sao tính dòng điện?',
      [S.lag(S.create(main, { dur: 1 }), 0.15), S.create(bat, { delay: 0.5 }), S.fadeIn(lE, { delay: 0.9 }), S.create([r1, r2, r3], { delay: 1 }), S.create(ext, { delay: 1.2 }), S.fadeIn([l1, l2, l3], { delay: 1.8 })]);
    S.step('Bước 1: nhận ra $R_2$, $R_3$ <b>song song</b> (cùng nối vào hai nút $A$, $B$). $\\dfrac{1}{R_{23}} = \\dfrac16 + \\dfrac1{12} = \\dfrac14$, nên $R_{23} = 4\\ \\Omega$.',
      [S.create([nA, nB]), S.create(blk, { delay: 0.5 }), S.fadeIn(blkL, { delay: 0.8 }), S.write(f23, { delay: 1.2 })]);
    S.step('<b>Thu gọn</b>: thay cụm song song bằng một điện trở $R_{23} = 4\\ \\Omega$.',
      [S.fadeOut([r3, l3, blk, blkL].concat(ext), { dur: 0.8 }), S.set(r2, { color: K.yellow }, { delay: 0.5, dur: 1 }), S.retex(l2, 'R_{23} = 4\\ \\Omega', { delay: 0.6 }), S.set(l2, { color: K.yellow }, { delay: 0.6, dur: 0.6 })]);
    S.step('Bước 2: $R_1$ nối tiếp $R_{23}$ nên $R_{\\text{td}} = 4 + 4 = 8\\ \\Omega$. Dòng tổng $I = U/R_{\\text{td}} = ' + vn(I, 1) + '$ A.',
      [S.create([Ia, Il]), S.write(ftd, { delay: 0.8 })], { wait: 0.8 });
    S.step('<b>Mở ra</b>: $I$ chạy qua $R_1$ nên $U_1 = IR_1 = ' + vn(U1, 0) + '$ V; phần còn lại $U_{23} = 12 - ' + vn(U1, 0) + ' = ' + vn(U23, 0) + '$ V đặt lên cụm song song.',
      [S.fadeOut([f23, ftd], { dur: 0.5 }), S.write(fU, { delay: 0.5 }), S.fadeIn([u1, u23], { delay: 1 }), S.indicate(r1, { delay: 1.2 })], { wait: 0.8 });
    S.step('Trả lại hai nhánh: mỗi nhánh có hiệu điện thế $' + vn(U23, 0) + '$ V nên $I_2 = ' + vn(I2, 0) + '$ A, $I_3 = ' + vn(I3, 1) + '$ A. Điện trở nhỏ nhận dòng lớn hơn.',
      [S.fadeOut(fU, { dur: 0.4 }), S.set(r2, { color: K.teal }, { dur: 0.8 }), S.set(l2, { color: K.teal }, { dur: 0.8 }), S.retex(l2, 'R_2 = 6\\ \\Omega', { delay: 0.3 }), S.fadeIn([r3, l3], { delay: 0.5 }), S.fadeIn(ext, { delay: 0.5 }), S.fadeOut(u23, { dur: 0.3 }),
       S.write(fI, { delay: 1 }), S.create([a2, a3], { delay: 1.5 }), S.fadeIn([al2, al3], { delay: 1.7 })], { wait: 1 });
    S.step('Kiểm tra: dòng qua hai nhánh cộng lại đúng bằng dòng tổng, $' + vn(I2, 0) + ' + ' + vn(I3, 1) + ' = ' + vn(I, 1) + '$ A.',
      [S.fadeOut(fI, { dur: 0.4 }), S.write(chk, { delay: 0.5 }), S.indicate([Ia, a2, a3], { delay: 1.2 })], { wait: 1 });
    S.step('Tổng kết: nối tiếp thì cộng điện trở; song song thì cộng nghịch đảo. Giải mạch hỗn hợp: <b>thu gọn</b> về một điện trở, rồi <b>mở ra</b>.',
      [S.fadeOut(chk, { dur: 0.4 }), S.write(s1, { delay: 0.5 }), S.indicate(s1, { delay: 1.8, dur: 1.2 })], { wait: 1.5 });
  }
});
