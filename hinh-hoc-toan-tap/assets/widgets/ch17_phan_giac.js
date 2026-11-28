(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var rad = function (d) { return d * Math.PI / 180; };
  var deg = function (r) { return r * 180 / Math.PI; };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var dist = function (p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); };
  /* giao của hai đường tròn (a, ra) và (b, rb); s = +1: giao điểm bên trái chiều a→b, -1: bên phải */
  function cc(a, ra, b, rb, s) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d < 1e-9) return null;
    var x = (ra * ra - rb * rb + d * d) / (2 * d), h2 = ra * ra - x * x;
    if (h2 < 0) return null;
    var h = Math.sqrt(h2) * s;
    return [a[0] + (dx * x - dy * h) / d, a[1] + (dy * x + dx * h) / d];
  }
  function mkP(board, fx, fy, name, col, o) {
    return board.create('point', [fx, fy], Object.assign({ name: name || '', withLabel: !!name, size: 3, color: col, fixed: true, showInfobox: false }, o || {}));
  }
  function arcA(board, cf, rf, a0, a1, o) {
    return board.create('curve', [
      function (u) { return cf()[0] + rf() * Math.cos(u); },
      function (u) { return cf()[1] + rf() * Math.sin(u); }, a0, a1], o);
  }
  function arcTo(board, cf, rf, tf, half, o) {
    var ang = function () { var c = cf(), t = tf(); return t ? Math.atan2(t[1] - c[1], t[0] - c[0]) : 0; };
    return arcA(board, cf, rf, function () { return ang() - half; }, function () { return ang() + half; }, o);
  }
  function stepUI(ui, st, getMax, max, refresh) {
    var s = ui.slider({ label: 'Bước dựng', min: 0, max: max, step: 1, value: st.step, decimals: 0, onInput: function (v) { st.step = Math.min(Math.round(v), getMax()); refresh(); } });
    var row = ui.row();
    ui.button(row, '‹ Quay lại', function () { st.step = Math.max(0, st.step - 1); s.set(st.step); refresh(); }, 'chip');
    ui.button(row, 'Bước tiếp ›', function () { st.step = Math.min(getMax(), st.step + 1); s.set(st.step); refresh(); }, 'chip');
    return { s: s, row: row };
  }

  GeoWidget.register('ch17_phan_giac', function (ui, el) {
    var D = { a: 70, r1: 3, r2: 3.5, step: 3 };
    var st = { a: D.a, r1: D.r1, r2: D.r2, step: D.step };
    var O = [-1, -3], L = 7.5, MAXS = 3;
    var TXT = ['Cho góc xOy. Cần dựng tia phân giác của góc đó.', 'Vẽ cung tâm O, bán kính r₁: cắt Ox tại M, Oy tại N.', 'Vẽ hai cung cùng bán kính r₂ (r₂ > MN/2), tâm M và tâm N: chúng cắt nhau tại P.', 'Vẽ tia OP: đó là tia phân giác của góc xOy.'];
    var sa = ui.slider({ label: 'Số đo góc xOy', min: 20, max: 170, step: 1, value: st.a, decimals: 0, unit: '°', onInput: function (v) { st.a = v; refresh(); } });
    var s1 = ui.slider({ label: 'Bán kính r₁ (cung tâm O)', min: 1, max: 5, step: 0.1, value: st.r1, decimals: 1, onInput: function (v) { st.r1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Bán kính r₂ (cung tâm M, N)', min: 1, max: 8, step: 0.1, value: st.r2, decimals: 1, onInput: function (v) { st.r2 = v; refresh(); } });
    var S = stepUI(ui, st, function () { return MAXS; }, MAXS, refresh);
    ui.button(S.row, '↺ Đặt lại', function () { st.a = D.a; st.r1 = D.r1; st.r2 = D.r2; st.step = D.step; sa.set(st.a); s1.set(st.r1); s2.set(st.r2); S.s.set(st.step); refresh(); }, 'btn secondary');
    var out = ui.readout([['txt', 'Việc đang làm'], ['a', 'Góc xOy'], ['mn', 'MN và điều kiện r₂ > MN/2'], ['a1', 'Góc xOP'], ['a2', 'Góc POy'], ['d', 'PM và PN']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9.5, 6, 8.5, -6], axis: false, grid: false, aria: 'Dựng tia phân giác của một góc' });
    var items = [], Y;
    function G() {
      var a = rad(st.a), r = st.r1;
      var M = [O[0] + r, O[1]], N = [O[0] + r * Math.cos(a), O[1] + r * Math.sin(a)], d = dist(M, N);
      var g = { M: M, N: N, d: d, ok: st.r2 > d / 2 + 1e-9 };
      g.P = g.ok ? cc(M, st.r2, N, st.r2, -1) : null;
      return g;
    }
    function add(e, from, needOk) { items.push({ e: e, from: from, ok: needOk }); return e; }
    function refresh() {
      var g = G();
      items.forEach(function (it) { it.e.setAttribute({ visible: st.step >= it.from && (!it.ok || g.ok) }); });
      if (Y) Y.moveTo([O[0] + L * Math.cos(rad(st.a)), O[1] + L * Math.sin(rad(st.a))]);
      out('txt', TXT[st.step] + (g.ok ? '' : ' (r₂ quá nhỏ: hai cung không cắt nhau)'));
      out('a', f(st.a) + '°');
      out('mn', f(g.d) + (g.ok ? '; r₂ = ' + f(st.r2) + ' > ' + f(g.d / 2) + ' (đạt)' : '; r₂ = ' + f(st.r2) + ' ≤ ' + f(g.d / 2) + ' (chưa đạt)'));
      if (g.ok && st.step >= 3) {
        var ang = function (q) { return Math.atan2(q[1] - O[1], q[0] - O[0]); };
        out('a1', f(deg(ang(g.P) - ang(g.M))) + '°');
        out('a2', f(deg(ang(g.N) - ang(g.P))) + '°');
      } else { out('a1', '– (chưa dựng xong)'); out('a2', '–'); }
      if (g.ok && st.step >= 2) out('d', f(dist(g.P, g.M)) + ' và ' + f(dist(g.P, g.N))); else out('d', '–');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      items = [];
      var co = function () { return O; }, r1f = function () { return st.r1; }, r2f = function () { return st.r2; };
      var cM = function () { return G().M; }, cN = function () { return G().N; };
      var Pf = function () { return G().P; };
      mkP(board, O[0], O[1], 'O', C.blue);
      board.create('segment', [[O[0], O[1]], [O[0] + L, O[1]]], { strokeColor: C.blue, strokeWidth: 3 });
      Y = board.create('point', [O[0] + L * Math.cos(rad(st.a)), O[1] + L * Math.sin(rad(st.a))], { name: 'y', size: 4, color: C.blue, showInfobox: false });
      Y.on('drag', function () {
        st.a = Math.max(20, Math.min(170, Math.round(deg(Math.atan2(Y.Y() - O[1], Y.X() - O[0])))));
        sa.set(st.a); refresh();
      });
      board.create('segment', [[O[0], O[1]], Y], { strokeColor: C.blue, strokeWidth: 3 });
      mkP(board, O[0] + L, O[1], 'x', C.blue, { size: 1 });
      add(arcA(board, co, r1f, -0.12, function () { return rad(st.a) + 0.15; }, { strokeColor: C.orange, strokeWidth: 2 }), 1);
      add(mkP(board, function () { return G().M[0]; }, function () { return G().M[1]; }, 'M', C.orange), 1);
      add(mkP(board, function () { return G().N[0]; }, function () { return G().N[1]; }, 'N', C.orange), 1);
      add(arcTo(board, cM, r2f, Pf, 0.4, { strokeColor: C.purple, strokeWidth: 2 }), 2, true);
      add(arcTo(board, cN, r2f, Pf, 0.4, { strokeColor: C.purple, strokeWidth: 2 }), 2, true);
      add(mkP(board, function () { return G().ok ? G().P[0] : 0; }, function () { return G().ok ? G().P[1] : 0; }, 'P', C.green), 2, true);
      add(board.create('line', [[O[0], O[1]], [function () { return G().ok ? G().P[0] : O[0] + 1; }, function () { return G().ok ? G().P[1] : O[1]; }]], { straightFirst: false, strokeColor: C.green, strokeWidth: 3 }), 3, true);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
