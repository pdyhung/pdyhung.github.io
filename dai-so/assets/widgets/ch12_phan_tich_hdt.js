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

  GeoWidget.register('ch12_phan_tich_hdt', function (ui, el) {
    var st = { a: 9, b: -12, c: 4 };
    var g = ui.group('Tam thức a·x² + b·x + c');
    var inp = {};
    ['a', 'b', 'c'].forEach(function (k) { inp[k] = ui.number({ label: k, value: st[k], min: -200, max: 200, step: 1, onChange: function (v) { st[k] = Math.round(v); refresh(); } }, g); });
    var row = ui.row();
    [['(3x − 2)²', [9, -12, 4]], ['4x² − 25', [4, 0, -25]], ['−2x² + 8', [-2, 0, 8]], ['x² + 6x + 8', [1, 6, 8]]].forEach(function (p) {
      ui.button(row, p[0], function () { st.a = p[1][0]; st.b = p[1][1]; st.c = p[1][2]; inp.a.value = st.a; inp.b.value = st.b; inp.c.value = st.c; refresh(); }, 'chip');
    });
    var out = ui.readout([['e', 'Tam thức'], ['g', 'Nhân tử chung'], ['ra', 'Sau khi đặt nhân tử chung'], ['sq', 'a và c có là bình phương không?'], ['mid', 'So sánh |b| với 2√a·√c'], ['kind', 'Dạng nhận ra'], ['r', 'Phân tích']]);
    function isq(n) { if (n < 0) return -1; var r = Math.round(Math.sqrt(n)); return r * r === n ? r : -1; }
    function refresh() {
      var a = st.a, b = st.b, c = st.c;
      out('e', poly([c, b, a]));
      if (!a && !b && !c) { ['g', 'ra', 'sq', 'mid', 'kind', 'r'].forEach(function (k) { out(k, '—'); }); return; }
      var g = gcd(gcd(a, b), c); if (a < 0 || (a === 0 && b < 0)) g = -g;
      var A = a / g, B = b / g, Cc = c / g;
      out('g', g === 1 ? 'không có' : String(g));
      out('ra', poly([Cc, B, A]));
      var sa = isq(A), sc = isq(Cc), sc2 = isq(-Cc), kind, r;
      out('sq', 'a: ' + (sa >= 0 ? 'có (' + sa + '²)' : 'không') + ' ; c: ' + (sc >= 0 ? 'có (' + sc + '²)' : 'không'));
      out('mid', sa >= 0 && sc >= 0 ? '|b| = ' + Math.abs(B) + ' ; 2·' + sa + '·' + sc + ' = ' + (2 * sa * sc) : '—');
      var pre = g === 1 ? '' : (g === -1 ? '−' : g);
      if (A > 0 && B === 0 && sa >= 0 && sc2 >= 1) { kind = 'hiệu hai bình phương'; r = pre + '(' + (sa === 1 ? '' : sa) + 'x − ' + sc2 + ')(' + (sa === 1 ? '' : sa) + 'x + ' + sc2 + ')'; }
      else if (A > 0 && sa >= 0 && sc >= 1 && Math.abs(B) === 2 * sa * sc) { kind = 'bình phương của một ' + (B > 0 ? 'tổng' : 'hiệu'); r = pre + '(' + (sa === 1 ? '' : sa) + 'x ' + (B > 0 ? '+' : '−') + ' ' + sc + ')²'; }
      else { kind = 'không phải hằng đẳng thức (thử nhóm hạng tử)'; r = '—'; }
      out('kind', kind); out('r', r);
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
