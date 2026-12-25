/* ch04_b3.js — Trục hai đoạn (đường kính, vật liệu khác nhau): τ, φ, mômen cho phép. */
GeoWidget.register('ch04_b3', function (ui, el) {
  'use strict';
  var dau = { D1: 60, d1: 0, D2: 40, L1: 0.5, L2: 0.4, MB: 1.0, MC: 0.5, G1: 80, G2: 80, s1: 70, s2: 70, ph: 1.5 }, st = Object.assign({}, dau), B, k, o = {}, hl = 0, sel = {};
  var VL2 = [['80', 'Thép (80 GPa)'], ['39', 'Đồng thau (39 GPa)'], ['27', 'Nhôm (27 GPa)']];
  var nhom = function (ten, ds) { var g = ui.group(ten); ds.forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; ve(); } }, g); }); };
  nhom('Đoạn AB', [['D1', 'D (mm)', 20, 120, 1], ['d1', 'd trong (mm)', 0, 110, 1], ['L1', 'L (m)', 0.1, 3, 0.1]]);
  sel.G1 = ui.select({ label: 'Vật liệu AB', value: '80', options: VL2, onChange: function (v) { st.G1 = +v; ve(); } });
  nhom('Đoạn BC (đặc)', [['D2', 'D (mm)', 15, 120, 1], ['L2', 'L (m)', 0.1, 3, 0.1]]);
  sel.G2 = ui.select({ label: 'Vật liệu BC', value: '80', options: VL2, onChange: function (v) { st.G2 = +v; ve(); } });
  nhom('Mômen ngoài (kN·m)', [['MB', 'M_B', -5, 5, 0.1], ['MC', 'M_C', -5, 5, 0.1]]);
  nhom('Giới hạn cho phép', [['s1', '[τ] AB (MPa)', 5, 500, 5], ['s2', '[τ] BC (MPa)', 5, 500, 5], ['ph', '[φ] đầu C (°)', 0.1, 20, 0.1]]);
  function dong(s) { st = Object.assign({}, st, s); Object.keys(o).forEach(function (key) { o[key].value = st[key]; }); sel.G1.value = String(st.G1); sel.G2.value = String(st.G2); ve(); }
  CH4.mau(ui, [['Ví dụ 1', dau], ['Ví dụ 4', { D1: 60, d1: 0, D2: 45, L1: 0.8, L2: 0.5, G1: 80, G2: 39, s1: 70, s2: 40, ph: 1.5, MB: 0, MC: 0.7 }], ['Trục đều', { D2: 60, d1: 0, D1: 60 }]], dong);
  ui.button(ui.row(), '↺ Đặt lại', function () { dong(dau); B && B.resetView(); }, 'btn secondary');
  var out = ui.readout([['T', 'T: AB ; BC (kN·m)'], ['t', 'τ: AB ; BC (MPa)'], ['r', 'τ/[τ]: AB ; BC'], ['p', 'φ_C (°)'], ['Tt', 'T cho phép theo bền (kN·m)'], ['Tp', 'T cho phép theo cứng (kN·m)'], ['Tc', 'T cho phép (kN·m)']]);
  function dk() { return Math.min(Math.max(st.d1, 0), st.D1 * 0.95); }
  function tinh() {
    k = CH4.tinh({ L: [st.L1, st.L2], D: [st.D1, st.D2], d: [dk(), 0], G: [st.G1, st.G2], M: [0, st.MB, st.MC] });
    hl = k.tau[1] / st.s2 > k.tau[0] / st.s1 ? 1 : 0;
  }
  function model() { return { L: [st.L1, st.L2], D: [st.D1, st.D2], d: [dk(), 0], M: k.M, T: k.T, hl: function (i) { return i === hl && k.tau[i] > 1e-9; } }; }
  function ve() {
    tinh();
    var s = CH4.s, don = CH4.tinh({ L: [st.L1, st.L2], D: [st.D1, st.D2], d: [dk(), 0], G: [st.G1, st.G2], M: [0, 0, 1] });
    var Tt = Math.min(st.s1 / don.tau[0], st.s2 / don.tau[1]), Tp = st.ph / (don.phi[2] * CH4.deg);
    out('T', k.T.map(function (x) { return s(x); }).join(' ; '));
    out('t', k.tau.map(function (x) { return s(x, 1); }).join(' ; '));
    out('r', s(k.tau[0] / st.s1) + ' ; ' + s(k.tau[1] / st.s2));
    out('p', s(k.phi[2] * CH4.deg));
    out('Tt', s(Tt, 3)); out('Tp', s(Tp, 3)); out('Tc', s(Math.min(Tt, Tp), 3) + (Tt <= Tp ? ' (bền quyết định)' : ' (cứng quyết định)'));
    B && B.board && B.board.update();
  }
  tinh();
  B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.6, 5.1, 11.4, -3.2], 0.68, 520), ratio: 0.68, maxH: 520, aria: 'Trục bậc hai đoạn và biểu đồ T', hint: 'Đoạn đỏ: τ/[τ] lớn nhất' });
  B.build(function (board, C) { CH4.ve(board, C, model); });
  ve();
  el.__debug = function () { return st; };
});
