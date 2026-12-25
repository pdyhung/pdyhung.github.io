/* Hoạt hình ch04 bài 2: phân tố gốc, phân tố xoay và đồ thị theo θ. */
GeoAnim.register('ch04_b2', {
  bbox: [-9, 5.2, 9, -5.2],
  build: function (S, K) {
    var s = { x: 80, y: 20, xy: 30 }, th = S.value(0);
    var g1 = CH04A.phanTo(S, K, [-6.4, 2.4], 1, function () { return 0; }, s);
    var g2 = CH04A.phanTo(S, K, [-6.4, -2.4], 1, function () { return th.s.v; }, s);
    var n1 = S.tex([-3.2, 4.3], '\\sigma_x=80,\\ \\sigma_y=20', { color: K.blue, size: 0.9 });
    var n2 = S.tex([-3.2, 3.4], '\\tau_{xy}=30', { color: K.orange, size: 0.9 });
    var gth = S.tex([-3.4, -1.4], function () { return '\\theta=' + S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var x0 = -1, x1 = 8.2, ym = -0.3, h = 3, M = 100;
    var X = function (t) { return x0 + (t + 90) / 180 * (x1 - x0); }, Y = function (v) { return ym + v / M * h; };
    var T = function (x) { return (x - x0) / (x1 - x0) * 180 - 90; };
    var truc = [S.arrow([x0, ym], [x1 + 0.5, ym], { color: K.grey, width: 2 }), S.arrow([x0, ym - h - 0.3], [x0, ym + h + 0.6], { color: K.grey, width: 2 })];
    var moc = [];
    [-90, -45, 0, 45, 90].forEach(function (t) { moc.push(S.segment([X(t), ym - 0.12], [X(t), ym + 0.12], { color: K.grey, width: 2 })); moc.push(S.tex([X(t), ym - h - 0.75], t + '^\\circ', { color: K.grey, size: 0.75 })); });
    var lt = S.tex([x1 + 0.6, ym + 0.45], '\\theta', { color: K.grey });
    var cx = S.graph(function (x) { return Y(VL.rot(s, T(x)).x); }, x0, x1, { color: K.blue, width: 4 });
    var ct = S.graph(function (x) { return Y(VL.rot(s, T(x)).xy); }, x0, x1, { color: K.orange, width: 4 });
    var vach = S.segment(function () { return [X(th.s.v), ym - h]; }, function () { return [X(th.s.v), ym + h]; }, { color: K.red, width: 2, dash: 8 });
    var p1 = S.point(function () { return [X(th.s.v), Y(VL.rot(s, th.s.v).x)]; }, { color: K.blue, r: 7 });
    var p2 = S.point(function () { return [X(th.s.v), Y(VL.rot(s, th.s.v).xy)]; }, { color: K.orange, r: 7 });
    var v1 = S.tex([1.4, 4.5], function () { return '\\sigma_{x\'}=' + S.fmt(VL.rot(s, th.s.v).x, 1); }, { color: K.blue });
    var v2 = S.tex([5.9, 4.5], function () { return '\\tau_{x\'y\'}=' + S.fmt(VL.rot(s, th.s.v).xy, 1); }, { color: K.orange });
    var tong = S.tex([3.6, -4.8], function () { var r = VL.rot(s, th.s.v); return '\\sigma_{x\'}+\\sigma_{y\'}=' + S.fmt(r.x, 1) + '+' + S.fmt(r.y, 1) + '=100'; }, { color: K.yellow });
    var A = function (g) { return [g.box].concat(g.sig, g.tau); };
    S.step('Trạng thái ứng suất tại một điểm, đơn vị MPa: $\\sigma_x=80$, $\\sigma_y=20$, $\\tau_{xy}=30$.', [S.create(A(g1)), S.write([n1, n2], { delay: 0.8 })]);
    S.step('Phân tố thứ hai nằm tại <b>cùng điểm đó</b>, sẽ được xoay đi một góc $\\theta$.', [S.create(A(g2)), S.write(gth, { delay: 0.8 })]);
    S.step('Vẽ đồ thị: trục ngang là $\\theta$. Vạch đỏ cho biết góc đang xét.', [S.create(truc), S.create(moc), S.write(lt), S.create(vach, { delay: 0.6 })]);
    S.step('Ứng suất pháp trên mặt $x\'$ (xanh) và ứng suất tiếp (cam) tại $\\theta=0$ đúng bằng $\\sigma_x$, $\\tau_{xy}$.', [S.create([p1, p2]), S.write([v1, v2], { delay: 0.4 })]);
    S.step('Xoay dần phân tố từ $0^\\circ$ tới $90^\\circ$ và vẽ đường cong theo $\\theta$.', [S.create([cx, ct], { dur: 3 }), S.set(th, { v: 90 }, { dur: 4, delay: 0.3, ease: 'linear' })]);
    S.step('Tại $90^\\circ$: mặt $x\'$ nằm ở chỗ mặt $y$ cũ, nên $\\sigma_{x\'}=20$ và $\\tau_{x\'y\'}=-30$.', [S.indicate([v1, v2])]);
    S.step('Quét cả khoảng từ $-90^\\circ$ tới $90^\\circ$: cả hai đại lượng biến thiên theo dạng sóng với góc $2\\theta$.', [S.set(th, { v: -90 }, { dur: 3 }), S.set(th, { v: 30 }, { dur: 2.5, delay: 3.2 })]);
    S.step('Dù xoay thế nào, tổng $\\sigma_{x\'}+\\sigma_{y\'}$ vẫn bằng $\\sigma_x+\\sigma_y=100$ MPa.', [S.write(tong)]);
    S.step('Đẩy $\\theta$ đi khắp nơi: tổng đó không đổi. Đây là phép kiểm tra nhanh cho mọi bài tính.', [S.set(th, { v: 75 }, { dur: 2 }), S.set(th, { v: -35 }, { dur: 2.5, delay: 2.2 }), S.indicate(tong, { delay: 4.8 })], { wait: 1.5 });
  }
});
