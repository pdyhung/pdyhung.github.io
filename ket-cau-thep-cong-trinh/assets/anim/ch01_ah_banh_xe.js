/* Hoạt hình chương 1 (bài 3): đường ảnh hưởng phản lực gối của dầm cầu trục và vị trí bất lợi của đoàn bánh xe → D_max. */
GeoAnim.register('ch01_ah_banh_xe', {
  bbox: [-8.5, 4.6, 8.5, -4.6],
  build: function (S, K) {
    var Bm = 6, k = 1.1, yb = 1.4, y0 = -3.0, sc = 2.2, Kw = 5.1, Bk = 6.3;
    function X(x) { return k * x; }
    function il(x) { return Math.max(0, 1 - Math.abs(x) / Bm); }
    var u = S.value(-16);
    function pos(i) { return u.s.v + [0, Kw, Bk, Bk + Kw][i]; }
    var beams = [S.polygon([[X(-6) + 0.08, yb - 0.4], [X(0) - 0.08, yb - 0.4], [X(0) - 0.08, yb], [X(-6) + 0.08, yb]], { color: K.orange, width: 2, fill: K.orange, fillOpacity: 0.2 }),
      S.polygon([[X(0) + 0.08, yb - 0.4], [X(6) - 0.08, yb - 0.4], [X(6) - 0.08, yb], [X(0) + 0.08, yb]], { color: K.orange, width: 2, fill: K.orange, fillOpacity: 0.2 })];
    var cols = [-6, 0, 6].map(function (x) { return S.polygon([[X(x) - 0.2, yb - 0.4], [X(x) + 0.2, yb - 0.4], [X(x) + 0.2, yb - 1.9], [X(x) - 0.2, yb - 1.9]], { color: K.white, width: 2, fill: x === 0 ? K.blue : K.grey, fillOpacity: 0.3 }); });
    var lB = [S.tex([X(-3), yb + 0.45], 'B', { color: K.orange, size: 0.85 }), S.tex([X(3), yb + 0.45], 'B', { color: K.orange, size: 0.85 })];
    var axis = S.segment([X(-7.4), y0], [X(7.4), y0], { color: K.grey, width: 2 });
    var tri = S.polygon([[X(-6), y0], [X(0), y0 + sc], [X(6), y0]], { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.2 });
    var l1 = S.tex([X(0) + 0.45, y0 + sc + 0.35], '1', { color: K.blue, size: 0.85 });
    var lI = S.tex([X(-5.6), y0 + 1.6], '\\text{ĐAH } R', { color: K.blue, size: 0.8 });
    var wheels = [0, 1, 2, 3].map(function (i) { return S.circle(function () { return [X(pos(i)), yb + 0.25]; }, 0.22, { color: K.white, width: 2, fill: K.yellow, fillOpacity: 0.6 }); });
    var bodies = [0, 2].map(function (i) { return S.polygon(function () { var a = X(pos(i)) - 0.45, b = X(pos(i + 1)) + 0.45; return [[a, yb + 0.6], [b, yb + 0.6], [b, yb + 1.05], [a, yb + 1.05]]; }, { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.15 }); });
    var arr = [0, 1, 2, 3].map(function (i) { return S.arrow(function () { return [X(pos(i)), yb + 2.3]; }, function () { return [X(pos(i)), yb + 1.15]; }, { color: K.red, width: 2.5 }); });
    var drops = [0, 1, 2, 3].map(function (i) { return S.segment(function () { return [X(pos(i)), yb]; }, function () { return [X(pos(i)), y0 + sc * il(pos(i))]; }, { color: K.red, width: 1.5, dash: 4 }); });
    var ys = [0, 1, 2, 3].map(function (i) { return S.tex(function () { return [X(pos(i)) + (i % 2 ? 0.5 : -0.5), y0 + sc * il(pos(i)) + 0.4]; }, function () { return S.fmt(il(pos(i)), 2); }, { color: K.red, size: 0.7 }); });
    var sum = S.tex([X(4.2), 3.9], function () { var s = 0; for (var i = 0; i < 4; i++) s += il(pos(i)); return '\\Sigma y = ' + S.fmt(s, 3); }, { color: K.white, size: 0.9 });
    var lP = S.tex(function () { return [X(pos(0)) - 0.6, yb + 2.0]; }, 'P', { color: K.red, size: 0.8 });
    var form = S.tex([0, -4.15], 'D_{max} = \\gamma\\, n_c\\, P^{max} \\textstyle\\sum y_i,\\qquad D_{min} = \\gamma\\, n_c\\, P^{min} \\sum y_i', { color: K.yellow, size: 0.85 });
    S.step('Hai dầm cầu trục là dầm đơn giản, mỗi dầm dài bằng bước cột B, cùng gác lên vai của cột ở giữa. Câu hỏi: vai cột nhận áp lực lớn nhất bao nhiêu khi cầu trục chạy qua?',
      [S.create(beams), S.create(cols, { delay: 0.4 }), S.write(lB, { delay: 0.8 })]);
    S.step('Khi một lực đơn vị chạy trên ray, phản lực tại cột giữa thay đổi theo đường ảnh hưởng hình tam giác: bằng 1 khi lực đứng ngay trên cột, giảm tuyến tính về 0 ở hai cột bên cạnh.',
      [S.create(axis), S.create(tri, { delay: 0.3 }), S.write([l1, lI], { delay: 0.8 })]);
    S.step('Hai cầu trục chạy sát nhau. Mỗi bên ray có bốn bánh xe: hai bánh của mỗi cầu trục cách nhau K, hai bánh gần nhau của hai cầu trục cách nhau B k trừ K.',
      [S.create(bodies), S.create(wheels), S.create(arr), S.write(lP, { delay: 0.3 }), S.set(u, { v: -11 }, { dur: 2 })], { wait: 0.3 });
    S.step('Áp lực lên vai cột bằng tổng các áp lực bánh xe nhân với tung độ đường ảnh hưởng dưới từng bánh. Khi đoàn bánh xe tiến vào, tổng tung độ tăng dần.',
      [S.create(drops), S.write(ys, { delay: 0.3 }), S.write(sum, { delay: 0.5 }), S.set(u, { v: -2.5 }, { dur: 4, delay: 0.8, ease: 'linear' })], { wait: 0.4 });
    S.step('Vị trí bất lợi: một bánh đặt đúng trên cột, các bánh khác dồn sát vào đỉnh tam giác. Với cầu trục 20 tấn và bước cột 6 mét, tổng tung độ lớn nhất là 1 phẩy 95.',
      [S.set(u, { v: -5.1 }, { dur: 2 }), S.indicate(sum, { delay: 2.1 })], { wait: 0.4 });
    S.step('Nhân với áp lực bánh xe lớn nhất, hệ số độ tin cậy và hệ số tổ hợp ta được D max. Ray bên kia nhận các bánh có áp lực nhỏ nhất ở cùng vị trí, cho D min ở cột đối diện.',
      [S.write(form), S.indicate(arr, { delay: 1 })], { wait: 1 });
  }
});
