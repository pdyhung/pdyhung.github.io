/* Hoạt hình ch08: thiết diện của khối lập phương */
GeoAnim.register('ch08_thiet_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  var PI = Math.PI;
  function proj(o, k) { var c = Math.cos(0.62) * k, s = Math.sin(0.62) * k; return function (x, y, z) { return [o[0] + x + c * y, o[1] + z + s * y]; }; }
  function ell(c, rx, ry, t0, t1, n) { var a = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; a.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return a; }
  var sc = 3.4, O = [-6.6, -3.9], P = proj(O, 0.5), tx = -0.8;
  function Q(x, y, z) { return P(sc * x, sc * y, sc * z); }
  var cp = [], segs = [], i, j;
  for (i = 0; i < 8; i++) cp.push(Q(i & 1, (i >> 1) & 1, (i >> 2) & 1));
  for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) { var df = i ^ j; if (df === 1 || df === 2 || df === 4) { var o = { color: K.blue, width: 3 }; if (i === 2 || j === 2) o.dash = 8; segs.push(S.segment(cp[i], cp[j], o)); } }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function secPts3(n, d) {
    var pts = [], a, b, fa, fb, k, m;
    function add(p) { for (m = 0; m < pts.length; m++) if (Math.abs(pts[m][0] - p[0]) + Math.abs(pts[m][1] - p[1]) + Math.abs(pts[m][2] - p[2]) < 1e-6) return; pts.push(p); }
    for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) {
      k = i ^ j; if (k !== 1 && k !== 2 && k !== 4) continue;
      a = [i & 1, (i >> 1) & 1, (i >> 2) & 1]; b = [j & 1, (j >> 1) & 1, (j >> 2) & 1];
      fa = dot(n, a) - d; fb = dot(n, b) - d;
      if (Math.abs(fa) < 1e-9) add(a); if (Math.abs(fb) < 1e-9) add(b);
      if (fa * fb < 0) { var t = fa / (fa - fb); add([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); }
    }
    if (pts.length < 3) return pts;
    var c = [0, 0, 0]; pts.forEach(function (p) { c[0] += p[0] / pts.length; c[1] += p[1] / pts.length; c[2] += p[2] / pts.length; });
    var u = Math.abs(n[0]) < 0.9 ? cross(n, [1, 0, 0]) : cross(n, [0, 1, 0]), w = cross(n, u);
    function ang(p) { var q = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; return Math.atan2(dot(q, w), dot(q, u)); }
    return pts.sort(function (p, q) { return ang(p) - ang(q); });
  }
  function proj3(ps) { return ps.map(function (q) { return Q(q[0], q[1], q[2]); }); }
  var secA = S.polygon(proj3(secPts3([0, 0, 1], 0.5)), { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.35 });
  var secB = S.polygon(proj3(secPts3([1, 1, 0], 1)), { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.35 });
  var dv = S.value(0.35), nv = [1, 1, 1];
  var live = S.polygon(function () { var p = secPts3(nv, dv.s.v); return p.length < 3 ? [Q(0, 0, 0), Q(0, 0, 0), Q(0, 0, 0)] : proj3(p); }, { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.35 });
  var nTex = S.tex([tx, 2.6], function () { var n = secPts3(nv, dv.s.v).length; return '\\text{Số cạnh} = ' + n; }, { color: K.yellow, size: 1.25, anchor: 'left' });
  var a4 = 4, areaB = a4 * a4 * Math.SQRT2;
  var tA = S.text([tx, 2.6], 'Cắt song song với đáy: <b>hình vuông</b>', { color: K.yellow, anchor: 'left' });
  var tB = S.tex([tx, 2.6], '\\text{Hình chữ nhật } 4 \\times 4\\sqrt{2}', { color: K.yellow, size: 1.1, anchor: 'left' });
  var tB2 = S.tex([tx, 1.2], 'S = 16\\sqrt{2} \\approx ' + S.fmt(areaB, 2), { color: K.white, size: 1.2, anchor: 'left' });
  var lim = S.tex([tx, 0.4], '\\text{số cạnh thiết diện} \\le \\text{số mặt} = 6', { color: K.white, size: 1.05, anchor: 'left' });
  var no7 = S.text([tx, -0.9], 'Không bao giờ có thiết diện 7 cạnh', { color: K.red, anchor: 'left' });
  var hexT = S.text([tx, 1.3], function () { var n = secPts3(nv, dv.s.v).length; return n === 6 ? 'Đi qua tâm khối: <b>lục giác đều</b>' : n === 3 ? 'Gần đỉnh: <b>tam giác đều</b>' : ''; }, { color: K.green, anchor: 'left' });

  S.step('Một khối đậu phụ hình lập phương và một nhát dao thẳng: mặt cắt có thể là hình gì? Nét đứt là các cạnh bị che.',
    [S.lag(segs.map(function (s) { return S.create(s, { dur: 0.7 }); }), 0.1)]);
  S.step('Cắt <b>song song với đáy</b>: thiết diện là hình vuông bằng mặt đáy.',
    [S.create(secA, { dur: 1.4 }), S.write(tA, { delay: 0.8 })]);
  S.step('Cắt bằng mặt phẳng <b>vuông góc với đáy</b> theo mặt chéo: thiết diện là hình chữ nhật, với $a = 4$ có diện tích $16\\sqrt{2} \\approx ' + S.fmt(areaB, 2) + '$.',
    [S.fadeOut([secA, tA], { dur: 0.5 }), S.create(secB, { delay: 0.7, dur: 1.4 }), S.write(tB, { delay: 1.4 }), S.write(tB2, { delay: 2.2 })]);
  S.step('Giờ cắt <b>xiên</b> bằng mặt phẳng $x + y + z = d$ và để nó trượt. Gần một đỉnh, thiết diện là tam giác đều.',
    [S.fadeOut([secB, tB, tB2], { dur: 0.5 }), S.show(live, { delay: 0.5 }), S.write(nTex, { delay: 0.6 }), S.write(hexT, { delay: 0.7 }), S.set(dv, { v: 0.9 }, { dur: 2.5, delay: 0.6 })]);
  S.step('Trượt tới tâm khối: số cạnh tăng dần, ta thu được <b>lục giác đều</b> với $6$ cạnh.',
    [S.set(dv, { v: 1.5 }, { dur: 3.5, ease: 'inOut' }), S.indicate(live, { delay: 3.6 })], { wait: 0.5 });
  S.step('Trượt tiếp về phía đỉnh đối diện: lại thu được tam giác đều.',
    [S.set(dv, { v: 2.65 }, { dur: 3.5, ease: 'inOut' })], { wait: 0.5 });
  S.step('Mỗi cạnh của thiết diện nằm trên một mặt khác nhau của khối. Hình lập phương chỉ có $6$ mặt nên thiết diện không thể có nhiều hơn $6$ cạnh.',
    [S.write(lim), S.write(no7, { delay: 1.2 }), S.set(dv, { v: 1.5 }, { dur: 2 })]);
  S.step('<b>Tóm lại:</b> thiết diện của khối đa diện là một đa giác, số cạnh không vượt quá số mặt của khối.',
    [S.indicate(lim), S.indicate(live, { delay: 0.5 })], { wait: 1 });
  }
});
