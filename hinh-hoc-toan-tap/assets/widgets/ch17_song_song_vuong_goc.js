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

  GeoWidget.register('ch17_song_song_vuong_goc', function (ui, el) {
    var D = { mode: 'vg', th: 10, px: -1, py: 3, r: 4, r2: 3, step: 4 };
    var st = { mode: D.mode, th: D.th, px: D.px, py: D.py, r: D.r, r2: D.r2, step: D.step };
    var MAXS = 4, O = [0, 0];
    var TXT = {
      vg: ['Cho đường thẳng d và điểm P không nằm trên d. Cần dựng đường thẳng qua P vuông góc với d.', 'Vẽ cung tâm P, bán kính r (r lớn hơn khoảng cách từ P đến d): cắt d tại A và B.', 'Vẽ hai cung cùng bán kính r₂ (r₂ > AB/2), tâm A và tâm B: cắt nhau tại Q.', 'Nối P với Q: PQ là trung trực của AB nên PQ vuông góc với d.', 'Gọi H là giao điểm của PQ và d: PH là đoạn vuông góc, độ dài PH là khoảng cách từ P đến d.'],
      ss: ['Cho đường thẳng d và điểm P không nằm trên d. Cần dựng đường thẳng qua P song song với d.', 'Vẽ cung tâm P, bán kính r (r lớn hơn khoảng cách từ P đến d): cắt d tại A.', 'Vẽ cung tâm A, bán kính r: cắt d tại B (PA = AB = r).', 'Vẽ cung tâm B bán kính r: cắt cung tâm P (bán kính r) tại Q, khác A. Khi đó PABQ là hình thoi.', 'Vẽ đường thẳng PQ: vì PABQ là hình thoi nên PQ song song với AB, tức PQ song song với d.']
    };
    var sel = ui.select({ label: 'Phép dựng', value: st.mode, options: [['vg', 'Vuông góc: qua điểm P ngoài d'], ['ss', 'Song song: qua điểm P ngoài d']], onChange: function (v) { st.mode = v; refresh(); } });
    var grp = ui.group('Điểm P');
    var inp = {};
    inp.px = ui.number({ label: 'x của P', value: st.px, min: -7, max: 7, step: 0.1, onChange: function (v) { st.px = v; moveP(); refresh(); } }, grp);
    inp.py = ui.number({ label: 'y của P', value: st.py, min: -4, max: 6, step: 0.1, onChange: function (v) { st.py = v; moveP(); refresh(); } }, grp);
    var st1 = ui.slider({ label: 'Góc nghiêng của d', min: 0, max: 175, step: 5, value: st.th, decimals: 0, unit: '°', onInput: function (v) { st.th = v; refresh(); } });
    var sr = ui.slider({ label: 'Bán kính r (cung tâm P)', min: 0.5, max: 9, step: 0.1, value: st.r, decimals: 1, onInput: function (v) { st.r = v; refresh(); } });
    var sr2 = ui.slider({ label: 'Bán kính r₂ (chỉ cho phép dựng vuông góc)', min: 0.5, max: 9, step: 0.1, value: st.r2, decimals: 1, onInput: function (v) { st.r2 = v; refresh(); } });
    var S = stepUI(ui, st, function () { return MAXS; }, MAXS, refresh);
    ui.button(S.row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; sel.value = st.mode; inp.px.value = st.px; inp.py.value = st.py; st1.set(st.th); sr.set(st.r); sr2.set(st.r2); S.s.set(st.step); moveP(); refresh(); }, 'btn secondary');
    var out = ui.readout([['txt', 'Việc đang làm'], ['h', 'Khoảng cách từ P đến d'], ['cond', 'Điều kiện bán kính'], ['seg', 'Độ dài trên hình'], ['ang', 'Góc giữa PQ và d'], ['dq', 'Khoảng cách từ Q đến d']]);
    var B = GeoWidget.board2d(ui, { bbox: [-9, 8, 9, -5], axis: false, grid: false, aria: 'Dựng đường thẳng qua một điểm vuông góc hoặc song song với đường thẳng cho trước' });
    var items = [], P;
    function G() {
      var t = rad(st.th), u = [Math.cos(t), Math.sin(t)], n = [-u[1], u[0]], p = [st.px, st.py];
      var s = p[0] * u[0] + p[1] * u[1], H = [s * u[0], s * u[1]], hs = p[0] * n[0] + p[1] * n[1], h = Math.abs(hs);
      var g = { u: u, n: n, p: p, H: H, h: h, ok: st.r > h + 1e-9 && h > 1e-6 };
      if (!g.ok) return g;
      var q = Math.sqrt(st.r * st.r - h * h);
      if (st.mode === 'vg') {
        g.A = [H[0] - q * u[0], H[1] - q * u[1]]; g.B = [H[0] + q * u[0], H[1] + q * u[1]];
        g.ok2 = st.r2 > q + 1e-9;
        if (g.ok2) {
          var q1 = cc(g.A, st.r2, g.B, st.r2, 1), q2 = cc(g.A, st.r2, g.B, st.r2, -1);
          g.Q = ((q1[0] - O[0]) * n[0] + (q1[1] - O[1]) * n[1]) * hs < 0 ? q1 : q2;
        }
      } else {
        g.A = [H[0] + q * u[0], H[1] + q * u[1]]; g.B = [g.A[0] + st.r * u[0], g.A[1] + st.r * u[1]];
        g.ok2 = true;
        var c1 = cc(p, st.r, g.B, st.r, 1), c2 = cc(p, st.r, g.B, st.r, -1);
        g.Q = dist(c1, g.A) > dist(c2, g.A) ? c1 : c2;
      }
      return g;
    }
    function moveP() { if (P) P.moveTo([st.px, st.py]); }
    function add(e, from, mode, need) { items.push({ e: e, from: from, mode: mode, need: need }); return e; }
    function refresh() {
      var g = G(), mode = st.mode;
      items.forEach(function (it) {
        var okv = !it.need || (it.need === 1 ? g.ok : (g.ok && g.ok2));
        it.e.setAttribute({ visible: st.step >= it.from && mode === it.mode && okv });
      });
      out('txt', TXT[mode][st.step] + (g.h < 1e-6 ? ' (P đang nằm trên d: hãy đưa P ra ngoài d)' : (!g.ok ? ' (r quá nhỏ: cung không cắt d, hãy tăng r)' : (!g.ok2 ? ' (r₂ quá nhỏ: hai cung không cắt nhau)' : ''))));
      out('h', f(g.h));
      out('cond', g.ok ? 'r = ' + f(st.r) + ' > ' + f(g.h) + ' (đạt)' : 'r = ' + f(st.r) + ' ≤ ' + f(g.h) + ' (chưa đạt)');
      if (g.ok && g.ok2 && st.step >= (mode === 'vg' ? 3 : 4)) {
        var Q = g.Q, v = [Q[0] - g.p[0], Q[1] - g.p[1]];
        out('ang', f(deg(Math.acos(Math.min(1, Math.abs(v[0] * g.u[0] + v[1] * g.u[1]) / Math.hypot(v[0], v[1]))))) + '°');
        out('dq', f(Math.abs((Q[0] - O[0]) * g.n[0] + (Q[1] - O[1]) * g.n[1])));
      } else { out('ang', '– (chưa dựng xong)'); out('dq', '–'); }
      if (g.ok) out('seg', mode === 'vg' ? 'AB = ' + f(dist(g.A, g.B)) : 'PA = ' + f(dist(g.p, g.A)) + '; AB = ' + f(dist(g.A, g.B)) + (g.ok2 && st.step >= 3 ? '; BQ = ' + f(dist(g.B, g.Q)) + '; QP = ' + f(dist(g.Q, g.p)) : ''));
      else out('seg', '–');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      items = [];
      var X = function (k) { return function () { var g = G(); return g.ok && g[k] ? g[k][0] : 0; }; };
      var Y = function (k) { return function () { var g = G(); return g.ok && g[k] ? g[k][1] : 0; }; };
      var cen = function (k) { return function () { var g = G(); return g.ok && g[k] ? g[k] : [0, 0]; }; };
      var cP = function () { return [st.px, st.py]; }, rf = function () { return st.r; }, r2f = function () { return st.r2; };
      var tg = function (k) { return function () { var g = G(); return g.ok && g[k] ? g[k] : null; }; };
      board.create('line', [[0, 0], [function () { return Math.cos(rad(st.th)); }, function () { return Math.sin(rad(st.th)); }]], { strokeColor: C.blue, strokeWidth: 3, name: 'd', withLabel: true });
      P = board.create('point', [st.px, st.py], { name: 'P', size: 4, color: C.blue, showInfobox: false });
      P.on('drag', function () { st.px = r1(P.X()); st.py = r1(P.Y()); inp.px.value = st.px; inp.py.value = st.py; refresh(); });
      // vuông góc
      add(arcTo(board, cP, rf, tg('A'), 0.35, { strokeColor: C.orange, strokeWidth: 2 }), 1, 'vg', 1);
      add(arcTo(board, cP, rf, tg('B'), 0.35, { strokeColor: C.orange, strokeWidth: 2 }), 1, 'vg', 1);
      add(mkP(board, X('A'), Y('A'), 'A', C.orange), 1, 'vg', 1);
      add(mkP(board, X('B'), Y('B'), 'B', C.orange), 1, 'vg', 1);
      add(arcTo(board, cen('A'), r2f, tg('Q'), 0.45, { strokeColor: C.purple, strokeWidth: 2 }), 2, 'vg', 2);
      add(arcTo(board, cen('B'), r2f, tg('Q'), 0.45, { strokeColor: C.purple, strokeWidth: 2 }), 2, 'vg', 2);
      add(mkP(board, X('Q'), Y('Q'), 'Q', C.green), 2, 'vg', 2);
      add(board.create('line', [P, [function () { var g = G(); return g.ok && g.ok2 ? g.Q[0] : st.px + 1; }, function () { var g = G(); return g.ok && g.ok2 ? g.Q[1] : st.py; }]], { strokeColor: C.green, strokeWidth: 3 }), 3, 'vg', 2);
      add(mkP(board, X('H'), function () { var g = G(); return g.ok ? g.H[1] : 0; }, 'H', C.green), 4, 'vg', 2);
      add(board.create('segment', [P, [function () { return G().H[0]; }, function () { return G().H[1]; }]], { strokeColor: C.green, dash: 2, strokeWidth: 2 }), 4, 'vg', 2);
      // song song
      add(arcTo(board, cP, rf, tg('A'), 0.35, { strokeColor: C.orange, strokeWidth: 2 }), 1, 'ss', 1);
      add(mkP(board, X('A'), Y('A'), 'A', C.orange), 1, 'ss', 1);
      add(arcTo(board, cen('A'), rf, tg('B'), 0.35, { strokeColor: C.purple, strokeWidth: 2 }), 2, 'ss', 1);
      add(mkP(board, X('B'), Y('B'), 'B', C.purple), 2, 'ss', 1);
      add(arcTo(board, cen('B'), rf, tg('Q'), 0.35, { strokeColor: C.red, strokeWidth: 2 }), 3, 'ss', 1);
      add(arcTo(board, cP, rf, tg('Q'), 0.35, { strokeColor: C.orange, strokeWidth: 2 }), 3, 'ss', 1);
      add(mkP(board, X('Q'), Y('Q'), 'Q', C.green), 3, 'ss', 1);
      add(board.create('line', [P, [function () { var g = G(); return g.ok ? g.Q[0] : st.px + 1; }, function () { var g = G(); return g.ok ? g.Q[1] : st.py; }]], { strokeColor: C.green, strokeWidth: 3 }), 4, 'ss', 1);
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
