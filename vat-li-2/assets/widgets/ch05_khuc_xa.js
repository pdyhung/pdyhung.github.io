/* ch05_khuc_xa.js — Khúc xạ tại mặt phân cách phẳng nằm ngang: n1 sin i = n2 sin r; phản xạ toàn phần.
   Môi trường 1 ở trên (chứa tia tới), môi trường 2 ở dưới. c = 3,00·10^8 m/s. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var DEG = 180 / Math.PI, RAD = Math.PI / 180, CL = 3.00e8;
  function fitTo(B, x0, y0, x1, y1) {
    if (!B || !B.board) return;
    var b = B.board, A = b.canvasWidth / b.canvasHeight, w = x1 - x0, h = y0 - y1, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (w / h > A) h = w / A; else w = h * A;
    b.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
  }
  GeoWidget.register('ch05_khuc_xa', function (ui, el) {
    var D0 = { n1: 1.00, n2: 1.50, i: 40, lam: 600 };
    var st = { n1: D0.n1, n2: D0.n2, i: D0.i, lam: D0.lam };
    var s1, s2, s3, s4;
    function sinr() { return st.n1 * Math.sin(st.i * RAD) / st.n2; }
    function tir() { return sinr() > 1 + 1e-12; }
    function rAng() { return tir() ? null : Math.asin(sinr()) * DEG; }
    function crit() { return st.n1 > st.n2 ? Math.asin(st.n2 / st.n1) * DEG : null; }
    var PRESETS = { a: [1.00, 1.50, 'Không khí → thủy tinh'], b: [1.33, 1.00, 'Nước → không khí'], c: [1.50, 1.00, 'Thủy tinh → không khí'], d: [1.00, 1.33, 'Không khí → nước'], e: [2.42, 1.00, 'Kim cương → không khí'], g: [1.48, 1.46, 'Sợi quang: lõi → vỏ'] };
    ui.select({ label: 'Tình huống mẫu', value: 'a', options: Object.keys(PRESETS).map(function (k) { return [k, PRESETS[k][2] + ' (' + f(PRESETS[k][0]) + ' → ' + f(PRESETS[k][1]) + ')']; }), onChange: function (v) { var p = PRESETS[v]; st.n1 = p[0]; st.n2 = p[1]; s1.set(p[0]); s2.set(p[1]); refresh(); } });
    s1 = ui.slider({ label: 'Chiết suất môi trường 1 (trên) n₁', min: 1, max: 2.5, step: 0.01, value: st.n1, decimals: 2, unit: '', onInput: function (v) { st.n1 = v; refresh(); } });
    s2 = ui.slider({ label: 'Chiết suất môi trường 2 (dưới) n₂', min: 1, max: 2.5, step: 0.01, value: st.n2, decimals: 2, unit: '', onInput: function (v) { st.n2 = v; refresh(); } });
    s3 = ui.slider({ label: 'Góc tới i', min: 0, max: 89, step: 0.5, value: st.i, decimals: 1, unit: '°', onInput: function (v) { st.i = v; refresh(); } });
    s4 = ui.slider({ label: 'Bước sóng trong chân không λ₀', min: 400, max: 700, step: 10, value: st.lam, decimals: 0, unit: 'nm', onInput: function (v) { st.lam = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.n1 = D0.n1; st.n2 = D0.n2; st.i = D0.i; st.lam = D0.lam; s1.set(D0.n1); s2.set(D0.n2); s3.set(D0.i); s4.set(D0.lam); var s = ui.side.querySelector('select'); if (s) s.value = 'a'; refresh(); }, 'btn secondary');
    var out = ui.readout([['sin', 'sin i  →  sin r = n₁ sin i / n₂'], ['r', 'Góc khúc xạ r'], ['gh', 'Góc giới hạn i_gh'], ['v', 'Tốc độ ánh sáng v₁ ; v₂'], ['fr', 'Tần số f (không đổi)'], ['lam', 'Bước sóng λ₁ ; λ₂'], ['st', 'Trạng thái']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 4.5, 6, -4.5], axis: false, grid: false, aria: 'Tia sáng khúc xạ qua mặt phân cách hai môi trường', hint: 'Đổi n₁, n₂, góc tới · Chọn tình huống mẫu để thấy phản xạ toàn phần' });
    function refresh() {
      var r = rAng(), gh = crit(), v1 = CL / st.n1, v2 = CL / st.n2, fr = CL / (st.lam * 1e-9);
      out('sin', f(Math.sin(st.i * RAD), 4) + '  →  ' + f(sinr(), 4));
      out('r', r === null ? 'không có tia khúc xạ' : f(r, 2) + '°');
      out('gh', gh === null ? 'không có (n₁ ≤ n₂)' : f(gh, 2) + '°');
      out('v', f(v1 / 1e8, 3) + ' ; ' + f(v2 / 1e8, 3) + ' (×10⁸ m/s)');
      out('fr', f(fr / 1e14, 2) + '×10¹⁴ Hz');
      out('lam', f(st.lam / st.n1, 1) + ' ; ' + f(st.lam / st.n2, 1) + ' nm');
      out('st', tir() ? 'PHẢN XẠ TOÀN PHẦN (i > i_gh)' : st.n1 < st.n2 ? 'tia khúc xạ lại gần pháp tuyến (r < i)' : st.n1 > st.n2 ? 'tia khúc xạ ra xa pháp tuyến (r > i)' : 'không đổi hướng (n₁ = n₂)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var L = 4;
      var ci = function () { return Math.cos(st.i * RAD); }, si = function () { return Math.sin(st.i * RAD); };
      board.create('polygon', [[-9, 0], [9, 0], [9, 6], [-9, 6]], { fillColor: C.fillBlue, fillOpacity: 0.35, borders: { strokeWidth: 0, visible: false }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('polygon', [[-9, 0], [9, 0], [9, -6], [-9, -6]], { fillColor: C.fillGreen, fillOpacity: 0.5, borders: { strokeWidth: 0, visible: false }, vertices: { visible: false }, fixed: true, highlight: false });
      board.create('segment', [[-9, 0], [9, 0]], { strokeColor: C.text, strokeWidth: 3, fixed: true, highlight: false });
      board.create('segment', [[0, -4.4], [0, 4.4]], { strokeColor: C.muted, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false });
      board.create('text', [function () { return -5.8; }, 3.8, function () { return 'n₁ = ' + f(st.n1, 2); }], { color: C.text, fontSize: 15, fixed: true });
      board.create('text', [function () { return -5.8; }, -3.0, function () { return 'n₂ = ' + f(st.n2, 2); }], { color: C.text, fontSize: 15, fixed: true });
      board.create('text', [0.15, 4.1, 'pháp tuyến'], { color: C.muted, fontSize: 12, fixed: true });
      /* góc giới hạn */
      board.create('segment', [[0, 0], [function () { var g = crit(); return g === null ? 0 : -L * Math.sin(g * RAD); }, function () { var g = crit(); return g === null ? 0 : L * Math.cos(g * RAD); }]], { strokeColor: C.purple, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false, visible: function () { return crit() !== null; } });
      /* tia tới */
      board.create('arrow', [[function () { return -L * si(); }, function () { return L * ci(); }], [0, 0]], { strokeColor: C.blue, strokeWidth: 3.5, fixed: true, highlight: false });
      /* tia phản xạ */
      board.create('arrow', [[0, 0], [function () { return L * si(); }, function () { return L * ci(); }]], { strokeColor: C.red, strokeWidth: function () { return tir() ? 3.5 : 1.5; }, strokeOpacity: function () { return tir() ? 1 : 0.55; }, dash: function () { return tir() ? 0 : 2; }, fixed: true, highlight: false });
      /* tia khúc xạ */
      board.create('arrow', [[0, 0], [function () { var r = rAng(); return r === null ? 0 : L * Math.sin(r * RAD); }, function () { var r = rAng(); return r === null ? 0 : -L * Math.cos(r * RAD); }]], { strokeColor: C.orange, strokeWidth: 3.5, fixed: true, highlight: false, visible: function () { return !tir(); } });
      board.create('text', [function () { return -L * 0.55 * si() - 0.9; }, function () { return L * 0.55 * ci() + 0.25; }, 'i'], { color: C.blue, fontSize: 15, fixed: true });
      board.create('text', [function () { var r = rAng() || 0; return L * 0.55 * Math.sin(r * RAD) + 0.15; }, function () { var r = rAng() || 0; return -L * 0.55 * Math.cos(r * RAD) - 0.1; }, 'r'], { color: C.orange, fontSize: 15, fixed: true, visible: function () { return !tir(); } });
      board.create('text', [3.1, 1.2, 'tia phản xạ'], { color: C.red, fontSize: 12, fixed: true });
      board.create('text', [function () { var g = crit(); return g === null ? 0 : -L * Math.sin(g * RAD) - 1.5; }, function () { var g = crit(); return g === null ? 0 : L * Math.cos(g * RAD) + 0.3; }, 'i_gh'], { color: C.purple, fontSize: 12, fixed: true, visible: function () { return crit() !== null; } });
      board.create('point', [0, 0], { name: '', size: 4, color: C.text, fixed: true });
      fitTo(B, -6, 4.5, 6, -4.5); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { n1: st.n1, n2: st.n2, i: st.i, r: rAng(), tir: tir(), crit: crit() }; };
  });
})();
