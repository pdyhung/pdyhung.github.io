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

  GeoWidget.register('ch17_tam_duong_tron', function (ui, el) {
    var D = { mode: 'ngoai', ax: -4, ay: -2, bx: 3, by: -3, cx: 0, cy: 4, step: 4 };
    var st = {}; for (var k0 in D) st[k0] = D[k0];
    var MAXS = 4;
    var TXT = {
      ngoai: ['Cho tam giác ABC. Cần dựng đường tròn đi qua cả ba đỉnh.', 'Dựng đường trung trực của AB.', 'Dựng đường trung trực của BC: cắt trung trực AB tại O.', 'O cách đều A, B, C: vẽ đường tròn (O; OA), đó là đường tròn ngoại tiếp.', 'Kiểm tra: trung trực của AC cũng đi qua O (ba trung trực đồng quy).'],
      noi: ['Cho tam giác ABC. Cần dựng đường tròn tiếp xúc với cả ba cạnh.', 'Dựng tia phân giác của góc A.', 'Dựng tia phân giác của góc B: cắt phân giác A tại I.', 'I cách đều ba cạnh: vẽ đường tròn (I; r) với r là khoảng cách từ I đến một cạnh, đó là đường tròn nội tiếp.', 'Kiểm tra: phân giác của góc C cũng đi qua I (ba phân giác đồng quy).']
    };
    var sel = ui.select({ label: 'Đường tròn cần dựng', value: st.mode, options: [['ngoai', 'Ngoại tiếp (giao các trung trực)'], ['noi', 'Nội tiếp (giao các phân giác)']], onChange: function (v) { st.mode = v; refresh(); } });
    var grp = ui.group('Tọa độ ba đỉnh');
    var inp = {};
    [['ax', 'x của A'], ['ay', 'y của A'], ['bx', 'x của B'], ['by', 'y của B'], ['cx', 'x của C'], ['cy', 'y của C']].forEach(function (k) {
      inp[k[0]] = ui.number({ label: k[1], value: st[k[0]], min: -8, max: 8, step: 0.1, onChange: function (v) { st[k[0]] = v; moveV(); refresh(); } }, grp);
    });
    var S = stepUI(ui, st, function () { return MAXS; }, MAXS, refresh);
    ui.button(S.row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; sel.value = st.mode; for (var q in inp) inp[q].value = st[q]; S.s.set(st.step); moveV(); refresh(); }, 'btn secondary');
    var out = ui.readout([['txt', 'Việc đang làm'], ['sides', 'Ba cạnh a = BC, b = CA, c = AB'], ['S', 'Diện tích S'], ['o', 'OA, OB, OC'], ['R', 'R = abc/(4S)'], ['i', 'Khoảng cách từ I đến BC, CA, AB'], ['r', 'r = S/p (p: nửa chu vi)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 9, 10, -8], axis: false, grid: false, aria: 'Dựng đường tròn ngoại tiếp và nội tiếp tam giác' });
    var items = [], PA, PB, PC;
    var cross = function (u, v) { return u[0] * v[1] - u[1] * v[0]; };
    function G() {
      var A = [st.ax, st.ay], Bv = [st.bx, st.by], Cv = [st.cx, st.cy];
      var a = dist(Bv, Cv), b = dist(Cv, A), c = dist(A, Bv);
      var S = Math.abs(cross([Bv[0] - A[0], Bv[1] - A[1]], [Cv[0] - A[0], Cv[1] - A[1]])) / 2;
      var g = { A: A, B: Bv, C: Cv, a: a, b: b, c: c, S: S, ok: S > 0.2 };
      if (!g.ok) return g;
      var d = 2 * (A[0] * (Bv[1] - Cv[1]) + Bv[0] * (Cv[1] - A[1]) + Cv[0] * (A[1] - Bv[1]));
      var a2 = A[0] * A[0] + A[1] * A[1], b2 = Bv[0] * Bv[0] + Bv[1] * Bv[1], c2 = Cv[0] * Cv[0] + Cv[1] * Cv[1];
      g.O = [(a2 * (Bv[1] - Cv[1]) + b2 * (Cv[1] - A[1]) + c2 * (A[1] - Bv[1])) / d, (a2 * (Cv[0] - Bv[0]) + b2 * (A[0] - Cv[0]) + c2 * (Bv[0] - A[0])) / d];
      g.R = dist(g.O, A);
      var p = a + b + c;
      g.I = [(a * A[0] + b * Bv[0] + c * Cv[0]) / p, (a * A[1] + b * Bv[1] + c * Cv[1]) / p];
      g.r = 2 * S / p;
      return g;
    }
    function dLine(P, U, V) { return Math.abs(cross([V[0] - U[0], V[1] - U[1]], [P[0] - U[0], P[1] - U[1]])) / dist(U, V); }
    function foot(P, U, V) { var e = [V[0] - U[0], V[1] - U[1]], t = ((P[0] - U[0]) * e[0] + (P[1] - U[1]) * e[1]) / (e[0] * e[0] + e[1] * e[1]); return [U[0] + t * e[0], U[1] + t * e[1]]; }
    function moveV() { if (PA) { PA.moveTo([st.ax, st.ay]); PB.moveTo([st.bx, st.by]); PC.moveTo([st.cx, st.cy]); } }
    function add(e, mode, from) { items.push({ e: e, mode: mode, from: from }); return e; }
    function refresh() {
      var g = G();
      items.forEach(function (it) { it.e.setAttribute({ visible: g.ok && it.mode === st.mode && st.step >= it.from }); });
      out('txt', g.ok ? TXT[st.mode][st.step] : 'Ba điểm A, B, C gần thẳng hàng: không có tam giác. Hãy kéo một đỉnh ra xa.');
      out('sides', f(g.a) + '; ' + f(g.b) + '; ' + f(g.c));
      out('S', f(g.S));
      if (!g.ok) { out('o', '–'); out('R', '–'); out('i', '–'); out('r', '–'); }
      else {
        out('o', f(dist(g.O, g.A)) + '; ' + f(dist(g.O, g.B)) + '; ' + f(dist(g.O, g.C)));
        out('R', f(g.a * g.b * g.c / (4 * g.S)));
        out('i', f(dLine(g.I, g.B, g.C)) + '; ' + f(dLine(g.I, g.C, g.A)) + '; ' + f(dLine(g.I, g.A, g.B)));
        out('r', f(g.S / ((g.a + g.b + g.c) / 2)));
      }
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      items = [];
      var gx = function (fn) { return function () { var g = G(); return g.ok ? fn(g)[0] : 0; }; };
      var gy = function (fn) { return function () { var g = G(); return g.ok ? fn(g)[1] : 0; }; };
      var mk = function (name, kx, ky) {
        var P = board.create('point', [st[kx], st[ky]], { name: name, size: 4, color: C.blue, showInfobox: false });
        P.on('drag', function () { st[kx] = r1(P.X()); st[ky] = r1(P.Y()); inp[kx].value = st[kx]; inp[ky].value = st[ky]; refresh(); });
        return P;
      };
      PA = mk('A', 'ax', 'ay'); PB = mk('B', 'bx', 'by'); PC = mk('C', 'cx', 'cy');
      board.create('polygon', [PA, PB, PC], { vertices: { visible: false }, borders: { strokeColor: C.blue, strokeWidth: 3 }, fillColor: C.fillBlue, withLabel: false, highlight: false });
      // trung trực
      var tt = function (U, V, from) {
        var mid = function (g) { return [(g[U][0] + g[V][0]) / 2, (g[U][1] + g[V][1]) / 2]; };
        add(board.create('line', [[gx(mid), gy(mid)], [function () { var g = G(); return g.ok ? mid(g)[0] - (g[V][1] - g[U][1]) : 1; }, function () { var g = G(); return g.ok ? mid(g)[1] + (g[V][0] - g[U][0]) : 1; }]], { strokeColor: C.orange, strokeWidth: 2 }), 'ngoai', from);
        add(mkP(board, gx(mid), gy(mid), '', C.orange, { size: 2 }), 'ngoai', from);
      };
      tt('A', 'B', 1); tt('B', 'C', 2); tt('C', 'A', 4);
      var Of = function (g) { return g.O; };
      add(mkP(board, gx(Of), gy(Of), 'O', C.green), 'ngoai', 3);
      add(board.create('circle', [[gx(Of), gy(Of)], function () { var g = G(); return g.ok ? g.R : 1; }], { strokeColor: C.green, strokeWidth: 3, fillColor: 'none', highlight: false }), 'ngoai', 3);
      // phân giác
      var pg = function (V, U, W, from) {
        var dirv = function (g) { var u = [g[U][0] - g[V][0], g[U][1] - g[V][1]], w = [g[W][0] - g[V][0], g[W][1] - g[V][1]], lu = Math.hypot(u[0], u[1]), lw = Math.hypot(w[0], w[1]); return [u[0] / lu + w[0] / lw, u[1] / lu + w[1] / lw]; };
        add(board.create('line', [[gx(function (g) { return g[V]; }), gy(function (g) { return g[V]; })], [function () { var g = G(); return g.ok ? g[V][0] + dirv(g)[0] : 1; }, function () { var g = G(); return g.ok ? g[V][1] + dirv(g)[1] : 1; }]], { straightFirst: false, strokeColor: C.purple, strokeWidth: 2 }), 'noi', from);
      };
      pg('A', 'B', 'C', 1); pg('B', 'C', 'A', 2); pg('C', 'A', 'B', 4);
      var If = function (g) { return g.I; };
      add(mkP(board, gx(If), gy(If), 'I', C.green), 'noi', 3);
      add(board.create('circle', [[gx(If), gy(If)], function () { var g = G(); return g.ok ? g.r : 1; }], { strokeColor: C.green, strokeWidth: 3, fillColor: 'none', highlight: false }), 'noi', 3);
      [['B', 'C'], ['C', 'A'], ['A', 'B']].forEach(function (e) {
        var ft = function (g) { return foot(g.I, g[e[0]], g[e[1]]); };
        add(mkP(board, gx(ft), gy(ft), '', C.green, { size: 2 }), 'noi', 3);
        add(board.create('segment', [[gx(If), gy(If)], [gx(ft), gy(ft)]], { strokeColor: C.green, dash: 2, strokeWidth: 1.5 }), 'noi', 3);
      });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
