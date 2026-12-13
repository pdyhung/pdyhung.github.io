/* Hoạt hình ch03 b6: hình bình hành biến dạng thành hình chữ nhật, hình thoi, hình vuông */
GeoAnim.register('ch03_dinh_ly_tu_giac', {
  bbox: [-6.5, 6.3, 10, -3.5],
  build: function (S, K) {
    var R = Math.PI / 180, L = 5;
    var th = S.value(65), dd = S.value(3);
    var A0 = [-5.2, -2.2];
    function A() { return A0; }
    function B() { return [A0[0] + L, A0[1]]; }
    function D() { return [A0[0] + dd.s.v * Math.cos(th.s.v * R), A0[1] + dd.s.v * Math.sin(th.s.v * R)]; }
    function C() { var b = B(), d = D(); return [b[0] + d[0] - A0[0], b[1] + d[1] - A0[1]]; }
    function O() { var a = A(), c = C(); return [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; }
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var f2 = function (x) { return S.fmt(x, 2); }, f0 = function (x) { return S.fmt(x, 0); };
    var quad = S.polygon(function () { return [A(), B(), C(), D()]; }, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var pA = S.point(A, { color: K.white, label: 'A', labelDir: [-0.4, -0.4] });
    var pB = S.point(B, { color: K.white, label: 'B', labelDir: [0.4, -0.4] });
    var pC = S.point(C, { color: K.white, label: 'C', labelDir: [0.4, 0.4] });
    var pD = S.point(D, { color: K.white, label: 'D', labelDir: [-0.4, 0.4] });
    var AC = S.segment(A, C, { color: K.yellow, width: 2.5 }), BD = S.segment(B, D, { color: K.teal, width: 2.5 });
    var pO = S.point(O, { color: K.purple, label: 'O', labelDir: [0.15, -0.5] });
    var half1 = S.polygon(function () { return [A(), B(), C()]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 0 });
    var half2 = S.polygon(function () { return [C(), D(), A()]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 0 });
    var c0 = [Math.cos(65 * R) * 3, Math.sin(65 * R) * 3];
    var Ci = [A0[0] + L + c0[0], A0[1] + c0[1]], Oi = [(A0[0] + Ci[0]) / 2, (A0[1] + Ci[1]) / 2];
    var copy = S.polygon([A0, [A0[0] + L, A0[1]], Ci], { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2 });
    var tk1 = S.ticks(A, B, 1, { color: K.blue }), tk2 = S.ticks(D, C, 1, { color: K.blue });
    var tk3 = S.ticks(A, D, 2, { color: K.green }), tk4 = S.ticks(B, C, 2, { color: K.green });
    var tkO1 = S.ticks(A, O, 1, { color: K.yellow }), tkO2 = S.ticks(O, C, 1, { color: K.yellow });
    var tkO3 = S.ticks(B, O, 2, { color: K.teal }), tkO4 = S.ticks(O, D, 2, { color: K.teal });
        var r1 = S.tex([6.4, 4.2], '\\widehat{A} + \\widehat{B} + \\widehat{C} + \\widehat{D} = 360^\\circ', { size: 0.78, color: K.yellow });
    var r2 = S.tex([6.4, 3.3], function () { return 'AB = CD = ' + S.fmt(L, 0) + ',\\ \\ AD = BC = ' + f2(dd.s.v); }, { size: 0.78, color: K.green });
    var r3 = S.tex([6.4, 2.2], function () { return '\\widehat{A} = \\widehat{C} = ' + f0(th.s.v) + '^\\circ,\\ \\ \\widehat{B} = \\widehat{D} = ' + f0(180 - th.s.v) + '^\\circ'; }, { size: 0.78, color: K.blue });
    var r4 = S.tex([6.4, 1.1], function () { return 'OA = OC = ' + f2(dist(O(), A())) + ',\\ \\ OB = OD = ' + f2(dist(O(), B())); }, { size: 0.78, color: K.purple });
    var r5 = S.tex([6.4, -0.2], function () { return 'AC = ' + f2(dist(A(), C())) + ',\\ \\ BD = ' + f2(dist(B(), D())); }, { size: 0.85, color: K.yellow });
    var r6 = S.tex([6.4, -1.4], function () {
      var a = A(), c = C(), b = B(), d = D(), u = [c[0] - a[0], c[1] - a[1]], v = [d[0] - b[0], d[1] - b[1]];
      var cs = Math.abs(u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]));
      return '\\widehat{(AC,\\,BD)} = ' + f0(Math.acos(Math.min(1, cs)) / R) + '^\\circ';
    }, { size: 0.85, color: K.teal });
    var nm1 = S.tex([-1.5, 5.4], '\\text{Hình bình hành}', { size: 1.2, color: K.yellow });
    var nm2 = S.tex([-1.5, 5.4], '\\text{Hình chữ nhật: } AC = BD', { size: 1.2, color: K.yellow });
    var nm3 = S.tex([-1.5, 5.4], '\\text{Hình thoi: } AC \\perp BD', { size: 1.2, color: K.yellow });
    var nm4 = S.tex([-1.5, 5.4], '\\text{Hình vuông}', { size: 1.2, color: K.yellow });

    S.step('Một <b>hình bình hành</b> $ABCD$: các cạnh đối song song. Kẻ đường chéo $AC$ chia nó thành hai tam giác — mỗi tam giác có tổng ba góc $180^\\circ$.',
      [S.create(quad, { dur: 1.4 }), S.lag([S.create(pA), S.create(pB), S.create(pC), S.create(pD)], 0.2, 0.8), S.create(AC, { delay: 1.8 }), S.fadeIn([half1, half2], { delay: 2.4 }), S.write(nm1, { delay: 1 }), S.write(r1, { delay: 3 })]);
    S.step('Quay tam giác $ABC$ nửa vòng quanh trung điểm $O$ của $AC$: nó trùng khít $CDA$. Suy ra các cạnh đối bằng nhau, các góc đối bằng nhau.',
      [S.fadeOut([half1, half2, r1], { dur: 0.4 }), S.create(pO, { delay: 0.4 }), S.fadeIn(copy, { delay: 0.8, dur: 0.4 }), S.rotate(copy, 180, Oi, { delay: 1.2, dur: 2.2 }), S.create([tk1, tk2, tk3, tk4], { delay: 3.4 })]);
    S.step('Vẽ nốt đường chéo $BD$: hai đường chéo cắt nhau tại <b>trung điểm</b> $O$ của mỗi đường. Các số đo bên phải được tính trực tiếp từ hình.',
      [S.fadeOut(copy, { dur: 0.3 }), S.create(BD), S.create([tkO1, tkO2, tkO3, tkO4], { delay: 0.8 }), S.write(r2, { delay: 1 }), S.write(r3, { delay: 1.3 }), S.write(r4, { delay: 1.6 })]);
    S.step('Hãy làm hình biến dạng: nghiêng góc $\\widehat{A}$ từ $65^\\circ$ đến $120^\\circ$ rồi $50^\\circ$. Các tính chất trên vẫn nguyên vẹn.',
      [S.set(th, { v: 120, dur: 2.5 }), S.set(th, { v: 50, dur: 2.8, delay: 2.8 }), S.set(th, { v: 65, dur: 1.5, delay: 5.8 })], { wait: 0.6 });
    S.step('Đặt $\\widehat{A} = 90^\\circ$: hình bình hành thành <b>hình chữ nhật</b>, và hai đường chéo bắt đầu <b>bằng nhau</b>.',
      [S.fadeOut(nm1, { dur: 0.3 }), S.write(nm2, { delay: 0.3 }), S.write(r5, { delay: 0.5 }), S.set(th, { v: 90, dur: 2 })], { wait: 0.6 });
    S.step('Giữ $\\widehat{A} = 60^\\circ$ và kéo $AD$ dài bằng $AB = 5$: <b>hình thoi</b> — hai đường chéo trở nên <b>vuông góc</b>.',
      [S.fadeOut(nm2, { dur: 0.3 }), S.write(nm3, { delay: 0.3 }), S.write(r6, { delay: 0.5 }), S.set(th, { v: 60, dur: 2 }), S.set(dd, { v: 5, dur: 2, delay: 2 })], { wait: 0.6 });
    S.step('Cuối cùng, $\\widehat{A} = 90^\\circ$ và $AD = AB$: <b>hình vuông</b> có cả hai tính chất — đường chéo bằng nhau và vuông góc.',
      [S.fadeOut(nm3, { dur: 0.3 }), S.write(nm4, { delay: 0.3 }), S.set(th, { v: 90, dur: 2 })], { wait: 0.6 });
    S.step('<b>Tổng kết:</b> hình bình hành — cạnh đối, góc đối bằng nhau, chéo cắt nhau tại trung điểm; chữ nhật thêm chéo bằng nhau; thoi thêm chéo vuông góc.',
      [S.indicate([AC, BD], { dur: 1.2 })], { wait: 1.5 });
  }
});
