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

  GeoWidget.register('ch12_nhan_da_thuc', function (ui, el) {
    var st = { a: 2, b: 3, c: 1, d: -2, e: 4, x: 2 };
    var g1 = ui.group('Nhị thức (a·x + b)'), g2 = ui.group('Tam thức (c·x² + d·x + e)'), inp = {};
    [['a', g1], ['b', g1], ['c', g2], ['d', g2], ['e', g2]].forEach(function (d) {
      inp[d[0]] = ui.number({ label: d[0], value: st[d[0]], min: -9, max: 9, step: 1, onChange: function (v) { st[d[0]] = Math.round(v); refresh(); } }, d[1]);
    });
    var sx = ui.slider({ label: 'Giá trị x để kiểm tra', min: -4, max: 4, step: 1, value: st.x, decimals: 0, onInput: function (v) { st.x = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { var d0 = { a: 2, b: 3, c: 1, d: -2, e: 4 }; for (var k in d0) { st[k] = d0[k]; inp[k].value = d0[k]; } st.x = 2; sx.set(2); refresh(); }, 'btn secondary');
    var out = ui.readout([['e', 'Tích'], ['k', 'Kết quả'], ['v1', 'Giá trị hai thừa số'], ['v2', 'Giá trị kết quả'], ['chk', 'Kiểm tra']]);
    var box = document.createElement('div'); box.style.cssText = 'padding:12px;overflow-x:auto;font-variant-numeric:tabular-nums';
    ui.stage.appendChild(box);
    function refresh() {
      var A = [st.b, st.a], Bc = [st.e, st.d, st.c], R = [0, 0, 0, 0], i, j;
      var cell = [];
      for (i = 0; i < 2; i++) { cell[i] = []; for (j = 0; j < 3; j++) { cell[i][j] = A[i] * Bc[j]; R[i + j] += cell[i][j]; } }
      var v1 = ev(A, st.x) * ev(Bc, st.x), v2 = ev(R, st.x);
      out('e', '(' + poly(A) + ')(' + poly(Bc) + ')');
      out('k', poly(R));
      out('v1', f(ev(A, st.x)) + ' × ' + f(ev(Bc, st.x)) + ' = ' + f(v1));
      out('v2', f(v2));
      out('chk', v1 === v2 ? 'Hai giá trị bằng nhau ✔' : 'Khác nhau: kiểm tra lại');
      var h = '<table class="tbl"><thead><tr><th></th><th>' + poly([0, 0, Bc[2]]) + '</th><th>' + poly([0, Bc[1]]) + '</th><th>' + poly([Bc[0]]) + '</th></tr></thead><tbody>';
      [1, 0].forEach(function (ri) {
        h += '<tr><th>' + poly(ri ? [0, A[1]] : [A[0]]) + '</th>';
        for (j = 2; j >= 0; j--) { var z = [0, 0, 0, 0]; z[ri + j] = cell[ri][j]; h += '<td style="text-align:center">' + poly(z) + '</td>'; }
        h += '</tr>';
      });
      h += '</tbody></table><p style="margin:.6em 0 0">Cộng các ô cùng bậc: <b>' + poly(R) + '</b></p>';
      box.innerHTML = h;
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
