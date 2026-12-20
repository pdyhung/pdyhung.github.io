/* ch12_mat_cat.js — Mặt cắt hộp thay đổi: chiều cao từng đốt theo parabol, đặc trưng và trọng lượng đốt */
(function () {
  'use strict';
  GeoWidget.register('ch12_mat_cat', function (ui, el) {
    var st = { L: 110, hp: 6, hm: 3, n: 2, k: 1 };
    function geo() {
      var Lc = st.L / 2, rest = (Lc - 11) / 11, sl = [3], i; for (i = 0; i < 11; i++) sl.push(rest);
      return MK.cb.P({ Lc: Lc, hp: st.hp, hm: st.hm, n: st.n, segL: sl });
    }
    var g = ui.group('Số liệu sơ đồ');
    ui.number({ label: 'Nhịp giữa L (m)', value: st.L, min: 80, max: 150, step: 1, onChange: function (v) { st.L = v; draw(); } }, g);
    ui.number({ label: 'Cao đỉnh trụ h₀ (m)', value: st.hp, min: 3, max: 10, step: 0.1, onChange: function (v) { st.hp = v; draw(); } }, g);
    ui.number({ label: 'Cao giữa nhịp h₁ (m)', value: st.hm, min: 1.5, max: 6, step: 0.1, onChange: function (v) { st.hm = v; draw(); } }, g);
    ui.number({ label: 'Bậc parabol n', value: st.n, min: 1, max: 3, step: 0.1, onChange: function (v) { st.n = v; draw(); } }, g);
    ui.slider({ label: 'Đốt xem K', min: 1, max: 12, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = Math.round(v); draw(); } });
    var out = ui.readout([['h0', 'Cao đầu đốt gần trụ'], ['h1', 'Cao đầu đốt xa trụ'], ['A', 'Diện tích A giữa đốt'], ['I', 'Mô men quán tính I'], ['q', 'Tải bản thân γ·A'], ['W', 'Trọng lượng đốt W'], ['r0', 'L/h tại trụ'], ['r1', 'L/h giữa nhịp']]);
    var K = MK.svg(ui, 600, 400, draw);
    function draw() {
      var C = K.C(), P = geo(), sg = MK.cb.segs(P), s = sg[st.k], i, x;
      K.clear();
      var sx = 520 / P.Lc, sy = 22, x0 = 50, y0 = 40;
      function X(v) { return x0 + v * sx; }
      /* trụ */
      K.el('rect', { x: X(0) - 14, y: y0 + st.hp * sy, width: 28, height: 40, fill: C.concrete, stroke: C.border });
      /* hình dầm */
      var top = [[X(0), y0], [X(P.Lc), y0]], bot = [];
      for (i = 0; i <= 60; i++) { x = P.Lc * i / 60; bot.push([X(x), y0 + MK.cb.h(x, P) * sy]); }
      K.poly(top.concat(bot.slice().reverse()), { fill: C.concrete, stroke: C.text, 'stroke-width': 1.5 });
      /* đốt đang chọn */
      var sel = [[X(s.a), y0], [X(s.b), y0]]; for (i = 20; i >= 0; i--) { x = s.a + (s.b - s.a) * i / 20; sel.push([X(x), y0 + MK.cb.h(x, P) * sy]); }
      K.poly(sel, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2 });
      sg.forEach(function (q) { if (q.a > 0) K.line(X(q.a), y0, X(q.a), y0 + MK.cb.h(q.a, P) * sy, { stroke: C.muted, 'stroke-width': 1 }); });
      K.text(X(s.mid), y0 - 10, 'K' + st.k, { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 });
      K.text(X(0) + 6, y0 + st.hp * sy + 24, 'h₀ = ' + MK.f(st.hp, 2), { fill: C.red, 'font-size': 18 });
      K.text(X(P.Lc), y0 + st.hm * sy + 24, 'h₁ = ' + MK.f(st.hm, 2), { 'text-anchor': 'end', fill: C.green, 'font-size': 18 });
      K.text(X(P.Lc) , y0 - 12, 'giữa nhịp', { 'text-anchor': 'end', fill: C.muted, 'font-size': 18 });
      /* mặt cắt ngang tại giữa đốt */
      var sc = MK.cb.sec(s.mid, P), u = 17, cx = 50, cy = 270, B = P.B * u;
      var h = sc.h * u, tt = P.tt * u, tb = sc.tb * u, tw = sc.tw * u, bb = P.bb * u, xm = cx + B / 2;
      K.el('rect', { x: cx, y: cy, width: B, height: tt, fill: C.concrete, stroke: C.text });
      K.el('rect', { x: xm - bb / 2, y: cy + h - tb, width: bb, height: tb, fill: C.concrete, stroke: C.text });
      K.poly([[xm - bb / 2, cy + tt], [xm - bb / 2 + tw, cy + tt], [xm - bb / 2 + tw, cy + h - tb], [xm - bb / 2, cy + h - tb]], { fill: C.concrete, stroke: C.text });
      K.poly([[xm + bb / 2, cy + tt], [xm + bb / 2 - tw, cy + tt], [xm + bb / 2 - tw, cy + h - tb], [xm + bb / 2, cy + h - tb]], { fill: C.concrete, stroke: C.text });
      K.dim(cx, cx + B, cy + h + 26, 'B = ' + MK.f(P.B, 1) + ' m', C.muted);
      K.text(cx + B + 14, cy + h / 2, 'h = ' + MK.f(sc.h, 2) + ' m', { fill: C.blue, 'font-size': 20 });
      K.text(cx + B + 14, cy + h / 2 + 26, 'cánh dưới ' + MK.f(sc.tb, 2) + ' m', { fill: C.muted, 'font-size': 18 });
      K.text(cx + B + 14, cy + h / 2 + 50, 'sườn ' + MK.f(sc.tw, 2) + ' m', { fill: C.muted, 'font-size': 18 });
      K.text(cx, cy - 12, 'Mặt cắt giữa đốt K' + st.k, { fill: C.text, 'font-size': 18 });
      var w = MK.cb.segW(P, s.a, s.b);
      out('h0', MK.f(MK.cb.h(s.a, P), 2) + ' m'); out('h1', MK.f(MK.cb.h(s.b, P), 2) + ' m');
      out('A', MK.f(sc.A, 2) + ' m²'); out('I', MK.f(sc.I, 2) + ' m⁴'); out('q', MK.f(P.gam * sc.A, 1) + ' kN/m');
      out('W', MK.f(w.W, 0) + ' kN'); out('r0', '1/' + MK.f(st.L / st.hp, 1)); out('r1', '1/' + MK.f(st.L / st.hm, 1));
      st.sec = sc; st.W = w.W;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
