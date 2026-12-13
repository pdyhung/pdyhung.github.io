/* Hoạt hình ch08: quay hình phẳng tạo khối tròn xoay */
GeoAnim.register('ch08_tron_xoay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  var PI = Math.PI;
  function proj(o, k) { var c = Math.cos(0.62) * k, s = Math.sin(0.62) * k; return function (x, y, z) { return [o[0] + x + c * y, o[1] + z + s * y]; }; }
  function ell(c, rx, ry, t0, t1, n) { var a = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; a.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return a; }
  var u = 0.58, O = [-4.1, -3.9], P = proj(O, 0.5), tx = 0.2;
  var rr = S.value(3), hh = S.value(5), mm = S.value(0), tv = S.value(0);
  function rect(th) {
    var r = rr.s.v, h = hh.s.v, m = mm.s.v, c = Math.cos(th * PI / 180), s = Math.sin(th * PI / 180);
    return [[0, 0], [r, 0], [r * (1 - m), h], [0, h]].map(function (q) { return P(u * q[0] * c, u * q[0] * s, u * q[1]); });
  }
  var axis = S.segment(function () { return P(0, 0, -0.2); }, function () { return P(0, 0, u * hh.s.v + 0.5); }, { color: K.white, width: 3, dash: 8 });
  var trail = [], k;
  for (k = 1; k <= 12; k++) (function (k) {
    trail.push(S.polygon(function () { return rect(k * 30); }, { color: K.teal, width: 1, fill: K.teal, fillOpacity: 0.12, visible: function () { return tv.s.v >= k * 30 - 0.01; } }));
  })(k);
  var main = S.polygon(function () { return rect(tv.s.v); }, { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.4 });
  var ellB = S.path(function () { var n = Math.max(tv.s.v, 0.5) * PI / 180, r = rr.s.v * u, a = []; for (var i = 0; i <= 40; i++) { var t = n * i / 40; a.push(P(r * Math.cos(t), r * Math.sin(t), 0)); } return a; }, { color: K.blue, width: 3 });
  var ellT = S.path(function () { var n = Math.max(tv.s.v, 0.5) * PI / 180, r = rr.s.v * (1 - mm.s.v) * u, h = hh.s.v * u, a = []; for (var i = 0; i <= 40; i++) { var t = n * i / 40; a.push(P(r * Math.cos(t), r * Math.sin(t), h)); } return a; }, { color: K.blue, width: 3 });
  var tH = S.tex(function () { return P(u * rr.s.v + 0.95, 0, u * hh.s.v / 2); }, function () { return 'h = ' + S.fmt(hh.s.v, 0); }, { color: K.green, size: 1 });
  var tR = S.tex(function () { return P(u * rr.s.v / 2, 0, -0.8); }, function () { return 'r = ' + S.fmt(rr.s.v, 0); }, { color: K.orange, size: 1 });
  var vC = S.tex([tx, 3], function () { var r = Math.round(rr.s.v), h = Math.round(hh.s.v); return 'V = \\pi \\cdot ' + r + '^2 \\cdot ' + h + ' = ' + (r * r * h) + '\\pi'; }, { color: K.yellow, size: 1.2, anchor: 'left' });
  var vC2 = S.tex([tx, 1.9], function () { var r = Math.round(rr.s.v), h = Math.round(hh.s.v); return '\\approx ' + S.fmt(Math.PI * r * r * h, 2) + '\\ \\text{cm}^3'; }, { color: K.yellow, size: 1.2, anchor: 'left' });
  var vK = S.tex([tx, 3], '\\tfrac13 \\pi r^2 h = \\tfrac13 \\pi \\cdot 3^2 \\cdot 4 = ' + (3 * 3 * 4 / 3) + '\\pi', { color: K.yellow, size: 1.2, anchor: 'left' });
  var vK2 = S.tex([tx, 1.9], '\\approx ' + S.fmt(Math.PI * 12, 2) + '\\ \\text{cm}^3', { color: K.yellow, size: 1.2, anchor: 'left' });
  var vK3 = S.tex([tx, 0.5], '\\dfrac{V_{\\text{nón}}}{V_{\\text{trụ}}} = \\dfrac{12\\pi}{36\\pi} = \\dfrac13', { color: K.white, size: 1.15, anchor: 'left' });
  var note1 = S.text([tx, 0.6], 'Cạnh trên trục = <b>chiều cao</b>', { color: K.white, anchor: 'left' });
  var note2 = S.text([tx, -0.3], 'Cạnh còn lại = <b>bán kính</b>', { color: K.white, anchor: 'left' });
  var s2 = S.text([tx, -1.4], 'Hai khối khác nhau!', { color: K.red, anchor: 'left' });
  var all = trail.concat([main, ellB, ellT]);

  S.step('Một tấm bìa hình chữ nhật $3 \\times 5$ cm được dán vào que tre dọc theo cạnh $5$ cm. Que tre là <b>trục quay</b>.',
    [S.create(axis), S.create(main, { delay: 0.5 }), S.write([tR, tH], { delay: 1.2 })]);
  S.step('Quay tấm bìa một vòng quanh trục. Mỗi điểm vạch một đường tròn tâm nằm trên trục: hình quét nên là <b>hình trụ</b>.',
    [S.show(trail.concat([ellB, ellT])), S.set(tv, { v: 360 }, { dur: 6, ease: 'inOut' })], { wait: 0.5 });
  S.step('Cạnh $5$ cm nằm trên trục là chiều cao, cạnh $3$ cm là bán kính: $r = 3$, $h = 5$ nên $V = 45\\pi \\approx ' + S.fmt(Math.PI * 45, 2) + '$ cm³.',
    [S.write([vC, vC2]), S.indicate(main, { delay: 0.8 })]);
  S.step('Đổi trục: dán theo cạnh $3$ cm. Khối trở thành trụ thấp và béo hơn, với $r = 5$, $h = 3$.',
    [S.write([note1, note2], { delay: 0 }), S.set(rr, { v: 5 }, { dur: 3, delay: 0.5, ease: 'inOut' }), S.set(hh, { v: 3 }, { dur: 3, delay: 0.5, ease: 'inOut' }), S.write(s2, { delay: 3.5 })], { wait: 0.5 });
  S.step('Bây giờ lấy tam giác vuông có hai cạnh góc vuông $3$ cm và $4$ cm, cạnh $4$ cm nằm trên trục. Ta thu gọn đỉnh trên của hình chữ nhật về trục.',
    [S.fadeOut([note1, note2, s2, vC, vC2], { dur: 0.6 }), S.set(tv, { v: 0 }, { dur: 1 }), S.set(rr, { v: 3 }, { dur: 2, delay: 1 }), S.set(hh, { v: 4 }, { dur: 2, delay: 1 }), S.set(mm, { v: 1 }, { dur: 2.5, delay: 3 })]);
  S.step('Quay tam giác quanh cạnh góc vuông $4$ cm: ta được <b>hình nón</b> bán kính $r = 3$, chiều cao $h = 4$.',
    [S.set(tv, { v: 360 }, { dur: 6, ease: 'inOut' })], { wait: 0.5 });
  S.step('Thể tích hình nón: $V = \\tfrac13 \\pi r^2 h = 12\\pi \\approx ' + S.fmt(Math.PI * 12, 2) + '$ cm³, bằng một phần ba hình trụ cùng đáy và chiều cao.',
    [S.write([vK, vK2]), S.write(vK3, { delay: 1.2 })]);
  S.step('<b>Tóm lại:</b> quay hình phẳng quanh trục cho khối tròn xoay; chữ nhật cho hình trụ, tam giác vuông cho hình nón. Đổi trục thì khối khác đi.',
    [S.indicate(vK3), S.indicate(main, { delay: 0.5 })], { wait: 1 });
  }
});
