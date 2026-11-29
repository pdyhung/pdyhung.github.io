(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  var DEF = {
    a: ['x ⊕ y = 2x + 3y', function (x, y) { return 2 * x + 3 * y; }],
    b: ['x ⊕ y = x² − y', function (x, y) { return x * x - y; }],
    c: ['x ⊕ y = xy − x − y', function (x, y) { return x * y - x - y; }],
    d: ['x ⊕ y = (x + y)/(x − y)', function (x, y) { return (x + y) / (x - y); }]
  };
  GeoWidget.register('ch08_toan_tu', function (ui, el) {
    var st = { e: 'a', x: 2, y: -1 };
    ui.select({ label: 'Định nghĩa phép toán ⊕', value: st.e, options: Object.keys(DEF).map(function (k) { return [k, DEF[k][0]]; }), onChange: function (v) { st.e = v; refresh(); } });
    ui.number({ label: 'Giá trị x', value: st.x, min: -20, max: 20, step: 1, onChange: function (v) { st.x = v; refresh(); } });
    ui.number({ label: 'Giá trị y', value: st.y, min: -20, max: 20, step: 1, onChange: function (v) { st.y = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.e = 'a'; st.x = 2; st.y = -1; el.querySelector('select').value = 'a'; var n = el.querySelectorAll('input[type=number]'); n[0].value = 2; n[1].value = -1; refresh(); }, 'btn secondary');
    var out = ui.readout([['xy', 'x ⊕ y'], ['yx', 'y ⊕ x'], ['comm', 'Giao hoán tại cặp này?'], ['xx', 'x ⊕ x'], ['nest', '(x ⊕ y) ⊕ y']]);
    var box = document.createElement('div');
    box.style.cssText = 'overflow-x:auto;padding:8px';
    ui.stage.appendChild(box);
    var show = function (v) { return isFinite(v) ? f(v) : 'không xác định'; };
    function refresh() {
      var D = DEF[st.e][1], a = D(st.x, st.y), b = D(st.y, st.x);
      out('xy', f(st.x) + ' ⊕ ' + f(st.y) + ' = ' + show(a));
      out('yx', show(b));
      out('comm', isFinite(a) && isFinite(b) ? (Math.abs(a - b) < 1e-9 ? 'có: hai kết quả bằng nhau' : 'không: x ⊕ y ≠ y ⊕ x') : 'không xác định');
      out('xx', show(D(st.x, st.x)));
      out('nest', show(D(a, st.y)));
      var vs = [-2, -1, 0, 1, 2], h = '<table style="border-collapse:collapse;margin:auto"><tr><th style="padding:4px 8px">x \\ y</th>' + vs.map(function (y) { return '<th style="padding:4px 8px">' + y + '</th>'; }).join('') + '</tr>';
      vs.forEach(function (x) { h += '<tr><th style="padding:4px 8px">' + x + '</th>' + vs.map(function (y) { var v = D(x, y); var hl = (x === st.x && y === st.y) ? 'font-weight:700;background:rgba(124,92,255,.25);' : ''; return '<td style="padding:4px 8px;text-align:center;border:1px solid rgba(128,128,128,.4);' + hl + '">' + (isFinite(v) ? f(v) : '∅') + '</td>'; }).join('') + '</tr>'; });
      box.innerHTML = h + '</table><p style="text-align:center;font-size:.85em;margin:6px 0 0">Bảng giá trị x ⊕ y (∅: không xác định)</p>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
