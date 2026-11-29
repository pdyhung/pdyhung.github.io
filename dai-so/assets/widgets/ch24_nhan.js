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
  GeoWidget.register('ch24_nhan', function (ui, el) {

    var st = { m: 2, n: 3, q: 3, p: 2, i: 1, j: 2, A: [[1, 2, 0, 3], [-1, 4, 2, 0], [0, 1, 1, 1], [2, 0, 1, 1]], B: [[3, 1, 0, 2], [0, -2, 1, 1], [5, 2, 4, 0], [1, 1, 1, 1]] };
    var cl = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
    var mk4 = function (label, key) { return ui.slider({ label: label, min: 1, max: 4, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = v; build(); } }); };
    mk4('m: số hàng của A', 'm'); mk4('n: số cột của A', 'n'); mk4('q: số hàng của B', 'q'); mk4('p: số cột của B', 'p');
    var si = ui.slider({ label: 'i: hàng của A', min: 1, max: 4, step: 1, value: st.i, decimals: 0, onInput: function (v) { st.i = v; refresh(); } });
    var sj = ui.slider({ label: 'j: cột của B', min: 1, max: 4, step: 1, value: st.j, decimals: 0, onInput: function (v) { st.j = v; refresh(); } });
    var out = ui.readout([['dims', 'Kích thước A và B'], ['cond', 'Điều kiện n = q'], ['dc', 'Kích thước AB'], ['cij', 'Phần tử cij'], ['val', 'Giá trị']]);
    var H = holder(ui), top = document.createElement('div'), res = document.createElement('div'), GA, GB;
    H.appendChild(top); H.appendChild(res);
    function build() {
      top.innerHTML = '';
      var a = document.createElement('span'), b = document.createElement('span'), mid = document.createElement('span'); mid.textContent = ' × ';
      top.appendChild(a); top.appendChild(mid); top.appendChild(b);
      var rd = function () { var X = GA.read(), Y = GB.read(); for (var i = 0; i < st.m; i++) for (var j = 0; j < st.n; j++) st.A[i][j] = X[i][j]; for (var i2 = 0; i2 < st.q; i2++) for (var j2 = 0; j2 < st.p; j2++) st.B[i2][j2] = Y[i2][j2]; refresh(); };
      GA = grid(a, mk(st.m, st.n, function (i, j) { return st.A[i][j]; }), rd);
      GB = grid(b, mk(st.q, st.p, function (i, j) { return st.B[i][j]; }), rd);
      refresh();
    }
    function refresh() {
      var ok = st.n === st.q;
      var i = cl(st.i, 1, st.m) - 1, j = cl(st.j, 1, st.p) - 1;
      out('dims', 'A: ' + st.m + ' × ' + st.n + ';  B: ' + st.q + ' × ' + st.p);
      out('cond', ok ? 'thỏa (n = q = ' + st.n + ')' : 'không thỏa: n = ' + st.n + ' ≠ q = ' + st.q);
      GA.hl(function (r, c) { return ok && r === i ? HL : ''; });
      GB.hl(function (r, c) { return ok && c === j ? HL : ''; });
      if (!ok) {
        res.innerHTML = '<p style="margin:10px"><b>Không nhân được AB</b>: số cột của A (' + st.n + ') phải bằng số hàng của B (' + st.q + ').</p>';
        out('dc', 'chưa xác định'); out('cij', '–'); out('val', '–'); return;
      }
      var A = mk(st.m, st.n, function (r, c) { return st.A[r][c]; }), B = mk(st.q, st.p, function (r, c) { return st.B[r][c]; });
      var C = mmul(A, B);
      res.innerHTML = tag('AB (' + st.m + ' × ' + st.p + ')', show(C, { hl: function (r, c) { return (r === i && c === j) ? HL2 : ''; } }));
      var terms = [], sum = 0; for (var k = 0; k < st.n; k++) { terms.push('(' + f(A[i][k]) + ')·(' + f(B[k][j]) + ')'); sum += A[i][k] * B[k][j]; }
      out('dc', st.m + ' × ' + st.p); out('cij', 'c' + (i + 1) + (j + 1) + ' = ' + terms.join(' + ')); out('val', f(sum));
    }
    build();
    el.__debug = function () { return st; };
  });
})();
