/* ch06_cach_tu.js — Cách tử nhiễu xạ: d = 1/N, cực đại chính d sinθ = mλ (vạch sắc nét); ánh sáng trắng cho quang phổ mỗi bậc.
   Trục ngang: góc θ từ −90° đến 90°. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var DEG = 180 / Math.PI;
  function rgb(w) {
    var r = 0, g = 0, b = 0;
    if (w < 440) { r = -(w - 440) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; } else if (w < 510) { g = 1; b = -(w - 510) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; } else if (w < 645) { r = 1; g = -(w - 645) / 65; } else { r = 1; }
    var k = w < 420 ? 0.35 + 0.65 * (w - 380) / 40 : w > 700 ? 0.35 + 0.65 * (780 - w) / 80 : 1;
    return 'rgb(' + Math.round(255 * r * k) + ',' + Math.round(255 * g * k) + ',' + Math.round(255 * b * k) + ')';
  }
  GeoWidget.register('ch06_cach_tu', function (ui, el) {
    var D0 = { N: 500, lam: 600, white: false };
    var st = { N: D0.N, lam: D0.lam, white: D0.white };
    function d() { return 1 / st.N * 1000; }                                   // μm
    function ang(m, lam) { var s = m * lam * 1e-3 / d(); return Math.abs(s) <= 1 ? Math.asin(s) * DEG : NaN; }
    function mmax() { return Math.floor(d() / (st.white ? 0.4 : st.lam * 1e-3) + 1e-9); }
    var s1 = ui.slider({ label: 'Số vạch trên 1 mm: N', min: 100, max: 1000, step: 10, value: st.N, decimals: 0, unit: 'vạch/mm', onInput: function (x) { st.N = x; B.build(draw); refresh(); } });
    var s2 = ui.slider({ label: 'Bước sóng λ', min: 400, max: 700, step: 10, value: st.lam, decimals: 0, unit: 'nm', onInput: function (x) { st.lam = x; B.build(draw); refresh(); } });
    var cb = ui.checkbox('Ánh sáng trắng (400–700 nm)', st.white, function (x) { st.white = x; B.build(draw); refresh(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.N = D0.N; st.lam = D0.lam; st.white = D0.white; cb.checked = false; s1.set(D0.N); s2.set(D0.lam); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['d', 'Hằng số cách tử d = 1/N'], ['mm', 'Bậc cao nhất m_max'], ['t1', 'Góc bậc 1'], ['t2', 'Góc bậc 2'], ['t3', 'Góc bậc 3'], ['sp', 'Quang phổ bậc 1 (400–700 nm)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-100, 10.5, 100, -13], axis: false, grid: false, keepAspect: false, ratio: 0.55, aria: 'Các bậc cực đại của cách tử nhiễu xạ', hint: 'Dải trên: các vạch sáng trên màn cong (góc −90° … 90°). Dưới: đồ thị cường độ. Bật ánh sáng trắng để thấy quang phổ' });
    function refresh() {
      out('d', f(d(), 3) + ' μm');
      out('mm', String(mmax()));
      [1, 2, 3].forEach(function (m) { var a = ang(m, st.lam); out('t' + m, isNaN(a) ? 'không có (sinθ > 1)' : f(a, 2) + '°'); });
      var a4 = ang(1, 400), a7 = ang(1, 700);
      out('sp', isNaN(a7) ? (isNaN(a4) ? 'không có' : f(a4, 1) + '° … (đỏ vượt 90°)') : f(a4, 1) + '° … ' + f(a7, 1) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var at = function (c, w, d) { return { strokeColor: c, strokeWidth: w, dash: d || 0, fixed: true, highlight: false }; };
      board.create('polygon', [[-90, 3], [90, 3], [90, 9], [-90, 9]], { fillColor: '#050505', fillOpacity: 1, borders: { strokeColor: C.muted, strokeWidth: 1 }, vertices: { visible: false }, fixed: true, highlight: false });
      var gy = -9, gh = 7;
      board.create('segment', [[-90, gy], [90, gy]], at(C.muted, 1.5));
      board.create('segment', [[0, gy], [0, gy + gh + 0.8]], at(C.muted, 1.5));
      var M = Math.floor(d() / 0.4) + 1;
      for (var m = -M; m <= M; m++) {
        if (m === 0) {
          board.create('segment', [[0, 3.05], [0, 8.95]], at('#ffffff', 5));
          board.create('segment', [[0, gy], [0, gy + gh]], at(C.blue, 3));
          continue;
        }
        if (st.white) {
          for (var w = 400; w < 700; w += 10) {
            var a = ang(m, w + 5); if (isNaN(a)) continue;
            board.create('segment', [[a, 3.05], [a, 8.95]], at(rgb(w + 5), 3));
          }
          var a1 = ang(m, 400), a2 = ang(m, 700);
          if (!isNaN(a1)) board.create('segment', [[a1, gy], [isNaN(a2) ? Math.sign(m) * 90 : a2, gy]], at(C.orange, 6));
          if (!isNaN(a1)) board.create('text', [(a1 + (isNaN(a2) ? Math.sign(m) * 90 : a2)) / 2 - 2, gy + 0.9, 'bậc ' + Math.abs(m)], { color: C.text, fontSize: 11, fixed: true });
        } else {
          var am = ang(m, st.lam); if (isNaN(am)) continue;
          board.create('segment', [[am, 3.05], [am, 8.95]], at(rgb(st.lam), 4));
          board.create('segment', [[am, gy], [am, gy + gh * 0.85]], at(C.blue, 3));
          board.create('text', [am - 2, gy + gh * 0.85 + 0.5, (m > 0 ? '+' : '') + m], { color: C.text, fontSize: 12, fixed: true });
        }
      }
      board.create('text', [-98, 9.5, 'màn: góc θ (°)'], { color: C.text, fontSize: 12, fixed: true });
      board.create('text', [-98, gy + gh + 1.3, 'cường độ I; trục: θ từ −90° đến +90°'], { color: C.text, fontSize: 12, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { N: st.N, lam: st.lam, white: st.white, d: d(), mmax: mmax(), t1: ang(1, st.lam), t2: ang(2, st.lam), t3: ang(3, st.lam) }; };
  });
})();
