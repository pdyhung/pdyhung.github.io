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
  GeoWidget.register('ch24_gauss', function (ui, el) {

    var PRESET = {
      p1: [[1, 1, 1, 4], [2, -1, 1, 8], [1, 2, -1, -3]],
      p2: [[2, 1, -1, 3], [1, 3, 2, 13], [3, -1, 1, 4]],
      p3: [[0, 2, 1, 5], [1, 1, 1, 6], [2, 0, 3, 11]]
    };
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
    function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
    function fadd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
    function fmul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
    function fdiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
    function fs(a) { return a[1] === 1 ? String(a[0]) : a[0] + '/' + a[1]; }
    function fz(a) { return a[0] === 0; }
    function load(k) { return PRESET[k].map(function (r) { return r.map(function (x) { return [x, 1]; }); }); }
    var st = { sys: 'p1', M: load('p1'), log: [], op: 'add', i: 2, j: 1, k: -2 };
    ui.select({ label: 'Hệ phương trình', value: st.sys, options: [['p1', 'Hệ 1: x + y + z = 4 …'], ['p2', 'Hệ 2: 2x + y − z = 3 …'], ['p3', 'Hệ 3: 2y + z = 5 …']], onChange: function (v) { st.sys = v; reset(); } });
    ui.select({ label: 'Phép biến đổi dòng', value: st.op, options: [['swap', 'Hoán đổi dòng i và dòng j'], ['mul', 'Nhân dòng i với số k'], ['add', 'Dòng i := dòng i + k · dòng j']], onChange: function (v) { st.op = v; refresh(); } });
    var ni = ui.number({ label: 'i', value: st.i, min: 1, max: 3, step: 1, onChange: function (v) { st.i = Math.round(v); refresh(); } });
    var nj = ui.number({ label: 'j', value: st.j, min: 1, max: 3, step: 1, onChange: function (v) { st.j = Math.round(v); refresh(); } });
    var nk = ui.number({ label: 'k', value: st.k, min: -20, max: 20, step: 'any', onChange: function (v) { st.k = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'Áp dụng', function () { apply(); }, 'btn');
    ui.button(row, 'Gợi ý 1 bước', function () { var s = nextStep(st.M); if (s) { exec(s); } else msg('Đã ở dạng bậc thang rút gọn.'); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { reset(); }, 'btn secondary');
    var out = ui.readout([['sys', 'Hệ tương ứng'], ['n', 'Số phép biến đổi'], ['state', 'Trạng thái'], ['msg', 'Thông báo']]);
    var H = holder(ui);
    function msg(t) { out('msg', t); }
    function reset() { st.M = load(st.sys); st.log = []; refresh(); msg('–'); }
    function cp(M) { return M.map(function (r) { return r.slice(); }); }
    function kfrac(k) { return fr(Math.round(k * 1000), 1000); }
    function exec(s) {
      var M = cp(st.M), i = s.i - 1, j = s.j - 1, k = s.k;
      if (s.op === 'swap') { var t = M[i]; M[i] = M[j]; M[j] = t; st.log.push('R' + s.i + ' ↔ R' + s.j); }
      else if (s.op === 'mul') { M[i] = M[i].map(function (x) { return fmul(x, k); }); st.log.push('R' + s.i + ' := ' + fs(k) + '·R' + s.i); }
      else { M[i] = M[i].map(function (x, c) { return fadd(x, fmul(k, M[j][c])); }); st.log.push('R' + s.i + ' := R' + s.i + ' + (' + fs(k) + ')·R' + s.j); }
      st.M = M; refresh();
    }
    function apply() {
      var i = st.i, j = st.j;
      if (i < 1 || i > 3 || j < 1 || j > 3) return msg('i, j phải từ 1 đến 3.');
      var k = kfrac(st.k);
      if (st.op === 'swap' && i === j) return msg('Hai dòng phải khác nhau.');
      if (st.op === 'add' && i === j) return msg('Dòng i và dòng j phải khác nhau.');
      if (st.op === 'mul' && fz(k)) return msg('Không được nhân dòng với 0 (phép biến đổi mất tính khả nghịch).');
      msg('Đã áp dụng.'); exec({ op: st.op, i: i, j: j, k: k });
    }
    function nextStep(M) {
      for (var c = 0; c < 3; c++) {
        if (fz(M[c][c])) {
          for (var r = c + 1; r < 3; r++) if (!fz(M[r][c])) return { op: 'swap', i: c + 1, j: r + 1, k: [1, 1] };
          continue;
        }
        if (M[c][c][0] !== M[c][c][1]) return { op: 'mul', i: c + 1, j: c + 1, k: fdiv([1, 1], M[c][c]) };
        for (var r2 = 0; r2 < 3; r2++) if (r2 !== c && !fz(M[r2][c])) return { op: 'add', i: r2 + 1, j: c + 1, k: fmul([-1, 1], M[r2][c]) };
      }
      return null;
    }
    function sysText(M) {
      return M.map(function (r) {
        var s = '', first = true;
        ['x', 'y', 'z'].forEach(function (v, c) {
          var a = r[c]; if (fz(a)) return;
          var abs = [Math.abs(a[0]), a[1]], neg = a[0] < 0;
          var co = (abs[0] === 1 && abs[1] === 1) ? '' : fs(abs);
          s += (first ? (neg ? '−' : '') : (neg ? ' − ' : ' + ')) + co + v; first = false;
        });
        if (first) s = '0';
        return s + ' = ' + fs(r[3]);
      }).join(';  ');
    }
    function state(M) {
      for (var r = 0; r < 3; r++) if (fz(M[r][0]) && fz(M[r][1]) && fz(M[r][2]) && !fz(M[r][3])) return 'vô nghiệm (xuất hiện dòng 0 = số khác 0)';
      var id = true; for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) if (M[a][b][0] !== (a === b ? 1 : 0) || M[a][b][1] !== 1) id = false;
      if (id) return 'nghiệm duy nhất: x = ' + fs(M[0][3]) + ', y = ' + fs(M[1][3]) + ', z = ' + fs(M[2][3]);
      var zero = M.some(function (r) { return fz(r[0]) && fz(r[1]) && fz(r[2]) && fz(r[3]); });
      return zero ? 'có dòng toàn 0: có thể vô số nghiệm' : 'chưa đưa về dạng đơn vị';
    }
    function refresh() {
      var M = st.M;
      var h = tag('Ma trận mở rộng [A | b]', '<table style="' + BR + '">' + M.map(function (r) { return '<tr>' + r.map(function (x, c) { return '<td style="padding:3px 10px;text-align:right;font-variant-numeric:tabular-nums;' + (c === 3 ? 'border-left:1px dashed currentColor;' : '') + '">' + fs(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>');
      h += '<div style="text-align:left;margin:8px auto;max-width:420px;font-size:.9em"><b>Các bước đã làm:</b> ' + (st.log.length ? st.log.map(function (s, n) { return (n + 1) + '. ' + s; }).join(' &nbsp; ') : '(chưa có)') + '</div>';
      H.innerHTML = h;
      out('sys', sysText(M)); out('n', String(st.log.length)); out('state', state(M));
    }
    reset();
    el.__debug = function () { return st; };
  });
})();
