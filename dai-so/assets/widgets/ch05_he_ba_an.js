(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function term(c, v, first) { if (Math.abs(c) < 1e-12) return ''; var s = c < 0 ? '−' : (first ? '' : '+'); var a = Math.abs(c); return (first ? s : ' ' + s + ' ') + (Math.abs(a - 1) < 1e-12 ? '' : f(a)) + v; }
  function eq(a, b, c) { var s = term(a, 'x', true) + term(b, 'y', !a); if (!s) s = '0'; return s + ' = ' + f(c); }

  var PRE = {
    p1: ['x + y + z = 6 ; 2x − y + z = 3 ; x + 2y − z = 2', [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]]],
    p2: ['x + y + z = 6 ; x − y + z = 2 ; 2x + 2z = 9 (vô nghiệm)', [[1, 1, 1, 6], [1, -1, 1, 2], [2, 0, 2, 9]]],
    p3: ['x + y + z = 6 ; x − y + z = 2 ; 2x + 2z = 8 (vô số nghiệm)', [[1, 1, 1, 6], [1, -1, 1, 2], [2, 0, 2, 8]]],
    p4: ['a + b + c = 100 ; 80a + 40b + 50c = 5950 ; a − b − c = −20', [[1, 1, 1, 100], [80, 40, 50, 5950], [1, -1, -1, -20]]]
  };
  function eq3(r) { var s = ''; ['x', 'y', 'z'].forEach(function (v, i) { var c = r[i]; if (Math.abs(c) < 1e-9) return; var neg = c < 0, a = Math.abs(c); s += (s ? (neg ? ' − ' : ' + ') : (neg ? '−' : '')) + (Math.abs(a - 1) < 1e-9 ? '' : f(a)) + v; }); return (s || '0') + ' = ' + f(r[3]); }
  function gauss(M) {
    var m = M.map(function (r) { return r.slice(); }), piv = [], row = 0, steps = [];
    for (var c = 0; c < 3 && row < 3; c++) {
      var best = row; for (var i = row + 1; i < 3; i++) if (Math.abs(m[i][c]) > Math.abs(m[best][c])) best = i;
      if (Math.abs(m[best][c]) < 1e-9) continue;
      var t = m[row]; m[row] = m[best]; m[best] = t;
      for (var j = 0; j < 3; j++) if (j !== row) { var k = m[j][c] / m[row][c]; for (var q = 0; q < 4; q++) m[j][q] -= k * m[row][q]; }
      piv.push(c); row++;
      steps.push(m.map(function (r) { return r.slice(); }));
    }
    var bad = m.some(function (r) { return Math.abs(r[0]) < 1e-9 && Math.abs(r[1]) < 1e-9 && Math.abs(r[2]) < 1e-9 && Math.abs(r[3]) > 1e-9; });
    var kind = bad ? 'none' : (piv.length === 3 ? 'one' : 'inf'), sol = null;
    if (kind === 'one') sol = [0, 1, 2].map(function (c) { for (var i = 0; i < 3; i++) if (Math.abs(m[i][c]) > 1e-9) return m[i][3] / m[i][c]; });
    return { kind: kind, sol: sol, steps: steps, rank: piv.length };
  }
  GeoWidget.register('ch05_he_ba_an', function (ui, el) {
    var st = { M: PRE.p1[1].map(function (r) { return r.slice(); }) };
    var inputs = [];
    ui.select({ label: 'Hệ mẫu', value: 'p1', options: Object.keys(PRE).map(function (k) { return [k, PRE[k][0]]; }), onChange: function (v) { st.M = PRE[v][1].map(function (r) { return r.slice(); }); inputs.forEach(function (rw, i) { rw.forEach(function (n, j) { n.value = st.M[i][j]; }); }); refresh(); } });
    for (var i = 0; i < 3; i++) (function (i) {
      var g = ui.group('Phương trình ' + (i + 1) + ': ax + by + cz = d'); inputs[i] = [];
      ['a', 'b', 'c', 'd'].forEach(function (nm, j) { inputs[i][j] = ui.number({ label: nm, value: st.M[i][j], min: -9999, max: 9999, step: 'any', onChange: function (v) { st.M[i][j] = v; refresh(); } }, g); });
    })(i);
    var out = ui.readout([['k', 'Kết luận'], ['s', 'Nghiệm (x; y; z)'], ['ck', 'Thử vào ba phương trình'], ['r', 'Hạng của hệ']]);
    var box = document.createElement('div');
    box.style.cssText = 'padding:12px;font-family:ui-monospace,Consolas,monospace;font-size:14px;line-height:1.7;overflow-x:auto;white-space:pre-wrap';
    ui.stage.appendChild(box);
    function refresh() {
      var g = gauss(st.M), txt = 'Hệ ban đầu:\n' + st.M.map(function (r, i) { return '(' + (i + 1) + ') ' + eq3(r); }).join('\n');
      g.steps.forEach(function (s, i) { txt += '\n\nSau bước khử ' + (i + 1) + ':\n' + s.map(function (r) { return '    ' + eq3(r); }).join('\n'); });
      box.textContent = txt;
      out('k', g.kind === 'one' ? 'Có nghiệm duy nhất' : (g.kind === 'none' ? 'Vô nghiệm (xuất hiện 0 = số khác 0)' : 'Vô số nghiệm'));
      out('r', g.rank + ' / 3');
      if (g.sol) {
        out('s', '(' + g.sol.map(f).join('; ') + ')');
        var ok = st.M.every(function (r) { return Math.abs(r[0] * g.sol[0] + r[1] * g.sol[1] + r[2] * g.sol[2] - r[3]) < 1e-6; });
        out('ck', st.M.map(function (r) { return f(r[0] * g.sol[0] + r[1] * g.sol[1] + r[2] * g.sol[2]); }).join(' ; ') + (ok ? '  ✔' : '  ✘'));
      } else { out('s', '–'); out('ck', '–'); }
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
