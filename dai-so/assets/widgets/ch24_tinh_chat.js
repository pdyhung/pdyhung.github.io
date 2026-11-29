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
  GeoWidget.register('ch24_tinh_chat', function (ui, el) {

    var D = { A: [[1, 2], [3, 4]], B: [[0, 1], [1, 0]], C: [[2, 0], [1, 1]] };
    var cp = function (M) { return M.map(function (r) { return r.slice(); }); };
    var st = { A: cp(D.A), B: cp(D.B), C: cp(D.C) };
    var out = ui.readout([['ab', 'AB'], ['ba', 'BA'], ['com', 'AB = BA ?'], ['ai', 'A·I và I·A'], ['ao', 'A·O'], ['as', '(AB)C so với A(BC)']]);
    var row = ui.row();
    ui.button(row, 'Cặp giao hoán (B = 2A + I)', function () { st.B = madd(msc(2, st.A), eye(2), 1); GB.write(st.B); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.A = cp(D.A); st.B = cp(D.B); st.C = cp(D.C); GA.write(st.A); GB.write(st.B); GC.write(st.C); refresh(); }, 'btn secondary');
    var H = holder(ui), top = document.createElement('div'), res = document.createElement('div');
    H.appendChild(top); H.appendChild(res);
    var mkG = function (name, key) { var s = document.createElement('div'); s.style.display = 'inline-block'; s.innerHTML = '<div style="font-size:.85em;opacity:.8">' + name + '</div>'; top.appendChild(s); var g = grid(s, st[key], function () { st[key] = g.read(); refresh(); }); return g; };
    var GA = mkG('A', 'A'), GB = mkG('B', 'B'), GC = mkG('C', 'C');
    function refresh() {
      var A = st.A, B = st.B, C = st.C, I = eye(2), O = mk(2, 2, function () { return 0; });
      var AB = mmul(A, B), BA = mmul(B, A), L = mmul(AB, C), Rr = mmul(A, mmul(B, C));
      res.innerHTML = tag('AB', show(AB)) + tag('BA', show(BA)) + tag('(AB)C', show(L)) + tag('A(BC)', show(Rr));
      var t = function (M) { return '(' + M[0].map(f).join('; ') + ') (' + M[1].map(f).join('; ') + ')'; };
      out('ab', t(AB)); out('ba', t(BA));
      out('com', same(AB, BA) ? 'Có: hai ma trận này giao hoán' : 'Không: AB ≠ BA (nói chung phép nhân không giao hoán)');
      out('ai', same(mmul(A, I), A) && same(mmul(I, A), A) ? 'bằng A (I là phần tử đơn vị)' : 'lỗi');
      out('ao', same(mmul(A, O), O) ? 'bằng ma trận không O' : 'lỗi');
      out('as', same(L, Rr) ? 'bằng nhau (tính chất kết hợp)' : 'lỗi');
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
