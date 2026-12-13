/* Hoạt hình ch13 bài 7: vẽ đồ thị P(x)=(x+2)(x−1)²(x−3) từ nghiệm, bội, dấu và hai đầu */
GeoAnim.register('ch13_do_thi_tu_nghiem', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = function (x) { return (x + 2) * (x - 1) * (x - 1) * (x - 3); };
    var X0 = -0.9, sx = 1.8, ky = 8, Y0 = -0.2;
    var gx = function (x) { return X0 + sx * x; }, gy = function (y) { return Y0 + y / ky; };
    var xax = S.arrow([-7.6, Y0], [7.6, Y0], { color: K.grey, width: 1.5 });
    var tt = S.tex([0, 4.5], 'P(x) = (x+2)(x-1)^2(x-3)', { color: K.white, size: 1.2 });
    var roots = [[-2, 1, K.orange], [1, 2, K.purple], [3, 1, K.orange]];
    var rp = roots.map(function (r) { return S.point([gx(r[0]), Y0], { color: r[2], r: 7, label: String(r[0]), labelDir: [0, -0.7] }); });
    var ml = [S.tex([gx(-2), Y0 + 0.9], '\\text{bội }1', { color: K.orange, size: 0.85 }), S.tex([gx(1), Y0 + 0.9], '\\text{bội }2', { color: K.purple, size: 0.85 }), S.tex([gx(3), Y0 + 0.9], '\\text{bội }1', { color: K.orange, size: 0.85 })];
    // end arrows
    var eL = S.arrow([gx(-3.2), gy(8)], [gx(-3.4), gy(30)], { color: K.yellow, width: 3 });
    var eR = S.arrow([gx(4.1), gy(8)], [gx(4.3), gy(30)], { color: K.yellow, width: 3 });
    var endT = S.tex([0, 3.9], '\\deg 4,\\ a=1>0:\\ \\text{hai đầu cùng lên}', { color: K.yellow, size: 1 });
    // sign intervals
    var iv = [[-3.4, -2, '+', K.green], [-2, 1, '-', K.red], [1, 3, '-', K.red], [3, 4.4, '+', K.green]];
    var bars = iv.map(function (v) { return S.segment([gx(v[0]), Y0 - 0.12], [gx(v[1]), Y0 - 0.12], { color: v[3], width: 6 }); });
    var sg = iv.map(function (v) { return S.tex([gx((v[0] + v[1]) / 2), Y0 - 1.0], v[2] === '+' ? '+' : '-', { color: v[3], size: 1.3 }); });
    var sgT = S.text([0, -4.4], 'Qua nghiệm bội lẻ: đổi dấu. Qua nghiệm bội chẵn: giữ dấu.', { color: K.text });
    var gr = S.graph(function (X) { return gy(P((X - X0) / sx)); }, gx(-2.55), gx(3.7), { color: K.blue, width: 3 });
    var y0p = S.point([gx(0), gy(P(0))], { color: K.yellow, r: 6, label: 'P(0)=' + P(0), labelDir: [1.9, -0.8] });
    var yax = S.segment([gx(0), Y0 - 2.5], [gx(0), Y0 + 3.5], { color: K.grey, width: 1.5 });
    var cutT = S.text([0, 3.3], 'bội lẻ: <b>cắt</b> &nbsp; bội chẵn: <b>chạm</b> rồi quay lại', { color: K.text });

    S.step('Phác họa đồ thị của $P(x)=(x+2)(x-1)^2(x-3)$. Bước 1: tìm <b>nghiệm</b> và <b>bội</b>: $-2$, $3$ (bội $1$) và $1$ (bội $2$).',
      [S.write(tt), S.create(xax), S.lag(rp.map(function (p) { return S.create(p); }), 0.5, 0.6), S.lag(ml.map(function (m) { return S.fadeIn(m); }), 0.4, 1.6)]);
    S.step('Bước 2: <b>hai đầu</b>. Bậc $4$ chẵn, hệ số cao nhất $1>0$ nên đồ thị đi lên ở cả hai đầu.',
      [S.create(eL), S.create(eR), S.write(endT, { delay: 0.5 })]);
    S.step('Bước 3: <b>dấu</b>. Bên phải nhất là $+$ (dấu hệ số cao nhất). Qua $3$ (bội lẻ) đổi dấu, qua $1$ (bội chẵn) <b>không</b> đổi dấu, qua $-2$ đổi dấu.',
      [S.fadeOut(endT, { dur: 0.4 }), S.lag(bars.map(function (b) { return S.create(b); }), 0.4, 0.4), S.lag(sg.map(function (g) { return S.fadeIn(g); }), 0.4, 0.8), S.fadeIn(sgT, { delay: 1.8 })]);
    S.step('Bước 4: nối lại. Cắt trục tại $-2$ và $3$, chỉ <b>chạm</b> trục tại $1$ rồi quay xuống (vì dấu không đổi).',
      [S.fadeOut([eL, eR, sgT], { dur: 0.5 }), S.create(gr, { dur: 3, delay: 0.3 }), S.fadeIn(cutT, { delay: 2 })]);
    S.step('Bước 5: giao với trục tung. $P(0)=2\\cdot1\\cdot(-3)=' + P(0) + '$.',
      [S.fadeIn(yax), S.create(y0p, { delay: 0.3 })]);
    S.step('<b>Tóm lại:</b> nghiệm và bội cho chỗ cắt hay chạm trục; dấu xét theo khoảng; bậc và hệ số cao nhất cho hai đầu. Bậc $4$ có tối đa $3$ cực trị.',
      [S.indicate(gr), S.indicate(rp, { delay: 0.4 })], { wait: 1.2 });
  }
});
