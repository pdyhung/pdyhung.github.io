/* ch04_b1.js — Trục ba mômen: biểu đồ T, đoạn nguy hiểm, τ lớn nhất. */
GeoWidget.register('ch04_b1', function (ui, el) {
  'use strict';
  var dau = { MB: 0.9, MC: -2.0, MD: 0.6, D: 45, d: 0, ty: 140 }, st = Object.assign({}, dau), B, k, hl = 1;
  var g1 = ui.group('Mômen ngoài (kN·m)'), o = {};
  [['MB', 'M_B', -5, 5, 0.1], ['MC', 'M_C', -5, 5, 0.1], ['MD', 'M_D', -5, 5, 0.1]].forEach(function (q) {
    o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; ve(); } }, g1);
  });
  var g2 = ui.group('Tiết diện và vật liệu');
  [['D', 'D (mm)', 20, 120, 1], ['d', 'd trong (mm)', 0, 110, 1], ['ty', 'τ_ch (MPa)', 20, 500, 5]].forEach(function (q) {
    o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; ve(); } }, g2);
  });
  function dong(s) { st = Object.assign({}, st, s); Object.keys(o).forEach(function (key) { o[key].value = st[key]; }); ve(); }
  CH4.mau(ui, [['Ví dụ 1', dau], ['AB không xoắn', { MB: 1.4, MC: -2.1, MD: 0.7 }], ['Cùng chiều', { MB: 0.8, MC: 0.7, MD: 0.5 }]], dong);
  ui.button(ui.row(), '↺ Đặt lại', function () { dong(dau); B && B.resetView(); }, 'btn secondary');
  var out = ui.readout([['T', 'T: AB ; BC ; CD (kN·m)'], ['A', 'Phản lực M_A (kN·m)'], ['J', 'J (mm⁴)'], ['t', 'τ: AB ; BC ; CD (MPa)'], ['m', 'τ lớn nhất, đoạn'], ['n', 'Hệ số an toàn']]);
  function tinh() {
    var d = Math.min(Math.max(st.d, 0), st.D * 0.95);
    k = CH4.tinh({ L: [0.4, 0.5, 0.3], D: [st.D, st.D, st.D], d: [d, d, d], M: [0, st.MB, st.MC, st.MD] });
    hl = 0; k.tau.forEach(function (t, i) { if (t > k.tau[hl] + 1e-9) hl = i; });
  }
  function model() { var d = Math.min(Math.max(st.d, 0), st.D * 0.95); return { L: [0.4, 0.5, 0.3], D: [st.D, st.D, st.D], d: [d, d, d], M: k.M, T: k.T, hl: function (i) { return k.tau[hl] > 1e-9 && k.tau[i] > k.tau[hl] - 1e-6; } }; }
  function ve() {
    tinh();
    var s = CH4.s, ten = ['AB', 'BC', 'CD'], m = k.tau[hl], list = ten.filter(function (_, i) { return k.tau[i] > m - 1e-6; });
    out('T', k.T.map(function (x) { return s(x); }).join(' ; '));
    out('A', s(k.M[0]));
    out('J', CO.s(k.J[0], 0));
    out('t', k.tau.map(function (x) { return s(x, 1); }).join(' ; '));
    out('m', m < 1e-9 ? '0 (trục không chịu xoắn)' : s(m, 1) + ' MPa, đoạn ' + list.join(', '));
    out('n', m < 1e-9 ? '—' : s(st.ty / m) + (m > st.ty ? ' (đã chảy: công thức đàn hồi hết đúng)' : ''));
    B && B.board && B.board.update();
  }
  tinh();
  B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.6, 5.1, 11.4, -3.2], 0.68, 520), ratio: 0.68, hint: 'Đoạn tô đỏ là đoạn nguy hiểm', maxH: 520, aria: 'Trục chịu ba mômen xoắn và biểu đồ T' });
  B.build(function (board, C) { CH4.ve(board, C, model); });
  ve();
  el.__debug = function () { return st; };
});
