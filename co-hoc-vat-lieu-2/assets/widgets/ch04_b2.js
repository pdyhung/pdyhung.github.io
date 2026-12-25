/* ch04_b2.js — Trục ba đoạn: biểu đồ T và góc xoắn φ, mặt cắt dò. */
GeoWidget.register('ch04_b2', function (ui, el) {
  'use strict';
  var dau = { L1: 0.4, L2: 0.5, L3: 0.3, MB: 0.9, MC: -2.0, MD: 0.6, D: 45, G: 80, x: 1.2 }, st = Object.assign({}, dau), B, k, o = {};
  var nhom = function (ten, ds) { var g = ui.group(ten); ds.forEach(function (q) { o[q[0]] = ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: q[4], onChange: function (v) { st[q[0]] = v; ve(); } }, g); }); };
  nhom('Chiều dài (m)', [['L1', 'AB', 0.1, 3, 0.1], ['L2', 'BC', 0.1, 3, 0.1], ['L3', 'CD', 0.1, 3, 0.1]]);
  nhom('Mômen ngoài (kN·m)', [['MB', 'M_B', -5, 5, 0.1], ['MC', 'M_C', -5, 5, 0.1], ['MD', 'M_D', -5, 5, 0.1]]);
  nhom('Trục', [['D', 'D (mm)', 20, 120, 1]]);
  var sel = ui.select({ label: 'Vật liệu', value: '80', options: [['80', 'Thép, G = 80 GPa'], ['39', 'Đồng thau, G = 39 GPa'], ['27', 'Nhôm, G = 27 GPa']], onChange: function (v) { st.G = +v; ve(); } });
  var sx = ui.slider({ label: 'Mặt cắt dò x', min: 0, max: 1.2, step: 0.01, value: st.x, decimals: 2, unit: 'm', onInput: function (v) { st.x = v; ve(); } });
  function dong(s) { st = Object.assign({}, st, s); Object.keys(o).forEach(function (key) { o[key].value = st[key]; }); sel.value = String(st.G); ve(true); }
  CH4.mau(ui, [['Ví dụ 1', dau], ['φ_D = 0', { L1: 0.4, L2: 0.5, L3: 0.3, MB: 0.9, MC: -2.0, MD: 1.2 }], ['Cùng chiều', { MB: 0.6, MC: 0.5, MD: 0.4 }]], dong);
  ui.button(ui.row(), '↺ Đặt lại', function () { dong(dau); B && B.resetView(); }, 'btn secondary');
  var out = ui.readout([['T', 'T: AB ; BC ; CD (kN·m)'], ['d', 'Góc từng đoạn (°)'], ['B', 'φ_B (°)'], ['C', 'φ_C (°)'], ['D', 'φ_D (°)'], ['x', 'φ tại mặt cắt dò (°)'], ['DB', 'φ_D − φ_B (°)']]);
  function L() { return [st.L1, st.L2, st.L3]; }
  function tinh() { k = CH4.tinh({ L: L(), D: [st.D, st.D, st.D], G: [st.G, st.G, st.G], M: [0, st.MB, st.MC, st.MD] }); }
  function phiTai(x) { var a = 0, i = 0, l = L(); while (i < 2 && x > a + l[i]) { a += l[i]; i++; } return (k.phi[i] + k.dphi[i] * Math.min(1, Math.max(0, (x - a) / l[i]))) * CH4.deg; }
  function model() { return { L: L(), D: [st.D, st.D, st.D], M: k.M, T: k.T, phi: k.phi.map(function (p) { return p * CH4.deg; }), x: st.x }; }
  function ve(doiL) {
    var tot = st.L1 + st.L2 + st.L3;
    sx.input.max = tot; if (st.x > tot || doiL) st.x = Math.min(st.x, tot); sx.set(st.x);
    tinh();
    var s = CH4.s, g = CH4.deg;
    out('T', k.T.map(function (x) { return s(x); }).join(' ; '));
    out('d', k.dphi.map(function (x) { return s(x * g); }).join(' ; '));
    out('B', s(k.phi[1] * g)); out('C', s(k.phi[2] * g)); out('D', s(k.phi[3] * g));
    out('x', s(phiTai(st.x)) + ' tại x = ' + s(st.x) + ' m');
    out('DB', s((k.phi[3] - k.phi[1]) * g));
    B && B.board && B.board.update();
  }
  tinh();
  B = GeoWidget.board2d(ui, { bbox: CO.khung(ui, [-1.6, 5.1, 11.4, -5.9], 0.9, 620), ratio: 0.9, maxH: 620, aria: 'Trục ba đoạn với biểu đồ T và φ', hint: 'Đường đứt cam: mặt cắt dò' });
  B.build(function (board, C) { CH4.ve(board, C, model); });
  ve();
  el.__debug = function () { return st; };
});
