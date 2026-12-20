/* ch01 bài 3: diện tích chịu tải trên mặt bằng sàn 2 × 2 ô — sàn một phương, sàn hai phương (đường phân giác 45°), tải lên dầm và lên cột */
(function () {
  'use strict';
  GeoWidget.register('ch01_dien_tich_chiu_tai', function (ui, el) {
    var fmt = GeoWidget.fmt;
    var EL = [['bx_i', 'Dầm giữa trục B (dọc phương x), nhịp đầu'], ['bx_e', 'Dầm biên trục A (dọc phương x), nhịp đầu'], ['by_i', 'Dầm giữa trục 2 (dọc phương y), nhịp đầu'], ['by_e', 'Dầm biên trục 1 (dọc phương y), nhịp đầu'],
      ['c_i', 'Cột giữa B-2'], ['c_e', 'Cột biên A-2'], ['c_c', 'Cột góc A-1']];
    var D = { L1: 6, L2: 4, q: 7, mode: 'auto', el: 'bx_i' };
    var st = Object.assign({}, D), ctl = {};
    ctl.L1 = ui.slider({ label: 'Nhịp L₁ (phương x)', min: 3, max: 9, step: 0.5, value: st.L1, decimals: 1, unit: 'm', onInput: function (v) { st.L1 = v; redraw(); } });
    ctl.L2 = ui.slider({ label: 'Nhịp L₂ (phương y)', min: 3, max: 9, step: 0.5, value: st.L2, decimals: 1, unit: 'm', onInput: function (v) { st.L2 = v; redraw(); } });
    ctl.q = ui.slider({ label: 'Tải trên sàn q', min: 2, max: 15, step: 0.5, value: st.q, decimals: 1, unit: 'kN/m²', onInput: function (v) { st.q = v; redraw(); } });
    var sM = ui.select({ label: 'Cách sàn truyền tải', value: st.mode, options: [['auto', 'Tự động theo tỉ số cạnh (≥ 2: một phương)'], ['one', 'Luôn coi là sàn một phương'], ['two', 'Luôn coi là sàn hai phương']], onChange: function (v) { st.mode = v; redraw(); } });
    var sE = ui.select({ label: 'Cấu kiện xem', value: st.el, options: EL, onChange: function (v) { st.el = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['L1', 'L2', 'q'].forEach(function (k) { ctl[k].set(st[k]); }); sM.value = st.mode; sE.value = st.el; redraw(); }, 'btn secondary');
    var out = ui.readout([['type', 'Kiểu sàn'], ['A', 'Diện tích chịu tải'], ['w', 'Tải lớn nhất trên dầm'], ['W', 'Tổng tải'], ['R', 'Mỗi đầu dầm truyền xuống cột']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 10, 14, -6], axis: false, grid: false, ratio: 0.95, maxH: 560,
      hint: 'Trên: mặt bằng sàn 2 × 2 ô, vùng tô là diện tích chịu tải · Dưới: tải phân bố lên dầm đang xem', aria: 'Mặt bằng sàn với diện tích chịu tải của dầm hoặc cột' });
    function kind() {
      var r = Math.max(st.L1, st.L2) / Math.min(st.L1, st.L2);
      if (st.mode === 'one') return 'one'; if (st.mode === 'two') return 'two';
      return r >= 2 ? 'one' : 'two';
    }
    /* phần diện tích của ô [x0,x1]×[y0,y1] truyền cho cạnh 'b' (dưới), 't' (trên), 'l' (trái), 'r' (phải) */
    function part(x0, y0, x1, y1, side, k) {
      var Lx = x1 - x0, Ly = y1 - y0, h = Math.min(Lx, Ly) / 2, spanY = Ly <= Lx;   // sàn một phương làm việc theo cạnh ngắn
      if (k === 'one') {
        if ((side === 'b' || side === 't') && !spanY) return null;
        if ((side === 'l' || side === 'r') && spanY) return null;
        if (side === 'b') return [[x0, y0], [x1, y0], [x1, y0 + Ly / 2], [x0, y0 + Ly / 2]];
        if (side === 't') return [[x0, y1], [x1, y1], [x1, y1 - Ly / 2], [x0, y1 - Ly / 2]];
        if (side === 'l') return [[x0, y0], [x0, y1], [x0 + Lx / 2, y1], [x0 + Lx / 2, y0]];
        return [[x1, y0], [x1, y1], [x1 - Lx / 2, y1], [x1 - Lx / 2, y0]];
      }
      if (side === 'b') return [[x0, y0], [x1, y0], [x1 - h, y0 + h], [x0 + h, y0 + h]];
      if (side === 't') return [[x0, y1], [x1, y1], [x1 - h, y1 - h], [x0 + h, y1 - h]];
      if (side === 'l') return [[x0, y0], [x0, y1], [x0 + h, y1 - h], [x0 + h, y0 + h]];
      return [[x1, y0], [x1, y1], [x1 - h, y1 - h], [x1 - h, y0 + h]];
    }
    function area(p) { var s = 0; for (var i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
    function calc() {
      var L1 = st.L1, L2 = st.L2, k = kind(), polys = [], beam = null;
      if (st.el === 'bx_e') { polys = [part(0, 0, L1, L2, 'b', k)]; beam = { a: [0, 0], b: [L1, 0], L: L1 }; }
      else if (st.el === 'bx_i') { polys = [part(0, 0, L1, L2, 't', k), part(0, L2, L1, 2 * L2, 'b', k)]; beam = { a: [0, L2], b: [L1, L2], L: L1 }; }
      else if (st.el === 'by_e') { polys = [part(0, 0, L1, L2, 'l', k)]; beam = { a: [0, 0], b: [0, L2], L: L2 }; }
      else if (st.el === 'by_i') { polys = [part(0, 0, L1, L2, 'r', k), part(L1, 0, 2 * L1, L2, 'l', k)]; beam = { a: [L1, 0], b: [L1, L2], L: L2 }; }
      else if (st.el === 'c_c') polys = [[[0, 0], [L1 / 2, 0], [L1 / 2, L2 / 2], [0, L2 / 2]]];
      else if (st.el === 'c_e') polys = [[[L1 / 2, 0], [1.5 * L1, 0], [1.5 * L1, L2 / 2], [L1 / 2, L2 / 2]]];
      else polys = [[[L1 / 2, L2 / 2], [1.5 * L1, L2 / 2], [1.5 * L1, 1.5 * L2], [L1 / 2, 1.5 * L2]]];
      polys = polys.filter(Boolean);
      var A = polys.reduce(function (s, p) { return s + area(p); }, 0);
      // tải trên dầm theo toạ độ s dọc dầm: tổng bề rộng vùng chịu tải nhân q
      var prof = null, wmax = 0;
      if (beam) {
        prof = [];
        for (var i = 0; i <= 120; i++) {
          var sx = beam.L * i / 120, wid = 0;
          polys.forEach(function (p) { wid += width(p, beam, sx); });
          prof.push([sx, st.q * wid]); wmax = Math.max(wmax, st.q * wid);
        }
      }
      return { k: k, polys: polys, A: A, W: A * st.q, beam: beam, prof: prof, wmax: wmax };
    }
    /* bề rộng (vuông góc dầm) của đa giác tại vị trí s dọc dầm */
    function width(p, beam, s) {
      var ux = (beam.b[0] - beam.a[0]) / beam.L, uy = (beam.b[1] - beam.a[1]) / beam.L, nx = -uy, ny = ux, ts = [];
      for (var i = 0; i < p.length; i++) {
        var a = p[i], b = p[(i + 1) % p.length];
        var sa = (a[0] - beam.a[0]) * ux + (a[1] - beam.a[1]) * uy, sb = (b[0] - beam.a[0]) * ux + (b[1] - beam.a[1]) * uy;
        var da = (a[0] - beam.a[0]) * nx + (a[1] - beam.a[1]) * ny, db = (b[0] - beam.a[0]) * nx + (b[1] - beam.a[1]) * ny;
        if ((sa - s) * (sb - s) <= 0 && Math.abs(sb - sa) > 1e-9) ts.push(da + (db - da) * (s - sa) / (sb - sa));
      }
      if (ts.length < 2) return 0;
      return Math.max.apply(null, ts) - Math.min.apply(null, ts);
    }
    var cur = null;
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), L1 = st.L1, L2 = st.L2, c = cur;
      c.polys.forEach(function (p) { M.poly(p, { fill: C.fillOrange, color: C.orange, width: 1.2 }); });
      // lưới dầm
      [0, L2, 2 * L2].forEach(function (y) { M.line([0, y], [2 * L1, y], { color: C.text, width: 2.5 }); });
      [0, L1, 2 * L1].forEach(function (x) { M.line([x, 0], [x, 2 * L2], { color: C.text, width: 2.5 }); });
      if (c.k === 'two') {   // đường phân giác 45° ở bốn ô
        [[0, 0], [L1, 0], [0, L2], [L1, L2]].forEach(function (o) {
          var h = Math.min(L1, L2) / 2, x0 = o[0], y0 = o[1], x1 = x0 + L1, y1 = y0 + L2;
          [[[x0, y0], [x0 + h, y0 + h]], [[x1, y0], [x1 - h, y0 + h]], [[x0, y1], [x0 + h, y1 - h]], [[x1, y1], [x1 - h, y1 - h]], [[x0 + h, y0 + h], [x1 - h, y1 - h]]].forEach(function (s) {
            if (Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]) > 1e-6) M.line(s[0], s[1], { color: C.muted, width: 1, dash: 2 });
          });
        });
      } else {
        var spanY = L2 <= L1;
        [[L1 / 2, L2 / 2], [1.5 * L1, L2 / 2], [L1 / 2, 1.5 * L2], [1.5 * L1, 1.5 * L2]].forEach(function (m) {
          if (spanY) board.create('arrow', [[m[0], m[1] - L2 * 0.3], [m[0], m[1] + L2 * 0.3]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.2, firstArrow: { type: 2, size: 4 }, lastArrow: { type: 2, size: 4 } });
          else board.create('arrow', [[m[0] - L1 * 0.3, m[1]], [m[0] + L1 * 0.3, m[1]]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.2, firstArrow: { type: 2, size: 4 }, lastArrow: { type: 2, size: 4 } });
        });
      }
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) M.poly([[i * L1 - 0.15, j * L2 - 0.15], [i * L1 + 0.15, j * L2 - 0.15], [i * L1 + 0.15, j * L2 + 0.15], [i * L1 - 0.15, j * L2 + 0.15]], { fill: C.text, color: C.text, width: 1 });
      ['1', '2', '3'].forEach(function (t, i) { M.text([i * L1, 2 * L2 + 0.75], t, { size: 13, color: C.muted }); });
      ['A', 'B', 'C'].forEach(function (t, j) { M.text([-0.75, j * L2], t, { size: 13, color: C.muted }); });
      if (c.beam) M.line(c.beam.a, c.beam.b, { color: C.red, width: 5 });
      else { var col = st.el === 'c_c' ? [0, 0] : st.el === 'c_e' ? [L1, 0] : [L1, L2]; M.poly([[col[0] - 0.25, col[1] - 0.25], [col[0] + 0.25, col[1] - 0.25], [col[0] + 0.25, col[1] + 0.25], [col[0] - 0.25, col[1] + 0.25]], { fill: C.red, color: C.red, width: 1 }); }
      // tải lên dầm, vẽ dưới mặt bằng
      if (c.beam && c.prof) {
        var y0 = -4.2, s = 2.3 / Math.max(c.wmax, 1e-9), pts = [[0, y0]];
        c.prof.forEach(function (p) { pts.push([p[0], y0 + p[1] * s]); }); pts.push([c.beam.L, y0]);
        if (c.wmax > 0) M.poly(pts, { fill: C.fillOrange, color: C.orange, width: 1.5 });
        M.line([0, y0], [c.beam.L, y0], { color: C.red, width: 4 });
        M.pin([0, y0], 0.3); M.roller([c.beam.L, y0], 0.3);
        if (c.wmax > 0) M.text([c.beam.L / 2, y0 + c.wmax * s + 0.45], fmt(c.wmax, 1) + ' kN/m', { color: C.orange, size: 13 });
        else M.text([c.beam.L / 2, y0 + 0.6], 'dầm này không nhận tải sàn', { color: C.muted, size: 13 });
        M.dim([0, y0], [c.beam.L, y0], fmt(c.beam.L, 1) + ' m', [0, -0.95], { ty: -0.35 });
      }
    }
    function redraw() {
      cur = calc();
      var r = Math.max(st.L1, st.L2) / Math.min(st.L1, st.L2);
      out('type', (cur.k === 'one' ? 'một phương' : 'hai phương') + ' (L dài / L ngắn = ' + fmt(r, 2) + ')');
      out('A', fmt(cur.A, 2) + ' m²');
      out('w', cur.beam ? fmt(cur.wmax, 2) + ' kN/m' : '— (cột)');
      out('W', fmt(cur.W, 1) + ' kN' + (cur.beam ? '' : ' (tải sàn một tầng lên cột)'));
      out('R', cur.beam ? fmt(cur.W / 2, 1) + ' kN' : '—');
      GeoWidget.ch01.view(ui, B, [-2.2, 2 * st.L2 + 1.8, 2 * st.L1 + 1.5, -6.6], 0.95, 560, draw);
    }
    redraw();
    el.__debug = function () { return { st: st, A: cur.A, W: cur.W, wmax: cur.wmax }; };
  });
})();
