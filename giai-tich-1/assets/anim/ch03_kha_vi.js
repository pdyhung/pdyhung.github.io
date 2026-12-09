/* Hoạt hình ch03 bài 5: phóng to quanh gốc tọa độ — x² thẳng ra, |x| vẫn nhọn, ∛x thẳng đứng */
GeoAnim.register('ch03_kha_vi', {
  bbox: [-8.6, 4.8, 8.6, -4.8], axes: false,
  build: function (S, K) {
    var H = 2.4, cx = [-5.5, 0, 5.5];
    var fs = [function (u, z) { return u * u / z; }, function (u, z) { return Math.abs(u); }, function (u, z) { return Math.pow(z, 2 / 3) * Math.cbrt(u); }];
    var z = S.value(1);
    var cl = function (v) { return Math.max(-H, Math.min(H, v)); };
    var frames = cx.map(function (c) { return S.polyline([[c - H, -H], [c + H, -H], [c + H, H], [c - H, H], [c - H, -H]], { color: K.muted, width: 1.5 }); });
    var cols = [K.blue, K.orange, K.green];
    var graphs = cx.map(function (c, i) {
      return S.path(function () { var p = []; for (var k = 0; k <= 160; k++) { var u = -H + 2 * H * k / 160; p.push([c + u, cl(fs[i](u, z.s.v))]); } return p; }, { color: cols[i], width: 3.5 });
    });
    var dots = cx.map(function (c, i) { return S.point([c, 0], { color: K.yellow, r: 5 }); });
    var titles = [S.tex([cx[0], 3.5], 'f(x) = x^2', { color: K.blue, size: 1 }), S.tex([cx[1], 3.5], 'f(x) = |x|', { color: K.orange, size: 1 }), S.tex([cx[2], 3.5], 'f(x) = \\sqrt[3]{x}', { color: K.green, size: 1 })];
    var zt = S.tex([0, -3.4], function () { return '\\text{Phóng to } \\times ' + S.fmt(z.s.v, 0); }, { color: K.text, size: 1.1 });
    var caps = [S.tex([cx[0], -3.4], "\\text{độ dốc } 0:\\ f'(0) = 0", { color: K.blue, size: 0.8 }), S.tex([cx[1], -4.2], "\\text{góc nhọn: } -1 \\ne 1", { color: K.orange, size: 0.85 }), S.tex([cx[2], -3.4], "\\text{thẳng đứng: } f'(0)\\ \\text{không có}", { color: K.green, size: 0.8 })];
    var concl = S.tex([0, 4.2], "\\text{khả vi} \\Rightarrow \\text{liên tục},\\ \\text{nhưng không ngược lại}", { color: K.yellow, size: 1 });

    S.step('Ba đồ thị đều đi qua gốc tọa độ và liên tục tại đó. Ta sẽ “soi kính lúp” vào điểm $O$ để xem độ dốc có tồn tại hay không.',
      [S.create(frames, { dur: 0.8 }), S.create(graphs, { dur: 1.6, delay: 0.4 }), S.fadeIn(titles, { delay: 1.2 }), S.create(dots, { delay: 1.6 })]);
    S.step('Bắt đầu phóng to. Đồ thị $x^2$ ngày càng &lt;b&gt;thẳng&lt;/b&gt; và phẳng hơn, trong khi hai đồ thị kia chưa thay đổi nhiều.',
      [S.fadeIn(zt), S.set(z, { v: 6, dur: 3, delay: 0.3, ease: 'inOut' })]);
    S.step('Phóng to nữa: gần $O$, parabol hầu như trùng với đường nằm ngang, tức tiếp tuyến tại $O$ có hệ số góc $0$. Hàm &lt;b&gt;khả vi&lt;/b&gt;.',
      [S.set(z, { v: 40, dur: 3.5, ease: 'inOut' }), S.fadeIn(caps[0], { delay: 2.5 })]);
    S.step('Đồ thị $|x|$ vẫn có &lt;b&gt;góc nhọn&lt;/b&gt; dù phóng to bao nhiêu: bên trái dốc $-1$, bên phải dốc $1$. Hai hệ số góc khác nhau nên không có tiếp tuyến.',
      [S.indicate(graphs[1], { dur: 1.2 }), S.fadeIn(caps[1], { delay: 0.5 })]);
    S.step('Đồ thị $\\sqrt[3]{x}$ ngày càng &lt;b&gt;dựng đứng&lt;/b&gt;: tiếp tuyến thẳng đứng không có hệ số góc, nên $f\'(0)$ không tồn tại (thương số gia $\\to \\infty$).',
      [S.indicate(graphs[2], { dur: 1.2 }), S.fadeIn(caps[2], { delay: 0.5 })]);
    S.step('Tóm lại: hàm khả vi tại $a$ thì liên tục tại $a$, nhưng hàm liên tục (như $|x|$, $\\sqrt[3]{x}$) có thể không khả vi.',
      [S.fadeOut(zt, { dur: 0.3 }), S.write(concl, { delay: 0.3 })], { wait: 1.5 });
  }
});
