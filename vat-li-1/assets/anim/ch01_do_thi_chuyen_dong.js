/* Hoạt hình ch01 bài 3: đọc đồ thị x–t và v–t của chuyển động x = 6t - t^2 (v0 = 6 m/s, a = -2 m/s^2) */
GeoAnim.register('ch01_do_thi_chuyen_dong', {
  bbox: [-1.8, 9, 18.6, -4.6],
  build: function (S, K) {
    var v0 = 6, a = -2, T = 6;
    var X = function (t) { return v0 * t + a * t * t / 2; };
    var V = function (t) { return v0 + a * t; };
    var OX1 = 0, OX2 = 10.8, KT = 1.2, KX = 0.7, KV = 0.5;
    var tt = S.value(0);
    var xp = function (t) { return [OX1 + KT * t, KX * X(t)]; };
    var vp = function (t) { return [OX2 + KT * t, KV * V(t)]; };
    var axes = [S.arrow([OX1, 0], [OX1 + 7.9, 0], { color: K.white, width: 2 }), S.arrow([OX1, -0.2], [OX1, 7.4], { color: K.white, width: 2 }),
      S.arrow([OX2, 0], [OX2 + 7.9, 0], { color: K.white, width: 2 }), S.arrow([OX2, -3.6], [OX2, 3.8], { color: K.white, width: 2 })];
    var lab = [S.tex([OX1 + 1.3, 7.4], 'x\\ (\\text{m})', { color: K.white, size: 0.85 }), S.tex([OX1 + 7.9, -0.6], 't\\ (\\text{s})', { color: K.white, size: 0.85 }),
      S.tex([OX2 + 1.4, 3.8], 'v\\ (\\text{m/s})', { color: K.white, size: 0.85 }), S.tex([OX2 + 7.9, -0.6], 't\\ (\\text{s})', { color: K.white, size: 0.85 })];
    var ttl1 = S.tex([OX1 + 4, 8.3], '\\text{Đồ thị } x\\text{–}t', { color: K.blue, size: 1 });
    var ttl2 = S.tex([OX2 + 4, 4.6], '\\text{Đồ thị } v\\text{–}t', { color: K.green, size: 1 });
    var tk = [];
    [2, 4, 6].forEach(function (t) { tk.push(S.tex([OX1 + KT * t, -0.6], String(t), { color: K.muted, size: 0.75 })); tk.push(S.tex([OX2 + KT * t, 0.55], String(t), { color: K.muted, size: 0.75 })); });
    var xt = S.path(function () { var p = [], e = Math.max(tt.s.v, 0.001); for (var k = 0; k <= 40; k++) p.push(xp(e * k / 40)); return p; }, { color: K.blue, width: 3.5 });
    var vt = S.path(function () { var p = [], e = Math.max(tt.s.v, 0.001); for (var k = 0; k <= 20; k++) p.push(vp(e * k / 20)); return p; }, { color: K.green, width: 3.5 });
    var d1 = S.point(function () { return xp(tt.s.v); }, { color: K.orange, r: 6 });
    var d2 = S.point(function () { return vp(tt.s.v); }, { color: K.orange, r: 6 });
    var tan = S.segment(function () { var t = tt.s.v, s = KX * V(t) / KT, p = xp(t); return [p[0] - 1.3, p[1] - 1.3 * s]; },
      function () { var t = tt.s.v, s = KX * V(t) / KT, p = xp(t); return [p[0] + 1.3, p[1] + 1.3 * s]; }, { color: K.yellow, width: 3 });
    var vread = S.tex([OX1 + 4.2, 6.2], function () { return 'v = \\text{độ dốc} = ' + S.fmt(V(tt.s.v), 1) + '\\ \\text{m/s}'; }, { color: K.yellow, size: 0.9 });
    var tclock = S.tex([OX1 + 4, -2.3], function () { return 't = ' + S.fmt(tt.s.v, 1) + '\\ \\text{s}'; }, { color: K.white, size: 0.9 });
    var vtop = S.tex([OX1 + 3.6 + 0.0, X(3) * KX + 0.7], 'x_{max} = ' + X(3), { color: K.orange, size: 0.8 });
    var topLine = S.segment([OX1, KX * X(3)], [OX1 + KT * 3, KX * X(3)], { color: K.orange, dash: 6, width: 2 });
    var aTri = S.polyline([vp(0), [OX2 + KT * T, KV * V(0)], vp(T)], { color: K.pink, width: 2.5, dash: 8 });
    var aLab = S.tex([OX2 + 5.5, 1.6], 'a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{-12}{6} = ' + a + '\\ \\text{m/s}^2', { color: K.pink, size: 0.9 });
    var polyV = function (t0, t1) { var p = [[OX2 + KT * t0, 0]], n = 12; for (var k = 0; k <= n; k++) p.push(vp(t0 + (t1 - t0) * k / n)); p.push([OX2 + KT * t1, 0]); return p; };
    var up = S.polygon(polyV(0, 3), { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 1.5 });
    var dn = S.polygon(polyV(3, 6), { color: K.red, fill: K.red, fillOpacity: 0.3, width: 1.5 });
    var upT = S.tex([OX2 + 1.4, 1.1], '+9', { color: K.yellow, size: 0.9 });
    var dnT = S.tex([OX2 + 5.3, -1.1], '-9', { color: K.red, size: 0.9 });
    var tot = S.tex([OX1 + 4, -3.6], '\\Delta x = (+9) + (-9) = 0', { color: K.yellow, size: 1, anchor: 'center' });
    var sum = S.tex([OX1 + 9, -3.9], '\\text{hệ số góc } x\\text{–}t \\to v;\\quad \\text{hệ số góc } v\\text{–}t \\to a;\\quad \\text{diện tích } v\\text{–}t \\to \\Delta x', { color: K.white, size: 0.85 });

    S.step('Một vật có $v_0 = 6$ m/s và gia tốc $a = -2$ m/s². Ta vẽ hai đồ thị cạnh nhau: vị trí–thời gian và vận tốc–thời gian.',
      [S.create(axes), S.write(lab, { delay: 0.5 }), S.fadeIn(tk, { delay: 0.8 }), S.write([ttl1, ttl2], { delay: 1 })]);
    S.step('Thời gian trôi: điểm cam vạch đồng thời cả hai đồ thị. Đồ thị $x$–$t$ là parabol, còn $v$–$t$ là đường thẳng đi xuống.',
      [S.fadeIn([xt, vt, d1, d2, tclock]), S.set(tt, { v: T, dur: 6, delay: 0.3, ease: 'linear' })], { wait: 0.5 });
    S.step('Quay lại xem: tiếp tuyến (màu vàng) của đồ thị $x$–$t$ có hệ số góc bằng <b>vận tốc tức thời</b>.',
      [S.set(tt, { v: 0, dur: 1, ease: 'inOut' }), S.fadeIn([tan, vread], { delay: 0.8 }), S.set(tt, { v: 2, dur: 2, delay: 1.2, ease: 'inOut' })]);
    S.step('Tại $t = 3$ s tiếp tuyến nằm ngang: $v = 0$, vật ở xa nhất $x_{max} = 9$ m rồi <b>quay đầu</b>. Đúng lúc đó $v$–$t$ cắt trục $t$.',
      [S.set(tt, { v: 3, dur: 1.5, ease: 'inOut' }), S.create(topLine, { delay: 1.2 }), S.write(vtop, { delay: 1.4 })]);
    S.step('Sau đó độ dốc âm: vật đi ngược lại, về gốc lúc $t = 6$ s (khi này $v = -6$ m/s).',
      [S.set(tt, { v: T, dur: 2.5, ease: 'inOut' })]);
    S.step('Hệ số góc của đồ thị $v$–$t$ là <b>gia tốc</b>: $a = \\dfrac{-12}{6} = -2$ m/s², không đổi nên đồ thị là đường thẳng.',
      [S.fadeOut([tan, vread, topLine, vtop, tclock], { dur: 0.4 }), S.create(aTri, { delay: 0.4 }), S.write(aLab, { delay: 1.2 })]);
    S.step('<b>Diện tích</b> dưới đồ thị $v$–$t$ là độ dịch chuyển. Nửa đầu $+9$ m (đi tới), nửa sau $-9$ m (đi lui, diện tích dưới trục mang dấu âm).',
      [S.fadeOut([aTri, aLab], { dur: 0.4 }), S.create(up, { delay: 0.5 }), S.write(upT, { delay: 1 }), S.create(dn, { delay: 1.8 }), S.write(dnT, { delay: 2.3 }), S.write(tot, { delay: 3 })]);
    S.step('<b>Tổng kết:</b> hệ số góc của $x$–$t$ là vận tốc, hệ số góc của $v$–$t$ là gia tốc, diện tích có dấu dưới $v$–$t$ là độ dịch chuyển.',
      [S.write(sum), S.indicate(tot, { delay: 1 })], { wait: 1.5 });
  }
});
