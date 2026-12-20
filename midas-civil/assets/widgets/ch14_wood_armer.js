/* ch14_wood_armer.js — Từ mô men tấm Mxx, Myy, Mxy đến mô men thiết kế Wood–Armer và cốt thép trên 1 m bề rộng (Bài 4). */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  GeoWidget.register('ch14_wood_armer', function (ui, el) {
    var st = { Mx: 38, My: 12, Mxy: 9, h: 200, cover: 40, dia: 16, fc: 30, fy: 420 };
    var g = ui.group('Nội lực tấm do MIDAS xuất (kN·m/m, sau tổ hợp)');
    [['Mx', 'Mxx (dương: căng thớ dưới)', -200, 200, 1], ['My', 'Myy', -200, 200, 1], ['Mxy', 'Mxy (xoắn)', -100, 100, 1]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var g2 = ui.group('Bản bê tông cốt thép');
    [['h', 'Chiều dày h (mm)', 120, 400, 5], ['cover', 'Lớp bê tông bảo vệ (mm)', 20, 80, 5], ['fc', "f'c (MPa)", 20, 60, 1], ['fy', 'fy (MPa)', 240, 600, 10]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g2);
    });
    ui.select({ label: 'Đường kính thanh', value: '16', options: [['12', 'φ12'], ['14', 'φ14'], ['16', 'φ16'], ['18', 'φ18'], ['20', 'φ20']], onChange: function (v) { st.dia = +v; draw(); } });
    var out = ui.readout([['bx', 'Lớp dưới theo x: M* , As, bước'], ['by', 'Lớp dưới theo y: M* , As, bước'], ['tx', 'Lớp trên theo x: M* , As, bước'], ['ty', 'Lớp trên theo y: M* , As, bước'], ['cmp', 'Bỏ qua xoắn (chỉ Mxx, Myy)']]);
    var K = MK.svg(ui, 600, 360, draw);
    function layer(M) { if (M <= 1e-9) return null; return MK.dk.as(M, { h: st.h / 1000, cover: st.cover / 1000 - 0.0, dia: st.dia, fc: st.fc, fy: st.fy }); }
    function fmt(M, r) { if (!r) return '0 (không cần)'; if (isNaN(r.Asreq)) return MK.f(M, 1) + ' kN·m: tăng h'; return MK.f(M, 1) + ' | ' + MK.f(r.Asreq, 0) + ' mm² | a' + MK.f(r.space, 0); }
    function draw() {
      var C = K.C(); K.clear();
      var wa = MK.dk.wa(st.Mx, st.My, st.Mxy), L = { bx: layer(wa.bx), by: layer(wa.by), tx: layer(wa.tx), ty: layer(wa.ty) };
      /* phần tử và mô men */
      var x0 = 40, y0 = 80, sz = 130;
      K.el('rect', { x: x0, y: y0, width: sz, height: sz, fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2.5 });
      K.text(x0, 30, 'Mô men trên 1 m', { 'font-size': 18, fill: C.text });
      K.arrow(x0 + sz / 2, y0 + sz / 2, x0 + sz / 2 + 70, y0 + sz / 2, C.red, 3); K.text(x0 + sz / 2 + 76, y0 + sz / 2 + 6, 'x', { 'font-size': 22, fill: C.red });
      K.arrow(x0 + sz / 2, y0 + sz / 2, x0 + sz / 2, y0 + sz / 2 - 70, C.green, 3); K.text(x0 + sz / 2 + 4, y0 + sz / 2 - 76, 'y', { 'font-size': 22, fill: C.green });
      K.text(x0, y0 + sz + 30, 'Mxx = ' + MK.f(st.Mx, 1), { 'font-size': 19, fill: C.red });
      K.text(x0, y0 + sz + 56, 'Myy = ' + MK.f(st.My, 1), { 'font-size': 19, fill: C.green });
      K.text(x0, y0 + sz + 82, 'Mxy = ' + MK.f(st.Mxy, 1), { 'font-size': 19, fill: C.orange });
      /* cột As */
      var arr = [['bx', 'Dưới x', C.blue], ['by', 'Dưới y', C.green], ['tx', 'Trên x', C.orange], ['ty', 'Trên y', C.purple]], mxA = 1;
      arr.forEach(function (a) { var r = L[a[0]]; if (r && !isNaN(r.Asreq) && r.Asreq > mxA) mxA = r.Asreq; });
      var bx0 = 250, by0 = 280, bh = 170, bw = 60, gap = 84;
      K.line(bx0 - 10, by0, bx0 + 4 * gap, by0, { stroke: C.muted, 'stroke-width': 1.5 });
      arr.forEach(function (a, k) {
        var r = L[a[0]], v = r && !isNaN(r.Asreq) ? r.Asreq : 0, hh = bh * v / mxA, bx = bx0 + k * gap;
        K.el('rect', { x: bx, y: by0 - hh, width: bw, height: hh, fill: a[2], opacity: 0.85 });
        K.text(bx + bw / 2, by0 + 24, a[1], { 'font-size': 18, 'text-anchor': 'middle', fill: C.text });
        K.text(bx + bw / 2, by0 - hh - 8, r ? (isNaN(r.Asreq) ? '—' : MK.f(v, 0)) : '0', { 'font-size': 18, 'text-anchor': 'middle', fill: C.text });
      });
      K.text(bx0 - 10, 30, 'As cần thiết (mm²/m), Wood–Armer', { 'font-size': 18, fill: C.text });
      K.text(40, 346, 'M* = mô men thiết kế mỗi lớp (kN·m/m)', { 'font-size': 18, fill: C.muted });
      out('bx', fmt(wa.bx, L.bx)); out('by', fmt(wa.by, L.by)); out('tx', fmt(wa.tx, L.tx)); out('ty', fmt(wa.ty, L.ty));
      var m0 = layer(Math.max(st.Mx, 0)); out('cmp', st.Mx > 0 && m0 ? 'As(x) chỉ từ Mxx = ' + MK.f(m0.Asreq, 0) + ' mm²' : '—');
      st.res = { wa: wa, L: L };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
