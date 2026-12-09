/* Hoạt hình ch10 bài 2: hành vi của F(x) = ∫₀ˣ f, với f(t) = 0,5(t − 1)(t − 3) */
GeoAnim.register('ch10_hanh_vi', {
  bbox: [-1.6, 4.4, 6.4, -1.6], axes: 'numbers',
  build: function (S, K) {
    var f = function (t) { return 0.5 * (t - 1) * (t - 3); };
    var F = function (x) { return x * x * x / 6 - x * x + 1.5 * x; };
    var T = S.value(0);
    var gr = S.graph(f, 0, 5, { color: K.blue, width: 3 });
    var lf = S.tex([5.4, 2.9], 'f', { color: K.blue, size: 1 });
    var lF = S.tex([5.4, 3.5], 'F', { color: K.purple, size: 1 });
    var pos = S.polygon(function () { var p = [[0, 0]], i, t; for (i = 0; i <= 50; i++) { t = T.s.v * i / 50; p.push([t, Math.max(0, f(t))]); } p.push([T.s.v, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var neg = S.polygon(function () { var p = [[0, 0]], i, t; for (i = 0; i <= 50; i++) { t = T.s.v * i / 50; p.push([t, Math.min(0, f(t))]); } p.push([T.s.v, 0]); return p; }, { color: K.red, width: 0, fill: K.red, fillOpacity: 0.45 });
    var path = S.polyline(function () { var p = [], i, t; for (i = 0; i <= 50; i++) { t = T.s.v * i / 50; p.push([t, F(t)]); } return p; }, { color: K.purple, width: 3.5 });
    var dot = S.point(function () { return [T.s.v, F(T.s.v)]; }, { color: K.purple, r: 6 });
    var z1 = S.point([1, 0], { color: K.yellow, r: 5 }), z3 = S.point([3, 0], { color: K.yellow, r: 5 });
    var m1 = S.point([1, F(1)], { color: K.yellow, r: 6 }), m3 = S.point([3, F(3)], { color: K.yellow, r: 6 });
    var tm1 = S.tex([1.0, F(1) + 0.45], '\\text{cực đại}', { color: K.yellow, size: 0.75 });
    var tm3 = S.tex([3.0, 0.5], '\\text{cực tiểu}', { color: K.yellow, size: 0.75 });
    var vl = S.segment([2, -0.6], [2, F(2) + 0.6], { color: K.orange, dash: 7, width: 2 });
    var pf = S.point([2, f(2)], { color: K.blue, r: 5 }), pF = S.point([2, F(2)], { color: K.orange, r: 6 });
    var tu = S.tex([2.0, 1.3], '\\text{điểm uốn}', { color: K.orange, size: 0.75 });
    var s1 = S.tex([-1.4, -1.15], 'f > 0 \\Rightarrow F\\ \\text{tăng}', { color: K.green, size: 0.9, anchor: 'left' });
    var s2 = S.tex([-1.4, -1.15], 'f < 0 \\Rightarrow F\\ \\text{giảm}', { color: K.red, size: 0.9, anchor: 'left' });
    var s3 = S.tex([-1.4, -1.15], '\\text{f đổi dấu } - \\to + \\Rightarrow F\\ \\text{cực tiểu}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var s4 = S.tex([-1.4, -1.15], "F'' = f' \\text{ đổi dấu tại } x = 2", { color: K.orange, size: 0.9, anchor: 'left' });
    var s5 = S.tex([-1.4, -1.15], "F' = f \\ (\\text{chiều biến thiên}),\\ F'' = f' \\ (\\text{độ cong})", { color: K.yellow, size: 0.85, anchor: 'left' });
    S.step('Cho đồ thị $f(t) = 0{,}5(t-1)(t-3)$ (xanh dương). Hàm $f$ cắt trục hoành tại $t = 1$ và $t = 3$. Ta theo dõi $F(x) = \\int_0^x f(t)\\,dt$.',
      [S.create(gr, { dur: 1.4 }), S.fadeIn([z1, z3], { delay: 1 }), S.fadeIn([lf, lF], { delay: 1.2 })]);
    S.step('Trên $[0;1]$: $f > 0$, diện tích cộng thêm dương, nên $F$ <b>tăng</b>.',
      [S.show([pos, neg, path, dot]), S.write(s1, { delay: 0.2 }), S.set(T, { v: 1, dur: 2.2 })]);
    S.step('Trên $[1;3]$: $f < 0$, diện tích có dấu <b>âm</b> (vùng đỏ), nên $F$ <b>giảm</b>. Tại $x = 1$, $F$ đạt cực đại.',
      [S.fadeOut(s1, { dur: 0.3 }), S.write(s2, { delay: 0.3 }), S.set(T, { v: 3, dur: 2.6 }), S.fadeIn([m1, tm1], { delay: 0.2 })]);
    S.step('Từ $x = 3$, $f$ lại dương: $F$ tăng trở lại. Vì $f$ đổi dấu từ $-$ sang $+$ nên $F$ đạt <b>cực tiểu</b> tại $x = 3$.',
      [S.fadeOut(s2, { dur: 0.3 }), S.write(s3, { delay: 0.3 }), S.fadeIn([m3, tm3], { delay: 0.2 }), S.set(T, { v: 5, dur: 2.6 })]);
    S.step('Độ cong: $F\'\' = f\'$. Hàm $f$ giảm rồi tăng, đổi chiều tại $x = 2$, nên đồ thị $F$ đổi độ cong ở đó: <b>điểm uốn</b>.',
      [S.fadeOut(s3, { dur: 0.3 }), S.create(vl), S.fadeIn([pf, pF, tu], { delay: 0.5 }), S.write(s4, { delay: 0.6 })]);
    S.step('Tóm lại: dấu của $f$ cho biết $F$ tăng hay giảm; $f$ đổi dấu thì $F$ có cực trị; $f$ có cực trị thì $F$ có điểm uốn.',
      [S.fadeOut(s4, { dur: 0.3 }), S.write(s5, { delay: 0.3 }), S.indicate(path, { delay: 1 })], { wait: 1.5 });
  }
});
