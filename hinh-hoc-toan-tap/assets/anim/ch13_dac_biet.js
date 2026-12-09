/* Hoạt hình ch13 bài 5: tam giác vuông cân (nửa hình vuông) và tam giác 30-60-90 (nửa tam giác đều) */
GeoAnim.register('ch13_dac_biet', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s2 = Math.SQRT2, s3 = Math.sqrt(3);
    if (Math.abs(Math.hypot(1, 1) - s2) > 1e-12 || Math.abs(Math.sqrt(4 - 1) - s3) > 1e-12) throw new Error('so lieu');
    /* ---- Phần 1: hình vuông cạnh 1 (đơn vị = 4) ---- */
    var u = 4, P = [-7, -3.5];
    function q(x, y) { return [P[0] + u * x, P[1] + u * y]; }
    var sq = S.polygon([q(0, 0), q(1, 0), q(1, 1), q(0, 1)], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var diag = S.segment(q(0, 0), q(1, 1), { color: K.yellow, width: 5 });
    var half = S.polygon([q(0, 0), q(1, 0), q(1, 1)], { color: K.white, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var rA = S.angle(q(1, 1), q(1, 0), q(0, 0), { right: true, r: 0.4, color: K.white, width: 2 });
    var a45 = S.angle(q(1, 0), q(0, 0), q(1, 1), { r: 1.0, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '45^\\circ' });
    var a45b = S.angle(q(0, 0), q(1, 1), q(1, 0), { r: 0.8, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '45^\\circ' });
    var l1 = S.tex(q(0.5, -0.14), '1', { color: K.green, size: 1 });
    var l2 = S.tex(q(1.1, 0.5), '1', { color: K.blue, size: 1 });
    var l3 = S.tex(q(0.38, 0.62), '\\sqrt{2}', { color: K.yellow, size: 1 });
    var ra1 = S.tex([-4.6, 3.9], '1 : 1 : \\sqrt{2}', { color: K.yellow, size: 1.3 });
    /* ---- Phần 2: tam giác đều cạnh 2 (đơn vị = 3) ---- */
    var v = 3, Q = [-7, -3.5];
    function w(x, y) { return [Q[0] + v * x, Q[1] + v * y]; }
    var tB = w(0, 0), tD = w(2, 0), tA = w(1, s3), tM = w(1, 0);
    var eq = S.polygon([tB, tD, tA], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var alt = S.segment(tA, tM, { color: K.yellow, width: 5 });
    var hf = S.polygon([tB, tM, tA], { color: K.white, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var rM = S.angle(tA, tM, tB, { right: true, r: 0.4, color: K.white, width: 2 });
    var a60 = S.angle(tM, tB, tA, { r: 1.1, color: K.orange, fill: K.orange, fillOpacity: 0.25, label: '60^\\circ' });
    var a30 = S.angle(tB, tA, tM, { r: 1.3, color: K.purple, fill: K.purple, fillOpacity: 0.25, label: '30^\\circ' });
    var pM = S.tex([tM[0] + 0.4, tM[1] + 0.45], 'M', { color: K.white });
    var pB = S.tex([tB[0] - 0.5, tB[1] - 0.1], 'B', { color: K.white }), pD = S.tex([tD[0] + 0.5, tD[1] - 0.1], 'D', { color: K.white }), pA = S.tex([tA[0], tA[1] + 0.5], 'A', { color: K.white });
    var base = S.tex(w(1, -0.22), '2', { color: K.muted, size: 0.9 });
    var m1 = S.tex(w(0.5, -0.2), '1', { color: K.green, size: 1 });
    var m2 = S.tex(w(1.12, s3 / 2), '\\sqrt{3}', { color: K.blue, size: 1 });
    var m3 = S.tex(w(0.38, s3 / 2 + 0.1), '2', { color: K.yellow, size: 1 });
    var ra2 = S.tex([-4.6, 3.9], '1 : \\sqrt{3} : 2', { color: K.yellow, size: 1.3 });
    /* ---- Bảng ---- */
    function tbl(rows) {
      return '\\begin{array}{c|ccc}\\alpha & \\sin\\alpha & \\cos\\alpha & \\tan\\alpha \\\\ \\hline ' + rows.join('\\\\') + '\\end{array}';
    }
    var r30 = '30^\\circ & \\frac{1}{2} & \\frac{\\sqrt{3}}{2} & \\frac{\\sqrt{3}}{3}';
    var r45 = '45^\\circ & \\frac{\\sqrt{2}}{2} & \\frac{\\sqrt{2}}{2} & 1';
    var r60 = '60^\\circ & \\frac{\\sqrt{3}}{2} & \\frac{1}{2} & \\sqrt{3}';
    var T = S.tex([4.8, 0.2], tbl([r45]), { color: K.white, size: 1.0 });
    var calc1 = S.tex([4.8, 3.2], '\\sin 45^\\circ = \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\approx ' + S.fmt(1 / s2, 3), { color: K.orange, size: 0.85 });
    var calc2 = S.tex([4.8, 3.2], '\\sin 30^\\circ = \\dfrac{1}{2},\\ \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}', { color: K.purple, size: 0.85 });
    var pyth1 = S.tex([4.8, -3.0], '\\sqrt{1^2 + 1^2} = \\sqrt{2}', { color: K.yellow, size: 1.0 });
    var pyth2 = S.tex([4.8, -3.0], '\\sqrt{2^2 - 1^2} = \\sqrt{3}', { color: K.blue, size: 1.0 });

    S.step('Cắt một ô gạch vuông cạnh $1$ theo đường chéo. Ta bắt đầu từ hình vuông.',
      [S.create(sq, { dur: 1.4 }), S.write(l1, { delay: 0.8 }), S.write(l2, { delay: 1 })]);
    S.step('Đường chéo chia hình vuông thành hai tam giác <b>vuông cân</b> bằng nhau, mỗi góc nhọn là $45^\\circ$.',
      [S.create(diag), S.fadeIn(half, { delay: 0.8 }), S.create(rA, { delay: 1 }), S.create(a45, { delay: 1.3 }), S.create(a45b, { delay: 1.5 })]);
    S.step('Cạnh huyền là đường chéo: theo Pythagore $\\sqrt{1^2+1^2} = \\sqrt{2}$. Tỉ lệ ba cạnh là $1 : 1 : \\sqrt{2}$.',
      [S.write(pyth1), S.write(l3, { delay: 0.8 }), S.write(ra1, { delay: 1.4 }), S.indicate(diag, { delay: 1.4 })]);
    S.step('Từ tam giác này, theo định nghĩa: $\\sin 45^\\circ = \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$ và $\\tan 45^\\circ = 1$.',
      [S.write(calc1), S.write(T, { delay: 0.8 })]);
    S.step('Tiếp theo: một <b>tam giác đều</b> cạnh $2$ (mọi góc $60^\\circ$).',
      [S.fadeOut([sq, diag, half, rA, a45, a45b, l1, l2, l3, ra1, pyth1, calc1], { dur: 0.8 }), S.create(eq, { delay: 0.9, dur: 1.4 }), S.lag([S.write(pB), S.write(pD), S.write(pA)], 0.2, { delay: 1.2 }), S.write(base, { delay: 1.6 })], { wait: 0.3 });
    S.step('Kẻ <b>đường cao</b> $AM$: nó cũng là trung tuyến và phân giác. Tam giác đều bị cắt đôi thành hai tam giác vuông có góc $30^\\circ$ và $60^\\circ$.',
      [S.create(alt), S.write(pM, { delay: 0.5 }), S.fadeIn(hf, { delay: 0.8 }), S.create(rM, { delay: 1 }), S.create(a60, { delay: 1.3 }), S.create(a30, { delay: 1.5 }), S.write(m1, { delay: 1.2 })]);
    S.step('Cạnh huyền $AB = 2$, cạnh ngắn $BM = 1$ (nửa cạnh đáy), cạnh còn lại $AM = \\sqrt{2^2-1^2} = \\sqrt{3}$. Tỉ lệ $1 : \\sqrt{3} : 2$.',
      [S.write(pyth2), S.write(m3), S.write(m2, { delay: 0.6 }), S.write(ra2, { delay: 1.4 }), S.indicate(alt, { delay: 1.4 })]);
    S.step('Suy ra: $\\sin 30^\\circ = \\dfrac{1}{2}$, $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2}$, $\\tan 30^\\circ = \\dfrac{\\sqrt{3}}{3}$; còn góc $60^\\circ$ thì đổi vai sin và cos.',
      [S.write(calc2), S.retex(T, tbl([r30, r45, r60]), { delay: 0.8 })]);
    S.step('<b>Ghi nhớ:</b> tam giác vuông cân có tỉ lệ cạnh $1:1:\\sqrt{2}$; tam giác $30^\\circ$–$60^\\circ$–$90^\\circ$ có tỉ lệ $1:\\sqrt{3}:2$ và bảng giá trị bên phải.',
      [S.indicate(T, { dur: 1.2 }), S.indicate(ra2, { delay: 0.5 })], { wait: 1.5 });
  }
});
