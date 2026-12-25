/* Hoạt hình ch03 bài 4: kéo quá giới hạn chảy, dỡ tải, chất tải lại. Độ dốc đàn hồi được vẽ thoải đi cho dễ nhìn. */
GeoAnim.register('ch03_dotai', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var O = [-6.2, -2.8];
    var P = function (e, s) { return [O[0] + e, O[1] + s]; };
    var PTS = [[0, 0], [1.6, 3.4], [2.6, 3.4], [3.8, 4.3], [5, 5], [6.4, 5.6], [8, 5.9], [9.6, 5.7], [10.8, 5.1]];
    var at = function (x) { for (var i = 1; i < PTS.length; i++) if (x <= PTS[i][0] + 1e-9) { var a = PTS[i - 1], b = PTS[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 5.1; };
    var k = 3.4 / 1.6, u = S.value(0);
    var ax = S.arrow(O, [6.6, O[1]], { color: K.grey, width: 3 }), ay = S.arrow(O, [O[0], 4.4], { color: K.grey, width: 3 });
    var te = S.tex([6.95, O[1]], '\\varepsilon', { color: K.white }), ts = S.tex([O[0] + 0.4, 4.4], '\\sigma', { color: K.blue });
    var goc = S.polyline(PTS.map(function (p) { return P(p[0], p[1]); }), { color: K.grey, width: 2, dash: 8 });
    var tai = S.polyline(function () { var L = [], i, v = u.s.v; for (i = 0; i <= 150; i++) { var x = v * i / 150; L.push(P(x, at(x))); } return L; }, { color: K.blue, width: 5 });
    var x1 = 5, s1 = at(x1), ep = x1 - s1 / k;
    var w = S.value(s1);
    var cham = S.point(function () { return u.s.v < x1 - 1e-6 || w.s.v >= s1 - 1e-6 ? P(u.s.v, at(u.s.v)) : P(ep + w.s.v / k, w.s.v); }, { color: K.yellow, r: 7 });
    var do_ = S.segment(function () { return P(x1, s1); }, function () { return P(ep + w.s.v / k, w.s.v); }, { color: K.orange, width: 4 });
    var t1 = S.tex(P(x1 - 0.3, s1 + 0.45), '1', { color: K.yellow });
    var v1 = S.segment(P(x1, 0), P(x1, s1), { color: K.grey, width: 2, dash: 6 });
    var du = S.segment(P(0, -0.45), P(ep, -0.45), { color: K.red, width: 7 }), dh = S.segment(P(ep, -0.45), P(x1, -0.45), { color: K.green, width: 7 });
    var tdu = S.tex(P(ep / 2, -1.05), '\\varepsilon_{du}', { color: K.red }), tdh = S.tex(P((ep + x1) / 2, -1.05), '\\varepsilon_{dh}', { color: K.green });
    var y0 = S.segment(P(0, 3.4), P(1.6, 3.4), { color: K.purple, width: 2, dash: 8 }), y1 = S.segment(P(0, s1), P(x1, s1), { color: K.green, width: 2, dash: 8 });
    var t0 = S.tex(P(-0.75, 3.4), '\\sigma_{ch}', { color: K.purple }), tn = S.tex(P(-0.75, s1), '\\sigma_1', { color: K.green });
    var n1 = S.text([3.2, -3.9], 'Hình định tính: đoạn đàn hồi được vẽ thoải hơn thật', { color: K.grey, size: 0.75 });
    S.step('Kéo thanh thép từ đầu. Qua giới hạn chảy rồi tái bền.', [S.create([ax, ay]), S.write([te, ts]), S.create(goc, { delay: 0.4 }), S.show([tai, cham]), S.write(n1, { delay: 1 }), S.set(u, { v: x1 }, { dur: 3.5, delay: 1.2, ease: 'linear' })]);
    S.step('Dừng ở điểm <b>1</b> rồi giảm tải.', [S.write(t1), S.create(v1)]);
    S.step('Điểm không quay theo đường cũ mà đi xuống theo đường <b>song song</b> với đoạn đàn hồi, độ dốc $E$.', [S.show(do_), S.set(w, { v: 0 }, { dur: 3 })]);
    S.step('Hết tải, thanh không về dài như cũ. Còn lại <b>biến dạng dư</b> $\\varepsilon_{du}$.', [S.create(du), S.write(tdu, { delay: 0.6 })]);
    S.step('Phần hồi lại là biến dạng đàn hồi $\\varepsilon_{dh} = \\sigma_1/E$.', [S.create(dh), S.write(tdh, { delay: 0.6 })]);
    S.step('<b>Chất tải lại:</b> đi lên đúng đường thẳng đó, đàn hồi cho tới tận điểm 1.', [S.set(w, { v: s1 }, { dur: 2.5 })]);
    S.step('Giới hạn chảy mới là $\\sigma_1$, cao hơn $\\sigma_{ch}$ ban đầu: đó là <b>biến cứng</b>.', [S.create([y0, y1]), S.write([t0, tn], { delay: 0.6 })]);
    S.step('Kéo tiếp thì đi theo đường cong cũ tới đứt. Nhưng phần giãn còn lại đã ít đi: <b>độ dẻo giảm</b>.', [S.set(u, { v: 10.8 }, { dur: 3, ease: 'linear' })], { wait: 1.5 });
  }
});
