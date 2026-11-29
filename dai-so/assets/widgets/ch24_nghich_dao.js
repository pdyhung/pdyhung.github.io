(function () {
  'use strict';
  var f = function (x) { x = Math.abs(x) < 1e-9 ? 0 : x; return String(Math.round(x * 100) / 100).replace('.', ','); };
  var BR = 'display:inline-table;border-collapse:separate;border-spacing:0;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:9px;margin:2px 6px;vertical-align:middle';
  var HL = 'rgba(37,99,235,.22)', HL2 = 'rgba(234,88,12,.30)';
  function mk(m, n, fn) { var A = []; for (var i = 0; i < m; i++) { A.push([]); for (var j = 0; j < n; j++) A[i].push(fn(i, j)); } return A; }
  function mmul(A, B) { return mk(A.length, B[0].length, function (i, j) { var s = 0; for (var k = 0; k < B.length; k++) s += A[i][k] * B[k][j]; return s; }); }
  function madd(A, B, s) { return mk(A.length, A[0].length, function (i, j) { return A[i][j] + s * B[i][j]; }); }
  function msc(k, A) { return mk(A.length, A[0].length, function (i, j) { return k * A[i][j]; }); }
  function same(A, B) { for (var i = 0; i < A.length; i++) for (var j = 0; j < A[0].length; j++) if (Math.abs(A[i][j] - B[i][j]) > 1e-9) return false; return true; }
  function eye(n) { return mk(n, n, function (i, j) { return i === j ? 1 : 0; }); }
  function show(M, o) {
    o = o || {};
    var h = '<table style="' + BR + '">';
    for (var i = 0; i < M.length; i++) {
      h += '<tr>';
      for (var j = 0; j < M[0].length; j++) {
        var bg = o.hl ? o.hl(i, j) : '';
        h += '<td style="padding:3px 9px;text-align:right;font-variant-numeric:tabular-nums;' + (bg ? 'background:' + bg + ';' : '') + (o.aug === j ? 'border-left:1px dashed currentColor;' : '') + '">' + f(M[i][j]) + '</td>';
      }
      h += '</tr>';
    }
    return h + '</table>';
  }
  function tag(title, inner) { return '<div style="display:inline-block;margin:6px 10px;text-align:center"><div style="font-size:.85em;opacity:.8">' + title + '</div>' + inner + '</div>'; }
  /* lưới ô nhập số */
  function grid(parent, M, onCh, onFocus) {
    var m = M.length, n = M[0].length, ins = [];
    var t = document.createElement('div');
    t.style.cssText = 'display:inline-grid;gap:4px;padding:6px 8px;margin:2px 6px;vertical-align:middle;border-left:2px solid currentColor;border-right:2px solid currentColor;border-radius:9px;grid-template-columns:repeat(' + n + ',58px)';
    for (var i = 0; i < m; i++) {
      ins.push([]);
      for (var j = 0; j < n; j++) {
        var x = document.createElement('input'); x.type = 'number'; x.className = 'num'; x.step = 'any'; x.value = M[i][j];
        x.setAttribute('aria-label', 'phần tử hàng ' + (i + 1) + ' cột ' + (j + 1));
        x.style.cssText = 'width:58px;box-sizing:border-box;text-align:center;padding:4px 2px';
        (function (i, j) { x.addEventListener('input', onCh); x.addEventListener('focus', function () { if (onFocus) onFocus(i, j); }); })(i, j);
        t.appendChild(x); ins[i].push(x);
      }
    }
    parent.appendChild(t);
    return {
      ins: ins,
      read: function () { return mk(m, n, function (i, j) { var v = parseFloat(String(ins[i][j].value).replace(',', '.')); return isNaN(v) ? 0 : v; }); },
      write: function (A) { for (var i = 0; i < m; i++) for (var j = 0; j < n; j++) ins[i][j].value = A[i][j]; },
      hl: function (fn) { for (var i = 0; i < m; i++) for (var j = 0; j < n; j++) ins[i][j].style.background = fn(i, j) || ''; }
    };
  }
  function holder(ui) { var d = document.createElement('div'); d.style.cssText = 'padding:10px;overflow-x:auto;text-align:center'; ui.stage.appendChild(d); return d; }
  GeoWidget.register('ch24_nghich_dao', function (ui, el) {

    var st = { a: 2, b: 1, c: 1, d: 1 };
    var mkS = function (label, key) { return ui.slider({ label: label, min: -5, max: 5, step: 0.5, value: st[key], decimals: 1, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    mkS('a', 'a'); mkS('b', 'b'); mkS('c', 'c'); mkS('d', 'd');
    var row = ui.row();
    ui.button(row, 'Ví dụ suy biến', function () { st.a = 2; st.b = 4; st.c = 1; st.d = 2; syncAll(); }, 'btn secondary');
    var out = ui.readout([['M', 'Ma trận A'], ['det', 'Định thức'], ['inv', 'Ma trận nghịch đảo'], ['chk', 'A · A⁻¹']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Hình vuông đơn vị và ảnh qua A và A nghịch đảo' });
    var sliders = el.querySelectorAll('input[type=range]');
    function syncAll() { var ks = ['a', 'b', 'c', 'd']; for (var i = 0; i < 4; i++) { sliders[i].value = st[ks[i]]; sliders[i].dispatchEvent(new Event('input')); } }
    function dt() { return st.a * st.d - st.b * st.c; }
    function inv() { var D = dt(); return [[st.d / D, -st.b / D], [-st.c / D, st.a / D]]; }
    function refresh() {
      var D = dt(), M = [[st.a, st.b], [st.c, st.d]];
      out('M', '(' + f(st.a) + ' ' + f(st.b) + ') (' + f(st.c) + ' ' + f(st.d) + ')');
      out('det', 'ad − bc = ' + f(D));
      if (Math.abs(D) < 1e-9) { out('inv', 'Không tồn tại (định thức bằng 0, A không khả nghịch)'); out('chk', '–'); return; }
      var I = inv();
      out('inv', '(' + f(I[0][0]) + ' ' + f(I[0][1]) + ') (' + f(I[1][0]) + ' ' + f(I[1][1]) + ')');
      var P = mmul(M, I);
      out('chk', '(' + f(P[0][0]) + ' ' + f(P[0][1]) + ') (' + f(P[1][0]) + ' ' + f(P[1][1]) + ') = I');
    }
    function draw(board, C) {
      var SQ = [[0, 0], [1, 0], [1, 1], [0, 1]];
      var poly = function (T, col, fill, dash) { board.create('polygon', SQ.map(function (v) { var t = T(v[0], v[1]); return [t[0], t[1]]; }), { vertices: { visible: false }, borders: { strokeColor: col, strokeWidth: 3, dash: dash || 0 }, fillColor: fill, highlight: false, fixed: true }); };
      poly(function (x, y) { return [x, y]; }, C.blue, C.fillBlue, 2);
      poly(function (x, y) { return [st.a * x + st.b * y, st.c * x + st.d * y]; }, C.orange, C.fillOrange);
      if (Math.abs(dt()) > 1e-9) { var I = inv(); poly(function (x, y) { return [I[0][0] * x + I[0][1] * y, I[1][0] * x + I[1][1] * y]; }, C.purple, C.fillPurple); }
      refresh();
    }
    B.build(draw);
    el.__debug = function () { return st; };
  });
})();
