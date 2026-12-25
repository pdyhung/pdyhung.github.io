/* Hoạt hình ch02 bài 1: bơm áp suất, ứng suất vòng tiến tới giới hạn chảy. */
GeoAnim.register('ch02_b1', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = 500, t = 5, sy = 250, p = S.value(0.4);
    var sv = function () { return XO.binhTru(p.s.v, D, t).sv; };
    var vien = S.path(XO.shape.capsule([-3.2, 0.9], 3.4, 1.8)[0], { color: K.white, fill: K.blue, fillOpacity: 0.14, width: 3 });
    var khi = [];
    [-4.6, -3.2, -1.8].forEach(function (x) {
      khi.push(S.arrow([x, 1.0], [x, 2.55], { color: K.purple, width: 3 }));
      khi.push(S.arrow([x, 0.8], [x, -0.75], { color: K.purple, width: 3 }));
    });
    var tp = S.tex([-3.2, 3.6], function () { return 'p = ' + S.fmt(p.s.v, 2) + '\\ \\text{MPa}'; }, { color: K.purple, size: 1.25 });
    var kt = S.tex([-3.2, -1.7], 'D = 500\\ \\text{mm},\\ t = 5\\ \\text{mm}', { color: K.grey });
    var X = 1.8, k = 6 / sy, y0 = -3;
    var nen = S.segment([X - 0.5, y0], [X + 2.3, y0], { color: K.white });
    var cot = S.polygon(function () { var h = y0 + k * sv(); return [[X, y0], [X + 1.2, y0], [X + 1.2, h], [X, h]]; }, { color: K.green, fill: K.green, fillOpacity: 0.45 });
    var so = S.tex(function () { return [X + 0.6, y0 + k * sv() + 0.45]; }, function () { return '\\sigma_v = ' + S.fmt(sv(), 1); }, { color: K.green });
    var chay = S.segment([X - 0.5, y0 + k * sy], [X + 2.3, y0 + k * sy], { color: K.red, width: 4 });
    var tc = S.tex([X + 2.4, y0 + k * sy], '\\sigma_{ch}=250', { color: K.red, anchor: 'left' });
    var tn = S.tex([4.8, 0], function () { return 'n = \\dfrac{250}{' + S.fmt(sv(), 1) + '} = ' + S.fmt(sy / sv(), 2); }, { color: K.yellow, size: 1.2 });
    var ct = S.tex([0, -4.3], 'n = \\dfrac{\\sigma_{ch}}{\\sigma_v} = \\dfrac{2t\\,\\sigma_{ch}}{pD}', { color: K.yellow, size: 1.2 });
    S.step('Một bình trụ chứa khí nén. Áp suất $p$ đẩy vỏ ra mọi phía.', [S.create(vien), S.create(khi, { delay: 0.6 }), S.write(tp, { delay: 1 }), S.fadeIn(kt, { delay: 1 })]);
    S.step('Vỏ bình bị kéo căng. Ứng suất lớn nhất là ứng suất vòng $\\sigma_v = pD/2t$.', [S.create(nen), S.create(cot, { delay: 0.3 }), S.write(so, { delay: 0.9 })]);
    S.step('Vạch đỏ là giới hạn chảy của thép: chạm vạch này, vỏ biến dạng dư.', [S.create(chay), S.write(tc, { delay: 0.5 })]);
    S.step('Hệ số an toàn $n$ cho biết còn cách vạch đỏ bao nhiêu lần.', [S.write(tn)], { wait: 1 });
    S.step('Bơm thêm: cột xanh cao dần, $n$ giảm dần.', [S.set(p, { v: 2 }, { dur: 3.5, ease: 'linear' })]);
    S.step('Tới $p = 5$ MPa thì $\\sigma_v = \\sigma_{ch}$ và $n = 1$. Đây là lúc vỏ bắt đầu chảy, không còn dự trữ.', [S.set(p, { v: 5 }, { dur: 3.5, ease: 'linear' }), S.set(cot, { color: K.red, fill: K.red }, { delay: 3.5, dur: 0.6 })], { wait: 1 });
    S.step('Thiết kế làm ngược lại: chọn $n$ trước, rồi suy ra áp suất cho phép hoặc chiều dày.', [S.set(p, { v: 1.25 }, { dur: 2 }), S.set(cot, { color: K.green, fill: K.green }, { delay: 1, dur: 0.6 }), S.write(ct, { delay: 1.5 })], { wait: 1.5 });
  }
});
