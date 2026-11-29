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
  GeoWidget.register('ch24_he_pt', function (ui, el) {

    var st = { a1: 2, b1: 1, c1: 5, a2: 1, b2: -1, c2: 1 };
    var mkS = function (label, key) { return ui.slider({ label: label, min: -6, max: 6, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    mkS('a₁', 'a1'); mkS('b₁', 'b1'); mkS('c₁', 'c1'); mkS('a₂', 'a2'); mkS('b₂', 'b2'); mkS('c₂', 'c2');
    var out = ui.readout([['sys', 'Hệ phương trình'], ['M', 'A · X = B'], ['det', 'Định thức của A'], ['sol', 'Nghiệm X = A⁻¹B'], ['chk', 'Kiểm tra']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Hai đường thẳng của hệ phương trình' });
    function sg(v) { return v < 0 ? ' − ' + f(-v) : ' + ' + f(v); }
    function refresh() {
      var D = st.a1 * st.b2 - st.b1 * st.a2;
      out('sys', f(st.a1) + 'x' + sg(st.b1) + 'y = ' + f(st.c1) + ';  ' + f(st.a2) + 'x' + sg(st.b2) + 'y = ' + f(st.c2));
      out('M', '(' + f(st.a1) + ' ' + f(st.b1) + ') (' + f(st.a2) + ' ' + f(st.b2) + ') · (x; y) = (' + f(st.c1) + '; ' + f(st.c2) + ')');
      out('det', f(D));
      if (D === 0) {
        var par = (st.a1 * st.c2 - st.a2 * st.c1 === 0) && (st.b1 * st.c2 - st.b2 * st.c1 === 0);
        out('sol', 'A không khả nghịch: ' + (par ? 'hai phương trình tỉ lệ, vô số nghiệm (nếu không cả hai vô nghĩa)' : 'hai đường thẳng song song, vô nghiệm'));
        out('chk', '–'); return;
      }
      var x = (st.b2 * st.c1 - st.b1 * st.c2) / D, y = (-st.a2 * st.c1 + st.a1 * st.c2) / D;
      out('sol', 'x = ' + f(x) + ', y = ' + f(y));
      out('chk', f(st.a1 * x + st.b1 * y) + ' = ' + f(st.c1) + ';  ' + f(st.a2 * x + st.b2 * y) + ' = ' + f(st.c2));
    }
    function draw(board, C) {
      var ln = function (a, b, c, col) { if (a === 0 && b === 0) return; board.create('line', [-c, a, b], { strokeColor: col, strokeWidth: 3, highlight: false, fixed: true }); };
      ln(st.a1, st.b1, st.c1, C.blue); ln(st.a2, st.b2, st.c2, C.orange);
      var D = st.a1 * st.b2 - st.b1 * st.a2;
      if (D !== 0) {
        var x = (st.b2 * st.c1 - st.b1 * st.c2) / D, y = (-st.a2 * st.c1 + st.a1 * st.c2) / D;
        board.create('point', [x, y], { name: '', size: 6, color: C.red, fixed: true });
        board.create('text', [x + 0.3, y + 0.4, '(' + f(x) + '; ' + f(y) + ')'], { color: C.red, fixed: true });
      }
      refresh();
    }
    B.build(draw);
    el.__debug = function () { return st; };
  });
})();
