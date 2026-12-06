/* ch02_tu_dien.js — Tụ điện phẳng và ghép tụ. C = κε₀A/d, Q = CV, E = V/d, W = ½CV². Đơn vị: cm², mm, pF, nC, V. */
(function () {
  'use strict';

  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y0 - y1, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }

  var EPS = 8.85e-12;
  function fC(c) { var a = Math.abs(c); return a >= 1e-6 ? f(c * 1e6) + ' μF' : a >= 1e-9 ? f(c * 1e9) + ' nF' : f(c * 1e12) + ' pF'; }
  function fQ(q) { var a = Math.abs(q); return a >= 1e-6 ? f(q * 1e6) + ' μC' : a >= 1e-9 ? f(q * 1e9) + ' nC' : f(q * 1e12) + ' pC'; }
  function fW(w) { var a = Math.abs(w); return a >= 1e-3 ? f(w * 1e3) + ' mJ' : a >= 1e-6 ? f(w * 1e6) + ' μJ' : a >= 1e-9 ? f(w * 1e9) + ' nJ' : f(w * 1e12) + ' pJ'; }
  GeoWidget.register('ch02_tu_dien', function (ui, el) {
    var D0 = { A: 100, d: 1, k: 1, V: 12, c2: 60 };
    var st = { A: D0.A, d: D0.d, k: D0.k, V: D0.V, c2: D0.c2, conn: true, Qf: 0, mode: 'one' };
    var cur = {}, first = true, sl = {};
    function C1() { return st.k * EPS * st.A * 1e-4 / (st.d * 1e-3); }
    function calc() {
      var c1 = C1(), c2 = st.c2 * 1e-12, ce = st.mode === 'one' ? c1 : st.mode === 'ser' ? c1 * c2 / (c1 + c2) : c1 + c2;
      var Q = st.conn ? ce * st.V : st.Qf, V = Q / ce, q1, v1, q2 = 0, v2 = 0;
      if (st.mode === 'one') { q1 = Q; v1 = V; }
      else if (st.mode === 'ser') { q1 = Q; v1 = Q / c1; q2 = Q; v2 = Q / c2; }
      else { v1 = V; q1 = c1 * V; v2 = V; q2 = c2 * V; }
      var W = 0.5 * ce * V * V;
      return { c1: c1, c2: c2, ce: ce, Q: Q, V: V, q1: q1, v1: v1, q2: q2, v2: v2, E: v1 / (st.d * 1e-3), W: W };
    }
    ui.select({ label: 'Cách dùng', value: 'one', options: [['one', 'Một tụ phẳng'], ['ser', 'Tụ 1 nối tiếp tụ C₂'], ['par', 'Tụ 1 song song tụ C₂']], onChange: function (v) { st.mode = v; if (!st.conn) st.Qf = cur.Q; refresh(); } });
    function S(key, label, min, max, step, dec, unit) { sl[key] = ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, unit: unit, onInput: function (v) { if (!st.conn) st.Qf = cur.Q; st[key] = v; refresh(); } }); }
    S('A', 'Diện tích bản A', 20, 200, 5, 0, 'cm²'); S('d', 'Khoảng cách hai bản d', 0.5, 5, 0.1, 1, 'mm');
    S('k', 'Hằng số điện môi κ', 1, 10, 0.5, 1, ''); S('V', 'Hiệu điện thế nguồn V', 1, 60, 1, 0, 'V'); S('c2', 'Tụ phụ C₂', 20, 200, 5, 0, 'pF');
    var cb = ui.checkbox('Tụ đang nối với nguồn (bỏ chọn: ngắt nguồn, điện tích giữ nguyên)', true, function (v) { if (!v) st.Qf = cur.Q; st.conn = v; refresh(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D0).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.conn = true; cb.checked = true; refresh(); }, 'btn secondary');
    var out = ui.readout([['c1', 'Điện dung tụ 1 (C₁ = κε₀A/d)'], ['ce', 'Điện dung của bộ'], ['q', 'Điện tích của bộ Q'], ['v', 'Hiệu điện thế của bộ'], ['q1', 'Tụ 1: Q₁ ; V₁'], ['q2', 'Tụ C₂: Q₂ ; V₂'], ['e', 'Điện trường trong tụ 1 (E = V₁/d)'], ['w', 'Năng lượng của bộ']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 4.5, 7, -4.5], axis: false, grid: false, aria: 'Tụ điện phẳng: hai bản, điện môi, điện tích và điện trường', hint: 'Đổi A, d, κ, V; bỏ chọn nối nguồn để giữ Q không đổi' });
    function refresh() {
      var c = calc(); cur = c;
      out('c1', fC(c.c1)); out('ce', fC(c.ce) + (st.mode === 'one' ? '' : st.mode === 'ser' ? ' (nối tiếp)' : ' (song song)'));
      out('q', fQ(c.Q)); out('v', f(c.V) + ' V' + (st.conn ? ' (nguồn)' : ' (đã ngắt nguồn)'));
      out('q1', fQ(c.q1) + ' ; ' + f(c.v1) + ' V'); out('q2', st.mode === 'one' ? '–' : fQ(c.q2) + ' ; ' + f(c.v2) + ' V');
      out('e', f(c.E / 1000) + ' kV/m'); out('w', fW(c.W));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      if (first) { fitTo(B, -7, 4.5, 7, -4.5); first = false; }
      var gap = function () { return 0.6 + 0.45 * st.d; }, hw = function () { return 0.5 * 0.55 * Math.sqrt(st.A); };
      board.create('polygon', [[function () { return -hw(); }, function () { return -gap() / 2; }], [function () { return hw(); }, function () { return -gap() / 2; }], [function () { return hw(); }, function () { return gap() / 2; }], [function () { return -hw(); }, function () { return gap() / 2; }]], { borders: { strokeColor: C.purple, strokeWidth: 1, dash: 2 }, fillColor: C.fillPurple, fillOpacity: function () { return Math.min(0.9, (st.k - 1) / 9 + 0.05); }, vertices: { visible: false }, fixed: true, highlight: false, visible: function () { return st.k > 1; } });
      board.create('segment', [[function () { return -hw(); }, function () { return gap() / 2; }], [function () { return hw(); }, function () { return gap() / 2; }]], { strokeColor: C.red, strokeWidth: 8, fixed: true, highlight: false });
      board.create('segment', [[function () { return -hw(); }, function () { return -gap() / 2; }], [function () { return hw(); }, function () { return -gap() / 2; }]], { strokeColor: C.blue, strokeWidth: 8, fixed: true, highlight: false });
      var n = function () { return cur.Q ? Math.max(1, Math.min(14, Math.round(4 + 2.5 * Math.log2(Math.abs(cur.Q * 1e9) / 1.0)))) : 1; };
      for (var i = 0; i < 14; i++) (function (i) {
        var xi = function () { var m = n(); return -hw() + (2 * hw()) * (i + 0.5) / m; };
        board.create('text', [function () { return xi() - 0.1; }, function () { return gap() / 2 + 0.25; }, '+'], { fontSize: 18, color: C.red, fixed: true, visible: function () { return i < n(); } });
        board.create('text', [function () { return xi() - 0.1; }, function () { return -gap() / 2 - 0.65; }, '−'], { fontSize: 20, color: C.blue, fixed: true, visible: function () { return i < n(); } });
      })(i);
      for (var j = 0; j < 5; j++) (function (j) {
        var xj = function () { return -hw() * 0.8 + (hw() * 1.6) * j / 4; };
        board.create('arrow', [[xj, function () { return gap() / 2 - 0.08; }], [xj, function () { return -gap() / 2 + 0.08; }]], { strokeColor: C.orange, strokeWidth: 2, fixed: true, highlight: false });
      })(j);
      board.create('text', [function () { return hw() + 0.4; }, 0, 'E'], { fontSize: 15, color: C.orange, fixed: true });
      board.create('segment', [[function () { return hw() + 0.4; }, function () { return -gap() / 2; }], [function () { return hw() + 0.4; }, function () { return gap() / 2; }]], { strokeColor: C.muted, strokeWidth: 1, firstArrow: true, lastArrow: true, fixed: true, highlight: false });
      board.create('text', [function () { return hw() + 0.7; }, -0.3, function () { return 'd = ' + f(st.d, 1) + ' mm'; }], { fontSize: 13, color: C.muted, fixed: true });
      board.create('text', [-6.8, 3.9, function () { return st.k > 1 ? 'điện môi κ = ' + f(st.k, 1) + ' (vùng tím)' : 'không khí (κ ≈ 1)'; }], { fontSize: 13, color: C.purple, fixed: true });
      board.create('text', [-6.8, -3.9, function () { return st.conn ? 'tụ đang nối nguồn: V không đổi' : 'đã ngắt nguồn: Q không đổi'; }], { fontSize: 13, color: C.muted, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, cur: cur }; };
  });
})();
