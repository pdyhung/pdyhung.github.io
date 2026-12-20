/* ch12_dot_duc.js — Đúc hẫng từng đốt: mô men tại gốc công xôn tăng dần; xe đúc, bê tông ướt, lệch một đốt */
(function () {
  'use strict';
  GeoWidget.register('ch12_dot_duc', function (ui, el) {
    var st = { k: 6, P: 800, Mx: 2000, wet: true, unb: false }, P = MK.cb.P(), sg = MK.cb.segs(P);
    var g = ui.group('Đúc đốt tiếp');
    var sl = ui.slider({ label: 'Số đốt đã đúc k (mỗi phía)', min: 0, max: 12, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = Math.round(v); draw(); } });
    var row = ui.row();
    ui.button(row, '＋ Đúc đốt tiếp', function () { if (st.k < 12) { st.k++; sl.set(st.k); draw(); } }, 'btn');
    ui.button(row, 'Đặt lại', function () { st.k = 0; sl.set(0); draw(); }, 'btn secondary');
    ui.number({ label: 'Xe đúc P (kN)', value: st.P, min: 0, max: 2000, step: 50, onChange: function (v) { st.P = v; draw(); } }, g);
    ui.number({ label: 'Mô men xe đúc (kN·m)', value: st.Mx, min: 0, max: 6000, step: 100, onChange: function (v) { st.Mx = v; draw(); } }, g);
    ui.checkbox('Tính bê tông ướt của đốt kế tiếp', st.wet, function (v) { st.wet = v; draw(); }, g);
    ui.checkbox('Lệch một đốt (một phía đã đúc thêm 1 đốt)', st.unb, function (v) { st.unb = v; draw(); }, g);
    var out = ui.readout([['Mg', 'M gốc, bản thân (kN·m)'], ['Mx', 'M gốc, xe đúc (kN·m)'], ['Mw', 'M gốc, BT ướt (kN·m)'], ['Mt', 'M gốc tổng (kN·m)'], ['Mu', 'M mất cân bằng (kN·m)'], ['V', 'Lực cắt gốc (kN)'], ['d', 'Võng đầu mút (mm)']]);
    var K = MK.svg(ui, 600, 392, draw);
    function res(k, trav, wet) {
      var o = {}; if (trav) { o.trav = st.P; o.travM = st.Mx; }
      if (wet && k < 12) { var s = sg[k + 1], tipX = k === 0 ? P.K0h : sg[k].b, w = MK.cb.segW(P, s.a, s.b); o.wet = { W: w.W, c: w.c - tipX }; }
      return MK.cb.cant(P, k, o);
    }
    function draw() {
      var C = K.C(); K.clear(); var k = st.k, i;
      var g0 = res(k, false, false), gx = res(k, true, false), gw = res(k, true, st.wet);
      var sx = 8.6, cx = 300, y0 = 70, sy = 20;
      function Xr(v) { return cx + v * sx; } function Xl(v) { return cx - v * sx; }
      var xs = [0], xe = P.K0h; for (i = 1; i <= 12; i++) { xe += P.segL[i - 1]; }
      sg.slice(0, 14).forEach(function (q, idx) {
        if (idx > 12) return; var built = idx === 0 || idx <= k, unbExtra = st.unb && idx === k + 1 && idx <= 12;
        var f = built ? C.concrete : (unbExtra ? C.fillOrange : 'none');
        var pts = []; for (i = 0; i <= 10; i++) { var x = q.a + (q.b - q.a) * i / 10; pts.push([Xr(x), y0 + MK.cb.h(x, P) * sy]); }
        [1, -1].forEach(function (sd) {
          var Xf = sd > 0 ? Xr : Xl, poly = [[Xf(q.a), y0]].concat([[Xf(q.b), y0]]);
          for (i = 10; i >= 0; i--) { var xx = q.a + (q.b - q.a) * i / 10; poly.push([Xf(xx), y0 + MK.cb.h(xx, P) * sy]); }
          if (idx > 0 && !(built || (unbExtra && sd > 0))) K.poly(poly, { fill: 'none', stroke: C.muted, 'stroke-dasharray': '4 3' });
          else K.poly(poly, { fill: (unbExtra ? C.fillOrange : C.concrete), stroke: C.text, 'stroke-width': 1 });
        });
      });
      K.el('rect', { x: cx - 12, y: y0 + 6 * sy, width: 24, height: 30, fill: C.concrete, stroke: C.text });
      var tx = k === 0 ? P.K0h : sg[k].b;
      [1, -1].forEach(function (sd) { var Xf = sd > 0 ? Xr : Xl, X = Xf(tx);
        K.arrow(X, y0 - 40, X, y0 - 6, C.red, 2.5);
      });
      K.text(cx, y0 - 48, 'xe đúc P = ' + MK.f(st.P, 0) + ' kN mỗi đầu', { 'text-anchor': 'middle', fill: C.red, 'font-size': 18 });
      /* biểu đồ cột Mgoc theo k */
      var by = 360, bh = 100, bw = 28, bx = 70, mx = 340000, q;
      K.line(bx - 6, by, bx + 13 * bw + 4, by, { stroke: C.muted });
      for (q = 0; q <= 12; q++) {
        var m = Math.abs(res(q, true, st.wet).Mroot), hh = m / mx * bh;
        K.el('rect', { x: bx + q * bw + 2, y: by - hh, width: bw - 4, height: hh, fill: q === k ? C.orange : C.fillBlue, stroke: q === k ? C.orange : C.blue });
      }
      K.text(bx - 4, by - bh - 8, '|M gốc| (kN·m) theo số đốt k', { fill: C.muted, 'font-size': 18 });
      K.text(bx + k * bw + bw / 2, by + 20, String(k), { 'text-anchor': 'middle', fill: C.orange, 'font-size': 18 });
      var Mu = 0;
      if (st.unb && k < 12) { var a = res(k + 1, true, st.wet), b2 = res(k, true, st.wet); Mu = Math.abs(a.Mroot) - Math.abs(b2.Mroot); } else if (st.unb) Mu = 0;
      out('Mg', MK.f(g0.Mroot, 0)); out('Mx', MK.f(gx.Mroot - g0.Mroot, 0)); out('Mw', MK.f(gw.Mroot - gx.Mroot, 0));
      out('Mt', MK.f(gw.Mroot, 0)); out('Mu', st.unb ? MK.f(Mu, 0) : '0 (đối xứng)'); out('V', MK.f(g0.Vroot, 0)); out('d', MK.f(g0.dTip * 1000, 1));
      st.res = { Mg: g0.Mroot, Mt: gw.Mroot, Mu: Mu, V: g0.Vroot, d: g0.dTip };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
