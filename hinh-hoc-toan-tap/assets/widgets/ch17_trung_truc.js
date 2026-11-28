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

  GeoWidget.register('ch17_trung_truc', function (ui, el) {
    var D = { ax: -4, ay: -1, bx: 3, by: 1, r: 5, step: 3 };
    var st = { ax: D.ax, ay: D.ay, bx: D.bx, by: D.by, r: D.r, step: D.step };
    var MAXS = 3;
    var TXT = ['Cho đoạn thẳng AB. Cần dựng đường trung trực của AB.', 'Vẽ cung tâm A, bán kính r > AB/2.', 'Vẽ cung tâm B, cùng bán kính r: hai cung cắt nhau tại P và Q.', 'Nối P với Q: PQ là trung trực của AB, cắt AB tại trung điểm M.'];
    var grp = ui.group('Tọa độ A, B');
    var inp = {};
    [['ax', 'x của A'], ['ay', 'y của A'], ['bx', 'x của B'], ['by', 'y của B']].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: -7, max: 7, step: 0.1, onChange: function (v) { st[k[0]] = v; moveAB(); refresh(); } }, grp);
    });
    var sr = ui.slider({ label: 'Bán kính compa r', min: 1, max: 10, step: 0.1, value: st.r, decimals: 1, onInput: function (v) { st.r = v; refresh(); } });
    var S = stepUI(ui, st, function () { return MAXS; }, MAXS, refresh);
    ui.button(S.row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; for (var q in inp) inp[q].value = st[q]; sr.set(st.r); S.s.set(st.step); moveAB(); refresh(); }, 'btn secondary');
    var out = ui.readout([['txt', 'Việc đang làm'], ['ab', 'Độ dài AB'], ['cond', 'Điều kiện r > AB/2'], ['m', 'MA và MB (M là giao PQ với AB)'], ['p', 'PA và PB'], ['ang', 'Góc giữa PQ và AB']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 6, 8, -6], axis: true, grid: true, aria: 'Dựng đường trung trực của đoạn thẳng AB' });
    var items = [], A, Bp;
    function G() {
      var a = [st.ax, st.ay], b = [st.bx, st.by], d = dist(a, b), r = st.r;
      var g = { a: a, b: b, d: d, ok: d > 1e-6 && r > d / 2 + 1e-9, dir: Math.atan2(b[1] - a[1], b[0] - a[0]) };
      if (g.ok) {
        g.P = cc(a, r, b, r, 1); g.Q = cc(a, r, b, r, -1);
        var ux = b[0] - a[0], uy = b[1] - a[1], vx = g.Q[0] - g.P[0], vy = g.Q[1] - g.P[1];
        var t = ((g.P[0] - a[0]) * vy - (g.P[1] - a[1]) * vx) / (ux * vy - uy * vx);
        g.M = [a[0] + t * ux, a[1] + t * uy];
        g.ang = deg(Math.acos(Math.abs(ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy))));
      }
      return g;
    }
    function moveAB() { if (A) { A.moveTo([st.ax, st.ay]); Bp.moveTo([st.bx, st.by]); } }
    function add(e, from, needOk) { items.push({ e: e, from: from, ok: needOk }); return e; }
    function refresh() {
      var g = G();
      items.forEach(function (it) { it.e.setAttribute({ visible: st.step >= it.from && (!it.ok || g.ok) }); });
      out('txt', TXT[st.step] + (g.ok ? '' : ' (r quá nhỏ: hai cung không cắt nhau, hãy tăng r)'));
      out('ab', f(g.d));
      out('cond', 'r = ' + f(st.r) + (g.ok ? ' > ' : ' ≤ ') + f(g.d / 2) + (g.ok ? ' (đạt)' : ' (chưa đạt)'));
      if (g.ok && st.step >= 3) {
        out('m', f(dist(g.M, g.a)) + ' và ' + f(dist(g.M, g.b)));
        out('ang', f(g.ang) + '°');
      } else { out('m', '– (chưa dựng xong)'); out('ang', '–'); }
      if (g.ok && st.step >= 2) out('p', f(dist(g.P, g.a)) + ' và ' + f(dist(g.P, g.b))); else out('p', '–');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      items = [];
      var ca = function () { return [st.ax, st.ay]; }, cb = function () { return [st.bx, st.by]; }, rf = function () { return st.r; };
      var hh = function () { var d = G().d; return Math.acos(Math.min(1, d / (2 * st.r))) + 0.35; };
      A = board.create('point', [st.ax, st.ay], { name: 'A', size: 4, color: C.blue, showInfobox: false });
      Bp = board.create('point', [st.bx, st.by], { name: 'B', size: 4, color: C.blue, showInfobox: false });
      A.on('drag', function () { st.ax = r1(A.X()); st.ay = r1(A.Y()); inp.ax.value = st.ax; inp.ay.value = st.ay; refresh(); });
      Bp.on('drag', function () { st.bx = r1(Bp.X()); st.by = r1(Bp.Y()); inp.bx.value = st.bx; inp.by.value = st.by; refresh(); });
      board.create('segment', [A, Bp], { strokeColor: C.blue, strokeWidth: 3 });
      add(arcA(board, ca, rf, function () { return G().dir - hh(); }, function () { return G().dir + hh(); }, { strokeColor: C.orange, strokeWidth: 2 }), 1);
      add(arcA(board, cb, rf, function () { return G().dir + Math.PI - hh(); }, function () { return G().dir + Math.PI + hh(); }, { strokeColor: C.purple, strokeWidth: 2 }), 2);
      add(mkP(board, function () { return G().ok ? G().P[0] : 0; }, function () { return G().ok ? G().P[1] : 0; }, 'P', C.green), 2, true);
      add(mkP(board, function () { return G().ok ? G().Q[0] : 0; }, function () { return G().ok ? G().Q[1] : 0; }, 'Q', C.green), 2, true);
      add(board.create('line', [[function () { return G().ok ? G().P[0] : 0; }, function () { return G().ok ? G().P[1] : 0; }], [function () { return G().ok ? G().Q[0] : 1; }, function () { return G().ok ? G().Q[1] : 1; }]], { strokeColor: C.green, strokeWidth: 3 }), 3, true);
      add(mkP(board, function () { return G().ok ? G().M[0] : 0; }, function () { return G().ok ? G().M[1] : 0; }, 'M', C.green), 3, true);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
