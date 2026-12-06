/* ch06_doppler.js — Hiệu ứng Doppler: nguồn âm chuyển động sang phải. Đơn vị vẽ: bước sóng λ₀ = v/f của nguồn đứng yên; thời gian tính theo chu kì T₀.
   f' = f (v + v_n)/(v − v_s) cho người nghe phía trước, f' = f (v + v_n)/(v + v_s) cho người nghe phía sau
   (v_n > 0 khi người nghe chạy VỀ PHÍA nguồn, v_s > 0 khi nguồn chạy về phía người nghe phía trước). */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var V = 340, TREF = 10, XS0 = -6, XMAX = 8, NC = 14, SEC = 0.6;
  GeoWidget.register('ch06_doppler', function (ui, el) {
    var D0 = { fr: 440, vs: 85, vn: 0, t: TREF };
    var st = { fr: D0.fr, vs: D0.vs, vn: D0.vn, t: D0.t, playing: false, last: 0 };
    function M() { return st.vs / V; }
    function xs(tt) { return XS0 + M() * (tt - TREF); }
    function fA() { return st.vs >= V ? NaN : st.fr * (V + st.vn) / (V - st.vs); }
    function fB() { return st.fr * (V + st.vn) / (V + st.vs); }
    var s1 = ui.slider({ label: 'Tần số nguồn f', min: 100, max: 1000, step: 10, value: st.fr, decimals: 0, unit: 'Hz', onInput: function (x) { st.fr = x; refresh(); } });
    var s2 = ui.slider({ label: 'Tốc độ nguồn v_s (sang phải)', min: 0, max: 500, step: 5, value: st.vs, decimals: 0, unit: 'm/s', onInput: function (x) { st.vs = x; st.t = TREF; refresh(); } });
    var s3 = ui.slider({ label: 'Tốc độ người nghe v_n (chạy về phía nguồn)', min: -100, max: 100, step: 5, value: st.vn, decimals: 0, unit: 'm/s', onInput: function (x) { st.vn = x; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Phát', function () { st.playing = !st.playing; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.fr = D0.fr; st.vs = D0.vs; st.vn = D0.vn; st.t = D0.t; s1.set(D0.fr); s2.set(D0.vs); s3.set(D0.vn); refresh(); }, 'btn secondary');
    var out = ui.readout([['mach', 'Số Mach M = v_s/v (v = 340 m/s)'], ['lamA', 'Bước sóng phía trước'], ['lamB', 'Bước sóng phía sau'], ['fA', 'Tần số nghe được: phía trước (A)'], ['fB', 'Tần số nghe được: phía sau (B)'], ['shock', 'Sóng xung kích']]);
    var B = GeoWidget.board2d(ui, { bbox: [-17, 10, 17, -10], axis: false, grid: false, ratio: 0.6, aria: 'Mặt sóng của nguồn âm chuyển động', hint: 'Các vòng tròn là mặt sóng phát ra ở các thời điểm trước, tâm là vị trí nguồn lúc phát. Bấm ▶ Phát' });
    function fitBox(cx, cy, hw, hh) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;
      if (hw / hh > A) hh = hw / A; else hw = hh * A;
      B.board.setBoundingBox([cx - hw, cy + hh, cx + hw, cy - hh], true);
    }
    function refresh() {
      var m = M();
      out('mach', f(m, 3));
      out('lamA', st.vs >= V ? '—' : f((V - st.vs) / st.fr, 3) + ' m (λ₀ = ' + f(V / st.fr, 3) + ' m)');
      out('lamB', f((V + st.vs) / st.fr, 3) + ' m');
      out('fA', st.vs >= V ? 'không có (nguồn đến trước âm)' : f(fA(), 1) + ' Hz');
      out('fB', f(fB(), 1) + ' Hz');
      out('shock', st.vs > V ? 'có: nón Mach, sin α = v/v_s → α = ' + f(Math.asin(V / st.vs) * 180 / Math.PI, 1) + '°' : st.vs === V ? 'M = 1: mặt sóng dồn tại nguồn' : 'không (v_s < v)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      for (var j = 0; j < NC; j++) (function (jj) {
        var te = function () { return Math.floor(st.t) - jj; };
        board.create('circle', [[function () { return xs(te()); }, 0], function () { return st.t - te(); }], { strokeColor: C.blue, strokeWidth: 1.8, fillColor: 'none', fixed: true, highlight: false, center: { visible: false } });
      })(j);
      var shift = function () { return 0; };
      board.create('point', [function () { return xs(st.t); }, 0], { size: 6, color: C.red, name: '', fixed: true, highlight: false });
      board.create('text', [function () { return xs(st.t) - 0.8; }, 1.0, 'nguồn →'], { color: C.red, fontSize: 13, fixed: true });
      board.create('point', [11, 0], { size: 6, color: C.green, name: '', fixed: true, highlight: false });
      board.create('text', [10.2, 1.1, 'A (trước)'], { color: C.green, fontSize: 13, fixed: true });
      board.create('point', [-13, 0], { size: 6, color: C.purple, name: '', fixed: true, highlight: false });
      board.create('text', [-14.2, 1.1, 'B (sau)'], { color: C.purple, fontSize: 13, fixed: true });
      board.create('segment', [[11, -1.2], [function () { return 11 - st.vn / 15; }, -1.2]], { strokeColor: C.green, strokeWidth: 3, lastArrow: true, fixed: true, highlight: false, visible: true });
      board.create('segment', [[-13, -1.2], [function () { return -13 + st.vn / 15; }, -1.2]], { strokeColor: C.purple, strokeWidth: 3, lastArrow: true, fixed: true, highlight: false });
      fitBox(0, 0, 17, 10); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t += (now - st.last) / 1000 / SEC; st.last = now;
        if (xs(st.t) > XMAX) st.t = TREF;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { fr: st.fr, vs: st.vs, vn: st.vn, M: M(), fA: fA(), fB: fB() }; };
  });
})();
