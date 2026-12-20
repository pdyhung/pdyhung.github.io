(function () {
  'use strict';
  /* Phương pháp mặt cắt cho dầm đơn giản: cắt tại x, tách hai phần, vẽ N, V, M trên hai mặt cắt (cặp lực trực đối).
     Dầm AB nhịp L, gối cố định A, gối di động B; tải đều w toàn nhịp, lực P có thành phần đứng Py (xuống) và ngang Px (sang phải) tại x = a. */
  GeoWidget.register('ch04_mat_cat', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L = cfg.L || 8;
    var D = { w: cfg.w != null ? cfg.w : 5, Py: cfg.Py != null ? cfg.Py : 20, Px: cfg.Px != null ? cfg.Px : 15, a: cfg.a != null ? cfg.a : 5, x: cfg.x != null ? cfg.x : 3 };
    var st = JSON.parse(JSON.stringify(D));
    var sx = ui.slider({ label: 'Vị trí mặt cắt x', min: 0.1, max: L - 0.1, step: 0.05, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; redraw(); } });
    var sw = ui.slider({ label: 'Tải đều w', min: 0, max: 20, step: 0.5, value: st.w, decimals: 1, unit: 'kN/m', onInput: function (v) { st.w = v; redraw(); } });
    var sPy = ui.slider({ label: 'Lực P: thành phần đứng (hướng xuống)', min: 0, max: 60, step: 1, value: st.Py, unit: 'kN', onInput: function (v) { st.Py = v; redraw(); } });
    var sPx = ui.slider({ label: 'Lực P: thành phần ngang (sang phải)', min: -40, max: 40, step: 1, value: st.Px, unit: 'kN', onInput: function (v) { st.Px = v; redraw(); } });
    var sa = ui.slider({ label: 'Vị trí lực P: a', min: 0.5, max: L - 0.5, step: 0.5, value: st.a, decimals: 1, unit: 'm', onInput: function (v) { st.a = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sx.set(st.x); sw.set(st.w); sPy.set(st.Py); sPx.set(st.Px); sa.set(st.a); redraw(); }, 'btn secondary');
    var out = ui.readout([['R', 'Phản lực A<sub>x</sub> ; A<sub>y</sub> ; B<sub>y</sub>'], ['N', 'Lực dọc N (kéo dương)'], ['V', 'Lực cắt V'], ['M', 'Mômen M (căng thớ dưới dương)']]);
    var r = {};
    function solve() {
      var w = st.w, x = st.x, a = st.a, past = a < x;
      r.By = (w * L * L / 2 + st.Py * a) / L; r.Ay = w * L + st.Py - r.By; r.Ax = -st.Px;
      r.N = st.Px - (past ? st.Px : 0);
      r.V = r.Ay - w * x - (past ? st.Py : 0);
      r.M = r.Ay * x - w * x * x / 2 - (past ? st.Py * (x - a) : 0);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-1.4, 3, L + 3.8, -7], axis: false, grid: false, ratio: 0.82, maxH: 560,
      hint: 'Trên: cả dầm · Dưới: hai phần sau khi cắt; nội lực trên hai mặt cắt bằng nhau, ngược chiều · Mũi tên vẽ theo chiều thật', aria: 'Phương pháp mặt cắt cho dầm đơn giản' });
    function f1(v) { return GeoWidget.fmt(Math.abs(v), Math.abs(v) >= 100 ? 0 : 1); }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), s = 0.28, gap = 2.6, yF = -4.2, x = st.x;
      function wload(x1, x2, y0, dx) {
        if (st.w <= 0 || x2 - x1 < 0.05) return;
        var n = Math.max(1, Math.round((x2 - x1) / 0.5));
        for (var i = 0; i <= n; i++) { var xi = x1 + (x2 - x1) * i / n; board.create('arrow', [[xi + dx, y0 + 0.75], [xi + dx, y0 + 0.08]], { fixed: true, highlight: false, strokeColor: C.red, strokeWidth: 1.2, lastArrow: { type: 2, size: 3 } }); }
        Mh.line([x1 + dx, y0 + 0.75], [x2 + dx, y0 + 0.75], { color: C.red, width: 1.2 });
      }
      function pload(y0, dx) {
        var p = [st.a + dx, y0], k = 1.6 / Math.max(30, Math.hypot(st.Px, st.Py));
        if (Math.hypot(st.Px, st.Py) < 1e-9) return;
        Mh.force([p[0] - st.Px * k, p[1] + st.Py * k + 0.1], [p[0], p[1] + 0.1], 'P', { labelAt: [p[0] - st.Px * k + 0.35, p[1] + st.Py * k + 0.35], fontSize: 13 });
      }
      function reac(p, Ay, Ax) {
        if (Math.abs(Ay) > 1e-9) { var up = Ay > 0; Mh.force([p[0], p[1] - 0.45 - (up ? 1.0 : 0)], [p[0], p[1] - 0.45 - (up ? 0 : 1.0)], f1(Ay), { color: C.green, width: 2.5, labelAt: [p[0] + 0.45, p[1] - 1.2], fontSize: 12 }); }
        if (Ax && Math.abs(Ax) > 1e-9) { var rt = Ax > 0; Mh.force([p[0] - 0.4 - (rt ? 1.0 : 0), p[1] - 0.18], [p[0] - 0.4 - (rt ? 0 : 1.0), p[1] - 0.18], f1(Ax), { color: C.green, width: 2.5, labelAt: [p[0] - 0.9, p[1] + 0.25], fontSize: 12 }); }
      }
      // cả dầm
      Mh.line([0, 0], [L, 0], { color: C.text, width: 5 });
      Mh.pin([0, 0], s); Mh.roller([L, 0], s);
      wload(0, L, 0, 0); pload(0, 0);
      Mh.line([x, 1.3], [x, -0.9], { color: C.purple, width: 1.5, dash: 2 });
      Mh.text([x + 0.2, 1.45], 'x = ' + GeoWidget.fmt(x, 2), { color: C.purple, size: 12, ax: 'left' });
      Mh.text([-0.45, 0.45], 'A', { size: 14 }); Mh.text([L + 0.45, 0.45], 'B', { size: 14 });
      // hai phần tách rời
      Mh.line([0, yF], [x, yF], { color: C.text, width: 5 });
      Mh.line([x + gap, yF], [L + gap, yF], { color: C.text, width: 5 });
      wload(0, x, yF, 0); wload(x, L, yF, gap);
      if (st.a < x) pload(yF, 0); else pload(yF, gap);
      reac([0, yF], r.Ay, r.Ax); reac([L + gap, yF], r.By, 0);
      Mh.pin([0, yF], s * 0.8);
      // nội lực trên mặt cắt: phần trái (mặt phải) và phần phải (mặt trái)
      var col = { N: C.purple, V: C.orange, M: C.blue };
      function internal(px, side) {          // side = +1: mặt cắt của phần trái (pháp tuyến hướng +x); −1: mặt cắt của phần phải
        var V = -r.V * side;  // thành phần đứng của lực cắt tác dụng lên mặt cắt
        if (Math.abs(r.N) > 1e-9) {
          var o0 = [px + side * 0.1, yF + 0.25], o1 = [px + side * 0.9, yF + 0.25];
          if (r.N > 0) Mh.force(o0, o1, '', { color: col.N, width: 2.5 }); else Mh.force(o1, o0, '', { color: col.N, width: 2.5 });
          Mh.text([px - side * 0.15, yF - 0.42], 'N = ' + f1(r.N), { color: col.N, size: 12, ax: side > 0 ? 'right' : 'left' });
        }
        if (Math.abs(r.V) > 1e-9) Mh.force([px + side * 0.06, yF - 0.05 - Math.sign(V) * 1.0], [px + side * 0.06, yF - 0.05], 'V = ' + f1(r.V), { color: col.V, width: 2.5, labelAt: [px + side * 0.2, yF - 0.05 - Math.sign(V) * 1.1], fontSize: 12, anchorX: side > 0 ? 'left' : 'right' });
        if (Math.abs(r.M) > 1e-9) {
          var xs = [], ys = [], R = 0.45;
          for (var i = 0; i <= 24; i++) { var t = -Math.PI / 2 + side * Math.PI * i / 24; xs.push(px + R * Math.cos(t)); ys.push(yF + R * Math.sin(t)); }
          if (r.M < 0) { xs.reverse(); ys.reverse(); }
          board.create('curve', [xs, ys], { strokeColor: col.M, strokeWidth: 2.5, fixed: true, highlight: false });
          board.create('arrow', [[xs[20], ys[20]], [xs[24], ys[24]]], { fixed: true, highlight: false, strokeColor: col.M, strokeWidth: 2.5, lastArrow: { type: 2, size: 7 } });
          Mh.text([px - side * 0.15, yF - 0.95], 'M = ' + f1(r.M), { color: col.M, size: 12, ax: side > 0 ? 'right' : 'left' });
        }
      }
      internal(x, 1); internal(x + gap, -1);
      Mh.text([x / 2, yF - 2.1], 'phần trái', { color: C.muted, size: 12 });
      Mh.text([x + gap + (L - x) / 2, yF - 2.1], 'phần phải', { color: C.muted, size: 12 });
    }
    function redraw() {
      solve();
      var f = function (v) { return GeoWidget.fmt(v, 2); };
      out('R', f(r.Ax) + ' ; ' + f(r.Ay) + ' ; ' + f(r.By) + ' kN');
      out('N', f(r.N) + ' kN'); out('V', f(r.V) + ' kN'); out('M', f(r.M) + ' kN·m');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: r }; };
  });
})();
