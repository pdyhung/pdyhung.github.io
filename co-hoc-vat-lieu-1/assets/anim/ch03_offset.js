/* Hoạt hình ch03 bài 3: dời đường thẳng đàn hồi sang phải 0,002 để tìm giới hạn chảy quy ước. */
GeoAnim.register('ch03_offset', {
  bbox: [-8, 5.2, 8, -5.2],
  build: function (S, K) {
    var E = 70000, s0 = 300, n = 12, O = [-6, -3.4];
    var X = function (e) { return O[0] + e * 1450; }, Y = function (s) { return O[1] + s / 50; };
    var eps = function (s) { return s / E + 0.002 * Math.pow(s / s0, n); };
    var off = S.value(0);
    var sg = function () { var a = 0, b = 500, i, m; for (i = 0; i < 50; i++) { m = (a + b) / 2; if (eps(m) - m / E < off.s.v) a = m; else b = m; } return a; };
    var C = []; for (var i = 0; i <= 120; i++) { var s = 335 * i / 120; C.push([X(eps(s)), Y(s)]); }
    var ax = S.arrow(O, [7, O[1]], { color: K.grey, width: 3 }), ay = S.arrow(O, [O[0], 4.6], { color: K.grey, width: 3 });
    var te = S.tex([7.35, O[1]], '\\varepsilon', { color: K.white }), ts = S.tex([O[0] + 0.4, 4.6], '\\sigma', { color: K.blue });
    var curve = S.polyline(C, { color: K.blue, width: 5 });
    var el = S.segment(O, [X(340 / E), Y(340)], { color: K.grey, width: 3, dash: 8 });
    var line = S.segment(function () { return [X(off.s.v), O[1]]; }, function () { return [X(off.s.v + 330 / E), Y(330)]; }, { color: K.orange, width: 4 });
    var chan = S.point(function () { return [X(off.s.v), O[1]]; }, { color: K.orange, r: 6 });
    var tc = S.tex(function () { return [X(off.s.v), O[1] - 0.55]; }, function () { return S.fmt(off.s.v, 4); }, { color: K.orange });
    var dot = S.point(function () { return [X(sg() / E + off.s.v), Y(sg())]; }, { color: K.green, r: 8 });
    var ngang = S.segment(function () { return [O[0], Y(sg())]; }, function () { return [X(sg() / E + off.s.v), Y(sg())]; }, { color: K.green, width: 3, dash: 8 });
    var tsg = S.tex(function () { return [O[0] - 0.95, Y(sg())]; }, function () { return S.fmt(sg(), 0); }, { color: K.green });
    var q = S.tex([4.6, 3.6], '\\text{Không có thềm chảy?}', { color: K.yellow });
    var f1 = S.tex([4.4, 1], '\\sigma = E\\,(\\varepsilon - 0{,}002)', { color: K.orange });
    var f2 = S.tex([4.4, -0.6], '\\sigma_{0{,}2} = 300\\ \\text{MPa}', { color: K.green, size: 1.2 });
    var f3 = S.tex([4.4, -1.9], '\\varepsilon = \\dfrac{300}{70000} + 0{,}002', { color: K.white });
    S.step('Nhôm, thép cường độ cao không có thềm chảy: đường cong cong dần, không biết “chảy” bắt đầu từ đâu.', [S.create([ax, ay]), S.write([te, ts]), S.create(curve, { delay: 0.5, dur: 2 }), S.write(q, { delay: 2 })]);
    S.step('Đoạn đầu vẫn thẳng, độ dốc $E$.', [S.fadeOut(q), S.create(el, { dur: 1.5 })]);
    S.step('Ta quy ước: coi là chảy khi biến dạng <b>dư</b> đạt $0{,}002$ (tức $0{,}2\\%$).', [S.show([chan, tc, line])]);
    S.step('Dời đường thẳng đàn hồi sang phải, giữ nguyên độ dốc, tới chân $\\varepsilon = 0{,}002$.', [S.set(off, { v: 0.002 }, { dur: 2.5 }), S.write(f1, { delay: 1.8 })]);
    S.step('Đường song song cắt đường cong tại <b>một điểm</b>.', [S.create(dot), S.create(ngang, { delay: 0.5 }), S.write(tsg, { delay: 1 })]);
    S.step('Tung độ điểm đó là <b>giới hạn chảy quy ước</b> $\\sigma_{0,2}$.', [S.write(f2), S.indicate(dot, { delay: 0.6 })]);
    S.step('Tại đó biến dạng tổng gồm phần đàn hồi $\\sigma/E$ cộng phần dư $0{,}002$.', [S.write(f3)]);
    S.step('Đổi mức dư thì giao điểm đổi theo, nên khi ghi kết quả phải nói rõ mức đã dùng.', [S.fadeOut([f2, f3]), S.set(off, { v: 0.0005 }, { dur: 1.8 }), S.set(off, { v: 0.003 }, { dur: 2, delay: 2 }), S.set(off, { v: 0.002 }, { dur: 1.2, delay: 4.2 })]);
  }
});
