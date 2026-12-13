/* Hoạt hình ch01 bài 2: xe chuyển động thẳng biến đổi đều, v0 = 2 m/s, a = 1,5 m/s^2 */
GeoAnim.register('ch01_van_toc_gia_toc', {
  bbox: [-2, 14, 26, -3],
  build: function (S, K) {
    var v0 = 2, a = 1.5, T = 4;
    var X = function (t) { return v0 * t + a * t * t / 2; };
    var V = function (t) { return v0 + a * t; };
    var KX = 5, KY = 0.8, KV = 0.5;           // t -> 5t ; v -> 0.8 v ; vẽ vectơ v: 0.5 v
    var tt = S.value(0);
    var road = S.segment([-1, 9.4], [25, 9.4], { color: K.grey, width: 2 });
    var car = S.polygon(function () { var x = X(tt.s.v); return [[x - 0.7, 9.5], [x + 0.7, 9.5], [x + 0.7, 10.3], [x - 0.7, 10.3]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2.5 });
    var carP = function () { return [X(tt.s.v), 10.9]; };
    var varr = S.arrow(carP, function () { return [X(tt.s.v) + KV * V(tt.s.v), 10.9]; }, { color: K.blue, width: 4 });
    var aarr = S.arrow(function () { return [X(tt.s.v), 8.7]; }, function () { return [X(tt.s.v) + KV * a * 2, 8.7]; }, { color: K.green, width: 4 });
    var vl = S.tex(function () { return [X(tt.s.v) + 0.6 * KV * V(tt.s.v), 11.7]; }, function () { return 'v = ' + S.fmt(V(tt.s.v), 1); }, { color: K.blue, size: 0.9 });
    var al = S.tex(function () { return [X(tt.s.v) + KV * a, 8.0]; }, 'a = ' + S.fmt(a, 1), { color: K.green, size: 0.9 });
    var clock = S.tex([22, 13], function () { return 't = ' + S.fmt(tt.s.v, 1) + '\\ \\text{s}'; }, { color: K.white, size: 1 });
    var ax = S.arrow([0, 0], [22.5, 0], { color: K.white, width: 2 });
    var ay = S.arrow([0, 0], [0, 7.4], { color: K.white, width: 2 });
    var axl = S.tex([22.8, -0.55], 't\\ (\\text{s})', { color: K.white, size: 0.8 });
    var ayl = S.tex([1.6, 7.4], 'v\\ (\\text{m/s})', { color: K.white, size: 0.8 });
    var marks = [];
    for (var i = 1; i <= 4; i++) marks.push(S.tex([KX * i, -0.55], String(i), { color: K.muted, size: 0.8 }));
    [2, 4, 6, 8].forEach(function (v) { marks.push(S.tex([-0.55, KY * v], String(v), { color: K.muted, size: 0.8 })); });
    var vt = S.path(function () {
      var p = [], n = 30, e = Math.max(tt.s.v, 0.001);
      for (var k = 0; k <= n; k++) { var t = e * k / n; p.push([KX * t, KY * V(t)]); }
      return p;
    }, { color: K.blue, width: 3.5 });
    var dot = S.point(function () { return [KX * tt.s.v, KY * V(tt.s.v)]; }, { color: K.blue, r: 6 });
    var tri = S.polyline([[0, KY * V(0)], [KX * T, KY * V(0)], [KX * T, KY * V(T)]], { color: K.green, width: 2.5, dash: 8 });
    var dvl = S.tex([KX * T + 1.8, KY * (V(0) + V(T)) / 2], '\\Delta v = ' + (V(T) - V(0)), { color: K.green, size: 0.9 });
    var dtl = S.tex([KX * T / 2, KY * V(0) - 0.6], '\\Delta t = ' + T + '\\ \\text{s}', { color: K.green, size: 0.9 });
    var area = S.polygon([[0, 0], [KX * T, 0], [KX * T, KY * V(T)], [0, KY * V(0)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 2 });
    var f1 = S.tex([13, 13], 'a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{' + (V(T) - V(0)) + '}{' + T + '} = ' + S.fmt(a, 1) + '\\ \\text{m/s}^2', { color: K.green, size: 1 });
    var f2 = S.tex([10, 4.2], 'v = v_0 + at = 2 + 1{,}5\\cdot 4 = ' + V(T), { color: K.blue, size: 0.95, anchor: 'left' });
    var f3 = S.tex([8.4, 2.0], '\\Delta x = \\dfrac{v_0 + v}{2}\\,t = \\dfrac{2 + ' + V(T) + '}{2}\\cdot 4 = ' + X(T) + '\\ \\text{m}', { color: K.yellow, size: 1, anchor: 'left' });
    var sum = S.tex([10, 12.2], 'v = v_0 + at,\\qquad x = x_0 + v_0 t + \\tfrac12 a t^2', { color: K.yellow, size: 1.05 });

    S.step('Một xe ở trạng thái $v_0 = 2$ m/s. Mũi tên <b style="color:#58c4dd">xanh</b> là vectơ vận tốc $\\vec v$, mũi tên <b style="color:#83c167">lục</b> là vectơ gia tốc $\\vec a$.',
      [S.create(road), S.create(car), S.create(varr, { delay: 0.5 }), S.write(vl, { delay: 0.7 }), S.create(aarr, { delay: 1 }), S.write(al, { delay: 1.2 }), S.write(clock, { delay: 1.4 })]);
    S.step('Gia tốc $a = 1{,}5$ m/s² không đổi: mỗi giây vận tốc tăng thêm $1{,}5$ m/s. Xe chạy nhanh dần, mũi tên $\\vec v$ dài ra.',
      [S.create([ax, ay]), S.write([axl, ayl], { delay: 0.5 }), S.fadeIn(marks, { delay: 0.8 }), S.fadeIn([vt, dot], { delay: 1 }), S.set(tt, { v: T, dur: 5, delay: 1.2, ease: 'linear' })], { wait: 0.8 });
    S.step('Đồ thị $v$–$t$ là một <b>đường thẳng</b>: vận tốc tăng đều. Độ dốc của nó chính là gia tốc.',
      [S.create(tri, { dur: 1.2 }), S.write([dtl, dvl], { delay: 1 })]);
    S.step('Độ dốc đó cho định nghĩa gia tốc: độ biến thiên vận tốc trong một đơn vị thời gian.',
      [S.write(f1), S.indicate(tri, { delay: 1.2 })]);
    S.step('Vận tốc sau $4$ s: $v = v_0 + at = 2 + 1{,}5 \\cdot 4 = 8$ m/s, đúng với điểm cuối của đồ thị.',
      [S.write(f2), S.indicate(dot, { delay: 1 })]);
    S.step('Diện tích hình thang dưới đồ thị $v$–$t$ là <b>độ dịch chuyển</b>: trung bình cộng của $v_0$ và $v$, nhân thời gian, được $20$ m.',
      [S.fadeOut([f1, tri, dtl, dvl], { dur: 0.4 }), S.create(area, { delay: 0.3 }), S.write(f3, { delay: 1.2 })]);
    S.step('<b>Tổng kết:</b> khi $a$ không đổi, $v = v_0 + at$ và $x = x_0 + v_0 t + \\tfrac12 at^2$. $v$ và $a$ cùng dấu thì nhanh dần.',
      [S.fadeOut([f2, f3, clock], { dur: 0.4 }), S.write(sum, { delay: 0.5 }), S.indicate(sum, { delay: 1.5 })], { wait: 1.5 });
  }
});
