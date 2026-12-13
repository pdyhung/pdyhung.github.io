/* Hoạt hình ch14 bài 1: lũy thừa số mũ nguyên (nhân lặp, cộng số mũ) và căn là phép ngược */
GeoAnim.register('ch14_luy_thua_so_mu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var i, row = [], mulL = [], divL = [], rowAll = [];
    function X(n) { return -6.65 + 1.9 * (n + 3); }
    function valTex(n) { return n >= 0 ? String(Math.pow(2, n)) : '\\dfrac{1}{' + Math.pow(2, -n) + '}'; }
    for (var n = -3; n <= 4; n++) {
      var v = S.tex([X(n), 2.4], valTex(n), { color: n < 0 ? K.orange : K.white, size: 1.05 });
      var l = S.tex([X(n), 3.7], '2^{' + n + '}', { color: n < 0 ? K.orange : K.blue, size: 1 });
      row.push([l, v]); rowAll.push(l, v);
      if (n < 4) {
        var neg = n < 0;
        var t = S.tex([X(n) + 0.95, 1.3], neg ? '\\div 2' : '\\times 2', { color: neg ? K.orange : K.green, size: 0.85 });
        (neg ? divL : mulL).push(t); rowAll.push(t);
      }
    }
    // n >= 0 : chỉ số 3..7 ; n < 0 : chỉ số 0..2
    var pos = [], neg2 = [];
    for (i = 3; i < 8; i++) pos.push(row[i][0], row[i][1]);
    for (i = 0; i < 3; i++) neg2.push(row[i][0], row[i][1]);
    var mulPos = mulL.slice(); // các nhãn ×2 (n = 0..3)
    var divNeg = divL.slice(); // các nhãn ÷2 (n = -3..-1)
    // bước 3: nhân cùng cơ số
    function sq(cx, cy, col, label) {
      var m = S.polygon([[cx - 0.5, cy - 0.5], [cx + 0.5, cy - 0.5], [cx + 0.5, cy + 0.5], [cx - 0.5, cy + 0.5]], { color: col, fill: col, fillOpacity: 0.3, width: 2.5 });
      var t = S.tex([cx, cy], label, { color: K.white, size: 1 });
      return [m, t];
    }
    var A = [], Bq = [];
    for (i = 0; i < 5; i++) { var q = sq(-3.2 + 1.3 * i, -0.6, i < 3 ? K.blue : K.green, '2'); (i < 3 ? A : Bq).push(q[0], q[1]); }
    var cA = S.tex([-1.9, -1.8], '3\\text{ thừa số}', { color: K.blue, size: 0.9 });
    var cB = S.tex([1.35, -1.8], '2\\text{ thừa số}', { color: K.green, size: 0.9 });
    var m = 3, nn = 2;
    var r1 = S.tex([0, -3.2], '2^{' + m + '}\\cdot 2^{' + nn + '}=2^{' + m + '+' + nn + '}=2^{' + (m + nn) + '}=' + Math.pow(2, m + nn), { color: K.yellow, size: 1.2 });
    // bước 4: lũy thừa của lũy thừa
    var G = [];
    for (var rr = 0; rr < 2; rr++) for (i = 0; i < 3; i++) { var q2 = sq(-1.3 + 1.3 * i, 0.1 - 1.3 * rr, rr ? K.purple : K.blue, '2'); G.push(q2[0], q2[1]); }
    var r2 = S.tex([0, -3.2], '(2^{3})^{2}=2^{3\\cdot 2}=2^{6}=' + Math.pow(2, 6), { color: K.yellow, size: 1.2 });
    // bước 5: căn là phép ngược
    var cells = [], CS = 0.5, X0 = -7.2, Y0 = -2.2;
    for (i = 0; i < 49; i++) {
      var cx = X0 + (i % 7) * CS, cy = Y0 + Math.floor(i / 7) * CS;
      cells.push(S.polygon([[cx, cy], [cx + CS, cy], [cx + CS, cy + CS], [cx, cy + CS]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 1.2 }));
    }
    var sideL = S.tex([X0 + 3.5 * CS, Y0 - 0.0 + 7 * CS + 0.45], '7', { color: K.green, size: 1.05 });
    var areaL = S.tex([X0 + 3.5 * CS, Y0 + 3.5 * CS], '49', { color: K.white, size: 1.3 });
    var rt1 = S.tex([3.2, 1.2], '7^{2}=49\\;\\Longleftrightarrow\\;\\sqrt{49}=7', { color: K.yellow, size: 1.1 });
    var rt2 = S.tex([3.2, -0.2], '\\sqrt[3]{-8}=-2,\\quad \\sqrt[4]{81}=3', { color: K.green, size: 1.05 });
    // bước 6: ước lượng căn
    var L0 = 5.6, L1 = 8.4, NX = function (x) { return -6 + (x - L0) / (L1 - L0) * 12; };
    var nl = S.segment([NX(L0), -1.0], [NX(L1), -1.0], { color: K.white, width: 2.5 });
    var tk = [], tl = [];
    [6, 7, 8].forEach(function (k) {
      tk.push(S.segment([NX(k), -0.85], [NX(k), -1.15], { color: K.white, width: 2 }));
      tl.push(S.tex([NX(k), -1.7], String(k), { color: K.white, size: 0.95 }));
    });
    var s50 = Math.sqrt(50);
    var Pt = S.point([NX(s50), -1.0], { color: K.yellow, r: 7 });
    var sl = S.tex([NX(s50), -0.1], '\\sqrt{50}\\approx ' + S.fmt(s50, 2), { color: K.yellow, size: 1.05 });
    var rngL = S.tex([0, 2.4], '7^{2}<50<8^{2}\\;\\Rightarrow\\; 7<\\sqrt{50}<8', { color: K.white, size: 1.0 });
    // tổng kết
    var s1 = S.tex([0, 3.3], 'a^{m}\\cdot a^{n}=a^{m+n}\\qquad (a^{m})^{n}=a^{mn}', { color: K.yellow, size: 1.25 });
    var s2 = S.tex([0, 1.9], 'a^{0}=1\\qquad a^{-n}=\\dfrac{1}{a^{n}}', { color: K.orange, size: 1.25 });
    var s3 = S.tex([0, 0.4], '\\sqrt[n]{a}\\text{ là phép ngược của }a^{n}', { color: K.green, size: 1.2 });

    S.step('Gấp đôi liên tiếp: $2^{1}=2$, $2^{2}=4$, $2^{3}=8$… Mỗi bước sang phải ta <b>nhân 2</b>.',
      [S.lag(S.fadeIn(pos, { shift: [0, 0.3] }), 0.12), S.lag(S.fadeIn(mulPos, { shift: [0, 0.2] }), 0.2, 0.8)]);
    S.step('Đi ngược sang trái thì <b>chia 2</b>. Vì thế $2^{0}=1$ và $2^{-n}=\\dfrac{1}{2^{n}}$.',
      [S.lag(S.fadeIn(neg2.reverse(), { shift: [0, 0.3] }), 0.12), S.lag(S.fadeIn(divNeg, { shift: [0, 0.2] }), 0.2, 0.6), S.indicate(row[3][1], { delay: 1.4 })]);
    S.step('Nhân cùng cơ số: $2^{3}\\cdot 2^{2}$ có $3+2=5$ thừa số $2$, nên bằng $2^{5}$. <b>Số mũ cộng lại.</b>',
      [S.fadeOut(rowAll, { dur: 0.5 }), S.lag(S.fadeIn(A.concat(Bq), { scale: 0.3 }), 0.12, 0.5), S.fadeIn([cA, cB], { delay: 1.4 }), S.write(r1, { delay: 1.8 })]);
    S.step('Lũy thừa của lũy thừa: $(2^{3})^{2}$ là $2$ nhóm, mỗi nhóm $3$ thừa số, tức $3\\cdot 2=6$ thừa số. <b>Số mũ nhân lại.</b>',
      [S.fadeOut(A.concat(Bq, [cA, cB, r1]), { dur: 0.5 }), S.lag(S.fadeIn(G, { scale: 0.3 }), 0.1, 0.6), S.write(r2, { delay: 1.8 })]);
    S.step('Căn là phép <b>ngược</b>: hình vuông diện tích $49$ có cạnh $\\sqrt{49}=7$. Tương tự với căn bậc $3$, $4$, $5$…',
      [S.fadeOut(G.concat([r2]), { dur: 0.5 }), S.lag(S.create(cells, { dur: 0.4 }), 0.03, 0.4), S.write(areaL, { delay: 1.8 }), S.write(sideL, { delay: 2.2 }), S.write(rt1, { delay: 2.4 }), S.write(rt2, { delay: 3.4 })]);
    S.step('Căn không chính phương thì kẹp giữa hai số nguyên: vì $49<50<64$ nên $7<\\sqrt{50}<8$ (gần $7$ hơn).',
      [S.fadeOut(cells.concat([areaL, sideL, rt1, rt2]), { dur: 0.5 }), S.create([nl].concat(tk), { delay: 0.5 }), S.fadeIn(tl, { delay: 0.8 }), S.write(rngL, { delay: 1.0 }), S.create(Pt, { delay: 1.8 }), S.write(sl, { delay: 2.0 })]);
    S.step('Tổng kết: nhân thì <b>cộng</b> số mũ, lũy thừa của lũy thừa thì <b>nhân</b> số mũ; căn là phép ngược của lũy thừa.',
      [S.fadeOut(tk.concat(tl, [nl, Pt, sl, rngL]), { dur: 0.5 }), S.write(s1, { delay: 0.6 }), S.write(s2, { delay: 1.6 }), S.write(s3, { delay: 2.6 }), S.indicate(s1, { delay: 3.8 })], { wait: 1.2 });
  }
});
