/* ch06_b1.js — Trục hai đầu ngàm, mômen M đặt tại C: chia mômen theo độ cứng, biểu đồ T và góc xoắn. */
(function () {
  'use strict';
  var G = { thep: 80, dong: 39, nhom: 27 };
  GeoWidget.register('ch06_b1', function (ui, el) {
    var dau = { M: 2, L: 1.5, a: 0.4, d1: 50, d2: 50, m1: 'thep', m2: 'thep' }, st = Object.assign({}, dau), B, r;
    var F = CH06.f, num = {}, sel = {};
    var sa = ui.slider({ label: 'Vị trí C: a / L', min: 0.05, max: 0.95, step: 0.01, value: st.a, decimals: 2, onInput: function (v) { st.a = v; ve(); } });
    var g = ui.group('Tải và kích thước');
    [['M', 'M tại C (kN·m)', -20, 20], ['L', 'Chiều dài L (m)', 0.2, 10], ['d1', 'd đoạn AC (mm)', 10, 200], ['d2', 'd đoạn CB (mm)', 10, 200]].forEach(function (q) {
      num[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: 'any', onChange: function (v) { st[q[0]] = v; ve(); } }, g);
    });
    [['m1', 'Vật liệu AC'], ['m2', 'Vật liệu CB']].forEach(function (q) {
      sel[q[0]] = ui.select({ label: q[1], value: st[q[0]], options: [['thep', 'Thép, G = 80 GPa'], ['dong', 'Đồng thau, G = 39 GPa'], ['nhom', 'Nhôm, G = 27 GPa']], onChange: function (v) { st[q[0]] = v; ve(); } });
    });
    ui.button(ui.row(), '↺ Đặt lại', function () {
      st = Object.assign({}, dau); sa.set(st.a); Object.keys(num).forEach(function (k) { num[k].value = st[k]; num[k].classList.remove('invalid'); });
      sel.m1.value = st.m1; sel.m2.value = st.m2; B && B.resetView(); ve();
    }, 'btn secondary');
    var out = ui.readout([['k', 'Độ cứng k = GJ/l (AC ; CB), kN·m/rad'], ['R', 'Phản lực M_A ; M_B (kN·m)'], ['T', 'T_AC ; T_CB (kN·m)'], ['tau', 'τ max AC ; CB (MPa)'], ['phi', 'Góc xoắn tại C'], ['chk', 'φ_B so với A']]);
    function tinh() {
      var a = st.a * st.L, b = st.L - a, doan = [{ L: a * 1000, D: st.d1, G: G[st.m1] * 1000 }, { L: b * 1000, D: st.d2, G: G[st.m2] * 1000 }];
      var t = XO.truc({ doan: doan, M: [0, st.M * 1e6, 0], ngam: 'hai' });
      return { t: t, a: a, b: b, k: doan.map(function (q, i) { return q.G * t.J[i] / q.L / 1e6; }) };
    }
    var X = function () { return 9 * st.a; }, rh = function (d) { return 0.3 + 0.6 * d / Math.max(st.d1, st.d2); };
    function ve() {
      r = tinh();
      out('k', F(r.k[0], 1) + ' ; ' + F(r.k[1], 1));
      out('R', F(r.t.R.trai / 1e6) + ' ; ' + F(r.t.R.phai / 1e6));
      out('T', F(r.t.T[0] / 1e6) + ' ; ' + F(r.t.T[1] / 1e6));
      out('tau', F(r.t.tau[0], 1) + ' ; ' + F(r.t.tau[1], 1));
      out('phi', F(XO.deg(r.t.phi[1]), 3) + '° (' + F(r.t.phi[1] * 1000, 2) + ' mrad)');
      out('chk', F(XO.deg(r.t.phi[2]), 3) + '°');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      r = tinh();
      CH06.ngam(board, C, 0, 0, 1.25, 1); CH06.ngam(board, C, 9, 0, 1.25, -1);
      CH06.tru(board, C, 0, X, function () { return rh(st.d1); }, { color: C.blue });
      CH06.tru(board, C, X, 9, function () { return rh(st.d2); }, { color: C.orange });
      CH06.mm(board, X, function () { return Math.max(rh(st.d1), rh(st.d2)) + 0.3; }, function () { return st.M; }, C.purple);
      CO.text(board, function () { return [X(), 1.75]; }, function () { return 'M = ' + F(st.M) + ' kN·m'; }, C.purple, { fontSize: 15 });
      CO.text(board, [-0.2, -1.55], 'A', C.text); CO.text(board, [9.2, -1.55], 'B', C.text); CO.text(board, function () { return [X() + 0.45, -1.3]; }, 'C', C.text);
      CH06.bieuDo(board, C, { x0: 0, x1: 9, y0: -3.6, ten: 'T', color: C.purple, pts: function () { var T = r.t.T; return [[0, T[0]], [X(), T[0]], [X(), T[1]], [9, T[1]]]; }, k: function () { return 1.1 / Math.max(Math.abs(r.t.T[0]), Math.abs(r.t.T[1]), 1); } });
      [0, 1].forEach(function (i) {
        CO.text(board, function () { var T = r.t.T[i]; return [i ? (X() + 9) / 2 : X() / 2, -3.6 + (T >= 0 ? 1 : -1) * (1.1 * Math.abs(T) / Math.max(Math.abs(r.t.T[0]), Math.abs(r.t.T[1]), 1) + 0.38)]; }, function () { return F(r.t.T[i] / 1e6); }, C.purple, { fontSize: 14 });
      });
      CH06.bieuDo(board, C, { x0: 0, x1: 9, y0: -6.6, ten: 'φ', color: C.green, pts: function () { return [[0, 0], [X(), r.t.phi[1]], [9, r.t.phi[2]]]; }, k: function () { return 1.1 / Math.max(Math.abs(r.t.phi[1]), 1e-12); } });
      CO.text(board, function () { return [X(), -6.6 + (r.t.phi[1] >= 0 ? 1.45 : -1.45)]; }, function () { return 'φ_C = ' + F(XO.deg(r.t.phi[1]), 2) + '°'; }, C.green, { fontSize: 14 });
      var p = board.create('point', [X(), 0], { size: 5, color: C.red, withLabel: false });
      p.on('drag', function () { st.a = Math.round(Math.max(0.05, Math.min(0.95, p.X() / 9)) * 100) / 100; sa.set(st.a); p.moveTo([9 * st.a, 0]); ve(); });
      p.on('up', function () { p.moveTo([9 * st.a, 0]); });
      el.__p = p;
    }
    B = GeoWidget.board2d(ui, { bbox: [-1.3, 2.4, 10.6, -8.4], ratio: 0.9, maxH: 640, aria: 'Trục hai đầu ngàm chịu mômen tại C', hint: 'Kéo chấm đỏ (điểm C) hoặc dùng thanh trượt' });
    var ve0 = ve;
    ve = function () { ve0(); if (el.__p) { el.__p.moveTo([9 * st.a, 0]); } };
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return st; };
  });
})();
