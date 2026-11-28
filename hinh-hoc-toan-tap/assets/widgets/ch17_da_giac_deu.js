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

  GeoWidget.register('ch17_da_giac_deu', function (ui, el) {
    var D = { n: '6', R: 3, phi: 0, step: 6 };
    var st = { n: D.n, R: D.R, phi: D.phi, step: D.step };
    var MAXN = { '6': 6, '3': 4, '4': 4 };
    var maxS = function () { return MAXN[st.n]; };
    var TXT = {
      '6': ['Cho đường tròn (O; R) và điểm A trên đường tròn. Cần dựng lục giác đều nội tiếp.', 'Đặt compa mở bằng R, tâm A: cắt đường tròn tại B.', 'Tâm B, cùng độ mở R: cắt đường tròn tại C.', 'Tâm C: cắt đường tròn tại D.', 'Tâm D: cắt đường tròn tại E.', 'Tâm E: cắt đường tròn tại F.', 'Nối A, B, C, D, E, F: lục giác đều ABCDEF. Mỗi cạnh bằng R.'],
      '3': ['Cho đường tròn (O; R) và điểm A trên đường tròn. Cần dựng tam giác đều nội tiếp.', 'Compa mở bằng R, tâm A: cắt đường tròn tại hai điểm M và N.', 'Tâm M, cùng độ mở R: cắt đường tròn tại B (cách A hai cung 60°).', 'Tâm N: cắt đường tròn tại C.', 'Nối A, B, C: tam giác đều ABC. Mỗi cạnh bằng R√3.'],
      '4': ['Cho đường tròn (O; R) và điểm A trên đường tròn. Cần dựng hình vuông nội tiếp.', 'Vẽ đường kính AC (nối A với O rồi kéo dài cắt đường tròn tại C).', 'Dựng trung trực của AC: vẽ hai cung cùng bán kính 1,5R, tâm A và tâm C, cắt nhau tại P và Q.', 'Đường thẳng PQ cắt đường tròn tại B và D (hai đường kính AC, BD vuông góc).', 'Nối A, B, C, D: hình vuông ABCD. Mỗi cạnh bằng R√2.']
    };
    var sel = ui.select({ label: 'Đa giác', value: st.n, options: [['6', 'Lục giác đều'], ['3', 'Tam giác đều'], ['4', 'Hình vuông']], onChange: function (v) { st.n = v; st.step = maxS(); S.s.set(st.step); refresh(); } });
    var sR = ui.slider({ label: 'Bán kính R', min: 1, max: 5, step: 0.1, value: st.R, decimals: 1, onInput: function (v) { st.R = v; refresh(); } });
    var sp = ui.slider({ label: 'Vị trí điểm A (góc so với trục Ox)', min: 0, max: 359, step: 1, value: st.phi, decimals: 0, unit: '°', onInput: function (v) { st.phi = v; refresh(); } });
    var S = stepUI(ui, st, maxS, 6, refresh);
    ui.button(S.row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; sel.value = st.n; sR.set(st.R); sp.set(st.phi); S.s.set(st.step); refresh(); }, 'btn secondary');
    var out = ui.readout([['txt', 'Việc đang làm'], ['side', 'Cạnh đo trên hình'], ['form', 'Cạnh theo công thức 2R·sin(180°/n)'], ['ctr', 'Góc ở tâm'], ['int', 'Góc ở đỉnh'], ['per', 'Chu vi'], ['area', 'Diện tích']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5.5, 7, -5.5], axis: false, grid: false, aria: 'Dựng đa giác đều nội tiếp đường tròn bằng thước và compa' });
    var items = [], A;
    var V = function (dg, k) { var a = rad(st.phi + dg), r = (k == null ? 1 : k) * st.R; return [r * Math.cos(a), r * Math.sin(a)]; };
    function refresh() {
      items.forEach(function (it) { it.e.setAttribute({ visible: it.mode === st.n && st.step >= it.from }); });
      if (A) A.moveTo(V(0));
      var n = +st.n, done = st.step >= maxS();
      var edge = { '6': 60, '3': 120, '4': 90 }[st.n];
      out('txt', TXT[st.n][st.step]);
      out('side', done ? f(dist(V(0), V(edge))) : '– (chưa dựng xong)');
      out('form', f(2 * st.R * Math.sin(Math.PI / n)));
      out('ctr', f(360 / n) + '°');
      out('int', f((n - 2) * 180 / n) + '°');
      out('per', done ? f(n * dist(V(0), V(edge))) : '–');
      out('area', done ? f(n / 2 * st.R * st.R * Math.sin(2 * Math.PI / n)) : '–');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      items = [];
      function add(e, mode, from) { items.push({ e: e, mode: mode, from: from }); return e; }
      var O = function () { return [0, 0]; }, Rf = function () { return st.R; };
      var px = function (dg, k) { return function () { return V(dg, k)[0]; }; }, py = function (dg, k) { return function () { return V(dg, k)[1]; }; };
      var cen = function (dg) { return function () { return V(dg); }; };
      var tg = function (dg) { return function () { return V(dg); }; };
      var seg = function (a, b, col, o) { return board.create('segment', [[px(a), py(a)], [px(b), py(b)]], Object.assign({ strokeColor: col, strokeWidth: 3 }, o || {})); };
      board.create('circle', [[0, 0], Rf], { strokeColor: C.blue, strokeWidth: 2, fillColor: 'none', highlight: false });
      mkP(board, 0, 0, 'O', C.muted, { size: 2 });
      A = board.create('point', V(0), { name: 'A', size: 4, color: C.blue, showInfobox: false });
      A.on('drag', function () { st.phi = ((Math.round(deg(Math.atan2(A.Y(), A.X()))) % 360) + 360) % 360; sp.set(st.phi); refresh(); });
      // lục giác
      var nm = ['A', 'B', 'C', 'D', 'E', 'F'];
      for (var i = 1; i <= 5; i++) {
        add(arcTo(board, cen((i - 1) * 60), Rf, tg(i * 60), 0.5, { strokeColor: C.orange, strokeWidth: 1.5 }), '6', i);
        add(mkP(board, px(i * 60), py(i * 60), nm[i], C.green), '6', i);
      }
      for (var j = 0; j < 6; j++) add(seg(j * 60, (j + 1) * 60, C.green), '6', 6);
      // tam giác
      add(arcTo(board, cen(0), Rf, tg(60), 0.5, { strokeColor: C.orange, strokeWidth: 1.5 }), '3', 1);
      add(arcTo(board, cen(0), Rf, tg(-60), 0.5, { strokeColor: C.orange, strokeWidth: 1.5 }), '3', 1);
      add(mkP(board, px(60), py(60), 'M', C.orange), '3', 1);
      add(mkP(board, px(-60), py(-60), 'N', C.orange), '3', 1);
      add(arcTo(board, cen(60), Rf, tg(120), 0.5, { strokeColor: C.purple, strokeWidth: 1.5 }), '3', 2);
      add(mkP(board, px(120), py(120), 'B', C.green), '3', 2);
      add(arcTo(board, cen(-60), Rf, tg(240), 0.5, { strokeColor: C.purple, strokeWidth: 1.5 }), '3', 3);
      add(mkP(board, px(240), py(240), 'C', C.green), '3', 3);
      add(seg(0, 120, C.green), '3', 4); add(seg(120, 240, C.green), '3', 4); add(seg(240, 360, C.green), '3', 4);
      // hình vuông
      add(seg(0, 180, C.muted, { dash: 2, strokeWidth: 2 }), '4', 1);
      add(mkP(board, px(180), py(180), 'C', C.green), '4', 1);
      var cP = function (s) { return function () { return cc(V(0), 1.5 * st.R, V(180), 1.5 * st.R, s); }; };
      [1, -1].forEach(function (s) {
        add(arcTo(board, cen(0), function () { return 1.5 * st.R; }, cP(s), 0.45, { strokeColor: C.orange, strokeWidth: 1.5 }), '4', 2);
        add(arcTo(board, cen(180), function () { return 1.5 * st.R; }, cP(s), 0.45, { strokeColor: C.purple, strokeWidth: 1.5 }), '4', 2);
      });
      add(mkP(board, function () { return cP(1)()[0]; }, function () { return cP(1)()[1]; }, 'P', C.orange), '4', 2);
      add(mkP(board, function () { return cP(-1)()[0]; }, function () { return cP(-1)()[1]; }, 'Q', C.orange), '4', 2);
      add(board.create('line', [[function () { return cP(1)()[0]; }, function () { return cP(1)()[1]; }], [function () { return cP(-1)()[0]; }, function () { return cP(-1)()[1]; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 2 }), '4', 3);
      add(mkP(board, px(90), py(90), 'B', C.green), '4', 3);
      add(mkP(board, px(270), py(270), 'D', C.green), '4', 3);
      add(seg(0, 90, C.green), '4', 4); add(seg(90, 180, C.green), '4', 4); add(seg(180, 270, C.green), '4', 4); add(seg(270, 360, C.green), '4', 4);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
