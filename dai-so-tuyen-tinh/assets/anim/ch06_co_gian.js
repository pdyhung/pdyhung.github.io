/* Hoạt hình ch06 bài 5: co giãn và đối xứng chữ F. */
GeoAnim.register('ch06_co_gian', {
  bbox: [-7, 5, 10, -5], axes: true, grid: false,
  build: function (S, K) {
    var F = [[0, 0], [0, 3], [2, 3], [2, 2.4], [0.6, 2.4], [0.6, 1.8], [1.6, 1.8], [1.6, 1.2], [0.6, 1.2], [0.6, 0]];
    var a = S.value(1), d = S.value(1), w = S.value(0);
    function T(p) { var x = a.s.v * p[0], y = d.s.v * p[1]; return [x + w.s.v * (y - x), y + w.s.v * (x - y)]; }
    var base = S.polygon(F, { color: K.grey, width: 2, dash: 5 });
    var img = S.polygon(function () { return F.map(T); }, { color: K.green, fill: K.green, fillOpacity: 0.3 });
    var E1 = S.arrow([0, 0], function () { return T([1, 0]); }, { color: K.blue, width: 6 });
    var E2 = S.arrow([0, 0], function () { return T([0, 1]); }, { color: K.orange, width: 6 });
    function n(v) { return S.fmt(v, 1).replace('{,}0', ''); }
    var m = S.tex([7, 3.2], function () {
      var p = T([1, 0]), q = T([0, 1]);
      return 'A = \\begin{bmatrix} {\\color{#6aa8ff}' + n(p[0]) + '} & {\\color{#ff9b4a}' + n(q[0]) + '} \\\\ {\\color{#6aa8ff}' + n(p[1]) + '} & {\\color{#ff9b4a}' + n(q[1]) + '} \\end{bmatrix}';
    }, { color: K.white, size: 1.05 });
    var n1 = S.text([7, 1], 'Giãn ngang 2 lần', { color: K.yellow }), n2 = S.text([7, 1], 'Đối xứng qua trục Ox', { color: K.yellow }), n3 = S.text([7, 1], 'Đối xứng qua trục Oy', { color: K.yellow }), n4 = S.text([7, 1], 'Đối xứng qua gốc O', { color: K.yellow }), n5 = S.text([7, 1], 'Đối xứng qua y = x', { color: K.yellow });
    var diag = S.line([0, 0], [1, 1], { color: K.purple, width: 2.5, dash: 7 });
    var area = S.tex([7, -1.2], 'S_{\\text{ảnh}} = |a\\,d| \\cdot S', { color: K.teal });
    S.step('Chữ F cùng hai vectơ cơ sở. Ma trận đang là đơn vị: chưa có gì thay đổi.', [S.create(base), S.create(img, { delay: 0.5 }), S.create([E1, E2], { delay: 1 }), S.write(m, { delay: 1 })]);
    S.step('Kéo $\\vec e_1$ dài gấp đôi: hình <b>giãn</b> theo phương ngang, chiều cao giữ nguyên.', [S.set(a, { v: 2 }, { dur: 2 }), S.fadeIn(n1)]);
    S.step('Lật $\\vec e_2$ xuống dưới: ảnh gương qua trục $Ox$.', [S.hide(n1), S.fadeIn(n2), S.set(a, { v: 1 }, { dur: 1 }), S.set(d, { v: -1 }, { delay: 1, dur: 2 })]);
    S.step('Lật $\\vec e_1$ thay vì $\\vec e_2$: đối xứng qua trục $Oy$.', [S.hide(n2), S.fadeIn(n3), S.set(d, { v: 1 }, { dur: 1.2 }), S.set(a, { v: -1 }, { delay: 1.2, dur: 1.8 })]);
    S.step('Lật cả hai: đối xứng qua gốc $O$, cũng là quay $180^\\circ$.', [S.hide(n3), S.fadeIn(n4), S.set(d, { v: -1 }, { dur: 2 })]);
    S.step('Đổi chỗ hai vectơ cơ sở cho nhau: đối xứng qua đường thẳng $y = x$.', [S.hide(n4), S.fadeIn(n5), S.set(a, { v: 1 }, { dur: 1 }), S.set(d, { v: 1 }, { dur: 1 }), S.create(diag, { delay: 1 }), S.set(w, { v: 1 }, { delay: 1.6, dur: 2.2 })]);
    S.step('Với phép co giãn theo trục, diện tích được nhân với $|a\\,d|$.', [S.write(area), S.indicate(area, { delay: 0.8 })], { wait: 1 });
  }
});
