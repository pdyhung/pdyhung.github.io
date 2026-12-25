/* ch05_b1.js — Xoay mặt cắt, mỗi mặt cho một điểm (σ; τ); các điểm xếp thành đường tròn. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch05_b1', function (ui, el) {
    var dau = { x: 80, y: 20, xy: 40, th: 30, lo: 0, hi: 30, tron: false, chay: false }, st = Object.assign({}, dau), B, tay, mt, v, t0 = 0;
    var sth = ui.slider({ label: 'Góc θ của mặt cắt', min: -90, max: 180, step: 0.5, value: st.th, decimals: 1, unit: '°', onInput: function (a) { st.chay = false; dat(a); } });
    var dong = CH05.truot(ui, st, function () { st.chay = false; st.lo = Math.min(0, st.th); st.hi = Math.max(0, st.th); ve(); });
    var row = ui.row();
    ui.button(row, '▶ Quét 0° → 180°', function () { st.chay = true; st.th = st.lo = st.hi = 0; t0 = 0; ve(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, dau); cb.checked = false; sth.set(st.th); dong(); B && B.resetView(); ve(); }, 'btn secondary');
    var cb = ui.checkbox('Hiện cả vòng tròn', st.tron, function (a) { st.tron = a; ve(); });
    var out = ui.readout([['m', 'Mặt θ: σ ; τ (MPa)'], ['cr', 'σtb ; R (MPa)'], ['kt', '(σ − σtb)² + τ²'], ['r2', 'R²'], ['goc', 'Mặt quay θ → điểm quay']]);
    B = GeoWidget.board2d(ui, { bbox: [-6, 8.1, 6.2, -5], ratio: 1.08, maxH: 660, aria: 'Mặt cắt xoay và điểm tương ứng trên mặt phẳng ứng suất', hint: 'Kéo chấm xanh lá để xoay mặt cắt' });
    function dat(a) { st.th = a; st.lo = Math.min(st.lo, a); st.hi = Math.max(st.hi, a); sth.set(a); ve(); }
    function ve() {
      var r = VL.rot(st, st.th), p = VL.chinh(st);
      v = CH05.view(st, 4.6, 2.9);
      out('m', CH05.s(r.x) + ' ; ' + CH05.s(r.xy));
      out('cr', CH05.s(p.C) + ' ; ' + CH05.s(p.R));
      out('kt', CH05.s((r.x - p.C) * (r.x - p.C) + r.xy * r.xy));
      out('r2', CH05.s(p.R * p.R));
      out('goc', CH05.s(st.th) + '° → ' + CH05.s(2 * st.th) + '°');
      if (B && B.board) { tay.dong(); mt.dong(); B.board.update(); }
    }
    function draw(board, C) {
      var c = [0, 5.5], a = 0.95;
      v = CH05.view(st, 4.6, 2.9);
      CO.draw(board, [[[0, 5.5], [3, 5.5]]], { color: C.muted, width: 1.2, dash: 2 });
      CH05.phanTo(board, C, c, a, function () { return st.th; }, function () { return st; });
      CO.text(board, [-4.3, 7.6], function () { return 'θ = ' + CH05.s(st.th) + '°'; }, C.green, { fontSize: 16, anchorX: 'left' });
      var m = CH05.mohr(board, C, { cy: 0, hh: 2.9, s: function () { return st; }, v: function () { return v; }, tron: function () { return st.tron; }, chinh: function () { return st.tron; } });
      var P = function (t) { var r = VL.rot(st, t); return [m.X(r.x), m.Y(r.xy)]; };
      CO.draw(board, function () { var L = [], n = Math.max(2, Math.ceil((st.hi - st.lo) / 2)), i; for (i = 0; i <= n; i++) L.push(P(st.lo + (st.hi - st.lo) * i / n)); return [L]; }, { color: C.red, width: 3.5 });
      CO.draw(board, function () { var p = VL.chinh(st); return [[[m.X(p.C), 0], P(st.th)]]; }, { color: C.red, width: 1.6, dash: 2 });
      tay = CH05.tayNam(board, C, c, a * Math.SQRT2, function () { return st.th + 45; }, function (g) { var t = CH05.chuan(g - 45); st.chay = false; if (Math.abs(t - st.th) > 90) t += t < st.th ? 180 : -180; dat(CH05.kep(t, -90, 180)); });
      mt = CH05.diem(board, C.red, function () { return P(st.th); }, null, null, { fixed: true });
      CO.text(board, function () { var q = P(st.th), p = VL.chinh(st), dx = q[0] - m.X(p.C), l = Math.hypot(dx, q[1]) || 1; return [q[0] + 0.45 * dx / l, q[1] + 0.45 * q[1] / l]; }, 'M', C.red, { fontSize: 15 });
    }
    if (B) B.build(draw);
    ve();
    ui.loop(function (t) {
      if (!st.chay) { t0 = 0; return; }
      if (!t0) t0 = t;
      var a = Math.min(180, (t - t0) / 40);
      if (a >= 180) st.chay = false;
      dat(a);
    });
    el.__debug = function () { return st; };
  });
})();
