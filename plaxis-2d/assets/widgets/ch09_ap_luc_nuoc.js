/* ch09_ap_luc_nuoc.js — Áp lực nước hai bên tường khi hạ nước trong hố: thủy tĩnh so với tuyến tính quanh chân tường (cùng công thức với PK.wall khi seep = true) */
(function () {
  'use strict';
  GeoWidget.register('ch09_ap_luc_nuoc', function (ui, el) {
    var st = { L: 30, g: 3, H: 13, f: 13, seep: true }, W = PK.GW;
    var g1 = ui.group('Tường và mực nước');
    [['L', 'Chiều dài tường L (m)', 6, 60, 1], ['g', 'Mực nước ngoài, độ sâu (m)', 0, 20, 0.5], ['H', 'Độ sâu đào H (m)', 1, 40, 0.5], ['f', 'Mực nước trong hố, độ sâu (m)', 0, 55, 0.5]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g1); });
    ui.checkbox('Có dòng thấm quanh chân tường (áp lực tuyến tính)', st.seep, function (c) { st.seep = c; draw(); }, g1);
    var out = ui.readout([['ck', 'Kiểm tra dữ liệu'], ['hb', 'Cột nước ngoài hb / trong hf'], ['ut', 'u tại chân tường'], ['Fb', 'Lực nước phía đất (0…L)'], ['Ff', 'Lực nước phía hố (H…L)'], ['Fn', 'Hợp lực nước lên tường'], ['Fh', 'Hợp lực nếu thủy tĩnh'], ['dd', 'Giảm so với thủy tĩnh']]);
    var K = MK.svg(ui, 600, 440, draw);
    function draw() {
      var C = K.C(); K.clear(); var L = st.L, msg = ''; if (st.H >= L - 1) msg = 'Độ sâu đào phải nhỏ hơn L ít nhất 1 m'; else if (st.g >= L - 1) msg = 'Mực nước ngoài phải cao hơn chân tường ít nhất 1 m'; else if (st.f >= L - 1) msg = 'Mực nước trong hố phải cao hơn chân tường ít nhất 1 m';
      if (msg) { K.text(300, 200, msg, { 'text-anchor': 'middle', 'font-size': 20, fill: C.red }); out('ck', msg); ['hb', 'ut', 'Fb', 'Ff', 'Fn', 'Fh', 'dd'].forEach(function (k) { out(k, '—'); }); return; }
      var hb = L - st.g, hf = L - st.f, ut = 2 * W * hb * hf / (hb + hf), y0 = 50, s = 330 / L, xm = 300, px = 230 / (W * hb), i, n = 600;
      function ub(z) { return st.seep ? (z > st.g ? ut * (z - st.g) / hb : 0) : Math.max(0, z - st.g) * W; }
      function uf(z) { return z < st.H ? 0 : (st.seep ? (z > st.f ? ut * (z - st.f) / hf : 0) : Math.max(0, z - st.f) * W); }
      function ubh(z) { return Math.max(0, z - st.g) * W; } function ufh(z) { return z < st.H ? 0 : Math.max(0, z - st.f) * W; }
      var Fb = 0, Ff = 0, Fh = 0, dz = L / n; for (i = 0; i < n; i++) { var z = (i + 0.5) * dz; Fb += ub(z) * dz; Ff += uf(z) * dz; Fh += (ubh(z) - ufh(z)) * dz; }
      var Lc = [], Rc = [], Lh = [], Rh = []; for (i = 0; i <= 120; i++) { var zz = L * i / 120, yy = y0 + zz * s; Lc.push([xm - 8 - ub(zz) * px, yy]); Rc.push([xm + 8 + uf(zz) * px, yy]); Lh.push([xm - 8 - ubh(zz) * px, yy]); Rh.push([xm + 8 + ufh(zz) * px, yy]); }
      K.poly([[xm - 8, y0]].concat(Lc, [[xm - 8, y0 + L * s]]), { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2.5 });
      K.poly([[xm + 8, y0 + st.H * s]].concat(Rc.filter(function (p) { return p[1] >= y0 + st.H * s - 1e-6; }), [[xm + 8, y0 + L * s]]), { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2.5 });
      if (st.seep) { K.poly(Lh, { open: true, fill: 'none', stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '6 5' }); K.poly(Rh.filter(function (p) { return p[1] >= y0 + st.H * s - 1e-6; }), { open: true, fill: 'none', stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '6 5' }); }
      K.line(xm, y0, xm, y0 + L * s, { stroke: C.text, 'stroke-width': 10 });
      K.line(xm + 12, y0 + st.H * s, 590, y0 + st.H * s, { stroke: C.orange, 'stroke-width': 2, 'stroke-dasharray': '5 4' }); K.text(590, y0 + st.H * s - 8, 'đáy hố −' + MK.f(st.H, 1) + ' m', { 'text-anchor': 'end', 'font-size': 16, fill: C.orange });
      K.line(10, y0 + st.g * s, xm - 14, y0 + st.g * s, { stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '8 5' }); K.text(10, y0 + st.g * s - 8, 'mực nước ngoài', { 'font-size': 16, fill: C.blue });
      K.text(xm - 120, 28, 'phía đất', { 'text-anchor': 'middle', 'font-size': 18 }); K.text(xm + 120, 28, 'phía hố', { 'text-anchor': 'middle', 'font-size': 18 });
      K.text(xm, y0 + L * s + 24, 'u tại chân tường = ' + MK.f(st.seep ? ut : W * hb, 1) + ' (ngoài), ' + MK.f(st.seep ? ut : W * hf, 1) + ' (trong) kN/m²', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      if (st.seep) K.text(xm, y0 + L * s + 48, 'nét đứt: thủy tĩnh để so sánh', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      var Fn = Fb - Ff; out('ck', 'Đạt'); out('hb', MK.f(hb, 1) + ' m / ' + MK.f(hf, 1) + ' m'); out('ut', st.seep ? MK.f(ut, 1) + ' kN/m²' : 'ngoài ' + MK.f(W * hb, 1) + ', trong ' + MK.f(W * hf, 1)); out('Fb', MK.f(Fb, 0) + ' kN/m'); out('Ff', MK.f(Ff, 0) + ' kN/m'); out('Fn', MK.f(Fn, 0) + ' kN/m'); out('Fh', MK.f(Fh, 0) + ' kN/m'); out('dd', MK.f(Fh > 0 ? (1 - Fn / Fh) * 100 : 0, 0) + ' %');
    }
    draw(); el.__debug = function () { return st; };
  });
})();
