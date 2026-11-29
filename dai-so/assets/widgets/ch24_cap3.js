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
  GeoWidget.register('ch24_cap3', function (ui, el) {

    var D = [[1, 2, 3], [0, 1, 4], [5, 6, 0]];
    var st = { A: D.map(function (r) { return r.slice(); }) };
    var out = ui.readout([['det1', 'Khai triển theo hàng 1'], ['sar', 'Quy tắc đường chéo (Sarrus)'], ['det', 'Định thức'], ['inv', 'Khả nghịch?']]);
    var row = ui.row();
    ui.button(row, 'Ví dụ det = 0', function () { st.A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]; G.write(st.A); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.A = D.map(function (r) { return r.slice(); }); G.write(st.A); refresh(); }, 'btn secondary');
    var H = holder(ui), top = document.createElement('div'), res = document.createElement('div');
    H.appendChild(top); H.appendChild(res);
    var G = grid(top, st.A, function () { st.A = G.read(); refresh(); });
    function minor(A, i, j) { var r = []; for (var a = 0; a < 3; a++) if (a !== i) { var q = []; for (var b = 0; b < 3; b++) if (b !== j) q.push(A[a][b]); r.push(q); } return r[0][0] * r[1][1] - r[0][1] * r[1][0]; }
    function det3(A) { return A[0][0] * minor(A, 0, 0) - A[0][1] * minor(A, 0, 1) + A[0][2] * minor(A, 0, 2); }
    function refresh() {
      var A = st.A, d = det3(A);
      var Mn = mk(3, 3, function (i, j) { return minor(A, i, j); });
      var Cf = mk(3, 3, function (i, j) { return ((i + j) % 2 ? -1 : 1) * Mn[i][j]; });
      var Adj = mk(3, 3, function (i, j) { return Cf[j][i]; });
      var p = A[0][0] * A[1][1] * A[2][2] + A[0][1] * A[1][2] * A[2][0] + A[0][2] * A[1][0] * A[2][1];
      var q = A[0][2] * A[1][1] * A[2][0] + A[0][0] * A[1][2] * A[2][1] + A[0][1] * A[1][0] * A[2][2];
      var h = tag('Ma trận các định thức con', show(Mn)) + tag('Ma trận phần bù đại số', show(Cf)) + tag('Ma trận phụ hợp (chuyển vị)', show(Adj));
      var ok = Math.abs(d) > 1e-9;
      if (ok) { var Inv = msc(1 / d, Adj); h += tag('A⁻¹ = (1/det)·phụ hợp', show(Inv)); h += tag('Kiểm tra A·A⁻¹', show(mmul(A, Inv))); }
      res.innerHTML = h;
      out('det1', f(A[0][0]) + '·(' + f(Cf[0][0]) + ') + ' + f(A[0][1]) + '·(' + f(Cf[0][1]) + ') + ' + f(A[0][2]) + '·(' + f(Cf[0][2]) + ') = ' + f(d));
      out('sar', f(p) + ' − ' + f(q) + ' = ' + f(p - q));
      out('det', f(d)); out('inv', ok ? 'Có (det ≠ 0)' : 'Không (det = 0)');
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
