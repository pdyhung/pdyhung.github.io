/* Hoạt hình ch11 bài 2: độ dịch chuyển và quãng đường từ đồ thị vận tốc */
GeoAnim.register('ch11_chuyen_dong', {
  bbox: [-0.8, 4.0, 9.2, -2.2], axes: 'numbers',
  build: function (S, K) {
    var v = function (t) { return t * t - 4 * t + 3; };
    var s = function (t) { return t * t * t / 3 - 2 * t * t + 3 * t; };
    var T = S.value(0);
    var X = function (p) { return 5.3 + 2.4 * p; }, TY = -1.4;
    var pos = S.polygon(function () { var p = [[0, 0]]; for (var i = 0; i <= 80; i++) { var t = T.s.v * i / 80; p.push([t, Math.max(0, v(t))]); } p.push([T.s.v, 0]); return p; }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.4 });
    var neg = S.polygon(function () { var p = [[0, 0]]; for (var i = 0; i <= 80; i++) { var t = T.s.v * i / 80; p.push([t, Math.min(0, v(t))]); } p.push([T.s.v, 0]); return p; }, { color: K.red, width: 0, fill: K.red, fillOpacity: 0.4 });
    var gr = S.graph(v, 0, 4.25, { color: K.blue, width: 3 });
    var lab = S.tex([3.6, 3.6], 'v(t)', { color: K.blue, size: 0.85, anchor: 'right' });
    var cur = S.segment(function () { return [T.s.v, 0]; }, function () { return [T.s.v, v(T.s.v)]; }, { color: K.yellow, width: 2 });
    var track = S.segment([X(-0.2), TY], [X(1.6), TY], { color: K.grey, width: 2 });
    var o0 = S.segment([X(0), TY - 0.15], [X(0), TY + 0.15], { color: K.grey, width: 2 });
    var ol = S.tex([X(0), TY - 0.45], '0', { color: K.grey, size: 0.7 });
    var tl = S.text([X(0.7), TY + 0.55], 'vị trí $s(t)$', { color: K.muted, size: 0.75 });
    var dot = S.point(function () { return [X(s(T.s.v)), TY]; }, { color: K.yellow, r: 7 });
    var e1 = S.tex([7.2, 3.3], '\\tfrac43 - \\tfrac43 + \\tfrac43 = \\tfrac43', { color: K.yellow, size: 0.85 });
    var e2 = S.tex([7.2, 2.3], '\\int_0^4 v\\,dt = \\tfrac43', { color: K.yellow, size: 0.85 });
    var e3 = S.tex([7.2, 1.0], '\\int_0^4 |v|\\,dt = 4', { color: K.orange, size: 0.85 });
    var a1 = S.tex([0.45, 0.8], '\\tfrac43', { color: K.green, size: 0.75 });
    var a2 = S.tex([2, -0.68], '\\tfrac43', { color: K.red, size: 0.75 });
    var a3 = S.tex([3.65, 0.8], '\\tfrac43', { color: K.green, size: 0.75 });
    S.step('Một vật chuyển động thẳng với vận tốc $v(t) = t^2 - 4t + 3$ (m/s), $0 \\le t \\le 4$. Bên phải là vị trí của vật trên đường thẳng.',
      [S.create(gr, { dur: 1.4 }), S.fadeIn(lab), S.create([track, o0, ol, tl], { delay: 0.6 }), S.create(dot, { delay: 1.2 })]);
    S.step('Từ $t = 0$ đến $t = 1$: $v > 0$, vật tiến. Diện tích xanh $= \\tfrac43$ chính là quãng đường tiến thêm.',
      [S.create(cur), S.show([pos, neg]), S.set(T, { v: 1 }, { dur: 2 }), S.fadeIn(a1, { delay: 1.8 })]);
    S.step('Từ $t = 1$ đến $t = 3$: $v < 0$, vật <b>lùi</b>. Phần đỏ nằm dưới trục, tích phân mang dấu âm: $-\\tfrac43$.',
      [S.set(T, { v: 3 }, { dur: 3 }), S.fadeIn(a2, { delay: 2.8 })]);
    S.step('Từ $t = 3$ đến $t = 4$: vật lại tiến thêm $\\tfrac43$ m.',
      [S.set(T, { v: 4 }, { dur: 1.6 }), S.fadeIn(a3, { delay: 1.5 })]);
    S.step('<b>Độ dịch chuyển</b> = tích phân của $v$ = tổng diện tích có dấu: vật chỉ cách chỗ cũ $\\tfrac43$ m.',
      [S.write(e1), S.write(e2, { delay: 1 }), S.indicate(dot, { delay: 1.6 })]);
    S.step('<b>Quãng đường</b> lấy tích phân của $|v|$: cộng mọi phần diện tích là dương: $\\tfrac43 \\cdot 3 = 4$ m.',
      [S.write(e3), S.indicate([a1, a2, a3], { delay: 1 })]);
    S.step('Ghi nhớ: $\\int v\\,dt$ cho độ dịch chuyển, $\\int |v|\\,dt$ cho quãng đường. Chúng bằng nhau khi vật không đổi chiều.',
      [S.indicate([e2, e3], { dur: 1.2 })], { wait: 1.5 });
  }
});
