/* ch12_gram_schmidt.js — Gram–Schmidt từng bước trong R³ với 2 hoặc 3 vectơ nhập được. */
(function () {
  'use strict';
  var f = function (x) { if (Math.abs(x) < 0.005) x = 0; return String(+x.toFixed(2)).replace('.', ',').replace(/^-/, '−'); };
  var tx = function (x) { if (Math.abs(x) < 0.005) x = 0; return String(+x.toFixed(2)).replace('.', '{,}'); };
  function t3(v) { return '(' + v.map(f).join('; ') + ')'; }
  function col(v) { return '\\begin{bmatrix}' + v.map(tx).join('\\\\') + '\\end{bmatrix}'; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function sc(k, a) { return [k * a[0], k * a[1], k * a[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  var DEF = [[1, 2, 2], [3, 0, 3], [5, 1, 1]];
  var COLORS = [0x1f6feb, 0xe8590c, 0x8250df];

  GeoWidget.register('ch12_gram_schmidt', function (ui, el) {
    var st = { v: DEF.map(function (r) { return r.slice(); }), k: 3, step: 0 };
    var sel = ui.select({ label: 'Số vectơ', value: '3', options: [['2', '2 vectơ'], ['3', '3 vectơ']], onChange: function (v) { st.k = +v; if (st.step > last()) st.step = last(); rebuild(); } });
    var inp = [], groups = [];
    ['v₁ (xanh dương)', 'v₂ (cam)', 'v₃ (tím)'].forEach(function (name, i) {
      var g = ui.group(name); groups.push(g);
      ['x', 'y', 'z'].forEach(function (n, j) { inp.push([i, j, ui.number({ label: n, value: st.v[i][j], min: -5, max: 5, step: 1, onChange: function (v) { st.v[i][j] = v; rebuild(); } }, g)]); });
    });
    var row = ui.row('Các bước');
    ui.button(row, '◀ Trước', function () { if (st.step > 0) st.step--; rebuild(); }, 'btn secondary');
    ui.button(row, 'Sau ▶', function () { if (st.step < last()) st.step++; rebuild(); }, 'btn');
    ui.button(ui.row(), '↺ Đặt lại', function () {
      st.v = DEF.map(function (r) { return r.slice(); }); st.k = 3; st.step = 0; sel.value = '3';
      inp.forEach(function (q) { q[2].value = st.v[q[0]][q[1]]; q[2].classList.remove('invalid'); }); rebuild();
    }, 'btn secondary');
    var out = ui.readout([['s', 'Bước'], ['y', 'Vectơ y vừa tính'], ['u1', 'u₁'], ['u2', 'u₂'], ['u3', 'u₃']]);
    var S = GeoWidget.scene3d(ui, { aria: 'Quá trình Gram–Schmidt trong không gian' }), g = null;
    var P = LA.panel(ui);
    function last() { return 2 * st.k - 1; }

    /* Tính toàn bộ: proj[i], y[i], u[i] (u = null nếu y = 0) */
    function run() {
      var R = [];
      for (var i = 0; i < st.k; i++) {
        var p = [0, 0, 0];
        R.forEach(function (r) { if (r.u) { var c = dot(st.v[i], r.u), t = sc(c, r.u); p = [p[0] + t[0], p[1] + t[1], p[2] + t[2]]; } });
        var y = sub(st.v[i], p), n = Math.sqrt(dot(y, y));
        R.push({ p: p, y: y, n: n, u: n > 1e-8 ? sc(1 / n, y) : null });
      }
      return R;
    }
    /* bước 0: dữ liệu; bước 1: u1; bước 2i (i ≥ 1): y_{i+1}; bước 2i+1: u_{i+1} */
    function rebuild() {
      groups[2].style.display = st.k === 3 ? '' : 'none';
      var R = run(), s = st.step;
      var done = s === 0 ? 0 : Math.floor((s + 1) / 2);
      var mid = s >= 2 && s % 2 === 0 ? s / 2 : -1;
      var msg, ytxt = '—';
      if (s === 0) msg = '<p>Dữ liệu ban đầu. Bấm <b>Sau ▶</b> để trực chuẩn hóa từng vectơ.</p>';
      else if (mid >= 0) {
        var r = R[mid], k = mid + 1; ytxt = t3(r.y);
        var terms = []; for (var j = 0; j < mid; j++) if (R[j].u) terms.push('(\\vec v_' + k + ' \\cdot \\hat u_' + (j + 1) + ')\\hat u_' + (j + 1));
        msg = '<p>Bỏ khỏi $\\vec v_' + k + '$ phần đã nằm trong các hướng cũ (xanh lá), giữ phần vuông góc (đỏ):</p>$$\\vec y_' + k + ' = \\vec v_' + k + (terms.length ? ' - ' + terms.join(' - ') : '') + ' \\approx ' + col(r.y) + '$$' +
          (r.u ? '' : '<p>$\\vec y_' + k + ' = \\vec 0$: vectơ này phụ thuộc tuyến tính vào các vectơ trước, không tạo hướng mới. Bỏ qua nó.</p>');
      } else {
        var i = done - 1, q = R[i]; ytxt = t3(q.y);
        msg = q.u ? '<p>Chia cho độ dài để được vectơ đơn vị:</p>$$\\hat u_' + (i + 1) + ' = \\frac{1}{' + tx(q.n) + '}' + col(q.y) + ' \\approx ' + col(q.u) + '$$'
          : '<p>Phần vuông góc bằng $\\vec 0$ nên không có $\\hat u_' + (i + 1) + '$.</p>';
      }
      out('s', s + ' / ' + last()); out('y', ytxt);
      [0, 1, 2].forEach(function (i) { out('u' + (i + 1), i < done && R[i] && R[i].u ? t3(R[i].u) : '—'); });
      P(msg);
      if (!S) return;
      if (g) S.dispose(g); g = new S.T.Group(); S.scene.add(g);
      LA.axes3(S, 5.2, g);
      var O = [0, 0, 0];
      function lab(t, v) { var n = Math.sqrt(dot(v, v)) || 1; g.add(S.label(t, LA.p3(sc(1 + 0.45 / n, v)), 0.23)); }
      for (var a = 0; a < st.k; a++) {
        if (a < done && a !== mid) continue;
        LA.arrow3(S, O, st.v[a], COLORS[a], g, 0.024); if (dot(st.v[a], st.v[a])) lab('v' + '₁₂₃'[a], st.v[a]);
      }
      for (var b = 0; b < done; b++) if (R[b].u) { LA.arrow3(S, O, R[b].u, 0x0f9d8a, g, 0.05); lab('u' + '₁₂₃'[b], R[b].u); }
      var us = R.slice(0, done).filter(function (r) { return r.u; }).map(function (r) { return r.u; });
      if (us.length === 2) LA.plane3(S, O, us[0], us[1], 3.4, 0x3b82f6, 0.22, g);
      else if (us.length === 1) g.add(S.line(LA.p3(sc(-4.5, us[0])), LA.p3(sc(4.5, us[0])), { dashed: true, color: 0x3b82f6 }));
      if (mid >= 0) {
        var m = R[mid];
        LA.arrow3(S, O, m.p, 0x1a7f37, g, 0.022);
        LA.arrow3(S, m.p, st.v[mid], 0xcf222e, g, 0.026);
        if (m.n > 1e-8) { LA.arrow3(S, O, m.y, 0xcf222e, g, 0.018); lab('y' + '₁₂₃'[mid], m.y); }
      }
    }
    if (S) { S.setView(4.8, -3, { reset: true, cell: 1 }); S.onTheme(rebuild); }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
