// Hoạt hình ch01 bài 2: cắt ngang bình, dẫn ra σ_d = pD/4t.
GeoAnim.register('ch01_b2', {
  bbox: [-7.6, 4.7, 7.6, -4.7],
  build: function (S, K) {
    var R = 1.5, y0 = 1.9, x = S.value(0), nua = XO.shape.capsule([0, y0], 6, R)[0];
    var phai = nua.filter(function (q) { return q[0] >= 0; }).sort(function (a, b) { return Math.atan2(b[1] - y0, b[0]) - Math.atan2(a[1] - y0, a[0]); });
    phai = [[0, y0 + R]].concat(phai, [[0, y0 - R]]); var trai = phai.map(function (q) { return [-q[0], q[1]]; });
    var pt = S.polygon(function () { return trai.map(function (q) { return [q[0] - x.s.v, q[1]]; }); }, { color: K.white, width: 4, fill: K.purple, fillOpacity: 0.12 });
    var pp = S.polygon(function () { return phai.map(function (q) { return [q[0] + 2.4 * x.s.v, q[1]]; }); }, { color: K.white, width: 4, fill: K.purple, fillOpacity: 0.12, visible: function () { return x.s.v < 0.97; } });
    var tp = S.tex([-2.8, y0], 'p', { color: K.purple, size: 1.3 });
    var cat = S.segment([0, y0 + R + 0.6], [0, y0 - R - 0.6], { color: K.red, width: 4, dash: 9 });
    var X = -1, day = [-1.05, -0.52, 0, 0.52, 1.05].map(function (d) { return S.arrow([X + 1.5, y0 + d], [X + 0.1, y0 + d], { color: K.purple, width: 4 }); });
    var keo = [1, -1].map(function (d) { return S.arrow([X + 0.08, y0 + d * R], [X + 2.3, y0 + d * R], { color: K.blue, width: 6 }); });
    var ts = S.tex([X + 2.85, y0 + R], '\\sigma_d', { color: K.blue, size: 1.25 });
    var c = [5.1, y0], ngoai = S.circle(c, 1.5, { color: K.blue, width: 7 }), trong = S.circle(c, 1.38, { color: K.purple, width: 0, fill: K.purple, fillOpacity: 0.3 });
    var td = S.tex(c, '\\dfrac{\\pi D^2}{4}', { color: K.purple, size: 1.1 }), tn = S.text([5.1, y0 - 2.05], 'mặt cắt nhìn thẳng', { color: K.grey });
    var c1 = S.tex([-4.2, -1.5], 'F_{\\text{khí}} = p\\,\\dfrac{\\pi D^2}{4}', { color: K.purple, size: 1.15 }), c2 = S.tex([1.6, -1.5], 'F_{\\text{thành}} = \\sigma_d\\,\\pi D t', { color: K.blue, size: 1.15 });
    var dai = S.polygon([[-3.2, -2.75], [3.2, -2.75], [3.2, -2.95], [-3.2, -2.95]], { color: K.blue, fill: K.blue, fillOpacity: 0.7, width: 2 }), d1 = S.tex([0, -3.4], '\\pi D', { color: K.blue }), d2 = S.tex([3.6, -2.85], 't', { color: K.blue });
    var kq = S.tex([0, -3.3], '\\sigma_d = \\dfrac{pD}{4t}', { color: K.yellow, size: 1.6 });
    S.step('Bình trụ chứa khí áp suất $p$. Khí đẩy hai nắp ra xa nhau.', [S.create([pt, pp]), S.write(tp, { delay: 0.8 })]);
    S.step('Cắt bình bằng mặt phẳng <b>vuông góc với trục</b>.', [S.create(cat)]);
    S.step('Giữ lại nửa trái, cùng với phần khí nằm trong nó.', [S.fadeOut(cat), S.set(x, { v: 1 }, { dur: 1.8 }), S.shift(tp, [-0.8, 0], { dur: 1.8 }), S.fadeOut(pp, { delay: 0.9, dur: 0.9 })]);
    S.step('Phần khí bị bỏ đi vẫn đẩy lên mặt cắt với áp suất $p$.', [S.lag(day.map(function (a) { return S.create(a); }), 0.15)]);
    S.step('Phần vỏ bị bỏ đi thì kéo lại, với ứng suất dọc trục $\\sigma_d$.', [S.create(keo), S.write(ts, { delay: 0.5 })]);
    S.step('Nhìn thẳng vào mặt cắt: khí đẩy lên cả hình tròn đường kính $D$.', [S.create(ngoai), S.fadeIn(trong, { delay: 0.5 }), S.write([td, tn], { delay: 0.8 }), S.write(c1, { delay: 1.4 })]);
    S.step('Thành bình chỉ là vành mỏng. Duỗi thẳng ra, nó là dải dài $\\pi D$, rộng $t$.', [S.create(dai), S.write([d1, d2], { delay: 0.6 }), S.write(c2, { delay: 1.2 })]);
    S.step('Nửa bình đứng yên nên hai lực bằng nhau. Giản ước $\\pi D$ ở hai vế.', [S.fadeOut([dai, d1, d2]), S.indicate(c1), S.indicate(c2, { delay: 0.5 }), S.write(kq, { delay: 1 })]);
    S.step('Đó là <b>ứng suất dọc trục</b>. Nắp hình gì, bình dài bao nhiêu đều không ảnh hưởng.', [S.indicate(kq)], { wait: 1.5 });
  }
});
