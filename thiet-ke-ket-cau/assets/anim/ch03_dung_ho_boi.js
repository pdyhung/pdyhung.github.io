/* Hoạt hình ch03 bài 6: hồ bơi - áp lực nước p = γw·h, hợp lực R = γw·h²/2, sàn cứng (diaphragm), giảm độ cứng vách 0,1 */
GeoAnim.register('ch03_dung_ho_boi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var gw = 10, h = 1.1, sy = 2.2, yb = -3.0, i;
    var p = gw * h, R = gw * h * h / 2;
    function rc(x0, x1, ya, yb2) { return [[x0, ya], [x1, ya], [x1, yb2], [x0, yb2]]; }
    var xl = -6.2, xr = -1.8, top = yb + h * sy + 0.5;
    var slab = S.polygon(rc(xl - 0.25, xr + 0.25, yb - 0.3, yb), { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2.5 });
    var wl = S.polygon(rc(xl - 0.25, xl, yb, top), { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2.5 });
    var wr = S.polygon(rc(xr, xr + 0.25, yb, top), { color: K.red, fill: K.red, fillOpacity: 0.5, width: 2.5 });
    var tW = S.tex([xl + 0.7, top + 0.4], '\\text{vách 150}', { color: K.red, size: 0.65 });
    var tS = S.tex([(xl + xr) / 2, yb - 0.65], '\\text{sàn đáy}', { color: K.blue, size: 0.7 });
    var hv = S.value(0);
    var water = S.polygon(function () { var y = yb + hv.s.v * sy; return [[xl, yb], [xr, yb], [xr, y], [xl, y]]; }, { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 0 });
    var surf = S.segment(function () { return [xl, yb + hv.s.v * sy]; }, function () { return [xr, yb + hv.s.v * sy]; }, { color: K.teal, width: 3 });
    var hDim = S.arrow([xr + 0.7, yb], [xr + 0.7, yb + h * sy], { color: K.yellow, width: 2.5 });
    var hDim2 = S.arrow([xr + 0.7, yb + h * sy], [xr + 0.7, yb], { color: K.yellow, width: 2.5 });
    var hTxt = S.tex([xr + 1.0, yb + h * sy / 2], 'h = ' + S.fmt(h, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.8, anchor: 'left' });
    // áp lực
    var arr = [], d, ds = [0.2, 0.4, 0.6, 0.8, 1.0, 1.1];
    ds.forEach(function (dd) {
      var y = yb + (h - dd) * sy, L = gw * dd * 0.12;
      arr.push(S.arrow([xl + L, y], [xl + 0.02, y], { color: K.orange, width: 3 }));
    });
    var tri = S.polyline([[xl, yb + h * sy], [xl, yb], [xl + p * 0.12, yb], [xl, yb + h * sy]], { color: K.orange, width: 2.5 });
    var pEq = S.tex([-4, yb - 1.35], 'p = \\gamma_w h = 10\\times ' + S.fmt(h, 1) + ' = ' + S.fmt(p, 0) + '\\ \\text{kN/m}^2', { color: K.orange, size: 0.9 });
    var Rz = yb + h * sy / 3;
    var Rarr = S.arrow([xl + 1.7, Rz], [xl + 0.02, Rz], { color: K.yellow, width: 4.5 });
    var Rtxt = S.tex([xl + 2.0, Rz + 0.05], 'R = ' + S.fmt(R, 2) + '\\ \\text{kN/m}', { color: K.yellow, size: 0.72, anchor: 'left' });
    var r3 = S.tex([xl + 2.0, Rz - 0.6], 'h/3 \\text{ cách đáy}', { color: K.yellow, size: 0.65, anchor: 'left' });
    // so với người
    var bb = -3.3, bs = 0.33;
    var bP = S.polygon(rc(2.2, 3.4, bb, bb + 2 * bs), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2.5 });
    var bW = S.polygon(rc(4.6, 5.8, bb, bb + p * bs), { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 2.5 });
    var tP = S.tex([2.8, bb + 2 * bs + 0.4], '2\\ \\text{kN/m}^2', { color: K.green, size: 0.8 });
    var tW2 = S.tex([5.2, bb + p * bs + 0.4], S.fmt(p, 0) + '\\ \\text{kN/m}^2', { color: K.teal, size: 0.8 });
    var nP = S.text([2.8, bb - 0.4], 'người', { color: K.green, size: 0.8 });
    var nW = S.text([5.2, bb - 0.4], 'nước', { color: K.teal, size: 0.8 });
    var cmp = S.tex([4.0, 3.9], 'p_{nước}\\ \\gg\\ p_{người}', { color: K.yellow, size: 0.9 });
    // diaphragm
    var q0 = [2.2, -3.2], qw = 5.2, qh = 3.4;
    var plan = S.polygon(rc(q0[0], q0[0] + qw, q0[1], q0[1] + qh), { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 3 });
    var mp = [q0[0] + qw / 2, q0[1] + qh / 2];
    var nodes = [[0, 0], [0.5, 0], [1, 0], [0, 0.5], [1, 0.5], [0, 1], [0.5, 1], [1, 1]].map(function (n) { return [q0[0] + n[0] * qw, q0[1] + n[1] * qh]; });
    var rays = nodes.map(function (n) { return S.segment(mp, n, { color: K.purple, width: 2 }); });
    var nd = nodes.map(function (n) { return S.point(n, { color: K.white, r: 4 }); });
    var mpP = S.point(mp, { color: K.yellow, r: 7 });
    var wind = S.arrow([q0[0] - 1.4, mp[1]], [mp[0] - 0.2, mp[1]], { color: K.orange, width: 4 });
    var tD = S.tex([4.8, 1.3], '\\text{Diaphragm D1: sàn cứng trong mặt phẳng}', { color: K.purple, size: 0.75 });
    var tD2 = S.tex([4.8, 0.8], '\\text{gió tự động đặt tại khối tâm}', { color: K.orange, size: 0.75 });
    // vách 0,1
    var fv = S.value(1);
    var wallBar = S.polygon(function () { return rc(2.4, 3.6, -3.3, -3.3 + 3.2 * fv.s.v); }, { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2.5 });
    var colBar = S.polygon(rc(4.8, 6.0, -3.3, -3.3 + 3.2), { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2.5 });
    var wf = S.tex([3.0, -3.8], function () { return '\\text{vách hồ}\\ \\times ' + S.fmt(fv.s.v, 1); }, { color: K.red, size: 0.8 });
    var cf = S.tex([5.4, -3.8], '\\text{cột (chính)}', { color: K.green, size: 0.8 });
    var tM = S.tex([4.2, 1.0], '\\text{Stiffness Modifiers } 0{,}1\\ \\text{cho } f_{11}, f_{22}, f_{12}', { color: K.red, size: 0.72 });
    var fin = S.tex([-4, 4.3], 'p = \\gamma_w h;\\ \\text{sàn cứng D1};\\ \\text{vách hồ } \\times 0{,}1', { color: K.yellow, size: 0.85 });

    S.step('Hồ bơi trên sân thượng: tường bao 150 mm quanh sàn đáy. Khoảng trống bên dưới hồ không dựng sàn.',
      [S.create([slab, wl, wr]), S.write([tW, tS], { delay: 0.8 })]);
    S.step('Đổ nước vào hồ đến độ sâu $h = 1{,}1$ m (lấy theo bản vẽ kiến trúc).',
      [S.fadeIn([water, surf]), S.tween(function (t) { hv.s.v = h * t; }, { dur: 2.2 }), S.create([hDim, hDim2], { delay: 2 }), S.write(hTxt, { delay: 2.3 })]);
    S.step('Nước đẩy lên vách: càng xuống sâu áp lực càng lớn — các mũi tên dài dần, tạo thành một <b>hình tam giác</b>.',
      [S.lag(S.create(arr, { dur: 0.6 }), 0.3), S.create(tri, { delay: 2.2 })]);
    S.step('Áp lực tại đáy: $p = \\gamma_w h = 10\\times1{,}1 = 11$ kN/m² (đơn vị là kN/m², không phải kN/m).',
      [S.write(pEq), S.indicate(pEq, { delay: 1.4 })]);
    S.step('Hợp lực lên một mét dài vách là diện tích tam giác: $R = \\gamma_w h^2/2 = 6{,}05$ kN/m, đặt cách đáy $h/3$.',
      [S.fadeOut(arr, { dur: 0.4 }), S.create(Rarr, { delay: 0.5 }), S.write([Rtxt, r3], { delay: 1 })]);
    S.step('So với người đứng trong hồ (khoảng 2 kN/m²), <b>tải nước lớn hơn nhiều</b> nên được lấy làm hoạt tải của hồ.',
      [S.fadeIn([bP, bW], { shift: [0, -0.4] }), S.write([tP, tW2, nP, nW], { delay: 0.8 }), S.write(cmp, { delay: 1.8 })]);
    S.step('Gió: gán <b>Diaphragm</b> từ tầng 2 trở lên. Lực ngang đặt ở khối tâm, mọi nút trong sàn chuyển động theo — sàn tuyệt đối cứng trong mặt phẳng.',
      [S.fadeOut([bP, bW, tP, tW2, nP, nW, cmp], { dur: 0.5 }), S.fadeIn(plan, { delay: 0.5 }), S.fadeIn(nd, { delay: 0.8 }), S.lag(S.create(rays, { dur: 0.5 }), 0.1, 1.2), S.fadeIn(mpP, { delay: 1.2 }), S.create(wind, { delay: 2.2 }), S.write([tD, tD2], { delay: 2.4 })], { wait: 1 });
    S.step('Vách hồ bơi không phải vách chính: nhân độ cứng với <b>0,1</b> để lực ngang không dồn vào vách. Cột mới là cấu kiện chịu lực chính.',
      [S.fadeOut([plan, mpP, wind, tD, tD2].concat(nd, rays), { dur: 0.5 }), S.fadeIn([wallBar, colBar], { delay: 0.6 }), S.write([wf, cf], { delay: 0.8 }), S.tween(function (t) { fv.s.v = 1 - 0.9 * t; }, { dur: 2, delay: 1.6 }), S.write(tM, { delay: 1.8 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> áp lực nước $p = \\gamma_w h$, sàn cứng D1 cho gió, vách hồ nhân 0,1 — hồ bơi dựng xong mà sơ đồ chịu lực vẫn đúng.',
      [S.write(fin), S.indicate(fin, { delay: 1.4 })], { wait: 1.5 });
  }
});
