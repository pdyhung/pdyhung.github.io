/* Hoạt hình ch02 bài 3: cầu 6 khoang, tải 10 kN tại 5 nút dưới; cắt khoang 3. */
GeoAnim.register('ch02_mat_cat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 0.68, d = S.value(0), Q = function (x, y) { return [-6.1 + x * s, -0.6 + y * s]; };
    var XY = { A: [0, 0], B: [3, 0], C: [6, 0], D: [9, 0], E: [12, 0], F: [15, 0], G: [18, 0], H: [3, 4], I: [6, 4], J: [9, 4], K: [12, 4], L: [15, 4] };
    var trai = 'A B C H I'.split(' '), M = ['AB', 'BC', 'DE', 'EF', 'FG', 'HI', 'JK', 'KL', 'AH', 'LG', 'BH', 'CI', 'DJ', 'EK', 'FL', 'HC', 'KD', 'LE'];
    var at = function (k) { return function () { var p = Q(XY[k][0], XY[k][1]); return [p[0] + (trai.indexOf(k) >= 0 ? -d.s.v : d.s.v), p[1]]; }; };
    var bars = M.map(function (m) { return S.segment(at(m[0]), at(m[1]), { color: K.white, width: 5 }); });
    var cut = ['IJ', 'ID', 'CD'].map(function (m) { return S.segment(at(m[0]), at(m[1]), { color: K.yellow, width: 6 }); });
    var lb = Object.keys(XY).map(function (k) { return S.tex(function () { var p = at(k)(); return XY[k][1] ? [p[0], p[1] + 0.4] : [p[0] - 0.35, p[1] - 0.4]; }, k, { size: 0.8 }); });
    var dn = function (k) { return S.arrow(at(k), function () { var p = at(k)(); return [p[0], p[1] - 1.1]; }, { color: K.blue, width: 5 }); };
    var tai = 'BCDEF'.split('').map(dn);
    var up = function (k) { return S.arrow(function () { var p = at(k)(); return [p[0], p[1] - 1.7]; }, at(k), { color: K.orange, width: 6 }); };
    var R = [up('A'), up('G')], tR = [S.tex(function () { var p = at('A')(); return [p[0] - 0.55, p[1] - 1.3]; }, '25', { color: K.orange }), S.tex(function () { var p = at('G')(); return [p[0] + 0.55, p[1] - 1.3]; }, '25', { color: K.orange })];
    var line = S.path([[-6.1 + 7.5 * s, 3.3], [-6.1 + 7.9 * s, 1.4], [-6.1 + 7.2 * s, -0.2], [-6.1 + 7.6 * s, -2]], { color: K.red, width: 4, dash: 8 });
    /* lực trên mặt cắt của nửa trái: IJ nén (đẩy vào I), ID kéo, CD kéo */
    var cutAt = function (a, b) { var p = XY[a], q = XY[b], w = (7.5 - p[0]) / (q[0] - p[0]); return [p[0] + w * (q[0] - p[0]), p[1] + w * (q[1] - p[1])]; };
    var force = function (a, b, keo) {
      var m = cutAt(a, b), u = [XY[b][0] - XY[a][0], XY[b][1] - XY[a][1]], l = Math.hypot(u[0], u[1]); u = [u[0] / l, u[1] / l];
      var base = function () { var p = Q(m[0], m[1]); return [p[0] - d.s.v, p[1]]; }, tip = function () { var p = base(); return [p[0] + 1.4 * u[0], p[1] + 1.4 * u[1]]; };
      return keo ? S.arrow(base, tip, { color: K.green, width: 7 }) : S.arrow(tip, base, { color: K.red, width: 7 });
    };
    var fI = force('I', 'J', false), fD = force('I', 'D', true), fC = force('C', 'D', true);
    var stub = function (a, b) { var m = cutAt(a, b), e = function () { var p = Q(m[0], m[1]); return [p[0] - d.s.v, p[1]]; }; return S.segment(at(a), e, { color: K.yellow, width: 6 }); };
    var stubs = [stub('I', 'J'), stub('I', 'D'), stub('C', 'D')];
    var e0 = S.tex([0, 4.3], '', { color: K.yellow });
    var e1 = S.tex([0, -3.6], '\\sum M_I = 0:\\ 4N_{CD} = 25\\cdot 6 - 10\\cdot 3 \\Rightarrow N_{CD} = 30', { color: K.green });
    var e2 = S.tex([0, -4.4], '\\sum M_D = 0:\\ N_{IJ} = -33{,}75 \\quad \\sum F_y = 0:\\ N_{ID} = 6{,}25', { color: K.yellow, size: 0.9 });
    S.step('Cầu giàn 6 khoang, mỗi nút dưới chịu 10 kN. Cần lực ba thanh ở khoang thứ ba.', [S.create(bars), S.create(cut), S.write(lb, { delay: 0.8 }), S.create(tai, { delay: 1.2 })]);
    S.step('Phản lực từ cả giàn: mỗi gối 25 kN.', [S.create(R), S.write(tR, { delay: 0.6 })]);
    S.step('Kẻ mặt cắt qua ba thanh $IJ$, $ID$, $CD$.', [S.create(line)]);
    S.step('Tách giàn làm hai. Phần nào cũng phải <b>cân bằng</b> riêng.', [S.fadeOut(line), S.fadeOut(cut), S.set(d, { v: 0.9 }, { dur: 1.8, delay: 0.3 })]);
    S.step('Ở phần trái, ba thanh bị cắt cho ba lực dọc.', [S.create(stubs), S.create([fI, fD, fC], { delay: 0.8 })]);
    S.step('Lấy mômen tại $I$: hai lực đi qua $I$ biến mất.', [S.write(e1)]);
    S.step('Mômen tại $D$ và tổng lực đứng cho hai ẩn còn lại. Mũi tên đỏ: thanh nén.', [S.write(e2)], { wait: 1.5 });
  }
});
