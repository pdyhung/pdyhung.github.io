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

  GeoWidget.register('ch12_uoc_chung', function (ui, el) {
    var st = { c: [12, -18, 30], p: [3, 2, 1], neg: false };
    var inC = [], inP = [];
    var g = ui.group('Ba hạng tử  c·x^p  (nhập hệ số 0 để bỏ hạng tử)');
    for (var i = 0; i < 3; i++) (function (i) {
      inC[i] = ui.number({ label: 'Hệ số c' + (i + 1), value: st.c[i], min: -99, max: 99, step: 1, onChange: function (v) { st.c[i] = Math.round(v); refresh(); } }, g);
      inP[i] = ui.number({ label: 'Số mũ p' + (i + 1), value: st.p[i], min: 0, max: 9, step: 1, onChange: function (v) { st.p[i] = Math.round(v); refresh(); } }, g);
    })(i);
    ui.checkbox('Đặt nhân tử chung mang dấu âm', st.neg, function (v) { st.neg = v; refresh(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.c = [12, -18, 30]; st.p = [3, 2, 1]; st.neg = false; for (var i = 0; i < 3; i++) { inC[i].value = st.c[i]; inP[i].value = st.p[i]; } refresh(); }, 'btn secondary');
    var out = ui.readout([['e', 'Đa thức'], ['g', 'ƯCLN của các hệ số'], ['m', 'Số mũ nhỏ nhất của x'], ['f', 'Nhân tử chung'], ['r', 'Phân tích'], ['chk', 'Khai triển lại']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function refresh() {
      var T = [], i;
      for (i = 0; i < 3; i++) if (st.c[i]) T.push([st.c[i], st.p[i]]);
      if (!T.length) { out('e', '0'); out('g', '—'); out('m', '—'); out('f', '—'); out('r', 'Hãy nhập ít nhất một hệ số khác 0'); out('chk', ''); box.innerHTML = ''; return; }
      var g = 0, m = 99; T.forEach(function (t) { g = gcd(g, t[0]); m = Math.min(m, t[1]); });
      var s = st.neg ? -1 : 1, G = g * s;
      var q = T.map(function (t) { return [t[0] / G, t[1] - m]; });
      var ex = function (T2) { var z = []; T2.forEach(function (t) { z[t[1]] = (z[t[1]] || 0) + t[0]; }); for (var k = 0; k < z.length; k++) z[k] = z[k] || 0; return z; };
      var fac = (G < 0 ? '−' : '') + (Math.abs(G) === 1 ? (m === 0 ? '1' : '') : Math.abs(G)) + (m === 0 ? '' : 'x' + (m > 1 ? sup(m) : ''));
      var inner = poly(ex(q));
      var back = q.map(function (t) { return [t[0] * G, t[1] + m]; });
      var same = back.every(function (t, k) { return t[0] === T[k][0] && t[1] === T[k][1]; });
      out('e', poly(ex(T)));
      out('g', String(g)); out('m', String(m)); out('f', fac);
      out('r', fac + '(' + inner + ')');
      out('chk', same ? 'Nhân phân phối lại được đa thức ban đầu ✔' : 'Sai: kiểm tra lại');
      var h = '<table class="tbl"><thead><tr><th>Hạng tử</th><th>Chia cho ' + fac + '</th></tr></thead><tbody>';
      T.forEach(function (t, k) { h += '<tr><td>' + poly(ex([t])) + '</td><td>' + poly(ex([q[k]])) + '</td></tr>'; });
      box.innerHTML = h + '</tbody></table><p style="margin:.6em 0 0">Nhân tử chung lớn nhất = ƯCLN(hệ số) × x với số mũ nhỏ nhất.</p>';
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
