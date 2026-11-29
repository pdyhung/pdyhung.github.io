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
  GeoWidget.register('ch24_cong_tru', function (ui, el) {

    var st = { m: 2, n: 3, k: 2, A: [[1, -2, 3], [0, 4, 5], [2, 1, -1]], B: [[4, 0, -1], [3, -4, 2], [1, 1, 1]] };
    var sm = ui.slider({ label: 'm: số hàng', min: 1, max: 3, step: 1, value: st.m, decimals: 0, onInput: function (v) { st.m = v; build(); } });
    var sn = ui.slider({ label: 'n: số cột', min: 1, max: 3, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = v; build(); } });
    var sk = ui.slider({ label: 'k: số nhân', min: -5, max: 5, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; refresh(); } });
    var out = ui.readout([['dim', 'Kích thước A, B'], ['s', 'A + B'], ['d', 'A − B'], ['kA', 'k · A'], ['z', 'A + (−A)']]);
    var H = holder(ui), top = document.createElement('div'), res = document.createElement('div'), GA, GB;
    H.appendChild(top); H.appendChild(res);
    function sub(M) { return mk(st.m, st.n, function (i, j) { return M[i][j]; }); }
    function build() {
      top.innerHTML = '';
      var a = document.createElement('div'), b = document.createElement('div'); a.style.display = b.style.display = 'inline-block';
      a.innerHTML = '<div style="font-size:.85em;opacity:.8">A</div>'; b.innerHTML = '<div style="font-size:.85em;opacity:.8">B</div>';
      top.appendChild(a); top.appendChild(b);
      var rd = function () { var X = GA.read(), Y = GB.read(); for (var i = 0; i < st.m; i++) for (var j = 0; j < st.n; j++) { st.A[i][j] = X[i][j]; st.B[i][j] = Y[i][j]; } refresh(); };
      GA = grid(a, sub(st.A), rd); GB = grid(b, sub(st.B), rd);
      refresh();
    }
    function refresh() {
      var A = sub(st.A), B = sub(st.B), S = madd(A, B, 1), Dm = madd(A, B, -1), K = msc(st.k, A), Z = madd(A, A, -1);
      res.innerHTML = tag('A + B', show(S)) + tag('A − B', show(Dm)) + tag('k · A', show(K)) + tag('A + (−A)', show(Z));
      out('dim', st.m + ' × ' + st.n + ' (cùng kích thước nên cộng, trừ được)');
      var t = function (M) { return M.map(function (r) { return '(' + r.map(f).join('; ') + ')'; }).join(' '); };
      out('s', t(S)); out('d', t(Dm)); out('kA', t(K)); out('z', t(Z) + ' = ma trận không O');
    }
    build();
    el.__debug = function () { return st; };
  });
})();
