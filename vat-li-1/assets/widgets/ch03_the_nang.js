/* ch03_the_nang.js — Thế năng: trọng trường U = mg(h − h_gốc), đàn hồi U = ½kx², hấp dẫn U = −GMm/r. Chỉ ΔU có ý nghĩa. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var G9 = 9.8, GM = 3.986e14;
  GeoWidget.register('ch03_the_nang', function (ui, el) {
    var st = { mode: 'g', g: { m: 2, ref: 0, x1: 1, x2: 4 }, s: { k: 150, x1: 0.1, x2: 0.4 }, G: { m: 500, x1: 6.37, x2: 12.74 } };
    var M = {
      g: { name: 'Trọng trường: U = mg(h − h_gốc)', xr: [0, 10], U: function (x) { var p = st.g; return p.m * G9 * (x - p.ref); }, unit: 'J', sc: 1, xl: 'độ cao h (m)', yl: 'U (J)', dec: 2 },
      s: { name: 'Lò xo: U = ½kx²', xr: [-0.5, 0.5], U: function (x) { return 0.5 * st.s.k * x * x; }, unit: 'J', sc: 1, xl: 'độ biến dạng x (m)', yl: 'U (J)', dec: 3 },
      G: { name: 'Hấp dẫn: U = −GMm/r', xr: [0, 42], U: function (x) { return -GM * st.G.m / (x * 1e6) / 1e9; }, unit: 'GJ', sc: 1, xl: 'r (10⁶ m, tính từ tâm Trái Đất)', yl: 'U (GJ)', dec: 2 }
    };
    ui.select({ label: 'Loại thế năng', value: 'g', options: [['g', M.g.name], ['s', M.s.name], ['G', M.G.name]], onChange: function (v) { st.mode = v; show(); fit(); refresh(); } });
    var grp = {}, sl = { g: {}, s: {}, G: {} };
    function mk(mode, key, o) {
      var sld = ui.slider({ label: o.label, min: o.min, max: o.max, step: o.step, value: st[mode][key], decimals: o.dec, unit: o.unit, onInput: function (v) { st[mode][key] = v; fit(); refresh(); } });
      grp[mode].appendChild(sld.input.parentNode); sl[mode][key] = sld;
    }
    grp.g = ui.group('Trọng trường');
    mk('g', 'm', { label: 'Khối lượng m', min: 0.5, max: 20, step: 0.5, dec: 1, unit: 'kg' });
    mk('g', 'ref', { label: 'Độ cao của gốc thế năng (U = 0)', min: -5, max: 5, step: 0.5, dec: 1, unit: 'm' });
    mk('g', 'x1', { label: 'Độ cao đầu h₁', min: 0, max: 10, step: 0.1, dec: 1, unit: 'm' });
    mk('g', 'x2', { label: 'Độ cao sau h₂', min: 0, max: 10, step: 0.1, dec: 1, unit: 'm' });
    grp.s = ui.group('Lò xo');
    mk('s', 'k', { label: 'Độ cứng k', min: 10, max: 500, step: 5, dec: 0, unit: 'N/m' });
    mk('s', 'x1', { label: 'Độ biến dạng đầu x₁', min: -0.5, max: 0.5, step: 0.01, dec: 2, unit: 'm' });
    mk('s', 'x2', { label: 'Độ biến dạng sau x₂', min: -0.5, max: 0.5, step: 0.01, dec: 2, unit: 'm' });
    grp.G = ui.group('Hấp dẫn (Trái Đất)');
    mk('G', 'm', { label: 'Khối lượng vật m', min: 1, max: 2000, step: 1, dec: 0, unit: 'kg' });
    mk('G', 'x1', { label: 'Khoảng cách đầu r₁ (từ tâm)', min: 6.37, max: 40, step: 0.01, dec: 2, unit: '×10⁶ m' });
    mk('G', 'x2', { label: 'Khoảng cách sau r₂ (từ tâm)', min: 6.37, max: 40, step: 0.01, dec: 2, unit: '×10⁶ m' });
    function show() { Object.keys(grp).forEach(function (k) { grp[k].style.display = k === st.mode ? '' : 'none'; }); }
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st.g = { m: 2, ref: 0, x1: 1, x2: 4 }; st.s = { k: 150, x1: 0.1, x2: 0.4 }; st.G = { m: 500, x1: 6.37, x2: 12.74 };
      ['g', 's', 'G'].forEach(function (md) { Object.keys(st[md]).forEach(function (k) { sl[md][k].set(st[md][k]); }); }); fit(); refresh();
    }, 'btn secondary');
    var out = ui.readout([['U1', 'Thế năng ở vị trí đầu U₁'], ['U2', 'Thế năng ở vị trí sau U₂'], ['dU', 'Độ biến thiên ΔU = U₂ − U₁'], ['W', 'Công của lực thế W = −ΔU'], ['aux', 'Ghi chú']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 100, 11, -20], axis: true, grid: false, keepAspect: false, ratio: 0.55, maxH: 380, aria: 'Đồ thị thế năng U theo vị trí, hai điểm đầu và sau', hint: 'Chọn loại thế năng, kéo thanh trượt · Cuộn để phóng to' });
    function P() { return st[st.mode]; }
    function fit() {
      if (!B || !B.board) return;
      var m = M[st.mode], a = m.xr[0], b = m.xr[1], lo = 0, hi = 0;
      for (var i = 0; i <= 200; i++) { var x = a + (b - a) * i / 200; if (st.mode === 'G' && x < 6.37) continue; var u = m.U(x); lo = Math.min(lo, u); hi = Math.max(hi, u); }
      var r = hi - lo || 1, w = b - a;
      B.board.setBoundingBox([a - 0.1 * w, hi + 0.2 * r, b + 0.04 * w, lo - 0.28 * r], false);
    }
    function refresh() {
      var m = M[st.mode], p = P(), u1 = m.U(p.x1), u2 = m.U(p.x2), d = u2 - u1, dd = m.dec;
      out('U1', f(u1, dd) + ' ' + m.unit); out('U2', f(u2, dd) + ' ' + m.unit); out('dU', f(d, dd) + ' ' + m.unit); out('W', f(-d, dd) + ' ' + m.unit);
      var aux = '—';
      if (st.mode === 'g') aux = 'ΔU = mgΔh = ' + f(p.m * G9 * (p.x2 - p.x1)) + ' J (không đổi khi dời gốc)';
      else if (st.mode === 's') aux = 'U luôn ≥ 0, bằng 0 ở chiều dài tự nhiên';
      else aux = 'Gần mặt đất mgΔh = ' + f(p.m * G9 * (p.x2 - p.x1) * 1e6 / 1e9) + ' GJ (chỉ đúng khi Δr nhỏ)';
      out('aux', aux);
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var bb = function () { return board.getBoundingBox(); };
      board.create('functiongraph', [function (x) { return M[st.mode].U(x); }, function () { return st.mode === 'G' ? 6.37 : M[st.mode].xr[0]; }, function () { return M[st.mode].xr[1]; }], { strokeColor: C.muted, strokeWidth: 2.5, highlight: false });
      function dot(key, name, col, off) {
        var X = function () { return P()[key]; }, Y = function () { return M[st.mode].U(P()[key]); };
        board.create('segment', [[X, 0], [X, Y]], { strokeColor: col, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('point', [X, Y], { name: name, size: 5, color: col, fixed: true, highlight: false, label: { offset: off, fontSize: 13 } });
      }
      dot('x1', 'đầu', C.blue, [8, 8]); dot('x2', 'sau', C.orange, [8, 8]);
      board.create('segment', [[function () { return P().ref; }, function () { return bb()[3]; }], [function () { return P().ref; }, function () { return bb()[1]; }]], { strokeColor: C.green, dash: 3, strokeWidth: 1.5, fixed: true, highlight: false, visible: function () { return st.mode === 'g'; } });
      board.create('text', [function () { return P().ref + (bb()[2] - bb()[0]) * 0.01; }, function () { return bb()[1] - (bb()[1] - bb()[3]) * 0.14; }, 'gốc U = 0'], { color: C.green, fontSize: 12, fixed: true, visible: function () { return st.mode === 'g'; } });
      board.create('text', [function () { return bb()[2] - (bb()[2] - bb()[0]) * 0.36; }, function () { return bb()[3] + (bb()[1] - bb()[3]) * 0.13; }, function () { return M[st.mode].xl; }], { fontSize: 12, color: C.muted, fixed: true });
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.02; }, function () { return bb()[1] - (bb()[1] - bb()[3]) * 0.04; }, function () { return M[st.mode].yl; }], { fontSize: 12, color: C.muted, fixed: true });
      show(); fit(); refresh();
    }
    show();
    if (B) B.build(draw);
    if (B && window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
    refresh();
    el.__debug = function () { var p = P(), m = M[st.mode]; return { mode: st.mode, p: p, U1: m.U(p.x1), U2: m.U(p.x2), dU: m.U(p.x2) - m.U(p.x1) }; };
  });
})();
