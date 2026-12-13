/* Hoạt hình ch08: thể tích lăng trụ, hình trụ, hình cầu và khối ghép */
GeoAnim.register('ch08_the_tich', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  var PI = Math.PI;
  function proj(o, k) { var c = Math.cos(0.62) * k, s = Math.sin(0.62) * k; return function (x, y, z) { return [o[0] + x + c * y, o[1] + z + s * y]; }; }
  function ell(c, rx, ry, t0, t1, n) { var a = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; a.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return a; }
  var c = 1.0, O = [-6.5, -3.6], P = proj(O, 0.5), tx = 0.2, A = 4, B = 3, C = 2;
  function Q(x, y, z) { return P(c * x, c * y, c * z); }
  var cubes = [], layers = [[], []], x, y, z;
  var order = [];
  for (y = B - 1; y >= 0; y--) for (x = 0; x < A; x++) for (z = 0; z < C; z++) order.push([x, y, z]);
  order.forEach(function (q) {
    var x = q[0], y = q[1], z = q[2], o = { color: K.white, width: 1 };
    var f = S.polygon([Q(x, y, z), Q(x + 1, y, z), Q(x + 1, y, z + 1), Q(x, y, z + 1)], { color: K.white, width: 1, fill: K.blue, fillOpacity: 0.55 });
    var t = S.polygon([Q(x, y, z + 1), Q(x + 1, y, z + 1), Q(x + 1, y + 1, z + 1), Q(x, y + 1, z + 1)], { color: K.white, width: 1, fill: K.teal, fillOpacity: 0.55 });
    var r = S.polygon([Q(x + 1, y, z), Q(x + 1, y + 1, z), Q(x + 1, y + 1, z + 1), Q(x + 1, y, z + 1)], { color: K.white, width: 1, fill: K.green, fillOpacity: 0.45 });
    layers[z].push(f, t, r);
  });
  /* khung hộp */
  var cp = [], segs = [], i, j;
  for (i = 0; i < 8; i++) cp.push(Q((i & 1) * A, ((i >> 1) & 1) * B, ((i >> 2) & 1) * C));
  for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) { var df = i ^ j; if (df === 1 || df === 2 || df === 4) { var o2 = { color: K.yellow, width: 3 }; if (i === 2 || j === 2) o2.dash = 8; segs.push(S.segment(cp[i], cp[j], o2)); } }
  var da = S.tex(Q(2, -0.5, 0), '4', { color: K.yellow }), db = S.tex(Q(4.5, 1.5, 0), '3', { color: K.yellow }), dc = S.tex(Q(-0.4, 0, 1), '2', { color: K.yellow });
  var nv = S.value(0);
  var t1 = S.tex([tx, 3.4], function () { return '\\text{Số khối lập phương đơn vị: } ' + Math.round(nv.s.v); }, { color: K.yellow, size: 1.15, anchor: 'left' });
  var t2 = S.tex([tx, 2.1], '\\text{Mỗi lớp: } 4 \\cdot 3 = ' + (A * B), { color: K.white, size: 1.1, anchor: 'left' });
  var t3 = S.tex([tx, 0.9], '\\text{Hai lớp: } 2 \\cdot ' + (A * B) + ' = ' + (A * B * C), { color: K.white, size: 1.1, anchor: 'left' });
  var t4 = S.tex([tx, -0.4], 'V = a \\cdot b \\cdot c = 4 \\cdot 3 \\cdot 2 = ' + (A * B * C), { color: K.yellow, size: 1.2, anchor: 'left' });
  var t5 = S.tex([tx, -1.6], 'V = B \\cdot h', { color: K.green, size: 1.2, anchor: 'left' });
  var t5b = S.text([tx, -2.5], '$B = 4 \\cdot 3$: diện tích đáy; $h = 2$: chiều cao', { color: K.green, size: 0.9, anchor: 'left' });
  /* viên thuốc con nhộng */
  var R = 1, xl = -6.5, xr = -2.5, yc = 1.0, Z = [-4.5, -2.9];
  var rectC = S.polygon([[xl, yc - R], [xr, yc - R], [xr, yc + R], [xl, yc + R]], { color: K.green, width: 3, fill: K.green, fillOpacity: 0.3 });
  var semiL = S.polygon(ell([xl, yc], R, R, PI / 2, 3 * PI / 2, 32), { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.3 });
  var semiR = S.polygon(ell([xr, yc], R, R, -PI / 2, PI / 2, 32), { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.3 });
  var lr = S.tex([xl + 2, yc + 1.5], '\\text{dài } 4', { color: K.green, size: 0.95 });
  var lr2 = S.tex([xr + 1.5, yc], 'r = 1', { color: K.blue, size: 0.95 });
  var vt = Math.PI * 1 * 1 * 4, vs = 4 / 3 * Math.PI, vcap = vt + vs;
  var c1 = S.tex([tx, 3.2], 'V_{\\text{trụ}} = \\pi \\cdot 1^2 \\cdot 4 = 4\\pi', { color: K.green, size: 1.1, anchor: 'left' });
  var c2 = S.tex([tx, 1.9], 'V_{\\text{cầu}} = \\tfrac43 \\pi \\cdot 1^3 = \\tfrac43 \\pi', { color: K.blue, size: 1.1, anchor: 'left' });
  var c3 = S.tex([tx, 0.5], 'V = 4\\pi + \\tfrac43\\pi = \\tfrac{16\\pi}{3} \\approx ' + S.fmt(vcap, 2) + '\\ \\text{mm}^3', { color: K.yellow, size: 1.1, anchor: 'left' });
  var u1 = S.tex([tx, 3.2], 'V_{\\text{hộp}} = abc, \\quad V_{\\text{lăng trụ}} = Bh', { color: K.white, size: 1.05, anchor: 'left' });
  var u2 = S.tex([tx, 2.0], 'V_{\\text{trụ}} = \\pi r^2 h, \\quad V_{\\text{cầu}} = \\tfrac43 \\pi R^3', { color: K.white, size: 1.05, anchor: 'left' });
  var u3 = S.tex([tx, 0.6], '1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3 = 1\\ \\text{lít}', { color: K.yellow, size: 1.1, anchor: 'left' });
  var all = [];
  layers[0].concat(layers[1]).forEach(function (p) { all.push(p); });

  S.step('Một hộp có kích thước $4 \\times 3 \\times 2$ cm. Muốn biết thể tích, ta đếm xem cần bao nhiêu <b>khối lập phương đơn vị</b> (cạnh $1$ cm) để xếp đầy hộp.',
    [S.lag(segs.map(function (s) { return S.create(s, { dur: 0.7 }); }), 0.1), S.write([da, db, dc], { delay: 1.2 })]);
  S.step('Xếp <b>lớp dưới cùng</b>: mỗi hàng $4$ khối, có $3$ hàng nên mỗi lớp có $4 \\cdot 3 = 12$ khối.',
    [S.lag(layers[0].map(function (p) { return S.fadeIn(p, { dur: 0.3 }); }), 0.04), S.write(t1, { delay: 0.5 }), S.write(t2, { delay: 2.2 }), S.set(nv, { v: 12 }, { dur: 2.2 })]);
  S.step('Xếp <b>lớp thứ hai</b> lên trên. Hộp cao $2$ cm nên có $2$ lớp: tất cả $2 \\cdot 12 = 24$ khối.',
    [S.lag(layers[1].map(function (p) { return S.fadeIn(p, { dur: 0.3, shift: [0, 0.4] }); }), 0.04), S.write(t3, { delay: 2 }), S.set(nv, { v: 24 }, { dur: 2.2 })]);
  S.step('Vậy $V = a \\cdot b \\cdot c = 24$ cm³. Số khối ở mỗi lớp chính là <b>diện tích đáy</b> $B$, số lớp là <b>chiều cao</b> $h$: $V = B \\cdot h$ cho mọi lăng trụ.',
    [S.write(t4), S.write(t5, { delay: 1.2 }), S.write(t5b, { delay: 1.8 }), S.indicate(t4, { delay: 2.2 })], { wait: 0.5 });
  S.step('Khối ghép: viên thuốc con nhộng gồm hình trụ bán kính $1$ mm, dài $4$ mm và hai đầu là hai nửa hình cầu bán kính $1$ mm.',
    [S.fadeOut(all.concat(segs, [da, db, dc, t1, t2, t3, t4, t5, t5b]), { dur: 0.7 }), S.create([rectC, semiL, semiR], { delay: 0.8 }), S.write([lr, lr2], { delay: 1.8 })]);
  S.step('Ghép hai nửa hình cầu lại, ta được <b>một hình cầu</b> bán kính $1$ mm, nằm cạnh hình trụ.',
    [S.shift(semiL, [Z[0] - xl, Z[1] - yc], { dur: 2, ease: 'inOut' }), S.shift(semiR, [Z[0] - xr, Z[1] - yc], { dur: 2, ease: 'inOut' }), S.write([c1, c2], { delay: 2.2 }), S.move(lr2, [Z[0] + 1.7, Z[1]], { dur: 2, ease: 'inOut' })]);
  S.step('Thể tích viên thuốc: $V = 4\\pi + \\tfrac43 \\pi = \\tfrac{16\\pi}{3} \\approx ' + S.fmt(vcap, 2) + '$ mm³. Khối ghép = tổng thể tích các phần.',
    [S.write(c3), S.indicate(c3, { delay: 1 })], { wait: 0.5 });
  S.step('<b>Tổng kết:</b> các công thức thể tích và đổi đơn vị cần nhớ.',
    [S.fadeOut([c1, c2, c3, rectC, semiL, semiR, lr, lr2], { dur: 0.6 }), S.write([u1, u2, u3], { delay: 0.8 }), S.lag([S.indicate(u1), S.indicate(u2), S.indicate(u3)], 0.5, 1.8)], { wait: 1 });
  }
});
