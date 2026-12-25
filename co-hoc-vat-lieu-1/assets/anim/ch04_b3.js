/* Hoạt hình ch04 bài 3: tìm góc làm τ = 0; điểm cực trị của σ. */
GeoAnim.register('ch04_b3', {
  bbox: [-9, 5.4, 9, -6.2],
  build: function (S, K) {
    var s = { x: 90, y: 30, xy: 40 }, th = S.value(0), p = VL.chinh(s);
    var g = CH04A.phanTo(S, K, [-6.2, 0.6], 1.15, function () { return th.s.v; }, s);
    var tth = S.tex([-6.2, -2.6], function () { return '\\theta=' + S.fmt(th.s.v, 1) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var x0 = -2.2, x1 = 8, ym = -0.9, h = 3.4, M = 115;
    var X = function (t) { return x0 + (t + 90) / 180 * (x1 - x0); }, Y = function (v) { return ym + v / M * h; };
    var T = function (x) { return (x - x0) / (x1 - x0) * 180 - 90; };
    var truc = [S.arrow([x0, ym], [x1 + 0.6, ym], { color: K.grey, width: 2 }), S.arrow([x0, -3.8], [x0, ym + h + 0.5], { color: K.grey, width: 2 })];
    var moc = [];
    [-90, -45, 0, 45, 90].forEach(function (t) { moc.push(S.segment([X(t), ym - 0.12], [X(t), ym + 0.12], { color: K.grey, width: 2 })); moc.push(S.tex([X(t), -4.2], t + '^\\circ', { color: K.grey, size: 0.75 })); });
    var cx = S.graph(function (x) { return Y(VL.rot(s, T(x)).x); }, x0, x1, { color: K.blue, width: 4 });
    var ct = S.graph(function (x) { return Y(VL.rot(s, T(x)).xy); }, x0, x1, { color: K.orange, width: 4 });
    var vach = S.segment(function () { return [X(th.s.v), -3.8]; }, function () { return [X(th.s.v), ym + h]; }, { color: K.red, width: 2, dash: 8 });
    var p1 = S.point(function () { return [X(th.s.v), Y(VL.rot(s, th.s.v).x)]; }, { color: K.blue, r: 7 });
    var p2 = S.point(function () { return [X(th.s.v), Y(VL.rot(s, th.s.v).xy)]; }, { color: K.orange, r: 7 });
    var tt = S.segment(function () { var r = VL.rot(s, th.s.v); return [X(th.s.v) - 1.1, Y(r.x) - 1.1 * 2 * r.xy * Math.PI / 180 * (180 / (x1 - x0)) * h / M]; },
      function () { var r = VL.rot(s, th.s.v); return [X(th.s.v) + 1.1, Y(r.x) + 1.1 * 2 * r.xy * Math.PI / 180 * (180 / (x1 - x0)) * h / M]; }, { color: K.yellow, width: 4 });
    var v1 = S.tex([0, 4.7], function () { return '\\sigma_{x\'}=' + S.fmt(VL.rot(s, th.s.v).x, 1); }, { color: K.blue });
    var v2 = S.tex([5.4, 4.7], function () { return '\\tau_{x\'y\'}=' + S.fmt(VL.rot(s, th.s.v).xy, 1); }, { color: K.orange });
    var dh = S.tex([3, 3.55], '\\dfrac{d\\sigma_{x\'}}{d\\theta}=2\\,\\tau_{x\'y\'}', { color: K.yellow });
    var s1 = S.tex([X(p.t1), Y(p.s1) + 0.5], '\\sigma_1=110', { color: K.green, size: 0.95 });
    var s2 = S.tex([X(p.t2) + 0.9, Y(p.s2) - 0.6], '\\sigma_2=10', { color: K.green, size: 0.95 });
    var v3 = [p.t1, p.t2].map(function (t) { return S.segment([X(t), -3.8], [X(t), ym + h], { color: K.green, width: 2, dash: 6 }); });
    var ct2 = S.tex([3, -5.3], '\\tan 2\\theta_p=\\dfrac{2\\cdot 40}{90-30}\\Rightarrow \\theta_p=26{,}6^\\circ,\\ -63{,}4^\\circ', { color: K.green, size: 0.9 });
    S.step('Trạng thái: $\\sigma_x=90$, $\\sigma_y=30$, $\\tau_{xy}=40$ MPa. Mặt nào chịu ứng suất pháp lớn nhất?', [S.create([g.box].concat(g.sig, g.tau)), S.write(tth, { delay: 0.8 })]);
    S.step('Đồ thị theo $\\theta$: $\\sigma_{x\'}$ (xanh) và $\\tau_{x\'y\'}$ (cam).', [S.create(truc), S.create(moc), S.create([cx, ct], { dur: 2, delay: 0.4 }), S.create(vach, { delay: 2.2 }), S.create([p1, p2], { delay: 2.2 }), S.write([v1, v2], { delay: 2.2 })]);
    S.step('Đoạn vàng là tiếp tuyến của đường $\\sigma_{x\'}$. Độ dốc của nó tỉ lệ với $\\tau_{x\'y\'}$.', [S.create(tt), S.write(dh, { delay: 0.6 })]);
    S.step('Xoay tiếp: đường $\\sigma$ còn dốc lên khi $\\tau$ còn dương.', [S.set(th, { v: 15 }, { dur: 2 })]);
    S.step('Tới $\\theta=26{,}6^\\circ$: tiếp tuyến nằm ngang, và $\\tau_{x\'y\'}=0$. $\\sigma$ đạt cực đại.', [S.set(th, { v: p.t1 }, { dur: 2 }), S.create(v3[0], { delay: 2 }), S.write(s1, { delay: 2.2 })]);
    S.step('Trên phân tố, các mũi tên cam biến mất: đây là <b>mặt chính</b>.', [S.indicate(g.box)], { wait: 1.5 });
    S.step('Quay thêm đúng $90^\\circ$ (về $-63{,}4^\\circ$): lại có $\\tau=0$, lần này $\\sigma$ cực tiểu.', [S.set(th, { v: p.t2 }, { dur: 3 }), S.create(v3[1], { delay: 3 }), S.write(s2, { delay: 3.2 })]);
    S.step('Cả hai góc cùng ra từ một phương trình $\\tau_{x\'y\'}=0$.', [S.write(ct2)]);
    S.step('Tại mặt chính: $\\sigma_{1,2}=$ trung bình $\\pm R = 60\\pm 50$ MPa.', [S.set(th, { v: p.t1 }, { dur: 2.5 }), S.indicate([s1, s2], { delay: 2.6 })], { wait: 1.5 });
  }
});
