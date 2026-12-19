(function () {
  'use strict';
  /* Trục dài 1,2 m ngàm hai đầu, mômen T0 tại C (AC = a); hai đoạn khác đường kính */
  GeoWidget.register('ch03_truc_sieu_tinh', function (ui, el) {
    var G = 77000, L = 1200;
    var D = { T: 3, a: 400, d1: 40, d2: 50 };
    var st = Object.assign({}, D);
    var s0 = ui.slider({ label: 'Mômen T₀ tại C', min: 0, max: 6, step: 0.1, value: st.T, decimals: 1, unit: 'kN·m', onInput: function (v) { st.T = v; redraw(); } });
    var s1 = ui.slider({ label: 'Vị trí C (AC = a)', min: 100, max: 1100, step: 10, value: st.a, unit: 'mm', onInput: function (v) { st.a = v; redraw(); } });
    var s2 = ui.slider({ label: 'Đường kính AC', min: 20, max: 80, step: 1, value: st.d1, unit: 'mm', onInput: function (v) { st.d1 = v; redraw(); } });
    var s3 = ui.slider({ label: 'Đường kính CB', min: 20, max: 80, step: 1, value: st.d2, unit: 'mm', onInput: function (v) { st.d2 = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Hai đoạn bằng nhau', function () { st.d2 = st.d1; s3.set(st.d1); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s0.set(st.T); s1.set(st.a); s2.set(st.d1); s3.set(st.d2); redraw(); }, 'btn secondary');
    var out = ui.readout([['ta', 'Mômen phản lực T_A'], ['tb', 'Mômen phản lực T_B'], ['tau', 'τ_max (AC; CB)'], ['p', 'Góc xoay tại C']]);
    var B = GeoWidget.board2d(ui, { bbox: [-80, 520, 1280, -420], axis: false, grid: false, keepAspect: false, ratio: 0.55, maxH: 380,
      hint: 'Màu theo ứng suất tiếp; độ dày tỉ lệ đường kính', aria: 'Trục ngàm hai đầu chịu mômen xoắn ở giữa' });
    function J(d) { return Math.PI * Math.pow(d / 2, 4) / 2; }
    function calc() {
      var k1 = J(st.d1) / st.a, k2 = J(st.d2) / (L - st.a), TA = st.T * k1 / (k1 + k2), TB = st.T - TA;
      return { TA: TA, TB: TB, t1: TA * 1e6 * st.d1 / 2 / J(st.d1), t2: TB * 1e6 * st.d2 / 2 / J(st.d2), phi: TA * 1e6 * st.a / (J(st.d1) * G) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), k = 3.2;
      M.hatch([0, -300], [0, 300], [-1, 0], 40, 8); M.hatch([L, -300], [L, 300], [1, 0], 40, 8);
      M.poly([[0, -st.d1 * k / 2], [st.a, -st.d1 * k / 2], [st.a, st.d1 * k / 2], [0, st.d1 * k / 2]], { fill: M.heat(r.t1 / 150), color: C.text, width: 1.2 });
      M.poly([[st.a, -st.d2 * k / 2], [L, -st.d2 * k / 2], [L, st.d2 * k / 2], [st.a, st.d2 * k / 2]], { fill: M.heat(r.t2 / 150), color: C.text, width: 1.2 });
      M.line([st.a, -200], [st.a, 200], { color: C.red, width: 2 });
      M.text([st.a, 260], 'T₀ = ' + GeoWidget.fmt(st.T, 1) + ' kN·m', { color: C.red, size: 13 });
      M.text([60, 380], 'T_A = ' + GeoWidget.fmt(r.TA, 2), { ax: 'left', size: 13 }); M.text([L - 60, 380], 'T_B = ' + GeoWidget.fmt(r.TB, 2), { ax: 'right', size: 13 });
      M.text([st.a / 2, -260], 'τ = ' + GeoWidget.fmt(r.t1, 1) + ' MPa', { size: 12 }); M.text([(st.a + L) / 2, -260], 'τ = ' + GeoWidget.fmt(r.t2, 1) + ' MPa', { size: 12 });
      M.text([-30, -350], 'A', { size: 13 }); M.text([L + 30, -350], 'B', { size: 13 }); M.text([st.a, -350], 'C', { size: 13 });
    }
    function redraw() {
      var r = calc();
      out('ta', GeoWidget.fmt(r.TA, 3) + ' kN·m');
      out('tb', GeoWidget.fmt(r.TB, 3) + ' kN·m');
      out('tau', GeoWidget.fmt(r.t1, 1) + '; ' + GeoWidget.fmt(r.t2, 1) + ' MPa');
      out('p', GeoWidget.fmt(r.phi, 4) + ' rad = ' + GeoWidget.fmt(r.phi * 180 / Math.PI, 2) + '°');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
