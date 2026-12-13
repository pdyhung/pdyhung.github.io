/* Hoạt hình ch08 bài 1: thuật ngữ hình học không gian, hệ thức Euler */
GeoAnim.register('ch08_thuat_ngu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  var PI = Math.PI;
  function proj(o, k) { var c = Math.cos(0.62) * k, s = Math.sin(0.62) * k; return function (x, y, z) { return [o[0] + x + c * y, o[1] + z + s * y]; }; }
  function ell(c, rx, ry, t0, t1, n) { var a = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; a.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return a; }
  var tx = -0.8, a = 3.2, h = 3.2, O = [-6.6, -4];
  var P = proj(O, 0.5);
  function solid(V, E, hv, col) {
    var pts = V.map(function (v) { return P(v[0], v[1], v[2]); });
    return {
      pts: pts,
      segs: E.map(function (e) { var o = { color: col, width: 3 }; if (e[0] === hv || e[1] === hv) o.dash = 8; return S.segment(pts[e[0]], pts[e[1]], o); }),
      dots: pts.map(function (p) { return S.point(p, { color: K.yellow, r: 4 }); })
    };
  }
  var cubeV = [], cubeE = [], i, j;
  for (i = 0; i < 8; i++) cubeV.push([(i & 1) * a, ((i >> 1) & 1) * a, ((i >> 2) & 1) * a]);
  for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) { var d = i ^ j; if (d === 1 || d === 2 || d === 4) cubeE.push([i, j]); }
  var cube = solid(cubeV, cubeE, 2, K.blue);
  var pyr = solid([[0, 0, 0], [a, 0, 0], [a, a, 0], [0, a, 0], [a / 2, a / 2, a * 1.1]],
    [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]], 3, K.blue);
  var pri = solid([[0, 0, 0], [a, 0, 0], [0, a, 0], [0, 0, h], [a, 0, h], [0, a, h]],
    [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]], 2, K.blue);
  var cp = cube.pts;
  var faces = [
    S.polygon([cp[0], cp[1], cp[5], cp[4]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.25 }),
    S.polygon([cp[4], cp[5], cp[7], cp[6]], { color: K.blue, width: 0, fill: K.teal, fillOpacity: 0.3 }),
    S.polygon([cp[1], cp[3], cp[7], cp[5]], { color: K.blue, width: 0, fill: K.green, fillOpacity: 0.25 })
  ];
  var cv = S.value(0), ce = S.value(0), cf = S.value(0);
  var tD = S.tex([tx, 3.2], function () { return '\\text{Đ} = ' + Math.round(cv.s.v); }, { color: K.yellow, size: 1.2, anchor: 'left' });
  var tC = S.tex([tx, 2.0], function () { return 'C = ' + Math.round(ce.s.v); }, { color: K.orange, size: 1.2, anchor: 'left' });
  var tM = S.tex([tx, 0.8], function () { return 'M = ' + Math.round(cf.s.v); }, { color: K.green, size: 1.2, anchor: 'left' });
  var tE = S.tex([tx, -0.7], function () { var d = Math.round(cv.s.v), c = Math.round(ce.s.v), m = Math.round(cf.s.v); return '\\text{Đ} - C + M = ' + d + ' - ' + c + ' + ' + m + ' = ' + (d - c + m); }, { color: K.white, size: 1.1, anchor: 'left' });
  var lbl = S.text([tx, -2.2], 'đỉnh · cạnh · mặt', { color: K.muted });
  function setC(d, c, m, dur) { return [S.set(cv, { v: d }, { dur: dur }), S.set(ce, { v: c }, { dur: dur }), S.set(cf, { v: m }, { dur: dur })]; }

  S.step('Hình lập phương là một <b>khối đa diện</b>: bề mặt gồm các đa giác phẳng. Nét liền là cạnh nhìn thấy, nét đứt là cạnh bị che khuất.',
    [S.lag(cube.segs.map(function (s) { return S.create(s, { dur: 0.7 }); }), 0.12)]);
  S.step('Đếm <b>đỉnh</b> (điểm các cạnh gặp nhau): có $8$ đỉnh.',
    [S.lag(cube.dots.map(function (p) { return S.create(p); }), 0.2), S.write(tD, { delay: 0.3 })].concat(setC(8, 0, 0, 1.8)));
  S.step('Đếm <b>cạnh</b> (đoạn nối hai đỉnh, là giao của hai mặt): có $12$ cạnh.',
    [S.lag(cube.segs.map(function (s) { return S.indicate(s, { color: K.orange }); }), 0.15), S.write(tC, { delay: 0.3 }), S.set(ce, { v: 12 }, { dur: 2.2 })]);
  S.step('Đếm <b>mặt</b> (đa giác phẳng): $6$ mặt vuông, ta đang thấy $3$ mặt, $3$ mặt còn lại nằm phía sau.',
    [S.lag(faces.map(function (f) { return S.create(f); }), 0.5), S.write(tM, { delay: 0.3 }), S.set(cf, { v: 6 }, { dur: 2 })]);
  S.step('Tính $\\text{Đ} - C + M = 8 - 12 + 6 = 2$. Đây là <b>hệ thức Euler</b>. Liệu nó có đúng với khối khác?',
    [S.write(tE), S.indicate(tE, { delay: 1 })]);
  var swap1 = cube.segs.concat(cube.dots, faces);
  S.step('Thử <b>hình chóp tứ giác</b>: $5$ đỉnh, $8$ cạnh, $5$ mặt (1 đáy và 4 mặt bên). Kết quả vẫn là $5 - 8 + 5 = 2$.',
    [S.fadeOut(swap1, { dur: 0.5 }), S.fadeIn(pyr.segs.concat(pyr.dots), { delay: 0.6 })].concat(setC(5, 8, 5, 0.01)));
  S.step('Thử <b>lăng trụ tam giác</b>: $6$ đỉnh, $9$ cạnh, $5$ mặt. Lại có $6 - 9 + 5 = 2$. Hệ thức đúng cho mọi khối đa diện lồi.',
    [S.fadeOut(pyr.segs.concat(pyr.dots), { dur: 0.5 }), S.fadeIn(pri.segs.concat(pri.dots), { delay: 0.6 })].concat(setC(6, 9, 5, 0.01)));
  /* hình nón */
  var C0 = [-4.6, -3.4], r = 1.8, hh = 2.4, ry = 0.5, Ap = [C0[0], C0[1] + hh];
  var l = Math.sqrt(r * r + hh * hh);
  var base1 = S.path(ell(C0, r, ry, PI, 2 * PI, 40), { color: K.blue, width: 3 });
  var base2 = S.path(ell(C0, r, ry, 0, PI, 40), { color: K.blue, width: 3, dash: 8 });
  var side1 = S.segment([C0[0] - r, C0[1]], Ap, { color: K.blue, width: 3 });
  var side2 = S.segment([C0[0] + r, C0[1]], Ap, { color: K.yellow, width: 4 });
  var axis = S.segment(C0, Ap, { color: K.green, width: 3, dash: 8 });
  var rad = S.segment(C0, [C0[0] + r, C0[1]], { color: K.orange, width: 3, dash: 8 });
  var tr = S.tex([C0[0] + r / 2, C0[1] - 0.95], 'r = 3', { color: K.orange, size: 0.9 });
  var th = S.tex([C0[0] - 0.75, C0[1] + hh / 2], 'h = 4', { color: K.green, size: 0.9 });
  var tl = S.tex([C0[0] + r / 2 + 0.7, C0[1] + hh / 2 + 0.2], 'l', { color: K.yellow, size: 1 });
  var tp = S.tex([tx, 2.2], function () { return 'l^2 = r^2 + h^2 = 3^2 + 4^2 = ' + (9 + 16); }, { color: K.white, size: 1.1, anchor: 'left' });
  var tl2 = S.tex([tx, 0.8], 'l = \\sqrt{25} = ' + Math.round(l / r * 3), { color: K.yellow, size: 1.2, anchor: 'left' });
  S.step('Khối tròn xoay không phải khối đa diện. <b>Hình nón</b> có đáy tròn bán kính $r$, đỉnh, chiều cao $h$ (trục) và <b>đường sinh</b> $l$.',
    [S.fadeOut(pri.segs.concat(pri.dots, [tD, tC, tM, tE, lbl]), { dur: 0.6 }), S.create([base1, base2, side1, side2, axis], { delay: 0.8 }), S.create(rad, { delay: 1.8 }), S.write([tr, th, tl], { delay: 2 })]);
  S.step('Tam giác vuông tạo bởi $h$, $r$ và $l$ cho ta định lý Pythagore: $l^2 = r^2 + h^2$. Với $r = 3$, $h = 4$ thì $l = 5$.',
    [S.indicate(side2), S.write(tp, { delay: 0.8 }), S.write(tl2, { delay: 2 })]);
  S.step('<b>Tóm lại:</b> khối đa diện có $\\text{Đ} - C + M = 2$; hình nón có $l^2 = r^2 + h^2$.',
    [S.indicate(tp), S.indicate(tl2, { delay: 0.4 })], { wait: 1 });
  }
});
