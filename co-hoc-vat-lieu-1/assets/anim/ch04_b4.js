/* Hoạt hình ch04 bài 4: chọn mặt mang σ1, rồi hiện đáp án. */
GeoAnim.register('ch04_b4', {
  bbox: [-9, 5.4, 9, -5.2],
  build: function (S, K) {
    var D = Math.PI / 180, s = { x: 10, y: 70, xy: 40 }, p = VL.chinh(s);
    var g = CH04A.phanTo(S, K, [-5.4, 0.3], 1.3, function () { return 0; }, s);
    var lab = S.tex([-5.4, -3.9], '\\sigma_x=10,\\ \\sigma_y=70,\\ \\tau_{xy}=40', { color: K.white, size: 0.9 });
    var c = [3.2, 0.3], a = 1.4;
    var box = S.polygon([[1, 1], [-1, 1], [-1, -1], [1, -1]].map(function (q) { var t = p.t1 * D; return [c[0] + a * (q[0] * Math.cos(t) - q[1] * Math.sin(t)), c[1] + a * (q[0] * Math.sin(t) + q[1] * Math.cos(t))]; }), { color: K.white, fill: K.grey, fillOpacity: 0.18 });
    var truc = S.segment(c, [c[0] + 4.2, c[1]], { color: K.grey, dash: 8, width: 2 });
    var P = function (t, r) { return [c[0] + r * Math.cos(t * D), c[1] + r * Math.sin(t * D)]; };
    var mat = function (t, color) { var u = [-Math.sin(t * D), Math.cos(t * D)], m = P(t, a); return S.segment([m[0] - a * u[0], m[1] - a * u[1]], [m[0] + a * u[0], m[1] + a * u[1]], { color: color, width: 8 }); };
    var A = mat(p.t2, K.purple), B = mat(p.t1, K.green);
    var tA = S.tex(P(p.t2, a + 0.5), 'A', { color: K.purple, size: 1.3 });
    var tB = S.tex(P(p.t1, a + 0.5), 'B', { color: K.green, size: 1.3 });
    var muiten = function (t) { return [t, t + 180].map(function (u) { return S.arrow(P(u, a + 0.9), P(u, a + 2), { color: K.blue, width: 6 }); }); };
    var m1 = muiten(p.t1), m2 = muiten(p.t2);
    var q = S.tex([3, 4.7], '\\text{Mặt nào chịu } \\sigma_1 = 90\\text{ MPa?}', { color: K.yellow, size: 1.15 });
    var h1 = S.tex([-1.3, -3.2], '\\sigma_x<\\sigma_y \\Rightarrow |\\theta_{p1}|>45^\\circ', { color: K.blue, size: 0.95, anchor: 'left' });
    var h2 = S.tex([-1.3, -4], '\\tau_{xy}>0 \\Rightarrow \\theta_{p1}>0', { color: K.orange, size: 0.95, anchor: 'left' });
    var kq = S.tex([3.2, -4.8], '2\\theta_{p1}=\\operatorname{atan2}(80,\\,-60)=126{,}9^\\circ \\Rightarrow \\theta_{p1}=63{,}4^\\circ', { color: K.green, size: 0.9 });
    var v1 = S.tex(P(p.t1, a + 2.5), '90', { color: K.blue });
    var v2 = S.tex(P(p.t2, a + 2.5), '-10', { color: K.blue });
    var arc = S.arc(c, 0.9, 0, p.t1, { color: K.yellow, width: 4 });
    var tarc = S.tex(P(p.t1 / 2, 1.25), '\\theta_{p1}', { color: K.yellow, size: 0.9 });
    S.step('Cho trạng thái ứng suất này: $\\sigma_x=10$, $\\sigma_y=70$, $\\tau_{xy}=40$ MPa.', [S.create([g.box].concat(g.sig, g.tau)), S.write(lab, { delay: 0.8 })]);
    S.step('Phân tố chính có hai mặt vuông góc, gọi là <b>A</b> và <b>B</b>. Không mặt nào có ứng suất tiếp.', [S.create([box, truc]), S.create([A, B], { delay: 0.6 }), S.write([tA, tB], { delay: 1.2 })]);
    S.step('Thử đoán: mặt nào chịu ứng suất kéo lớn $\\sigma_1=90$ MPa?', [S.write(q)], { wait: 3 });
    S.step('Gợi ý 1: $\\sigma_y$ lớn hơn $\\sigma_x$, nên phương kéo mạnh nhất nghiêng gần trục $y$.', [S.write(h1)]);
    S.step('Gợi ý 2: $\\tau_{xy}>0$, nên góc $\\theta_{p1}$ dương.', [S.write(h2)]);
    S.step('Đáp án là <b>mặt B</b>, pháp tuyến ở $63{,}4^\\circ$.', [S.indicate(B), S.create(arc, { delay: 0.5 }), S.write(tarc, { delay: 0.8 }), S.create(m1, { delay: 1 }), S.write(v1, { delay: 1.4 })]);
    S.step('Mặt A vuông góc, chịu $\\sigma_2=-10$ MPa: <b>nén</b>, mũi tên hướng vào.', [S.create([S.arrow(P(p.t2, a + 2), P(p.t2, a + 0.9), { color: K.blue, width: 6 }), S.arrow(P(p.t2 + 180, a + 2), P(p.t2 + 180, a + 0.9), { color: K.blue, width: 6 })]), S.write(v2, { delay: 0.6 })]);
    S.step('Tính chính xác bằng atan2 cho đúng kết quả đoán. Máy chỉ bấm arctan sẽ ra $-26{,}6^\\circ$, tức mặt A.', [S.write(kq)], { wait: 2 });
  }
});
