/* ch08_cat_ngang.js — Mặt cắt ngang cầu: khổ cầu, số dầm, phần hẫng, làn xe */
(function () {
  'use strict';
  GeoWidget.register('ch08_cat_ngang', function (ui, el) {
    var st = { B: 11.5, n: 5, S: 2.3, w: 7, wl: 1.5, wc: 0.5, t: 0.2, gs: 24 };
    var g = ui.group('Mặt cắt ngang');
    [['B', 'Bề rộng bản B (m)', 6, 20, 0.1], ['n', 'Số dầm chủ', 2, 9, 1], ['S', 'Khoảng cách dầm S (m)', 1, 4, 0.05], ['w', 'Bề rộng phần xe chạy w (m)', 3, 14, 0.1], ['wl', 'Bề rộng lề bộ hành (m)', 0, 3, 0.1], ['wc', 'Bề rộng lan can (m)', 0, 1, 0.05], ['t', 'Dày bản t (m)', 0.15, 0.4, 0.01], ['gs', 'γ bê tông bản (kN/m³)', 20, 30, 0.5]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(2, Math.round(v)) : v; draw(); } }, g);
    });
    var out = ui.readout([['ov', 'Phần hẫng mỗi bên'], ['edge', 'Mép bản đến lan can'], ['ln', 'Số làn thiết kế = [w/3,5]'], ['l1', 'Tim làn 1 (so với tim cầu)'], ['qb', 'Tải bản mặt cầu / dầm'], ['chk', 'Kiểm tra bề rộng']]);
    var K = MK.svg(ui, 600, 330, draw);
    function draw() {
      var C = K.C(); K.clear();
      var d = st, sc = 560 / d.B, x0 = 20, y0 = 120, ov = (d.B - (d.n - 1) * d.S) / 2, edge = (d.B - d.w - 2 * (d.wl + d.wc)) / 2, ln = Math.floor(d.w / 3.5 + 1e-9), i;
      var X = function (x) { return x0 + (x + d.B / 2) * sc; };
      var th = Math.max(8, d.t * sc);
      K.poly([[X(-d.B / 2), y0], [X(d.B / 2), y0], [X(d.B / 2), y0 + th], [X(-d.B / 2), y0 + th]], { fill: C.concrete, stroke: C.text, 'stroke-width': 2 });
      for (i = 0; i < d.n; i++) { var xb = (i - (d.n - 1) / 2) * d.S; K.poly([[X(xb) - 9, y0 + th], [X(xb) + 9, y0 + th], [X(xb) + 7, y0 + th + 80], [X(xb) - 7, y0 + th + 80]], { fill: C.steel, stroke: C.text, 'stroke-width': 1.5 }); K.text(X(xb), y0 + th + 108, String(i + 1), { 'text-anchor': 'middle', fill: C.blue, 'font-size': 20 }); }
      var xl = -d.w / 2 - d.wl - d.wc;
      K.poly([[X(xl), y0], [X(xl + d.wc), y0], [X(xl + d.wc), y0 - 24], [X(xl), y0 - 24]], { fill: C.muted, stroke: 'none' });
      K.poly([[X(xl + d.wc), y0], [X(xl + d.wc + d.wl), y0], [X(xl + d.wc + d.wl), y0 - 10], [X(xl + d.wc), y0 - 10]], { fill: C.green, stroke: 'none' });
      K.poly([[X(d.w / 2 + d.wl + d.wc), y0], [X(d.w / 2 + d.wl), y0], [X(d.w / 2 + d.wl), y0 - 10], [X(d.w / 2 + d.wl + d.wc), y0 - 10]], { fill: C.green, stroke: 'none' });
      K.poly([[X(d.w / 2 + d.wl + d.wc), y0], [X(d.w / 2 + d.wl + d.wc), y0 - 24], [X(d.w / 2 + d.wl + d.wc - d.wc), y0 - 24], [X(d.w / 2 + d.wl + d.wc - d.wc), y0]], { fill: C.muted, stroke: 'none' });
      K.line(X(-d.w / 2), y0 - 4, X(d.w / 2), y0 - 4, { stroke: C.text, 'stroke-width': 3 });
      var ctr = [];
      for (i = 0; i < ln; i++) { var xc = -d.w / 2 + 1.75 + 3.5 * i; ctr.push(xc); K.poly([[X(xc - 1.75) + 2, y0 - 8], [X(xc + 1.75) - 2, y0 - 8], [X(xc + 1.75) - 2, y0 - 58], [X(xc - 1.75) + 2, y0 - 58]], { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 2 }); K.text(X(xc), y0 - 28, 'Làn ' + (i + 1), { 'text-anchor': 'middle', fill: C.orange, 'font-size': 18 }); }
      K.dim(X(-d.B / 2), X(d.B / 2), 300, 'B = ' + MK.f(d.B, 2) + ' m', C.muted);
      K.dim(X(-d.B / 2), X(-d.B / 2 + ov), 262, MK.f(ov, 2), C.muted);
      K.dim(X(-(d.n - 1) * d.S / 2), X((d.n - 1) * d.S / 2), 262, '(n−1)S = ' + MK.f((d.n - 1) * d.S, 2), C.muted);
      out('ov', MK.f(ov, 3) + ' m'); out('edge', MK.f(edge, 3) + ' m'); out('ln', ln + ' làn');
      out('l1', ln ? MK.f(ctr[0], 2) + ' m' : '—'); out('qb', MK.f(d.t * d.S * d.gs, 3) + ' kN/m');
      out('chk', (edge < -1e-9 || ov < -1e-9) ? 'Không hợp lý (âm)' : 'Hợp lý');
      st.ov = ov; st.ln = ln; st.edge = edge;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
