/* Hoạt hình ch02 bài 4: ∫√(9 − x²)dx với x = 3 sin θ: tam giác vuông tham chiếu */
GeoAnim.register('ch02_doi_bien_luong_giac', {
  bbox: [-1.2, 3.9, 6.8, -1.5], axes: false,
  build: function (S, K) {
    var a = 3, th = S.value(0.5);
    var T = function () { return th.s.v; };
    var Pf = function () { return [a * Math.sin(T()), a * Math.cos(T())]; }, Qf = function () { return [a * Math.sin(T()), 0]; };
    var ax = S.arrow([-0.4, 0], [3.7, 0], { color: K.muted, width: 1.5 }), ay = S.arrow([0, -0.3], [0, 3.6], { color: K.muted, width: 1.5 });
    var arc = S.arc([0, 0], a, 0, 90, { color: K.white, width: 3 });
    var ta = S.tex([3.15, -0.35], 'a=3', { color: K.muted, size: 0.8 });
    var q = S.tex([-1.0, -1.1], '\\int_0^{x}\\sqrt{9-t^2}\\,dt = \\;?\\quad(\\text{diện tích dưới cung tròn})', { color: K.green, size: 0.85, anchor: 'left' });
    var O = S.point([0, 0], { color: K.muted, r: 4, label: 'O', labelDir: [-0.3, -0.3] });
    var Pp = S.point(Pf, { color: K.yellow, r: 6, label: 'P', labelDir: [0.15, 0.3] }), Qp = S.point(Qf, { color: K.green, r: 4, label: 'Q', labelDir: [0, -0.4] });
    var sx = S.segment(O, Qp, { color: K.blue, width: 4 }), sy = S.segment(Qp, Pp, { color: K.green, width: 4 }), sh = S.segment(O, Pp, { color: K.orange, width: 4 });
    var ang = S.angle(O, Pp, Qp, { r: 0.6, color: K.yellow, label: '\\theta' });
    var lx = S.tex(function () { return [a * Math.sin(T()) / 2 - 0.4, -0.5]; }, 'x', { color: K.blue, size: 0.9 });
    var ly = S.tex(function () { return [a * Math.sin(T()) + 0.7, a * Math.cos(T()) / 2]; }, '\\sqrt{9-x^2}', { color: K.green, size: 0.8 });
    var lh = S.tex(function () { return [a * Math.sin(T()) / 2 - 0.35, a * Math.cos(T()) / 2 + 0.3]; }, '3', { color: K.orange, size: 0.9 });
    var r1 = S.tex([3.6, 3.2], 'x = 3\\sin\\theta', { color: K.blue, size: 0.9, anchor: 'left' });
    var r2 = S.tex([3.6, 2.5], '\\sqrt{9-x^2} = 3\\cos\\theta', { color: K.green, size: 0.9, anchor: 'left' });
    var r3 = S.tex([3.6, 1.8], 'dx = 3\\cos\\theta\\,d\\theta', { color: K.yellow, size: 0.9, anchor: 'left' });
    var num = S.tex(function () { return [3.6, 1.1]; }, function () { return '\\theta = ' + S.fmt(T(), 2) + '\\ \\text{rad},\\ x = ' + S.fmt(a * Math.sin(T()), 2); }, { color: K.white, size: 0.8, anchor: 'left' });
    var iq = S.tex([-1.0, -1.1], '\\int\\sqrt{9-x^2}\\,dx = \\int 3\\cos\\theta\\cdot 3\\cos\\theta\\,d\\theta = 9\\int\\cos^2\\theta\\,d\\theta = \\dfrac92(\\theta + \\sin\\theta\\cos\\theta)', { color: K.yellow, size: 0.7, anchor: 'left' });
    var sector = S.polygon(function () { return [[0, 0]].concat(S.circlePts([0, 0], a, Math.PI / 2 - T(), Math.PI / 2, 30)); }, { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.35 });
    var tri = S.polygon(function () { return [[0, 0], Qf(), Pf()]; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.35 });
    var fin = S.tex([-1.0, -1.1], function () { return '\\text{Diện tích} = \\underbrace{\\tfrac{9\\theta}{2}}_{\\text{hình quạt}} + \\underbrace{\\tfrac12 x\\sqrt{9-x^2}}_{\\text{tam giác}} = ' + S.fmt(9 * T() / 2 + 0.5 * a * Math.sin(T()) * a * Math.cos(T()), 3); }, { color: K.yellow, size: 0.8, anchor: 'left' });
    var fin2 = S.tex([-1.0, -1.1], '\\sqrt{a^2-x^2}\\Rightarrow x = a\\sin\\theta;\\quad \\sqrt{a^2+x^2}\\Rightarrow x = a\\tan\\theta;\\quad \\sqrt{x^2-a^2}\\Rightarrow x = a\\sec\\theta', { color: K.yellow, size: 0.7, anchor: 'left' });
    S.step('Cần tính diện tích dưới cung tròn $y = \\sqrt{9-x^2}$ từ $0$ đến $x$, tức $\\int_0^x \\sqrt{9-t^2}\\,dt$. Phép đổi biến $u$ thông thường không giúp được.',
      [S.create([ax, ay], { dur: 0.8 }), S.create(arc, { delay: 0.4, dur: 1.4 }), S.fadeIn(ta, { delay: 1.2 }), S.write(q, { delay: 1.4 })]);
    S.step('Mẹo: $\\sqrt{9-x^2}$ giống một cạnh của tam giác vuông có cạnh huyền $3$. Lấy điểm $P$ trên cung, hạ vuông góc xuống $Q$.',
      [S.fadeOut(q, { dur: 0.3 }), S.fadeIn([O, Pp, Qp], { delay: 0.3 }), S.create([sx, sy, sh], { delay: 0.5, dur: 1.2 }), S.create(ang, { delay: 1.4 })]);
    S.step('Đặt $x = 3\\sin\\theta$: cạnh $OQ = x$ đối diện góc $\\theta$ tại $P$. Cạnh còn lại theo Pi-ta-go là $\\sqrt{9-x^2} = 3\\cos\\theta$.',
      [S.fadeIn([lx, ly, lh], { delay: 0.3 }), S.write(r1, { delay: 0.5 }), S.write(r2, { delay: 1.4 })]);
    S.step('Kéo $\\theta$ thay đổi: hai cạnh góc vuông luôn là $3\\sin\\theta$ và $3\\cos\\theta$, căn thức "biến mất".',
      [S.fadeIn(num, { delay: 0.2 }), S.set(th, { v: 1.2 }, { dur: 2, delay: 0.3 }), S.set(th, { v: 0.8 }, { dur: 1.5, delay: 2.5 })]);
    S.step('Vi phân: $dx = 3\\cos\\theta\\,d\\theta$. Tích phân trở thành $9\\int\\cos^2\\theta\\,d\\theta = \\dfrac92(\\theta + \\sin\\theta\\cos\\theta)$ (hạ bậc).',
      [S.write(r3, { delay: 0.3 }), S.write(iq, { delay: 1 })]);
    S.step('Ý nghĩa hình học: diện tích dưới cung = <b>hình quạt</b> $\\dfrac{9\\theta}{2}$ (cam) cộng <b>tam giác</b> $\\dfrac12 x\\sqrt{9-x^2}$ (xanh).',
      [S.fadeOut(iq, { dur: 0.3 }), S.fadeIn([sector, tri], { delay: 0.3 }), S.write(fin, { delay: 0.6 })]);
    S.step('<b>Đổi biến lượng giác:</b> chọn $x$ theo $\\sin$, $\\tan$ hoặc $\\sec$ tùy dạng căn, rồi dùng tam giác vuông để đổi ngược về $x$.',
      [S.fadeOut(fin, { dur: 0.3 }), S.write(fin2, { delay: 0.3 }), S.indicate(fin2, { delay: 1.5 })], { wait: 1.5 });
  }
});
