/* ch01 bài 1: jacket 4 chân — hình học, khối lượng thép, chu kỳ dao động riêng ước lượng và hệ số khuếch đại động.
   Mô hình đơn giản hoá trong GeoWidget.ch01s.jacket (xem ch01__lib.js). Mặc định khớp Ví dụ 1–2 của bài. */
(function () {
  'use strict';
  GeoWidget.register('ch01_jacket', function (ui, el) {
    var L1 = GeoWidget.ch01s, fmt = GeoWidget.fmt;
    var D = { d: 80, a: 12, n: 8, nb: 5, D: 1524, t: 38, Mt: 3000, Tw: 10 }, st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('d', 'Độ sâu nước d', 20, 160, 1, 0, 'm');
    sl('a', 'Cạnh mặt bằng đỉnh jacket a', 8, 24, 0.5, 1, 'm');
    sl('n', 'Độ dốc chân 1 : n', 6, 14, 0.5, 1, '');
    sl('nb', 'Số khoang giằng', 2, 9, 1, 0, '');
    sl('D', 'Đường kính ống chân D', 900, 2400, 1, 0, 'mm');
    sl('t', 'Chiều dày ống chân t', 20, 75, 1, 0, 'mm');
    sl('Mt', 'Khối lượng topside M_t', 500, 15000, 100, 0, 't');
    sl('Tw', 'Chu kỳ sóng T_w', 5, 16, 0.5, 1, 's');
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['g', 'Chiều cao H ; cạnh đáy b'], ['l', 'Chân: dài một chân ; khối lượng 4 chân'], ['br', 'Giằng Ø762×19: tổng dài ; khối lượng'],
      ['m', 'Khối lượng thép jacket (chưa kể nút, phụ kiện)'], ['k', 'I tương đương ; độ cứng ngang K'], ['T', 'Chu kỳ riêng T_n (ước lượng)'], ['f', 'DAF (ζ = 5 %) ; nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-40, 120, 40, -30], axis: false, grid: false, ratio: 0.85, maxH: 520,
      hint: 'Mặt đứng một mặt jacket (m): nước, đáy biển, cọc (nét đứt), topside. Kích thước theo tỉ lệ.', aria: 'Mặt đứng jacket' });
    var cur;
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), H = r.H, b = r.b, a = st.a, xL = -b / 2 - 10, xR = b / 2 + 10;
      M.poly([[xL, 0], [xR, 0], [xR, st.d], [xL, st.d]], { fill: C.fillBlue, color: 'none', width: 0, opacity: 0.7 });
      M.line([xL, st.d], [xR, st.d], { color: C.blue, width: 1.5 });
      M.text([xR, st.d + 2.5], 'MSL', { color: C.blue, size: 12, ax: 'right' });
      M.hatch([xL, 0], [xR, 0], [0, -1], 2.5, 24);
      var P = L1.jk(M, C, { x: 0, y: 0, H: H, b: b, a: a, nb: st.nb, color: C.text, legW: 3.5, topside: false, piles: 0.3 * H });
      var tw = a + 6, th = Math.max(8, 0.1 * H);
      M.poly([[-tw / 2, H], [tw / 2, H], [tw / 2, H + th], [-tw / 2, H + th]], { fill: C.fillOrange, color: C.orange, width: 1.5 });
      M.line([-tw / 2, H + th / 2], [tw / 2, H + th / 2], { color: C.orange, width: 1 });
      M.text([0, H + th + 3], 'topside ' + fmt(st.Mt, 0) + ' t', { color: C.orange, size: 12 });
      M.text([-b / 2 - 0.3 * 0.3 * H * (b - a) / 2 / H - 1, -0.3 * H + 1], 'cọc', { color: C.muted, size: 12, ax: 'right' });
      M.dim([-b / 2, 0], [b / 2, 0], 'b = ' + fmt(b, 1) + ' m', [0, -0.12 * H], { ty: -2.2 });
      M.text([-a / 2 - 3, H - 1.5], 'a = ' + fmt(a, 1) + ' m', { color: C.muted, size: 12, ax: 'right' });
      M.dim([b / 2, 0], [b / 2, H], 'H = ' + fmt(H, 0) + ' m', [6, 0], { tx: 9, ty: 0 });
      M.text([-b / 2 - 4, st.d / 2], 'd = ' + fmt(st.d, 0) + ' m', { color: C.blue, size: 12, ax: 'right' });
      M.text([0, -0.3 * H - 4], 'T_n ≈ ' + fmt(r.T, 2) + ' s', { color: r.T >= 3 ? C.red : C.green, size: 14 });
      void P;
    }
    function redraw() {
      cur = L1.jacket({ d: st.d, a: st.a, n: st.n, nb: st.nb, D: st.D, t: Math.min(st.t, st.D / 2 - 1), Db: 762, tb: 19, Mt: st.Mt });
      var r = cur; r.daf = L1.daf(r.T / st.Tw, 0.05);
      out('g', fmt(r.H, 0) + ' m ; ' + fmt(r.b, 2) + ' m');
      out('l', fmt(r.Ll, 2) + ' m ; ' + fmt(r.Mleg, 0) + ' t (' + fmt(r.leg.m, 0) + ' kg/m)');
      out('br', fmt(r.Lbr + r.Lhz, 0) + ' m ; ' + fmt(r.Mbr, 0) + ' t');
      out('m', fmt(r.Mj, 0) + ' t');
      out('k', fmt(r.I, 1) + ' m⁴ ; ' + fmt(r.K, 0) + ' kN/m');
      out('T', fmt(r.T, 2) + ' s (m_e = M_t + 0,25 M_j = ' + fmt(r.me, 0) + ' t)');
      out('f', fmt(r.daf, 3) + ' ; ' + (r.T < 3 ? 'T_n < 3 s: phản ứng gần tựa tĩnh' : 'T_n ≥ 3 s: nên phân tích động'));
      var H = r.H, b = r.b;
      L1.view(ui, B, [-b / 2 - 16, H + Math.max(8, 0.1 * H) + 8, b / 2 + 18, -0.3 * H - 8], 0.85, 520, draw);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
