/* Hoạt hình ch08: thể tích hình chóp và hình nón */
GeoAnim.register('ch08_chop_non', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  var PI = Math.PI;
  function proj(o, k) { var c = Math.cos(0.62) * k, s = Math.sin(0.62) * k; return function (x, y, z) { return [o[0] + x + c * y, o[1] + z + s * y]; }; }
  function ell(c, rx, ry, t0, t1, n) { var a = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; a.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return a; }
  var a = 3.2, O = [-6.5, -4.0], P = proj(O, 0.5), tx = -0.8;
  function Q(x, y, z) { return P(a * x, a * y, a * z); }
  var cp = [], segs = [], i, j;
  for (i = 0; i < 8; i++) cp.push(Q(i & 1, (i >> 1) & 1, (i >> 2) & 1));
  for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) { var df = i ^ j; if (df === 1 || df === 2 || df === 4) { var o = { color: K.grey, width: 3 }; if (i === 2 || j === 2) o.dash = 8; segs.push(S.segment(cp[i], cp[j], o)); } }
  /* ba hình chóp chung đỉnh A = (0,1,0) (đỉnh bị che), đáy là ba mặt nhìn thấy */
  var A0 = cp[2];
  var f1 = S.polygon([cp[1], cp[3], cp[7], cp[5]], { color: K.blue, width: 3, fill: K.blue, fillOpacity: 0.3 });
  var f2 = S.polygon([cp[0], cp[1], cp[5], cp[4]], { color: K.green, width: 3, fill: K.green, fillOpacity: 0.3 });
  var f3 = S.polygon([cp[4], cp[5], cp[7], cp[6]], { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.3 });
  var dg = [S.segment(A0, cp[5], { color: K.blue, width: 3, dash: 8 }), S.segment(A0, cp[7], { color: K.blue, width: 3, dash: 8 }),
    S.segment(A0, cp[4], { color: K.green, width: 3, dash: 8 }), S.segment(A0, cp[6], { color: K.orange, width: 3, dash: 8 })];
  var Ap = S.point(A0, { color: K.yellow, r: 5, label: 'A', labelDir: [-0.4, 0.2] });
  var a3 = 3, Bq = a3 * a3, vp = Bq * a3 / 3;
  var t1 = S.tex([tx, 3.4], 'V_{\\text{lập phương}} = a^3 = ' + (a3 * a3 * a3), { color: K.white, size: 1.1, anchor: 'left' });
  var t2 = S.tex([tx, 2.2], 'V_{\\text{chóp}} = \\tfrac13 B h = \\tfrac13 \\cdot ' + Bq + ' \\cdot ' + a3 + ' = ' + vp, { color: K.yellow, size: 1.1, anchor: 'left' });
  var t3 = S.tex([tx, 1.0], '3 \\cdot ' + vp + ' = ' + (3 * vp) + ' = a^3', { color: K.green, size: 1.1, anchor: 'left' });
  /* đổ nước: phễu nón và cốc trụ */
  var W = 2.4, H = 2.4, nx = -4.8, cxx = 0.8, yy = -4.2;
  var pv = S.value(0);
  var coneT = S.polygon([[nx - W / 2, yy + H], [nx + W / 2, yy + H], [nx, yy]], { color: K.blue, width: 3 });
  var cyl = S.polyline([[cxx - W / 2, yy + H], [cxx - W / 2, yy], [cxx + W / 2, yy], [cxx + W / 2, yy + H]], { color: K.green, width: 3 });
  var wc = S.polygon(function () { var p = pv.s.v, kk = Math.min(Math.floor(p), 2), L = (1 - (p - kk)) * H, w = W * L / H; return [[nx, yy], [nx - w / 2, yy + L], [nx + w / 2, yy + L]]; }, { color: K.teal, width: 0, fill: K.teal, fillOpacity: 0.6 });
  var wy = S.polygon(function () { var L = Math.min(pv.s.v, 3) / 3 * H; return [[cxx - W / 2, yy], [cxx + W / 2, yy], [cxx + W / 2, yy + Math.max(L, 0.01)], [cxx - W / 2, yy + Math.max(L, 0.01)]]; }, { color: K.teal, width: 0, fill: K.teal, fillOpacity: 0.6 });
  var cnt = S.tex([-2.1, 3.4], function () { return '\\text{Số phễu đã đổ: } ' + Math.min(Math.floor(pv.s.v + 0.02), 3); }, { color: K.yellow, size: 1.1 });
  var fr = S.tex([-2.1, 2.2], '\\dfrac{V_{\\text{nón}}}{V_{\\text{trụ}}} = \\dfrac13', { color: K.white, size: 1.2 });
  var lab1 = S.text([nx, yy - 0.5], 'hình nón', { color: K.blue, size: 0.9 }), lab2 = S.text([cxx, yy - 0.5], 'hình trụ', { color: K.green, size: 0.9 });
  /* ví dụ: r = 5, l = 13 */
  var r = 5, l = 13, h = Math.round(Math.sqrt(l * l - r * r)), vn = Math.PI * r * r * h / 3;
  var bx = 3.0, by = -4.2, us = 0.2;
  var tri = S.polygon([[bx, by], [bx + r * us * 2, by], [bx, by + h * us]], { color: K.yellow, width: 3 });
  var tr1 = S.tex([bx + r * us, by - 0.45], 'r = ' + r, { color: K.orange, size: 0.95 });
  var tr2 = S.tex([bx - 0.55, by + h * us / 2], 'h', { color: K.green, size: 0.95 });
  var tr3 = S.tex([bx + r * us + 0.6, by + h * us / 2 + 0.2], 'l = ' + l, { color: K.yellow, size: 0.95 });
  var e1 = S.tex([-3, 3.3], 'h = \\sqrt{l^2 - r^2} = \\sqrt{' + (l * l) + ' - ' + (r * r) + '} = ' + h, { color: K.green, size: 1.05, anchor: 'left' });
  var e2 = S.tex([-3, 2.1], 'V = \\tfrac13 \\pi \\cdot ' + r + '^2 \\cdot ' + h + ' = ' + (r * r * h / 3) + '\\pi \\approx ' + S.fmt(vn, 2) + '\\ \\text{cm}^3', { color: K.yellow, size: 1.05, anchor: 'left' });
  var fm = S.tex([-3, 0.9], 'V_{\\text{chóp}} = \\tfrac13 B h, \\quad V_{\\text{nón}} = \\tfrac13 \\pi r^2 h', { color: K.white, size: 1.05, anchor: 'left' });

  S.step('Lấy một hình lập phương cạnh $a$. Ta sẽ chia nó thành những hình chóp, đỉnh ở một đỉnh $A$ của khối.',
    [S.lag(segs.map(function (s) { return S.create(s, { dur: 0.7 }); }), 0.1), S.create(Ap, { delay: 1.2 })]);
  S.step('Nối $A$ với các đỉnh của ba mặt không chứa $A$: khối được chia thành <b>ba hình chóp</b> tứ giác đều, mỗi hình có đáy là một mặt.',
    [S.create(dg, { dur: 1.2 }), S.lag([S.create(f1), S.create(f2), S.create(f3)], 0.7, 0.6)]);
  S.step('Ba hình chóp bằng nhau (đối xứng), mỗi cái có $B = a^2$ và chiều cao $h = a$. Với $a = 3$: ba phần bằng nhau, mỗi phần $\\tfrac13 a^3 = ' + vp + '$.',
    [S.write(t1), S.write(t2, { delay: 1 }), S.write(t3, { delay: 2.4 })]);
  S.step('Vậy thể tích hình chóp là $V = \\tfrac13 B h$. Theo Cavalieri, mọi hình chóp cùng $B$ và $h$ đều như vậy.',
    [S.indicate(t2), S.indicate([f1, f2, f3], { delay: 0.4 })], { wait: 0.8 });
  S.step('Thử với nước: một phễu nón và một cốc trụ cùng miệng, cùng chiều cao. Đổ đầy phễu vào cốc, ba lần thì đầy cốc!',
    [S.fadeOut(segs.concat(dg, [Ap, f1, f2, f3, t1, t2, t3]), { dur: 0.6 }), S.set(pv, { v: 0.001 }, { dur: 0.01 }),
     S.create([coneT, cyl], { delay: 0.8 }), S.write([lab1, lab2], { delay: 1.2 }), S.show([wc, wy, cnt], { delay: 1.4 }), S.set(pv, { v: 3 }, { dur: 6, delay: 2, ease: 'linear' })], { wait: 0.5 });
  S.step('Vậy thể tích hình nón bằng $\\tfrac13$ thể tích hình trụ: $V_{\\text{nón}} = \\tfrac13 \\pi r^2 h$.',
    [S.write(fr), S.indicate(coneT, { delay: 0.5 })]);
  S.step('Ví dụ: hình nón có $r = 5$ cm, đường sinh $l = 13$ cm. Chiều cao $h$ tìm bằng Pythagore: $h = \\sqrt{169 - 25} = 12$.',
    [S.fadeOut([coneT, cyl, wc, wy, cnt, fr, lab1, lab2], { dur: 0.6 }), S.create(tri, { delay: 0.7 }), S.write([tr1, tr2, tr3], { delay: 1.3 }), S.write(e1, { delay: 2 })]);
  S.step('Thể tích: $V = \\tfrac13 \\pi \\cdot 25 \\cdot 12 = 100\\pi \\approx ' + S.fmt(vn, 2) + '$ cm³. Chú ý dùng chiều cao $h$, không dùng đường sinh $l$.',
    [S.write(e2), S.write(fm, { delay: 1.5 }), S.indicate(e2, { delay: 1.2 })], { wait: 1 });
  }
});
