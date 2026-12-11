/* Hoạt hình ch02 bài 3: ∫₀^π sin²x dx qua hạ bậc sin²x = (1 − cos 2x)/2 */
GeoAnim.register('ch02_luong_giac', {
  bbox: [-1.2, 3.0, 4.8, -0.9], axes: false,
  build: function (S, K) {
    var s2 = 2, PI = Math.PI;
    var Y = function (x) { return s2 * Math.sin(x) * Math.sin(x); };
    var mid = s2 * 0.5;
    var ax = S.arrow([-0.4, 0], [4.4, 0], { color: K.muted, width: 1.5 }), ay = S.arrow([0, -0.3], [0, 2.7], { color: K.muted, width: 1.5 });
    var tpi = S.tex([PI, -0.3], '\\pi', { color: K.muted, size: 0.85 }), t1 = S.tex([-0.2, s2], '1', { color: K.muted, size: 0.8 });
    var gr = S.graph(Y, 0, PI, { color: K.blue, width: 3.5 });
    var tg = S.tex([3.1, 2.4], 'y = \\sin^2 x', { color: K.blue, size: 0.9, anchor: 'left' });
    var under = (function () { var p = [], i, x; for (i = 0; i <= 80; i++) { x = PI * i / 80; p.push([x, Y(x)]); } p.push([PI, 0], [0, 0]); return p; })();
    var Ar = S.polygon(under, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.3 });
    var q = S.tex([-1.0, -0.62], '\\int_0^{\\pi} \\sin^2 x\\,dx = \\;?', { color: K.green, size: 0.9, anchor: 'left' });
    var id = S.tex([-1.0, -0.62], '\\sin^2 x = \\dfrac{1-\\cos 2x}{2} = \\dfrac12 - \\dfrac12\\cos 2x', { color: K.yellow, size: 0.85, anchor: 'left' });
    var ml = S.segment([0, mid], [PI, mid], { color: K.yellow, width: 2.5, dash: 9 });
    var tm = S.tex([PI + 0.1, mid], 'y = \\tfrac12', { color: K.yellow, size: 0.8, anchor: 'left' });
    function between(a, c) { var p = [], i, x; for (i = 0; i <= 40; i++) { x = a + (c - a) * i / 40; p.push([x, Y(x)]); } p.push([c, mid], [a, mid]); return p; }
    var cap = S.polygon(between(PI / 4, 3 * PI / 4), { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.6 });
    var h1 = S.polygon(between(0, PI / 4), { color: K.purple, width: 0, fill: K.purple, fillOpacity: 0.6 });
    var h2 = S.polygon(between(3 * PI / 4, PI), { color: K.purple, width: 0, fill: K.purple, fillOpacity: 0.6 });
    var rect = S.polygon([[0, 0], [PI, 0], [PI, mid], [0, mid]], { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.25 });
    var res = S.tex([-1.0, -0.62], '\\int_0^{\\pi} \\sin^2 x\\,dx = \\dfrac12\\cdot\\pi = \\dfrac{\\pi}{2} \\approx ' + S.fmt(PI / 2, 3), { color: K.yellow, size: 0.9, anchor: 'left' });
    var rec = S.tex([-1.0, -0.62], '\\sin^2 x = \\dfrac{1-\\cos 2x}{2},\\quad \\cos^2 x = \\dfrac{1+\\cos 2x}{2}', { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Cần tính $\\int_0^{\\pi} \\sin^2 x\\,dx$: diện tích dưới một nhịp của $\\sin^2 x$. Không có công thức nguyên hàm trực tiếp cho $\\sin^2 x$.',
      [S.create([ax, ay], { dur: 0.8 }), S.fadeIn([tpi, t1], { delay: 0.5 }), S.create(gr, { delay: 0.5, dur: 1.4 }), S.fadeIn(tg, { delay: 1.2 }), S.fadeIn(Ar, { delay: 1.6 }), S.write(q, { delay: 1.8 })]);
    S.step('Dùng công thức hạ bậc: $\\sin^2 x = \\dfrac{1-\\cos 2x}{2}$, tức là một hằng $\\dfrac12$ trừ đi một sóng cosin.',
      [S.fadeOut(q, { dur: 0.3 }), S.write(id, { delay: 0.3 })]);
    S.step('Đồ thị dao động quanh <b>mức trung bình $y = \\dfrac12$</b> (nét đứt vàng).',
      [S.create(ml, { dur: 1 }), S.fadeIn(tm, { delay: 0.8 })]);
    S.step('Phần nằm trên mức $\\dfrac12$ (cam) bù đúng cho hai phần nằm dưới (tím): sóng $\\cos 2x$ có tích phân bằng $0$ trên một chu kì.',
      [S.fadeIn(cap, { delay: 0.2 }), S.fadeIn([h1, h2], { delay: 0.8 }), S.indicate([cap, h1, h2], { delay: 1.6 })]);
    S.step('Vậy diện tích bằng hình chữ nhật cao $\\dfrac12$, rộng $\\pi$.',
      [S.fadeOut([cap, h1, h2, Ar], { dur: 0.4 }), S.fadeIn(rect, { delay: 0.4 }), S.fadeOut(id, { dur: 0.3 }), S.write(res, { delay: 0.6 })]);
    S.step('<b>Ghi nhớ:</b> luỹ thừa chẵn của $\\sin$ hoặc $\\cos$ thì hạ bậc bằng góc nhân đôi.',
      [S.fadeOut(res, { dur: 0.3 }), S.write(rec, { delay: 0.3 }), S.indicate(rec, { delay: 1.3 })], { wait: 1.5 });
  }
});
