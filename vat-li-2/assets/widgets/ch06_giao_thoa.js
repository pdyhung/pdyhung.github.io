/* ch06_giao_thoa.js — Giao thoa của hai nguồn kết hợp cùng pha S1, S2: hiệu đường đi Δ = |r1 − r2|.
   Cực đại khi Δ = mλ, cực tiểu khi Δ = (m + ½)λ. Kéo điểm P hoặc nhập tọa độ. Đơn vị: cm. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch06_giao_thoa', function (ui, el) {
    var D0 = { lam: 2, d: 8, px: 4, py: 6 };
    var st = { lam: D0.lam, d: D0.d, px: D0.px, py: D0.py };
    function r1() { return Math.hypot(st.px + st.d / 2, st.py); }
    function r2() { return Math.hypot(st.px - st.d / 2, st.py); }
    function dl() { return Math.abs(r1() - r2()); }
    var s1 = ui.slider({ label: 'Bước sóng λ', min: 1, max: 4, step: 0.1, value: st.lam, decimals: 1, unit: 'cm', onInput: function (x) { st.lam = x; B.build(draw); refresh(); } });
    var s2 = ui.slider({ label: 'Khoảng cách hai nguồn S₁S₂', min: 4, max: 14, step: 0.5, value: st.d, decimals: 1, unit: 'cm', onInput: function (x) { st.d = x; B.build(draw); refresh(); } });
    var s3 = ui.slider({ label: 'Tọa độ x của P', min: -12, max: 12, step: 0.1, value: st.px, decimals: 1, unit: 'cm', onInput: function (x) { st.px = x; if (P) P.moveTo([st.px, st.py]); refresh(); } });
    var s4 = ui.slider({ label: 'Tọa độ y của P', min: 0.5, max: 12, step: 0.1, value: st.py, decimals: 1, unit: 'cm', onInput: function (x) { st.py = x; if (P) P.moveTo([st.px, st.py]); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.lam = D0.lam; st.d = D0.d; st.px = D0.px; st.py = D0.py; s1.set(D0.lam); s2.set(D0.d); s3.set(D0.px); s4.set(D0.py); B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['r1', 'r₁ = S₁P'], ['r2', 'r₂ = S₂P'], ['dl', 'Hiệu đường đi Δ = |r₁ − r₂|'], ['ratio', 'Δ/λ'], ['type', 'Tại P'], ['amp', 'Biên độ tổng hợp'], ['nmax', 'Số cực đại trên đoạn S₁S₂']]);
    var P = null;
    var B = GeoWidget.board2d(ui, { bbox: [-13, 13, 13, -1.5], axis: false, grid: false, ratio: 0.58, aria: 'Hai nguồn kết hợp và các đường cực đại, cực tiểu giao thoa', hint: 'Đường liền: cực đại. Nét đứt: cực tiểu. Kéo điểm P (cam) hoặc nhập tọa độ' });
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function refresh() {
      var q = dl() / st.lam, m = Math.round(q), mh = Math.floor(q), rem = q - mh;
      out('r1', f(r1(), 2) + ' cm'); out('r2', f(r2(), 2) + ' cm'); out('dl', f(dl(), 2) + ' cm'); out('ratio', f(q, 2));
      out('type', Math.abs(q - m) < 0.03 ? 'cực đại (m = ' + m + ')' : Math.abs(rem - 0.5) < 0.03 ? 'cực tiểu (Δ = (' + mh + ' + ½)λ)' : 'giữa cực đại và cực tiểu');
      out('amp', f(Math.abs(Math.cos(Math.PI * q)) * 2, 2) + ' × biên độ một sóng');
      var mm = Math.ceil(st.d / st.lam - 1e-9) - 1;
      out('nmax', String(2 * mm + 1) + ' (m = −' + mm + ' … ' + mm + ')');
      if (B && B.board) B.board.update();
    }
    function hyper(board, C, mv, col, dash) {
      var a = mv * st.lam / 2, c = st.d / 2;
      if (a >= c) return;
      var b = Math.sqrt(c * c - a * a);
      [-1, 1].forEach(function (sg) {
        if (mv === 0 && sg === 1) return;
        board.create('curve', [function (u) { return sg * a * Math.cosh(u); }, function (u) { return b * Math.sinh(u); }, 0, 3], { strokeColor: col, strokeWidth: 1.8, dash: dash, fixed: true, highlight: false, numberPoints: 150 });
      });
    }
    function draw(board, C) {
      for (var m = 0; m * st.lam / 2 < st.d / 2; m++) {
        if (m === 0) board.create('segment', [[0, 0], [0, 13]], { strokeColor: C.blue, strokeWidth: 2, fixed: true, highlight: false });
        else hyper(board, C, m, C.blue, 0);
      }
      for (var h = 0; (h + 0.5) * st.lam < st.d; h++) hyper(board, C, h + 0.5, C.red, 2);
      board.create('point', [function () { return -st.d / 2; }, 0], { size: 6, color: C.green, name: 'S₁', fixed: true, highlight: false, label: { offset: [-14, -16] } });
      board.create('point', [function () { return st.d / 2; }, 0], { size: 6, color: C.green, name: 'S₂', fixed: true, highlight: false, label: { offset: [4, -16] } });
      P = board.create('point', [st.px, st.py], { size: 6, color: C.orange, name: 'P', label: { offset: [8, 6] } });
      board.create('segment', [[function () { return -st.d / 2; }, 0], P], { strokeColor: C.green, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
      board.create('segment', [[function () { return st.d / 2; }, 0], P], { strokeColor: C.green, strokeWidth: 1.5, dash: 3, fixed: true, highlight: false });
      P.on('drag', function () { st.px = Math.max(-12, Math.min(12, P.X())); st.py = Math.max(0.5, Math.min(12, P.Y())); s3.set(st.px); s4.set(st.py); refresh(); });
      fitBox(0, 5.75, 13, 7.25); refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { lam: st.lam, d: st.d, px: st.px, py: st.py, r1: r1(), r2: r2(), dl: dl() }; };
  });
})();
