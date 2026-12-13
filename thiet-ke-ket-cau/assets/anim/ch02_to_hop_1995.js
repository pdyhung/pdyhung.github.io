/* Hoạt hình ch02 bài 3: tổ hợp ULS1–ULS9 theo TCVN 2737:1995 tại một mặt cắt cột */
GeoAnim.register('ch02_to_hop_1995', {
  bbox: [-1, 10.2, 18.5, -1.8],
  build: function (S, K) {
    var Gs = 300 + 100 + 80, L = 60, WX = 40, WY = 15, sc = 0.01;
    var cb = [['ULS1', 1.1, 1.2, 0, 0], ['ULS2', 1.1, 0, 1.2, 0], ['ULS3', 1.1, 0, -1.2, 0], ['ULS4', 1.1, 0, 0, 1.2], ['ULS5', 1.1, 0, 0, -1.2],
      ['ULS6', 1.1, 1.08, 1.08, 0], ['ULS7', 1.1, 1.08, -1.08, 0], ['ULS8', 1.1, 1.08, 0, 1.08], ['ULS9', 1.1, 1.08, 0, -1.08]];
    function R(x0, y0, x1, y1, c, dash) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: c, fill: c, fillOpacity: dash ? 0 : 0.5, width: 2, dash: dash }); }
    var vals = cb.map(function (c) { return c[1] * Gs + c[2] * L + c[3] * WX + c[4] * WY; });
    var vmax = Math.max.apply(null, vals), vmin = Math.min.apply(null, vals);
    function column(i) {
      var c = cb[i], x0 = 0.6 + 1.6 * i, x1 = x0 + 1.1, y = 0, objs = [], lab = [], top = 0;
      function add(v, col) { var h = Math.abs(v) * sc; if (v >= 0) { objs.push(R(x0, y, x1, y + h, col)); y += h; } else { objs.push(R(x0, y - h, x1, y, col, 6)); } }
      add(c[1] * Gs, K.blue);
      if (c[2]) add(c[2] * L, K.purple);
      if (c[3]) add(c[3] * WX, K.teal);
      if (c[4]) add(c[4] * WY, K.orange);
      var cx = (x0 + x1) / 2;
      var tv = S.tex([cx, y + 0.45], S.fmt(vals[i], 0), { color: K.white, size: 0.65 });
      var tn = S.tex([cx, -0.65], '\\text{ULS}' + (i + 1), { color: K.muted, size: 0.55 });
      return { shapes: objs, labels: [tv, tn] };
    }
    var cols = cb.map(function (c, i) { return column(i); });
    function legendItem(x, c, tex) { return [R(x, 8.9, x + 0.4, 9.3, c), S.tex([x + 0.6, 9.1], tex, { color: c, size: 0.75, anchor: 'left' })]; }
    var legend = [].concat(legendItem(0.6, K.blue, 'G^* = 480'), legendItem(4.6, K.purple, 'L = 60'), legendItem(7.8, K.teal, 'W_X = 40'), legendItem(10.8, K.orange, 'W_Y = 15'));
    var unit = S.text([15.2, 9.1], 'kN', { color: K.muted, size: 0.8, anchor: 'left' });
    var base = S.segment([0.3, 0], [14.9, 0], { color: K.grey, width: 2 });
    var f108 = S.tex([11.2, 8.0], '0{,}9 \\times 1{,}2 = 1{,}08', { color: K.yellow, size: 1.05 });
            var tmax = S.tex([9.15, vmax * sc + 1.0], '\\max', { color: K.red, size: 0.95 });
    var tmin = S.tex([0.6 + 1.6 * 2 + 0.55, vmin * sc + 1.8], '\\min', { color: K.green, size: 0.95 });
    var e1 = S.tex([0.6, 6.0], '\\text{ULS: } R_b, R_s,\\ n \\ge 1\\ \\to\\ \\text{tính thép (bao ENV)}', { color: K.yellow, size: 0.95, anchor: 'left' });
    var e2 = S.tex([0.6, 4.2], '\\text{SLS: mọi hệ số bằng 1}\\ \\to\\ \\text{võng, nứt, chuyển vị}', { color: K.blue, size: 0.95, anchor: 'left' });
    function allOf(a) { var r = []; a.forEach(function (i) { r = r.concat(cols[i].shapes, cols[i].labels); }); return r; }

    S.step('Tại một mặt cắt cột có các hệ quả tiêu chuẩn: $G^* = D + SDL + WALL = 480$ kN, hoạt tải $L = 60$, gió $W_X = 40$, $W_Y = 15$ kN.',
      [S.create(base), S.lag(S.fadeIn(legend), 0.15, 0.4), S.fadeIn(unit, { delay: 1 })]);
    S.step('<b>ULS1</b> chỉ có tĩnh tải và hoạt tải: $1{,}1\\,G^* + 1{,}2\\,L = 528 + 72 = 600$ kN.',
      [S.lag(S.create(cols[0].shapes), 0.4), S.lag(S.fadeIn(cols[0].labels), 0.2, 0.8)]);
    S.step('<b>ULS2–ULS5</b>: tĩnh tải với gió một mình, hai phương X, Y và hai chiều (±) — hệ số gió $1{,}2$. Gió ngược chiều (nét đứt) làm giảm lực.',
      [S.lag(S.create(cols[1].shapes.concat(cols[2].shapes, cols[3].shapes, cols[4].shapes)), 0.15), S.lag(S.fadeIn(cols[1].labels.concat(cols[2].labels, cols[3].labels, cols[4].labels)), 0.2, 1.2)]);
    S.step('<b>ULS6–ULS9</b>: có cả hoạt tải lẫn gió. Hai tải ngắn hạn cùng lúc nên mỗi tải được nhân thêm $0{,}9$.',
      [S.lag(S.create(cols[5].shapes.concat(cols[6].shapes, cols[7].shapes, cols[8].shapes)), 0.15), S.lag(S.fadeIn(cols[5].labels.concat(cols[6].labels, cols[7].labels, cols[8].labels)), 0.2, 1.2)]);
    S.step('Vì xác suất hai tải ngắn hạn cùng đạt cực đại rất thấp: $1{,}2 \\to 0{,}9 \\times 1{,}2 = 1{,}08$. Đó là hệ số của L và gió trong ULS6–9.',
      [S.write(f108), S.indicate(f108, { delay: 1 })]);
    S.step('Thiết kế lấy <b>bao</b> (ENV) của 9 tổ hợp: giá trị lớn nhất $' + S.fmt(vmax, 0) + '$ và nhỏ nhất $' + S.fmt(vmin, 0) + '$ kN tại mặt cắt này.',
      [S.fadeOut(f108, { dur: 0.4 }), S.write(tmax, { delay: 0.5 }), S.write(tmin, { delay: 0.8 }), S.indicate(cols[5].shapes, { delay: 1, color: K.red }), S.indicate(cols[2].shapes, { delay: 1.4, color: K.green })], { wait: 1 });
    var all = [base, unit, tmax, tmin].concat(legend, allOf([0, 1, 2, 3, 4, 5, 6, 7, 8]));
    S.step('Tổng kết: <b>ULS1–ULS9</b> (có hệ số vượt tải, lấy bao) để tính thép; <b>SLS1–SLS5</b> (hệ số 1) để kiểm tra võng, nứt, chuyển vị.',
      [S.fadeOut(all, { dur: 0.6 }), S.write(e1, { delay: 0.8 }), S.write(e2, { delay: 2 }), S.indicate(e1, { delay: 3 })], { wait: 1.5 });
  }
});
