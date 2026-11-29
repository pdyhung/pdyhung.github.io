(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function sup(n) { return String(n).split('').map(function (c) { return SUP[+c]; }).join(''); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function mono(a, i, v) { v = v || 'x'; var m = Math.abs(a); return i === 0 ? String(m) : (m === 1 ? '' : String(m)) + v + (i > 1 ? sup(i) : ''); }
  function poly(c, v) { var s = ''; for (var i = c.length - 1; i >= 0; i--) { var a = c[i]; if (!a) continue; var b = mono(a, i, v); s += s ? (a < 0 ? ' − ' : ' + ') + b : (a < 0 ? '−' : '') + b; } return s || '0'; }
  function ev(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
  function rect(board, x0, y0, x1, y1, col, label, C) {
    board.create('polygon', [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { vertices: { visible: false }, borders: { strokeColor: C.text, strokeWidth: 1.5 }, fillColor: col, fillOpacity: 0.4, highlight: false, fixed: true });
    if (label) board.create('text', [(x0 + x1) / 2, (y0 + y1) / 2, label], { anchorX: 'middle', anchorY: 'middle', fixed: true, fontSize: 14, strokeColor: C.text });
  }

  GeoWidget.register('ch12_lap_phuong', function (ui, el) {
    var st = { id: '4', a: 3, b: 2 };
    var ID = {
      '1': { l: '(a + b)²', lf: function (a, b) { return Math.pow(a + b, 2); }, parts: [['a²', function (a) { return a * a; }], ['2ab', function (a, b) { return 2 * a * b; }], ['b²', function (a, b) { return b * b; }]], sum: true },
      '2': { l: '(a − b)²', lf: function (a, b) { return Math.pow(a - b, 2); }, parts: [['a²', function (a) { return a * a; }], ['−2ab', function (a, b) { return -2 * a * b; }], ['b²', function (a, b) { return b * b; }]], sum: true },
      '3': { l: 'a² − b²', lf: function (a, b) { return a * a - b * b; }, parts: [['(a − b)', function (a, b) { return a - b; }], ['(a + b)', function (a, b) { return a + b; }]], sum: false },
      '4': { l: '(a + b)³', lf: function (a, b) { return Math.pow(a + b, 3); }, parts: [['a³', function (a) { return a * a * a; }], ['3a²b', function (a, b) { return 3 * a * a * b; }], ['3ab²', function (a, b) { return 3 * a * b * b; }], ['b³', function (a, b) { return b * b * b; }]], sum: true },
      '5': { l: '(a − b)³', lf: function (a, b) { return Math.pow(a - b, 3); }, parts: [['a³', function (a) { return a * a * a; }], ['−3a²b', function (a, b) { return -3 * a * a * b; }], ['3ab²', function (a, b) { return 3 * a * b * b; }], ['−b³', function (a, b) { return -b * b * b; }]], sum: true },
      '6': { l: 'a³ + b³', lf: function (a, b) { return a * a * a + b * b * b; }, parts: [['(a + b)', function (a, b) { return a + b; }], ['(a² − ab + b²)', function (a, b) { return a * a - a * b + b * b; }]], sum: false },
      '7': { l: 'a³ − b³', lf: function (a, b) { return a * a * a - b * b * b; }, parts: [['(a − b)', function (a, b) { return a - b; }], ['(a² + ab + b²)', function (a, b) { return a * a + a * b + b * b; }]], sum: false }
    };
    ui.select({ label: 'Hằng đẳng thức', value: st.id, options: [['1', '1. (a + b)²'], ['2', '2. (a − b)²'], ['3', '3. a² − b²'], ['4', '4. (a + b)³'], ['5', '5. (a − b)³'], ['6', '6. a³ + b³'], ['7', '7. a³ − b³']], onChange: function (v) { st.id = v; refresh(); } });
    var sa = ui.slider({ label: 'Giá trị a', min: -6, max: 6, step: 0.5, value: st.a, decimals: 1, onInput: function (v) { st.a = v; refresh(); } });
    var sb = ui.slider({ label: 'Giá trị b', min: -6, max: 6, step: 0.5, value: st.b, decimals: 1, onInput: function (v) { st.b = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = { id: '4', a: 3, b: 2 }; sa.set(3); sb.set(2); el.querySelector('select').value = '4'; refresh(); }, 'btn secondary');
    var out = ui.readout([['l', 'Vế trái'], ['r', 'Vế phải'], ['eq', 'So sánh']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function refresh() {
      var d = ID[st.id], a = st.a, b = st.b, L = d.lf(a, b), vals = d.parts.map(function (p) { return p[1](a, b); });
      var R = d.sum ? vals.reduce(function (s, v) { return s + v; }, 0) : vals.reduce(function (s, v) { return s * v; }, 1);
      out('l', d.l + ' = ' + f(L));
      out('r', (d.sum ? vals.map(f).join(' + ') : vals.map(function (v) { return '(' + f(v) + ')'; }).join(' × ')) + ' = ' + f(R));
      out('eq', Math.abs(L - R) < 1e-9 ? 'Hai vế bằng nhau ✔' : 'Khác nhau');
      var h = '<table class="tbl"><thead><tr><th>Thành phần</th><th>Giá trị</th></tr></thead><tbody>';
      d.parts.forEach(function (p, i) { h += '<tr><td>' + p[0] + '</td><td>' + f(vals[i]) + '</td></tr>'; });
      h += '<tr style="font-weight:700"><td>' + (d.sum ? 'Tổng các số hạng' : 'Tích hai thừa số') + '</td><td>' + f(R) + '</td></tr><tr><td>' + d.l + '</td><td>' + f(L) + '</td></tr></tbody></table>';
      box.innerHTML = h;
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
