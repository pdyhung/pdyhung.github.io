// Hoạt hình ch01 bài 1: thành dày → thành mỏng, ứng suất đều dần.
GeoAnim.register('ch01_b1', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var m = S.value(4), c = [-4.1, 0], Ro = 2.7, x0 = 1.0, W = 5.4, y0 = -2.1, h = 2.4;
    var rt = function () { return Ro * m.s.v / (m.s.v + 2); }, L = function (x) { var ri = m.s.v / 2, q = XO.lame(1, ri, ri + 1, ri + x); return { v: q.st / ri, r: q.sr / ri }; };
    var vanh = S.polygon(function () { var a = CO.shape.circle(c, Ro)[0], b = CO.shape.circle(c, rt())[0].slice().reverse(); return a.concat(b); }, { color: K.white, width: 2, fill: K.green, fillOpacity: 0.4 });
    var mui = [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var u = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]; return S.arrow(function () { return CO.add(c, CO.mul(0.5 * rt(), u)); }, function () { return CO.add(c, CO.mul(0.95 * rt(), u)); }, { color: K.purple, width: 4 }); });
    var tp = S.tex(c, 'p', { color: K.purple, size: 1.3 });
    var so = S.tex([-4.1, -3.5], function () { return '\\dfrac{D}{t} = ' + S.fmt(m.s.v, 0); }, { color: K.yellow, size: 1.2 });
    var truc = S.path([[x0, y0], [x0 + W, y0]], { color: K.grey, width: 2 }), v1 = S.path([[x0, y0 - 1], [x0, 2.6]], { color: K.grey, width: 2 }), v2 = S.path([[x0 + W, y0 - 1], [x0 + W, 2.6]], { color: K.grey, width: 2 });
    var n1 = S.text([x0, 3], 'mặt trong', { color: K.grey }), n2 = S.text([x0 + W, 3], 'mặt ngoài', { color: K.grey });
    var pts = function (k) { var P = [], i; for (i = 0; i <= 50; i++) P.push([x0 + W * i / 50, y0 + h * L(i / 50)[k]]); return P; };
    var mien = S.polygon(function () { return [[x0, y0]].concat(pts('v'), [[x0 + W, y0]]); }, { color: K.green, width: 0, fill: K.green, fillOpacity: 0.18 });
    var cong = S.path(function () { return pts('v'); }, { color: K.green, width: 4 });
    var tb = S.segment([x0, y0 + h], [x0 + W, y0 + h], { color: K.white, width: 2, dash: 8 });
    var tbt = S.text([x0 + W / 2, y0 + 1.1], function () { return 'trong / trung bình = ' + S.fmt(L(0).v, 2).replace('{,}', ','); }, { color: K.green });
    var kinh = S.path(function () { return pts('r'); }, { color: K.purple, width: 4 });
    var tk = S.text([x0 + W / 2, y0 - 0.95], 'ứng suất hướng kính', { color: K.purple });
    S.step('Một ống chịu áp suất trong $p$. Thành ống này rất dày: $D$ chỉ gấp 4 lần $t$.', [S.create(vanh), S.create(mui, { delay: 0.6 }), S.write(tp, { delay: 0.8 }), S.write(so, { delay: 1 })]);
    S.step('Phóng to chiều dày thành: bên trái là mặt trong, bên phải là mặt ngoài.', [S.create([truc, v1, v2]), S.write([n1, n2], { delay: 0.6 })]);
    S.step('Đường xanh lá là ứng suất kéo theo chu vi. Mặt trong chịu nặng hơn hẳn mặt ngoài.', [S.fadeIn(mien), S.create(cong), S.create(tb, { delay: 0.8 }), S.write(tbt, { delay: 1.2 })]);
    S.step('Bây giờ cho thành mỏng dần. Hãy nhìn đường xanh lá nằm ngang ra.', [S.set(m, { v: 20 }, { dur: 4 })], { wait: 1 });
    S.step('Tại $D/t = 20$, mặt trong chỉ còn cao hơn trung bình khoảng 5%. Đây là mốc của <b>thành mỏng</b>.', [S.indicate(so), S.indicate(tbt, { delay: 0.6 })]);
    S.step('Ứng suất hướng kính thì sao? Nó đi từ $-p$ ở mặt trong về $0$ ở mặt ngoài: rất bé.', [S.create(kinh), S.write(tk, { delay: 0.6 })]);
    S.step('Càng mỏng, nó càng không đáng kể so với ứng suất theo chu vi.', [S.set(m, { v: 60 }, { dur: 3.5 })]);
    S.step('Kết luận: thành mỏng thì ứng suất <b>đều theo chiều dày</b> và là <b>ứng suất phẳng</b>. Mỗi nhát cắt chỉ còn một ẩn.', [S.indicate(cong), S.indicate(tb)], { wait: 1.5 });
  }
});
