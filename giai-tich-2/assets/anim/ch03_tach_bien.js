/* Hoạt hình ch03 bài 4: tách biến cho dy/dx = −x/y, nghiệm x² + y² = 9 (nửa trên) */
GeoAnim.register('ch03_tach_bien', {
  bbox: [-6, 5, 6, -3], axes: 'numbers',
  build: function (S, K) {
    var R = 3;
    var e0 = S.tex([-5.8, 4.2], '\\dfrac{dy}{dx} = -\\dfrac{x}{y}', { color: K.yellow, size: 1.1, anchor: 'left' });
    var e1 = S.tex([-5.8, 2.6], 'y\\,dy = -x\\,dx', { color: K.orange, size: 1.05, anchor: 'left' });
    var e2 = S.tex([-5.8, 1.2], '\\int y\\,dy = -\\int x\\,dx', { color: K.green, size: 0.95, anchor: 'left' });
    var e3 = S.tex([-5.8, 0.0], '\\dfrac{y^2}{2} = -\\dfrac{x^2}{2} + C', { color: K.green, size: 0.95, anchor: 'left' });
    var e4 = S.tex([-5.8, -1.3], 'x^2 + y^2 = C', { color: K.blue, size: 1.05, anchor: 'left' });
    var arc = S.arc([0, 0], R, 0, 180, { color: K.blue, width: 4 });
    var circ = S.circle([0, 0], R, { color: K.blue, width: 1.5, dash: 6 });
    var cond = S.tex([2.2, 4.2], 'y(0) = 3 \\Rightarrow C = 9', { color: K.yellow, size: 0.95, anchor: 'left' });
    var px = 2, py = Math.sqrt(R * R - px * px), m = -px / py;
    var P = S.point([px, py], { color: K.orange, r: 6, label: 'P', labelDir: [0.35, 0.3] });
    var tan = S.line([px, py], [px + 1, py + m], { color: K.red, width: 2.5 });
    var tm = S.tex([2.6, 2.2], 'm = -\\dfrac{2}{\\sqrt{5}} \\approx ' + S.fmt(m, 3), { color: K.red, size: 0.8, anchor: 'left' });
    S.step("Phương trình $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$ có thể <b>tách biến</b>: đưa mọi $y$ sang một vế, mọi $x$ sang vế còn lại.", [S.write(e0)]);
    S.step("Nhân hai vế với $y\\,dx$: $y\\,dy = -x\\,dx$. Bây giờ mỗi vế chỉ chứa một biến.", [S.write(e1)]);
    S.step("Lấy tích phân hai vế, mỗi vế theo biến của nó.", [S.write(e2)]);
    S.step("Ta được $\\dfrac{y^2}{2} = -\\dfrac{x^2}{2} + C$. Chỉ cần <b>một</b> hằng số $C$ ở một vế.", [S.write(e3)]);
    S.step("Nhân $2$ và chuyển vế: $x^2 + y^2 = C$ (gộp hằng số). Đây là họ các đường tròn tâm $O$.", [S.write(e4), S.create(circ, { dur: 1.5 })]);
    S.step("Điều kiện đầu $y(0) = 3$ cho $C = 9$, và vì $y > 0$ nên nghiệm là nửa đường tròn phía trên.", [S.write(cond), S.create(arc, { dur: 2 })]);
    S.step("Kiểm tra tại $P(2;\\,\\sqrt{5})$: tiếp tuyến có hệ số góc $-\\dfrac{x}{y} = -\\dfrac{2}{\\sqrt{5}}$, đúng bằng độ dốc của đường tròn tại đó.", [S.show(P), S.create(tan), S.write(tm, { delay: 0.6 })], { wait: 1 });
  }
});
