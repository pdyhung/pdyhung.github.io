/* STAMP: 25.5|1082|-600|-33,263,380,267|877 */
/* Tường phình vào hố, mặt đất sau tường lún thành máng, đáy hố trồi. Hình dạng w(z) lấy từ PK.wall (đồ án 1, giai đoạn cuối), phóng đại để nhìn thấy. */
GeoAnim.register('ch11_chuyen_vi_lun', {
  bbox: [-8, 3.5, 8, -6.5],
  build: function (S, K) {
    function F2(x, d) { return x.toFixed(d).replace('.', ','); }
    var Z = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30], W = [2.08,3.8,5.52,7.29,9.15,11.16,13.33,15.58,17.9,20.17,22.2,23.87,25.01,25.46,25.15,24.09,22.35,20.09,17.49,14.72,11.98,9.44,7.23,5.44,4.07,3.08,2.4,1.94,1.62,1.38,1.16], ZS = [1,4.5,7.5,10.5];
    var H = 13, sc = 1 / 6, wm = Math.max.apply(null, W), amp = 0.6 / wm, k = 0.75, dv = k * wm, xi = 2.5 * H, hy = -H * sc;
    var v = S.value(0), t2 = S.value(0), t3 = S.value(0);
    function wx(z) { for (var i = 0; i < Z.length - 1; i++) if (z <= Z[i + 1]) return -(W[i] + (W[i + 1] - W[i]) * (z - Z[i]) / (Z[i + 1] - Z[i])) * amp * v.s.v; return 0; }
    function wall() { return Z.map(function (z, i) { return [-W[i] * amp * v.s.v, -z * sc]; }); }
    var soilR = S.polygon(function () { var p = [[8, 0]]; wall().forEach(function (q) { p.push(q); }); p.push([8, -5]); return p; }, { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.2 });
    var soilL = S.polygon([[-8, hy], [-0.05, hy], [-0.05, -5], [-8, -5]], { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.2 });
    var gR = S.segment([0, 0], [8, 0], { color: K.orange, width: 2 }), gL = S.segment([-8, hy], [-0.05, hy], { color: K.orange, width: 2 });
    var wl = S.polyline(wall, { color: K.grey, width: 6 });
    var struts = ZS.map(function (z) { return S.segment([-1.7, -z * sc], function () { return [wx(z), -z * sc]; }, { color: K.red, width: 4 }); });
    var arr = [-0.6, -1.2, -1.8].map(function (y) { return S.arrow([2.6, y], [0.6, y], { color: K.red, width: 3 }); });
    var trough = S.polyline(function () { var p = [], n = 40, i; for (i = 0; i <= n; i++) { var x = xi * i / n; p.push([x * sc, -dv * amp * t2.s.v * Math.pow(1 - x / xi, 2)]); } p.push([8, 0]); return p; }, { color: K.blue, width: 4 });
    var fill = S.polygon(function () { var p = [[0, 0]], n = 40, i; for (i = 0; i <= n; i++) { var x = xi * i / n; p.push([x * sc, -dv * amp * t2.s.v * Math.pow(1 - x / xi, 2)]); } return p; }, { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.25 });
    var bump = S.polyline(function () { var p = [], n = 30, i; for (i = 0; i <= n; i++) { var x = -7.6 + 7.3 * i / n; p.push([x, hy + 0.22 * t3.s.v * Math.sin(Math.PI * i / n)]); } return p; }, { color: K.green, width: 4 });
    var ups = [-6, -4, -2].map(function (x) { return S.arrow([x, hy - 0.5], [x, hy - 0.05], { color: K.green, width: 3 }); });
    var tw = S.tex([-4.1, -0.45], 'w_{max}=' + S.fmt(wm, 1) + '\\ \\mathrm{mm}', { color: K.yellow, size: 1.05 });
    var tr = S.tex([-4.1, -1.2], '\\dfrac{w_{max}}{H}=' + S.fmt(wm / H / 10, 3) + '\\ \\%', { color: K.white, size: 1 });
    var td = S.tex([3.2, 1.0], '\\delta_{v,max}\\approx ' + S.fmt(k, 2) + '\\,w_{max}=' + S.fmt(dv, 1) + '\\ \\mathrm{mm}', { color: K.blue, size: 1 });
    var dim = S.arrow([0, 2.1], [xi * sc, 2.1], { color: K.muted, width: 2 }), dim2 = S.arrow([xi * sc, 2.1], [0, 2.1], { color: K.muted, width: 2 });
    var txi = S.tex([xi * sc / 2, 2.7], 'x_i=2{,}5H=' + S.fmt(xi, 1) + '\\ \\mathrm{m}', { color: K.muted, size: 1 });
    var tl = S.text([-3.5, 3.0], 'Hố bên trái, đất bên phải (đã phóng đại)', { color: K.muted });
    var tres = S.tex([0, -5.8], 'w_{max},\\ \\delta_{v,max},\\ x_i\\ \\Rightarrow\\ \\text{so với ngưỡng}', { color: K.yellow, size: 1.05 });
    S.step('Hố đào bên trái, đất bên phải, tường vây thẳng đứng và bốn tầng chống (đồ án 1).', [S.create([soilR, soilL, gR, gL]), S.create(wl, { delay: 0.3 }), S.lag(struts.map(function (s) { return S.create(s); }), 0.2, 0.6), S.write(tl, { delay: 0.8 })]);
    S.step('Đào sâu ' + H + ' m là <b>dỡ tải</b> bên trái. Đất phía phải chỉ còn tường và các thanh chống giữ lại.', [S.create(arr[0]), S.create(arr[1], { delay: 0.2 }), S.create(arr[2], { delay: 0.4 })]);
    S.step('Tường phình vào hố. Chuyển vị lớn nhất nằm gần đáy hố: ' + F2(wm, 1) + ' mm (hình phóng đại).', [S.set(v, { v: 1 }, { dur: 2.2 }), S.write(tw, { delay: 1.2 })]);
    S.step('So với chiều sâu đào: ' + F2(wm / H / 10, 3) + ' %. Thường đạt khoảng 0,2 đến 0,5 % khi hệ chống tốt.', [S.write(tr), S.indicate(tw, { delay: 0.5 })]);
    S.step('Đất sau tường đi theo tường nên mặt đất lún thành một máng. Lún lớn nhất xấp xỉ $k\\,w_{max}$ với $k$ từ 0,5 tới 1,0.', [S.show(fill), S.show(trough), S.set(t2, { v: 1 }, { dur: 2 }), S.write(td, { delay: 1.2 })]);
    S.step('Máng lún kéo dài tới vùng ảnh hưởng $x_i$, khoảng 2 đến 3 lần chiều sâu đào.', [S.create(dim), S.create(dim2), S.write(txi, { delay: 0.4 })]);
    S.step('Đáy hố cũng trồi lên vì ứng suất bị dỡ. Phải kiểm tra riêng nguy cơ đẩy trồi.', [S.show(bump), S.set(t3, { v: 1 }, { dur: 1.6 }), S.lag(ups.map(function (a) { return S.create(a); }), 0.2, 0.3)]);
    S.step('Đọc ba con số rồi so với ngưỡng: chuyển vị tường, lún lớn nhất, vùng ảnh hưởng.', [S.write(tres), S.indicate(tres, { delay: 0.8 })], { wait: 1 });
  }
});
