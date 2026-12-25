/* ch04_b4.js — Chọn đường kính trục truyền công suất: đồ thị D theo n và tiết diện chọn. */
GeoWidget.register('ch04_b4', function (ui, el) {
  'use strict';
  var dau = { P: 30, n: 300, t: 50, ph: 0.5, al: 0 }, st = Object.assign({}, dau), B, o = {}, v;
  var CO_TRUC = [20, 22, 25, 28, 30, 32, 35, 40, 45, 50, 55, 60, 65, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200, 220, 250, 280, 320, 360, 400, 450, 500];
  var nhom = function (ten, ds) { var g = ui.group(ten); ds.forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (x) { st[q[0]] = x; ve(); } }, g); }); };
  nhom('Truyền động', [['P', 'P (kW)', 0.5, 500, 0.5], ['n', 'n (vòng/phút)', 30, 3000, 10]]);
  nhom('Giới hạn (thép, G = 80 GPa)', [['t', '[τ] (MPa)', 10, 200, 5], ['ph', '[φ\'] (°/m)', 0.1, 10, 0.1]]);
  nhom('Tiết diện', [['al', 'α = d/D (0: đặc)', 0, 0.95, 0.05]]);
  function dong(s) { st = Object.assign({}, st, s); Object.keys(o).forEach(function (k) { o[k].value = st[k]; }); ve(); }
  CH4.mau(ui, [['Ví dụ 3', dau], ['Ví dụ 1', { P: 15, n: 1450, t: 40, ph: 10, al: 0 }], ['Rỗng α = 0,8', { P: 30, n: 300, t: 50, ph: 0.5, al: 0.8 }]], dong);
  ui.button(ui.row(), '↺ Đặt lại', function () { dong(dau); B && B.resetView(); }, 'btn secondary');
  var out = ui.readout([['w', 'ω (rad/s)'], ['T', 'T (N·m)'], ['dt', 'D theo bền (mm)'], ['dp', 'D theo cứng (mm)'], ['dc', 'Cỡ trục chọn (mm)'], ['tau', 'τ lớn nhất (MPa)'], ['phi', 'φ\' (°/m)'], ['m', 'Khối lượng (kg/m)'], ['ss', 'So với trục đặc đủ tải']]);
  function canD(n, al) {
    var T = XO.congSuat(st.P, n), k = 1 - Math.pow(al, 4);
    var dt = Math.cbrt(16 * T / (Math.PI * st.t * k)), J = T / (80000 * st.ph * Math.PI / 180 / 1000), dp = Math.pow(32 * J / (Math.PI * k), 0.25);
    return { T: T, dt: dt, dp: dp, d: Math.max(dt, dp) };
  }
  function chon(d) { for (var i = 0; i < CO_TRUC.length; i++) if (CO_TRUC[i] >= d - 1e-9) return CO_TRUC[i]; return Math.ceil(d / 10) * 10; }
  var NM = 3000, ymax = 100, X = function (n) { return 10 * n / NM; }, Y = function (d) { return 6 * Math.min(d, ymax * 1.08) / ymax; };
  function tinh() {
    var c = canD(st.n, st.al), Dc = chon(c.d), J = XO.J(Dc, st.al * Dc);
    var ds = canD(st.n, 0), kl = function (D, a) { return Math.PI / 4 * D * D * (1 - a * a) * 1e-6 * 7850; };
    v = { c: c, Dc: Dc, tau: c.T * Dc / 2 / J, phi: c.T / (80000 * J) * 1000 * 180 / Math.PI, m: kl(Dc, st.al), ms: kl(chon(ds.d), 0), ds: chon(ds.d) };
    var y = canD(Math.max(100, st.n / 2), st.al).d; ymax = Math.max(40, Math.ceil(Math.max(y, Dc * 1.15) / 20) * 20);
  }
  function ve() {
    tinh();
    var s = CH4.s;
    out('w', s(2 * Math.PI * st.n / 60, 1)); out('T', s(v.c.T / 1000, 1));
    out('dt', s(v.c.dt, 1) + (v.c.dt >= v.c.dp ? ' ← quyết định' : '')); out('dp', s(v.c.dp, 1) + (v.c.dp > v.c.dt ? ' ← quyết định' : ''));
    out('dc', st.al > 0 ? v.Dc + ' / ' + s(st.al * v.Dc, 1) : String(v.Dc));
    out('tau', s(v.tau, 1)); out('phi', s(v.phi, 3)); out('m', s(v.m, 1));
    out('ss', st.al > 0 ? s(100 * v.m / v.ms, 0) + ' % (đặc ⌀' + v.ds + ')' : 'đang là trục đặc');
    B && B.board && B.board.update();
  }
  tinh();
  B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.8, 7.6, 16.6, -1.6], 0.6, 480), ratio: 0.6, maxH: 480, aria: 'Đồ thị đường kính cần theo tốc độ quay', hint: 'Đường xanh: D cần theo n' });
  B.build(function (board, C) {
    CO.draw(board, [[[0, 0], [10.4, 0]], [[0, 0], [0, 6.8]]], { color: C.text, width: 1.4 });
    [500, 1500, 2500].forEach(function (nn) { CO.draw(board, [[[X(nn), 0], [X(nn), -0.12]]], { color: C.text }); CO.text(board, [X(nn), -0.45], String(nn), C.muted, { fontSize: 12 }); });
    CO.text(board, [9.4, -1.1], 'n (vòng/phút)', C.muted, { fontSize: 13 });
    CO.text(board, [0.2, 7.2], 'D (mm)', C.muted, { fontSize: 13, anchorX: 'left' });
    [0.25, 0.5, 0.75, 1].forEach(function (f) { CO.draw(board, [[[0, 6 * f], [10, 6 * f]]], { color: C.muted, width: 0.6, dash: 2 }); CO.text(board, [-0.2, 6 * f], function () { return CO.s(ymax * f, 0); }, C.muted, { fontSize: 12, anchorX: 'right' }); });
    CO.draw(board, function () { var p = []; for (var n = 60; n <= NM; n += 30) { var d = canD(n, st.al).d; if (d <= ymax * 1.05) p.push([X(n), Y(d)]); } return [p]; }, { color: C.blue, width: 3 });
    var P = function () { return [X(st.n), Y(v.c.d)]; };
    CO.draw(board, function () { var q = P(); return [[[q[0], 0], q], [[0, q[1]], q]]; }, { color: C.orange, width: 1.4, dash: 2 });
    board.create('point', [function () { return P()[0]; }, function () { return P()[1]; }], { size: 5, color: C.red, name: '', fixed: true, highlight: false });
    var c0 = [13.6, 3.4], R = function () { return 2.4 * v.Dc / ymax; };
    CO.draw(board, function () { return CO.shape.circle(c0, R()); }, { color: C.text, width: 2, fill: C.muted, opacity: 0.35 });
    CO.draw(board, function () { return st.al > 0 ? CO.shape.circle(c0, st.al * R()) : []; }, { color: C.text, width: 2, fill: C.blue, opacity: 0.1 });
    CO.text(board, [c0[0], 0.3], function () { return '⌀' + v.Dc + (st.al > 0 ? ' / ' + CH4.s(st.al * v.Dc, 0) : ''); }, C.text, { fontSize: 14 });
    CO.text(board, [c0[0], 6.4], 'cỡ chọn', C.muted, { fontSize: 13 });
  });
  ve();
  el.__debug = function () { return st; };
});
