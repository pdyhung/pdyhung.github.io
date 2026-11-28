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

  GeoWidget.register('ch17_sao_chep_goc', function (ui, el) {
    var D = { a: 50, r: 2.5, step: 4 };
    var st = { a: D.a, r: D.r, step: D.step };
    var O1 = [-3.5, -2], O2 = [4, -2], L = 4.5, MAXS = 4;
    var TXT = ['Cho góc xOy. Cần dựng góc x′O′y′ bằng nó.', 'Vẽ cung tâm O, bán kính r: cắt Ox tại M, Oy tại N.', 'Vẽ tia O′x′ rồi cung tâm O′, bán kính r: cắt O′x′ tại M′.', 'Vẽ cung tâm M′, bán kính MN: cắt cung trước tại N′.', 'Vẽ tia O′N′. Hai tam giác OMN và O′M′N′ bằng nhau (c.c.c) nên góc x′O′y′ = góc xOy.'];
    var sa = ui.slider({ label: 'Số đo góc xOy', min: 20, max: 160, step: 1, value: st.a, decimals: 0, unit: '°', onInput: function (v) { st.a = v; refresh(); } });
    var sr = ui.slider({ label: 'Bán kính compa r', min: 1, max: 4, step: 0.1, value: st.r, decimals: 1, onInput: function (v) { st.r = v; refresh(); } });
    var S = stepUI(ui, st, function () { return MAXS; }, MAXS, refresh);
    ui.button(S.row, '↺ Đặt lại', function () { st.a = D.a; st.r = D.r; st.step = D.step; sa.set(st.a); sr.set(st.r); S.s.set(st.step); refresh(); }, 'btn secondary');
    var out = ui.readout([['txt', 'Việc đang làm'], ['a', 'Góc cho trước ∠xOy'], ['a2', 'Góc dựng được ∠x′O′y′'], ['mn', 'Dây MN'], ['mn2', 'Dây M′N′'], ['r', 'OM = O′M′ = r']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8.5, 5, 9, -4.5], axis: false, grid: false, aria: 'Dựng góc bằng góc cho trước bằng thước và compa' });
    var items = [], N;
    function G() {
      var a = rad(st.a), r = st.r;
      var M = [O1[0] + r, O1[1]], Np = [O1[0] + r * Math.cos(a), O1[1] + r * Math.sin(a)];
      var M2 = [O2[0] + r, O2[1]], d = dist(M, Np);
      return { M: M, N: Np, M2: M2, N2: cc(O2, r, M2, d, 1), d: d };
    }
    function add(e, from) { items.push({ e: e, from: from }); return e; }
    function refresh() {
      var g = G();
      items.forEach(function (it) { it.e.setAttribute({ visible: st.step >= it.from }); });
      if (N) N.moveTo(g.N);
      out('txt', TXT[st.step]);
      out('a', f(st.a) + '°');
      out('r', f(st.r));
      out('mn', f(g.d));
      if (st.step >= 3 && g.N2) out('mn2', f(dist(g.M2, g.N2)));
      else out('mn2', '– (chưa dựng)');
      if (st.step >= 4 && g.N2) {
        var u = [g.M2[0] - O2[0], g.M2[1] - O2[1]], v = [g.N2[0] - O2[0], g.N2[1] - O2[1]];
        out('a2', f(deg(Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))))) + '°');
      } else out('a2', '– (chưa dựng xong)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      items = [];
      var c1 = function () { return O1; }, c2 = function () { return O2; };
      var rf = function () { return st.r; };
      var pO = mkP(board, O1[0], O1[1], 'O', C.blue), pO2 = mkP(board, O2[0], O2[1], 'O′', C.blue);
      board.create('segment', [[O1[0], O1[1]], [O1[0] + L, O1[1]]], { strokeColor: C.blue, strokeWidth: 3 });
      board.create('segment', [[O1[0], O1[1]], [function () { return O1[0] + L * Math.cos(rad(st.a)); }, function () { return O1[1] + L * Math.sin(rad(st.a)); }]], { strokeColor: C.blue, strokeWidth: 3 });
      mkP(board, O1[0] + L, O1[1], 'x', C.blue, { size: 1 });
      mkP(board, function () { return O1[0] + L * Math.cos(rad(st.a)); }, function () { return O1[1] + L * Math.sin(rad(st.a)); }, 'y', C.blue, { size: 1 });
      add(arcA(board, c1, rf, -0.12, function () { return rad(st.a) + 0.15; }, { strokeColor: C.orange, strokeWidth: 2 }), 1);
      add(mkP(board, function () { return G().M[0]; }, function () { return G().M[1]; }, 'M', C.orange), 1);
      N = add(board.create('point', G().N, { name: 'N', size: 4, color: C.orange, fixed: false, showInfobox: false }), 1);
      N.on('drag', function () {
        var dx = N.X() - O1[0], dy = N.Y() - O1[1];
        st.a = Math.max(20, Math.min(160, Math.round(deg(Math.atan2(dy, dx)))));
        st.r = Math.max(1, Math.min(4, r1(Math.hypot(dx, dy))));
        sa.set(st.a); sr.set(st.r); refresh();
      });
      add(board.create('segment', [[function () { return G().M[0]; }, function () { return G().M[1]; }], [function () { return G().N[0]; }, function () { return G().N[1]; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5 }), 1);
      add(board.create('segment', [[O2[0], O2[1]], [O2[0] + L, O2[1]]], { strokeColor: C.green, strokeWidth: 3 }), 2);
      add(mkP(board, O2[0] + L, O2[1], 'x′', C.green, { size: 1 }), 2);
      add(arcA(board, c2, rf, -0.12, function () { return rad(st.a) + 0.3; }, { strokeColor: C.orange, strokeWidth: 2 }), 2);
      add(mkP(board, function () { return G().M2[0]; }, function () { return G().M2[1]; }, 'M′', C.orange), 2);
      add(arcTo(board, function () { return G().M2; }, function () { return G().d; }, function () { return G().N2; }, 0.35, { strokeColor: C.purple, strokeWidth: 2 }), 3);
      add(mkP(board, function () { return G().N2[0]; }, function () { return G().N2[1]; }, 'N′', C.purple), 3);
      add(board.create('segment', [[function () { return G().M2[0]; }, function () { return G().M2[1]; }], [function () { return G().N2[0]; }, function () { return G().N2[1]; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5 }), 3);
      add(board.create('segment', [[O2[0], O2[1]], [function () { return O2[0] + L * Math.cos(rad(st.a)); }, function () { return O2[1] + L * Math.sin(rad(st.a)); }]], { strokeColor: C.green, strokeWidth: 3 }), 4);
      add(mkP(board, function () { return O2[0] + L * Math.cos(rad(st.a)); }, function () { return O2[1] + L * Math.sin(rad(st.a)); }, 'y′', C.green, { size: 1 }), 4);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
