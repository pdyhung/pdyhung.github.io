/* Hoạt hình ch04 bài 2: vẽ biểu đồ V và M của dầm có đầu thừa từ quan hệ dV/dx = −w, dM/dx = V */
GeoAnim.register('ch04_quan_he_tai_v_m', {
  bbox: [-8.5, 5.4, 8.5, -5.6],
  build: function (S, K) {
    var k = 1.5, X0 = -6, yb = 3.3, yV = 0.4, yM = -2.6, sv = 0.036, sm = 0.036;
    var w = 12, P = 18, RA = 30, RB = 60;
    function X(x) { return X0 + k * x; }
    function V(x) { return x < 6 ? RA - w * x : P; }
    function M(x) { return x <= 6 ? RA * x - w * x * x / 2 : -P * (8 - x); }
    var beam = S.segment([X(0), yb], [X(8), yb], { color: K.white, width: 5 });
    var sA = S.polygon([[X(0), yb - 0.1], [X(0) - 0.35, yb - 0.65], [X(0) + 0.35, yb - 0.65]], { color: K.white, width: 2 });
    var sB = S.polygon([[X(6), yb - 0.1], [X(6) - 0.35, yb - 0.65], [X(6) + 0.35, yb - 0.65]], { color: K.white, width: 2 });
    var wl = [];
    for (var i = 0; i <= 12; i++) wl.push(S.arrow([X(i * 0.5), yb + 0.9], [X(i * 0.5), yb + 0.12], { color: K.red, width: 1.6 }));
    var lw = S.tex([X(3), yb + 1.3], 'w = 12\\ \\text{kN/m}', { color: K.red, size: 0.75 });
    var aP = S.arrow([X(8), yb + 1.5], [X(8), yb + 0.12], { color: K.red, width: 3 });
    var lP = S.tex([X(8) + 0.9, yb + 1.2], 'P = 18', { color: K.red, size: 0.75 });
    var rA = S.arrow([X(0), yb - 1.7], [X(0), yb - 0.75], { color: K.green, width: 3 });
    var rB = S.arrow([X(6), yb - 1.7], [X(6), yb - 0.75], { color: K.green, width: 3 });
    var lrA = S.tex([X(0) + 0.75, yb - 1.4], '30', { color: K.green, size: 0.75 });
    var lrB = S.tex([X(6) + 0.75, yb - 1.4], '60', { color: K.green, size: 0.75 });
    var labs = [S.tex([X(0) - 0.5, yb + 0.45], 'A', { color: K.white, size: 0.8 }), S.tex([X(6) - 0.5, yb + 0.5], 'B', { color: K.white, size: 0.8 }), S.tex([X(8) + 0.4, yb - 0.45], 'C', { color: K.white, size: 0.8 })];
    var axV = S.segment([X(0), yV], [X(8), yV], { color: K.grey, width: 1.5 });
    var axM = S.segment([X(0), yM], [X(8), yM], { color: K.grey, width: 1.5 });
    var tV = S.tex([X(0) - 1.0, yV], 'V', { color: K.orange, size: 0.9 });
    var tM = S.tex([X(0) - 1.0, yM], 'M', { color: K.blue, size: 0.9 });
    function seg(f, a, b, y0, sc, sgn) { var p = []; for (var j = 0; j <= 40; j++) { var x = a + (b - a) * j / 40; p.push([X(x), y0 + sgn * sc * f(x)]); } return p; }
    var v1 = S.polyline([[X(0), yV], [X(0), yV + sv * RA]].concat(seg(V, 0, 6 - 1e-6, yV, sv, 1)), { color: K.orange, width: 3 });
    var v2 = S.polyline([[X(6), yV + sv * (RA - 6 * w)], [X(6), yV + sv * P], [X(8), yV + sv * P], [X(8), yV]], { color: K.orange, width: 3 });
    var l30 = S.tex([X(0) + 0.55, yV + sv * RA + 0.3], '30', { color: K.orange, size: 0.7 });
    var l42 = S.tex([X(6) - 0.6, yV + sv * (RA - 6 * w) - 0.3], '-42', { color: K.orange, size: 0.7 });
    var l18 = S.tex([X(7), yV + sv * P + 0.32], '18', { color: K.orange, size: 0.7 });
    var z = S.point([X(2.5), yV], { color: K.yellow, r: 5 });
    var lz = S.tex([X(2.5) + 0.2, yV - 0.45], 'x = 2{,}5', { color: K.yellow, size: 0.7 });
    var slope = S.tex([X(3.6) + 1.2, yV + 0.75], '\\dfrac{dV}{dx} = -w', { color: K.white, size: 0.75 });
    var jump = S.tex([X(6) + 1.2, yV - 0.7], '\\Delta V = R_B = 60', { color: K.white, size: 0.7 });
    var area1 = S.polygon([[X(0), yV]].concat(seg(V, 0, 2.5, yV, sv, 1)).concat([[X(2.5), yV]]), { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 0 });
    var m1 = S.polyline(seg(M, 0, 6, yM, sm, -1), { color: K.blue, width: 3 });
    var m2 = S.polyline(seg(M, 6, 8, yM, sm, -1), { color: K.blue, width: 3 });
    var l375 = S.tex([X(2.5), yM - sm * 37.5 - 0.35], '37{,}5', { color: K.blue, size: 0.7 });
    var l36 = S.tex([X(6) + 0.2, yM + sm * 36 + 0.35], '-36', { color: K.blue, size: 0.7 });
    var fm = S.tex([X(4.2) + 2.5, yM - 1.3], '\\dfrac{dM}{dx} = V', { color: K.white, size: 0.75 });
    S.step('Dầm $ABC$: gối $A$, gối $B$ cách $A$ 6 m, đầu thừa $BC$ dài 2 m. Tải đều 12 kN/m trên $AB$, lực 18 kN tại $C$. Cân bằng cho $R_A = 30$ kN, $R_B = 60$ kN.',
      [S.create([beam, sA, sB]), S.write(labs, { delay: 0.3 }), S.lag(wl.map(function (a) { return S.create(a, { dur: 0.35 }); }), 0.04, 0.4), S.write(lw, { delay: 0.9 }), S.create(aP, { delay: 1 }), S.write(lP, { delay: 1.1 }), S.create([rA, rB], { delay: 1.4 }), S.write([lrA, lrB], { delay: 1.6 })]);
    S.step('Biểu đồ lực cắt bắt đầu bằng bước nhảy lên 30 kN tại $A$. Trên đoạn có tải đều, độ dốc của $V$ bằng $-w$: $V$ giảm tuyến tính 12 kN mỗi mét, qua 0 tại $x = 2{,}5$ m.',
      [S.create([axV, axM]), S.write([tV, tM]), S.create(v1, { delay: 0.5, dur: 2 }), S.write(l30, { delay: 0.6 }), S.write(slope, { delay: 1.4 }), S.fadeIn(z, { delay: 2.3 }), S.write(lz, { delay: 2.4 })]);
    S.step('Tại $B$, $V$ nhảy lên đúng bằng phản lực 60 kN: từ $-42$ lên $18$. Đoạn $BC$ không có tải nên $V$ không đổi, rồi về 0 khi gặp lực 18 kN ở đầu mút.',
      [S.create(v2, { dur: 1.6 }), S.write([l42, l18], { delay: 0.3 }), S.write(jump, { delay: 0.8 })]);
    S.step('Độ dốc của biểu đồ mômen bằng lực cắt. Biến thiên mômen bằng diện tích biểu đồ $V$: từ $A$ tới $x = 2{,}5$ m, diện tích $\\tfrac12 \\cdot 30 \\cdot 2{,}5 = 37{,}5$, nên $M_{\\max} = 37{,}5$ kN·m tại chỗ $V = 0$.',
      [S.fadeIn(area1), S.write(fm, { delay: 0.3 }), S.create(m1, { delay: 0.6, dur: 2.2 }), S.write(l375, { delay: 1.6 })]);
    S.step('Tiếp tục: diện tích âm $-\\tfrac12 \\cdot 42 \\cdot 3{,}5 = -73{,}5$ đưa $M$ về $-36$ kN·m tại $B$ (thớ trên căng); đoạn $BC$ có $V = 18$ nên $M$ tăng tuyến tính về 0 tại $C$.',
      [S.fadeOut(area1), S.write(l36), S.create(m2, { delay: 0.5, dur: 1.2 })], { wait: 0.5 });
    S.step('Tóm lại: tải đều làm $V$ bậc nhất và $M$ parabol; lực tập trung làm $V$ nhảy bậc và $M$ gãy góc; $M$ cực trị tại chỗ $V$ đổi dấu. Biểu đồ $M$ ở đây vẽ về phía thớ căng.',
      [S.indicate([z, l375])], { wait: 1 });
  }
});
