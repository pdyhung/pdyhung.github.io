/* Hoạt hình ch15 bài 4: log là số mũ, hàm ngược của hàm mũ (đối xứng qua y = x); số e từ lãi kép */
GeoAnim.register('ch15_log_so_e', {
  bbox: [-3.6, 5, 9.2, -3], axes: 'numbers',
  build: function (S, K) {
    var tm = S.value(0);
    var xs = []; for (var i = 0; i <= 120; i++) xs.push(-3.4 + i * (5.6 / 120)); // u từ -3,4 tới 2,2 (2^u tới 4,6)
    var fp = function (u) { return [u, Math.pow(2, u)]; };
    var expG = S.graph(function (x) { return Math.pow(2, x); }, -3.5, 2.2, { color: K.blue, width: 3 });
    var logC = S.path(function () {
      return xs.map(function (u) { var p = fp(u); return [p[0] * (1 - tm.s.v) + p[1] * tm.s.v, p[1] * (1 - tm.s.v) + p[0] * tm.s.v]; });
    }, { color: K.green, width: 3 });
    var diag = S.line([-3, -3], [4, 4], { color: K.grey, dash: 7, width: 2 });
    var P = S.point([2, 4], { color: K.yellow, r: 6, label: '(2;4)', labelDir: [-0.9, 0.35] });
    var Qm = S.point(function () { var a = 2 * (1 - tm.s.v) + 4 * tm.s.v, b = 4 * (1 - tm.s.v) + 2 * tm.s.v; return [a, b]; }, { color: K.yellow, r: 6 });
    var Ql = S.tex([5.3, 1.3], '(4;2)', { color: K.yellow, size: 0.85 });
    var lE = S.tex([-2.1, 3.9], 'y = 2^x', { color: K.blue, size: 1 });
    var lL = S.tex([7.3, 3.7], 'y = \\log_2 x', { color: K.green, size: 1 });
    var e1 = S.tex([6.0, -0.9], '2^2 = 4', { color: K.blue, size: 1.1 });
    var e2 = S.tex([6.0, -1.9], '\\log_2 4 = 2', { color: K.green, size: 1.1 });
    var pairs = [-2, -1, 0, 1].map(function (u) { return [u, Math.pow(2, u)]; });
    var pts = [];
    pairs.forEach(function (p) {
      pts.push(S.point(p, { color: K.blue, r: 4.5 }));
      pts.push(S.point([p[1], p[0]], { color: K.green, r: 4.5 }));
    });
    var seg = pairs.map(function (p) { return S.segment(p, [p[1], p[0]], { color: K.grey, dash: 4, width: 1.5 }); });
    var def = S.tex([5.7, -1.4], '\\log_b y = x \\iff b^x = y', { color: K.yellow, size: 1.15 });
    var ns = [1, 10, 100, 1000, 1000000], ev = [];
    ns.forEach(function (n, i) {
      var val = Math.pow(1 + 1 / n, n);
      ev.push(S.tex([6.9, 4.4 - i * 0.5], '(1 + \\tfrac{1}{' + (n >= 1000000 ? '10^6' : n) + '})^{' + (n >= 1000000 ? '10^6' : n) + '} = ' + S.fmt(val, 5), { color: K.orange, size: 0.72 }));
    });
    var eN = S.tex([6.9, 1.6], 'e = ' + S.fmt(Math.E, 5) + '\\ldots', { color: K.yellow, size: 1.05 });

    S.step('Câu hỏi: phải nâng $2$ lên lũy thừa mấy để được $4$? Đồ thị $y = 2^x$ cho biết $2^2 = 4$, nên đáp là $2$.',
      [S.create(expG, { dur: 1.6 }), S.write(lE, { delay: 1 }), S.create(P, { delay: 1.5 }), S.write(e1, { delay: 1.8 })]);
    S.step('Số mũ ấy gọi là <b>lô-ga-rit</b>: $\\log_2 4 = 2$. Lô-ga-rit chính là “số mũ cần tìm”.',
      [S.write(e2, { dur: 1.2 }), S.indicate(e2, { delay: 1.3 })]);
    S.step('Đổi vai $x$ và $y$: mỗi điểm $(a;c)$ trên $y = 2^x$ ứng với điểm $(c;a)$. Đó là phép <b>đối xứng qua đường $y = x$</b>.',
      [S.create(diag, { dur: 1.2 }), S.fadeIn(Qm, { delay: 1 })]);
    S.step('Lật đồ thị $y = 2^x$ qua $y = x$ — ta được đồ thị của $y = \\log_2 x$.',
      [S.fadeIn(logC, { dur: 0.1 }), S.set(tm, { v: 1, dur: 3.2, delay: 0.3, ease: 'inOut' }), S.write(lL, { delay: 3.4 }), S.write(Ql, { delay: 3.4 })], { wait: 0.5 });
    S.step('Bảng số cũng hoán đổi: $2^{-2}=0{,}25,\\ 2^{-1}=0{,}5,\\ 2^0=1,\\ 2^1=2$ ứng với $\\log_2 0{,}25=-2,\\ \\log_2 0{,}5=-1,\\ \\log_2 1=0,\\ \\log_2 2=1$.',
      [S.fadeOut([e1, e2]), S.lag(pts.map(function (p) { return S.create(p); }), 0.15), S.lag(seg.map(function (s) { return S.create(s); }), 0.15, 0.5), S.write(def, { delay: 1.8 })], { wait: 1 });
    S.step('Số $e$ đến từ lãi kép: gửi $1$ với lãi $100\\%$/năm, ghép lãi $n$ lần thì cuối năm có $(1 + \\tfrac{1}{n})^n$. Khi $n$ tăng, giá trị tiến tới $e$.',
      [S.fadeOut([def, lL, Ql]), S.lag(ev.map(function (v) { return S.write(v, { dur: 0.7 }); }), 0.5, 0.6), S.write(eN, { delay: 3.6 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> $\\log_b y = x \\iff b^x = y$; hàm mũ và hàm lô-ga-rit là hai hàm ngược nhau. Lô-ga-rit cơ số $e$ viết là $\\ln$.',
      [S.indicate(eN, { dur: 1.2 }), S.indicate(logC, { delay: 0.4 }), S.indicate(expG, { delay: 0.8 })], { wait: 1.5 });
  }
});
