/* Hoạt hình ch08: nguyên lý Cavalieri và thể tích hình cầu */
GeoAnim.register('ch08_cavalieri', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
  var PI = Math.PI;
  function proj(o, k) { var c = Math.cos(0.62) * k, s = Math.sin(0.62) * k; return function (x, y, z) { return [o[0] + x + c * y, o[1] + z + s * y]; }; }
  function ell(c, rx, ry, t0, t1, n) { var a = [], i, t; for (i = 0; i <= n; i++) { t = t0 + (t1 - t0) * i / n; a.push([c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)]); } return a; }
  var n = 20, th = 0.22, cw = 2.2, cx = -5.2, yb = -4.7;
  var sh = S.value(0), wv = S.value(0), i;
  var coins = [];
  function off(k) { return sh.s.v * k * 0.11 + wv.s.v * 0.5 * Math.sin(k * 0.45); }
  for (i = 0; i < n; i++) (function (k) {
    coins.push(S.polygon(function () { var o = off(k), y = yb + k * th; return [[cx - cw / 2 + o, y], [cx + cw / 2 + o, y], [cx + cw / 2 + o, y + th - 0.03], [cx - cw / 2 + o, y + th - 0.03]]; },
      { color: K.white, width: 1, fill: k % 2 ? K.teal : K.blue, fillOpacity: 0.7 }));
  })(i);
  var tx = -0.6;
  var hCoin = n * 0.2, vCoin = Math.PI * 1 * 1 * hCoin;
  var cir = S.circle([2.6, -2.3], cw / 2, { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.25 });
  var cirT = S.tex([2.6, -4.0], 'S = \\pi \\cdot 1^2 = \\pi', { color: K.yellow, size: 1.05 });
  var tCoin = S.tex([tx, 3.3], '20 \\cdot 0{,}2 = ' + S.fmt(hCoin, 0) + '\\ \\text{cm}', { color: K.white, size: 1.1, anchor: 'left' });
  var tVc = S.tex([tx, 2.0], 'V = \\pi \\cdot 1^2 \\cdot ' + S.fmt(hCoin, 0) + ' = 4\\pi \\approx ' + S.fmt(vCoin, 2) + '\\ \\text{cm}^3', { color: K.yellow, size: 1.1, anchor: 'left' });
  var cav = S.text([tx, 0.5], 'Cùng thiết diện ở mọi độ cao <b>thì cùng thể tích</b>', { color: K.white, anchor: 'left' });
  /* Archimedes */
  var Rc = 3, k = 0.9, R = Rc * k, y0 = -3.8, y1 = y0 + R, hx = -4.9, x0 = -0.2, xc = x0 + R, xr = xc + R;
  var tv = S.value(0.6);
  var semi = S.path(ell([hx, y0], R, R, 0, PI, 48), { color: K.blue, width: 3 });
  var base1 = S.segment([hx - R, y0], [hx + R, y0], { color: K.blue, width: 3 });
  var rect = S.polygon([[x0, y0], [xr, y0], [xr, y1], [x0, y1]], { color: K.green, width: 3 });
  var lw = S.polygon([[x0, y0], [xc, y0], [x0, y1]], { color: K.green, width: 0, fill: K.green, fillOpacity: 0.3 });
  var rw = S.polygon([[xr, y0], [xc, y0], [xr, y1]], { color: K.green, width: 0, fill: K.green, fillOpacity: 0.3 });
  var cone = S.polygon([[xc, y0], [x0, y1], [xr, y1]], { color: K.red, width: 2, dash: 8 });
  var tA = S.text([hx, y1 + 0.5], 'nửa cầu bán kính $R$', { color: K.blue, size: 0.9 });
  var tB = S.text([xc, y1 + 0.5], 'trụ $(R, R)$ khoét nón', { color: K.green, size: 0.9 });
  var yt = function () { return y0 + k * tv.s.v; };
  var chord = S.segment(function () { var w = k * Math.sqrt(Rc * Rc - tv.s.v * tv.s.v); return [hx - w, yt()]; }, function () { var w = k * Math.sqrt(Rc * Rc - tv.s.v * tv.s.v); return [hx + w, yt()]; }, { color: K.yellow, width: 5 });
  var ringL = S.segment(function () { return [x0, yt()]; }, function () { return [xc - k * tv.s.v, yt()]; }, { color: K.yellow, width: 5 });
  var ringR = S.segment(function () { return [xc + k * tv.s.v, yt()]; }, function () { return [xr, yt()]; }, { color: K.yellow, width: 5 });
  var s1 = S.tex([tx - 1.2, 3.6], function () { var t = tv.s.v; return 'S_1 = \\pi (R^2 - t^2) = \\pi (9 - ' + S.fmt(t * t, 2) + ') = ' + S.fmt(Math.PI * (9 - t * t), 2); }, { color: K.blue, size: 1, anchor: 'left' });
  var s2 = S.tex([tx - 1.2, 2.5], function () { var t = tv.s.v; return 'S_2 = \\pi R^2 - \\pi t^2 = ' + S.fmt(Math.PI * 9, 2) + ' - ' + S.fmt(Math.PI * t * t, 2) + ' = ' + S.fmt(Math.PI * (9 - t * t), 2); }, { color: K.green, size: 1, anchor: 'left' });
  var tt = S.tex([tx - 1.2, 1.4], function () { return 't = ' + S.fmt(tv.s.v, 2) + '\\ \\text{cm}'; }, { color: K.yellow, size: 1, anchor: 'left' });
  var vh = Math.PI * 27 - Math.PI * 27 / 3;
  var vcon = S.tex([tx - 1.2, 3.6], '\\pi R^3 - \\tfrac13 \\pi R^3 = \\tfrac23 \\pi R^3 = ' + S.fmt(vh / Math.PI, 0) + '\\pi \\approx ' + S.fmt(vh, 2), { color: K.yellow, size: 1.05, anchor: 'left' });
  var vsph = S.tex([tx - 1.2, 2.4], 'V_{\\text{cầu}} = 2 \\cdot \\tfrac23 \\pi R^3 = \\tfrac43 \\pi R^3 = ' + S.fmt(2 * vh / Math.PI, 0) + '\\pi \\approx ' + S.fmt(2 * vh, 2), { color: K.white, size: 1.05, anchor: 'left' });
  var stack = coins.concat([cir, cirT, tCoin, tVc, cav]);

  S.step('Chồng $20$ đồng xu, mỗi đồng bán kính $1$ cm và dày $0{,}2$ cm, xếp ngay ngắn. Chiều cao chồng là $20 \\cdot 0{,}2 = 4$ cm.',
    [S.lag(coins.map(function (c) { return S.create(c, { dur: 0.4 }); }), 0.1), S.write(tCoin, { delay: 2.2 })]);
  S.step('Xô lệch chồng xu, rồi uốn lượn nó. Hình dạng thay đổi hẳn, nhưng lượng kim loại có thay đổi không?',
    [S.set(sh, { v: 1.4 }, { dur: 3, ease: 'inOut' }), S.set(wv, { v: 1.6 }, { dur: 3, delay: 3.2, ease: 'inOut' })], { wait: 0.5 });
  S.step('Ở mọi độ cao, lát cắt vẫn là một hình tròn bán kính $1$ cm, diện tích $\\pi$. Vậy thể tích không đổi: $V = \\pi \\cdot 1^2 \\cdot 4 \\approx ' + S.fmt(vCoin, 2) + '$ cm³.',
    [S.set(coins[10], { fill: K.yellow, fillOpacity: 0.95 }, { dur: 0.6 }), S.create(cir, { delay: 0.5 }), S.write(cirT, { delay: 1 }), S.write(tVc, { delay: 1.6 })]);
  S.step('Đó là <b>nguyên lý Cavalieri</b>: hai khối giữa hai mặt phẳng song song có thiết diện bằng nhau ở mọi độ cao thì có cùng thể tích.',
    [S.write(cav)], { wait: 0.8 });
  S.step('Archimedes so sánh <b>nửa cầu</b> bán kính $R = 3$ với <b>hình trụ</b> $(R, R)$ đã khoét bỏ một <b>hình nón</b> có đỉnh ở tâm đáy dưới.',
    [S.fadeOut(stack, { dur: 0.6 }), S.create([semi, base1], { delay: 0.7 }), S.create([rect, lw, rw], { delay: 0.9 }), S.create(cone, { delay: 1.8 }), S.write([tA, tB], { delay: 2.2 })]);
  S.step('Cắt ở độ cao $t$: nửa cầu cho hình tròn bán kính $\\sqrt{R^2 - t^2}$, còn khối kia cho <b>hình vành khăn</b> bán kính ngoài $R$, trong $t$. Hai diện tích luôn bằng nhau!',
    [S.show([chord, ringL, ringR]), S.write([s1, s2, tt], { delay: 0.5 }), S.set(tv, { v: 2.8 }, { dur: 5, delay: 1.5, ease: 'inOut' }), S.set(tv, { v: 1.2 }, { dur: 3, delay: 6.6, ease: 'inOut' })], { wait: 0.5 });
  S.step('Theo Cavalieri, hai khối cùng thể tích: nửa cầu có $V = \\pi R^3 - \\tfrac13 \\pi R^3 = \\tfrac23 \\pi R^3$, nên cả hình cầu có $V = \\tfrac43 \\pi R^3$.',
    [S.fadeOut([s1, s2, tt], { dur: 0.5 }), S.write(vcon, { delay: 0.6 }), S.write(vsph, { delay: 1.6 })]);
  S.step('<b>Tóm lại:</b> thiết diện bằng nhau ở mọi độ cao thì thể tích bằng nhau. Nhờ đó lăng trụ xiên, trụ xiên có $V = B h$ và hình cầu có $V = \\tfrac43 \\pi R^3$.',
    [S.indicate(vsph), S.indicate(chord, { delay: 0.5 })], { wait: 1 });
  }
});
