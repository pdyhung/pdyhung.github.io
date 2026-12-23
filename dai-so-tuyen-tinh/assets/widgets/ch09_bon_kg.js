/* ch09_bon_kg.js — Bốn không gian con của ma trận 2×2: C(Aᵀ), N(A) bên miền vào; C(A), N(Aᵀ) bên miền ra. */
(function () {
  'use strict';
  var BLUE = '#3b82f6', ORANGE = '#e8590c', GREEN = '#2f9e44', PINK = '#d6336c', PURPLE = '#8b5cf6';
  GeoWidget.register('ch09_bon_kg', function (ui, el) {
    var A0 = [[1, 2], [3, 6]], st = { A: LA.mat(A0), x: [3, 1] };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: A0, onChange: function (M) { st.A = M; show(); } });
    var g = ui.group('Vectơ x'), inp = [0, 1].map(function (k) {
      return ui.number({ label: 'x' + (k + 1), value: st.x[k], min: -9, max: 9, step: 0.5, onChange: function (v) { st.x[k] = v; show(); } }, g);
    });
    var row = ui.row('Ma trận mẫu');
    [['hạng 1', [[1, 2], [3, 6]]], ['hạng 2', [[2, 1], [0, 1]]], ['hạng 0', [[0, 0], [0, 0]]], ['đối xứng', [[1, -1], [-1, 1]]]].forEach(function (m) {
      ui.button(row, m[0], function () { mi.set(m[1]); st.A = LA.mat(m[1]); show(); }, 'chip');
    });
    var out = ui.readout([['r', 'Hạng của A'], ['d', 'dim C(Aᵀ), N(A), C(A), N(Aᵀ)'], ['xr', 'Phần trong không gian dòng'], ['xn', 'Phần trong N(A)'], ['Ax', 'Ax']]);
    var box = document.createElement('div'); ui.stage.appendChild(box);
    ui.stage.style.height = 'auto'; box.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;justify-content:center;padding:10px;width:100%;box-sizing:border-box';
    var P = LA.panel(ui);
    function f(v) { return '(' + v.map(function (t) { return GeoWidget.fmt(t, 2); }).join('; ') + ')'; }
    function plane(title, spaces, vecs) {
      var M = 3;
      vecs.forEach(function (v) { M = Math.max(M, Math.abs(v.v[0]), Math.abs(v.v[1])); });
      M *= 1.2;
      var k = 140 / M, X = function (x) { return 150 + k * x; }, Y = function (y) { return 150 - k * y; };
      function line(x1, y1, x2, y2, c, w, extra) { return '<line x1="' + X(x1) + '" y1="' + Y(y1) + '" x2="' + X(x2) + '" y2="' + Y(y2) + '" stroke="' + c + '" stroke-width="' + w + '" ' + (extra || '') + '/>'; }
      var s = '<svg viewBox="0 0 300 300" role="img" aria-label="' + title + '" style="width:100%;height:auto;display:block;border:1px solid var(--border);border-radius:8px">';
      spaces.forEach(function (sp) { if (sp.basis.length === 2) s += '<rect x="0" y="0" width="300" height="300" fill="' + sp.color + '" opacity="0.14"/>'; });
      s += line(-M, 0, M, 0, 'var(--muted)', 1) + line(0, -M, 0, M, 'var(--muted)', 1);
      spaces.forEach(function (sp) {
        if (sp.basis.length === 1) {
          var u = LA.unit(sp.basis[0]);
          s += line(-u[0] * 2 * M, -u[1] * 2 * M, u[0] * 2 * M, u[1] * 2 * M, sp.color, 3);
        } else if (!sp.basis.length) s += '<circle cx="150" cy="150" r="' + (sp.big ? 8 : 5) + '" fill="' + sp.color + '"/>';
      });
      vecs.forEach(function (v) {
        var x = v.v[0], y = v.v[1], n = Math.hypot(x, y);
        if (n < 1e-9) return;
        var px = X(x), py = Y(y), ux = x / n, uy = -y / n;
        s += line(0, 0, x, y, v.color, v.w || 2.5, v.dash ? 'stroke-dasharray="5 4"' : '');
        s += '<polygon points="' + px + ',' + py + ' ' + (px - 10 * ux - 5 * uy) + ',' + (py - 10 * uy + 5 * ux) + ' ' + (px - 10 * ux + 5 * uy) + ',' + (py - 10 * uy - 5 * ux) + '" fill="' + v.color + '"/>';
        s += '<text x="' + Math.max(12, Math.min(280, px + 2 * ux + 15 * uy)) + '" y="' + Math.max(16, Math.min(290, py + 2 * uy - 15 * ux + 5)) + '" fill="' + v.color + '" font-size="14" font-weight="700" text-anchor="middle">' + v.name + '</text>';
      });
      return '<div style="flex:1 1 210px;max-width:360px;min-width:0"><p style="margin:0 0 4px;text-align:center;font-weight:600">' + title + '</p>' + s + '</svg></div>';
    }
    function show() {
      inp.forEach(function (e, k) { if (document.activeElement !== e) e.value = st.x[k]; });
      var A = st.A, x = LA.mat([st.x])[0], row = LA.colBasis(LA.T(A)), nul = LA.nullBasis(A), col = LA.colBasis(A), left = LA.leftNullBasis(A);
      var xn = [LA.fr(0), LA.fr(0)];
      if (nul.length === 2) xn = x;
      else if (nul.length === 1) xn = LA.vscale(LA.div(LA.dot(x, nul[0]), LA.dot(nul[0], nul[0])), nul[0]);
      var xr = LA.vsub(x, xn), Ax = LA.mv(A, x);
      box.innerHTML =
        plane('Miền vào: x thuộc ℝ²', [{ basis: row, color: BLUE }, { basis: nul, color: ORANGE }],
          [{ v: LA.num(x), color: PURPLE, name: 'x', w: 3 }, { v: LA.num(xr), color: BLUE, name: 'xᵣ', dash: true }, { v: LA.num(xn), color: ORANGE, name: 'xₙ', dash: true }]) +
        plane('Miền ra: Ax thuộc ℝ²', [{ basis: col, color: GREEN }, { basis: left, color: PINK }], [{ v: LA.num(Ax), color: PURPLE, name: 'Ax', w: 3 }]);
      function sp(b) { return b.length === 0 ? '\\{\\vec 0\\}' : b.length === 2 ? '\\mathbb{R}^2' : '\\operatorname{span}' + '\\left(' + LA.texV(b[0]) + '\\right)'; }
      P('<p><b style="color:' + BLUE + '">$C(A^T) = ' + sp(row) + '$</b> &nbsp; <b style="color:' + ORANGE + '">$N(A) = ' + sp(nul) + '$</b></p>' +
        '<p><b style="color:' + GREEN + '">$C(A) = ' + sp(col) + '$</b> &nbsp; <b style="color:' + PINK + '">$N(A^T) = ' + sp(left) + '$</b></p>');
      var r = col.length;
      out('r', String(r)); out('d', [row.length, nul.length, col.length, left.length].join(', '));
      out('xr', f(LA.num(xr))); out('xn', f(LA.num(xn))); out('Ax', f(LA.num(Ax)));
    }
    show();
    el.__debug = function () { return st; };
  });
})();
