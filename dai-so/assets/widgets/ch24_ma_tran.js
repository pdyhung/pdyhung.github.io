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
  GeoWidget.register('ch24_ma_tran', function (ui, el) {

    var D = { m: 3, n: 4, i: 2, j: 3 };
    var st = { m: D.m, n: D.n, i: D.i, j: D.j, A: [[2, -1, 0, 5], [3, 4, 7, -2], [1, 0, 6, 8], [-3, 9, 2, 4]] };
    var sm = ui.slider({ label: 'm: số hàng', min: 1, max: 4, step: 1, value: st.m, decimals: 0, onInput: function (v) { st.m = v; clamp(); build(); } });
    var sn = ui.slider({ label: 'n: số cột', min: 1, max: 4, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = v; clamp(); build(); } });
    var si = ui.slider({ label: 'i: chỉ số hàng', min: 1, max: 4, step: 1, value: st.i, decimals: 0, onInput: function (v) { st.i = Math.min(v, st.m); refresh(); } });
    var sj = ui.slider({ label: 'j: chỉ số cột', min: 1, max: 4, step: 1, value: st.j, decimals: 0, onInput: function (v) { st.j = Math.min(v, st.n); refresh(); } });
    var out = ui.readout([['dim', 'Kích thước'], ['cnt', 'Số phần tử'], ['el', 'Phần tử đang chọn'], ['row', 'Hàng i'], ['col', 'Cột j']]);
    var H = holder(ui), G = null;
    function clamp() { st.i = Math.min(st.i, st.m); st.j = Math.min(st.j, st.n); si.set(st.i); sj.set(st.j); }
    function build() {
      H.innerHTML = '';
      var p = document.createElement('p'); p.style.margin = '0 0 6px'; p.textContent = 'Ma trận A (gõ số vào ô, nhấp vào ô để chọn phần tử):'; H.appendChild(p);
      G = grid(H, mk(st.m, st.n, function (i, j) { return st.A[i][j]; }), function () { var R = G.read(); for (var i = 0; i < st.m; i++) for (var j = 0; j < st.n; j++) st.A[i][j] = R[i][j]; refresh(); },
        function (i, j) { st.i = i + 1; st.j = j + 1; si.set(st.i); sj.set(st.j); refresh(); });
      refresh();
    }
    function refresh() {
      var i = st.i - 1, j = st.j - 1;
      G.hl(function (r, c) { return (r === i && c === j) ? HL2 : (r === i || c === j) ? HL : ''; });
      out('dim', st.m + ' × ' + st.n + ' (' + st.m + ' hàng, ' + st.n + ' cột)');
      out('cnt', st.m + ' · ' + st.n + ' = ' + (st.m * st.n));
      out('el', 'a' + st.i + st.j + ' = ' + f(st.A[i][j]));
      out('row', '(' + st.A[i].slice(0, st.n).map(f).join('; ') + ')');
      out('col', '(' + st.A.slice(0, st.m).map(function (r) { return f(r[j]); }).join('; ') + ')');
    }
    build();
    el.__debug = function () { return st; };
  });
})();
