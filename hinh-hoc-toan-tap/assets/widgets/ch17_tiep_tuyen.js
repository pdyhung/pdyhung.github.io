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

  GeoWidget.register('ch17_tiep_tuyen', function (ui, el) {
    var D = { R: 2.5, px: 5, py: 2, step: 4 };
    var st = { R: D.R, px: D.px, py: D.py, step: D.step };
    var MAXS = 4;
    var TXT = ['Cho đường tròn (O; R) và điểm P nằm ngoài đường tròn. Cần dựng tiếp tuyến qua P.', 'Nối O với P và dựng trung điểm M của OP (dựng trung trực của OP).', 'Vẽ đường tròn tâm M, bán kính MO (đường kính OP): cắt (O) tại hai điểm T₁ và T₂.', 'Vẽ các đường thẳng PT₁ và PT₂: đó là hai tiếp tuyến của (O) kẻ từ P.', 'Kiểm tra: góc OT₁P và OT₂P nội tiếp chắn nửa đường tròn đường kính OP nên vuông, tức tiếp tuyến vuông góc với bán kính tại tiếp điểm.'];
    var grp = ui.group('Điểm P');
    var inp = {};
    inp.px = ui.number({ label: 'x của P', value: st.px, min: -6, max: 8, step: 0.1, onChange: function (v) { st.px = v; moveP(); refresh(); } }, grp);
    inp.py = ui.number({ label: 'y của P', value: st.py, min: -6, max: 6, step: 0.1, onChange: function (v) { st.py = v; moveP(); refresh(); } }, grp);
    var sR = ui.slider({ label: 'Bán kính R của (O)', min: 0.5, max: 4, step: 0.1, value: st.R, decimals: 1, onInput: function (v) { st.R = v; refresh(); } });
    var S = stepUI(ui, st, function () { return MAXS; }, MAXS, refresh);
    ui.button(S.row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; inp.px.value = st.px; inp.py.value = st.py; sR.set(st.R); S.s.set(st.step); moveP(); refresh(); }, 'btn secondary');
    var out = ui.readout([['txt', 'Việc đang làm'], ['op', 'OP và điều kiện OP > R'], ['pt', 'PT₁ và PT₂'], ['form', 'Công thức √(OP² − R²)'], ['a1', 'Góc OT₁P và OT₂P'], ['a2', 'Góc T₁PT₂']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 6.5, 9, -6.5], axis: false, grid: false, aria: 'Dựng tiếp tuyến của đường tròn từ một điểm nằm ngoài' });
    var items = [], P;
    function G() {
      var O = [0, 0], p = [st.px, st.py], op = dist(O, p), g = { p: p, op: op, ok: op > st.R + 1e-6 };
      if (!g.ok) return g;
      g.M = [p[0] / 2, p[1] / 2];
      g.T1 = cc(O, st.R, g.M, op / 2, 1); g.T2 = cc(O, st.R, g.M, op / 2, -1);
      return g;
    }
    function ang(T, p) { var u = [-T[0], -T[1]], v = [p[0] - T[0], p[1] - T[1]]; return deg(Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1])))); }
    function moveP() { if (P) P.moveTo([st.px, st.py]); }
    function add(e, from) { items.push({ e: e, from: from }); return e; }
    function refresh() {
      var g = G();
      items.forEach(function (it) { it.e.setAttribute({ visible: g.ok && st.step >= it.from }); });
      out('txt', g.ok ? TXT[st.step] : 'P nằm trong hoặc trên đường tròn: không dựng được hai tiếp tuyến. Hãy đưa P ra xa hơn.');
      out('op', f(g.op) + (g.ok ? ' > ' : ' ≤ ') + f(st.R) + (g.ok ? ' (đạt)' : ' (chưa đạt)'));
      if (g.ok) {
        out('form', f(Math.sqrt(g.op * g.op - st.R * st.R)));
        out('pt', st.step >= 3 ? f(dist(g.p, g.T1)) + ' và ' + f(dist(g.p, g.T2)) : '– (chưa dựng)');
        out('a1', st.step >= 2 ? f(ang(g.T1, g.p)) + '° và ' + f(ang(g.T2, g.p)) + '°' : '–');
        var u = [g.T1[0] - g.p[0], g.T1[1] - g.p[1]], v = [g.T2[0] - g.p[0], g.T2[1] - g.p[1]];
        out('a2', st.step >= 3 ? f(deg(Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))))) + '°' : '–');
      } else { out('form', '–'); out('pt', '–'); out('a1', '–'); out('a2', '–'); }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      items = [];
      var gx = function (k) { return function () { var g = G(); return g.ok ? g[k][0] : 0; }; };
      var gy = function (k) { return function () { var g = G(); return g.ok ? g[k][1] : 0; }; };
      board.create('circle', [[0, 0], function () { return st.R; }], { strokeColor: C.blue, strokeWidth: 3, fillColor: C.fillBlue, highlight: false });
      mkP(board, 0, 0, 'O', C.blue);
      P = board.create('point', [st.px, st.py], { name: 'P', size: 4, color: C.orange, showInfobox: false });
      P.on('drag', function () { st.px = r1(P.X()); st.py = r1(P.Y()); inp.px.value = st.px; inp.py.value = st.py; refresh(); });
      add(board.create('segment', [[0, 0], P], { strokeColor: C.muted, dash: 2, strokeWidth: 2 }), 1);
      add(mkP(board, gx('M'), gy('M'), 'M', C.orange), 1);
      add(board.create('circle', [[gx('M'), gy('M')], function () { var g = G(); return g.ok ? g.op / 2 : 1; }], { strokeColor: C.orange, strokeWidth: 2, fillColor: 'none', highlight: false }), 2);
      add(mkP(board, gx('T1'), gy('T1'), 'T₁', C.green), 2);
      add(mkP(board, gx('T2'), gy('T2'), 'T₂', C.green), 2);
      ['T1', 'T2'].forEach(function (k) {
        add(board.create('line', [P, [gx(k), gy(k)]], { strokeColor: C.green, strokeWidth: 3 }), 3);
        add(board.create('segment', [[0, 0], [gx(k), gy(k)]], { strokeColor: C.purple, dash: 2, strokeWidth: 2 }), 4);
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
