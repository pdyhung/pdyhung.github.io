(function () {
  'use strict';
  var MAT = { thep: { n: 'Thép', a: 12e-6, E: 200000 }, nhom: { n: 'Nhôm', a: 23e-6, E: 70000 }, dong: { n: 'Đồng', a: 17e-6, E: 110000 } };
  GeoWidget.register('ch02_ung_suat_nhiet', function (ui, el) {
    var L = 12000;
    var D = { m: 'thep', dT: 40, gap: 3 };
    var st = Object.assign({}, D);
    var sel = ui.select({ label: 'Vật liệu', value: st.m, options: [['thep', 'Thép (α = 12·10⁻⁶/°C, E = 200 GPa)'], ['nhom', 'Nhôm (α = 23·10⁻⁶/°C, E = 70 GPa)'], ['dong', 'Đồng (α = 17·10⁻⁶/°C, E = 110 GPa)']], onChange: function (v) { st.m = v; redraw(); } });
    var sT = ui.slider({ label: 'Độ tăng nhiệt độ ΔT', min: 0, max: 80, step: 1, value: st.dT, unit: '°C', onInput: function (v) { st.dT = v; redraw(); } });
    var sG = ui.slider({ label: 'Khe hở Δ', min: 0, max: 10, step: 0.1, value: st.gap, decimals: 1, unit: 'mm', onInput: function (v) { st.gap = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sel.value = st.m; sT.set(st.dT); sG.set(st.gap); redraw(); }, 'btn secondary');
    var out = ui.readout([['dt', 'Độ dãn tự do δ_T = αΔT·L'], ['tc', 'ΔT để vừa chạm tường'], ['bc', 'Phần bị cản'], ['s', 'Ứng suất trong thanh']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.2, 2.2, 13.6, -2.2], axis: false, grid: false, ratio: 0.42, maxH: 330,
      hint: 'Khe hở và độ dãn được phóng đại để dễ nhìn; chiều dài thanh 12 m', aria: 'Thanh nằm giữa hai tường cứng có khe hở' });
    function calc() {
      var m = MAT[st.m], dT = m.a * st.dT * L, blk = Math.max(0, dT - st.gap), s = -m.E * blk / L;
      return { m: m, dT: dT, blk: blk, s: s, Tc: st.gap / (m.a * L) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), k = 0.12;          // 1 mm → 0,12 đơn vị vẽ
      var xr = 12 + st.gap * k;                                          // mặt tường phải
      M.hatch([0, -1.4], [0, 1.4], [-1, 0], 0.4, 8);
      M.hatch([xr, -1.4], [xr, 1.4], [1, 0], 0.4, 8);
      var end = 12 + Math.min(r.dT, st.gap) * k;
      M.poly([[0, -0.45], [12, -0.45], [12, 0.45], [0, 0.45]], { fill: 'none', opacity: 0, color: C.muted, width: 1 });
      M.poly([[0, -0.45], [end, -0.45], [end, 0.45], [0, 0.45]], { fill: M.heat(r.s / 120), color: C.text });
      if (r.dT > st.gap + 1e-9) {
        M.force([xr + 1.1, 0], [xr + 0.05, 0], '', { color: C.blue }); M.force([-1.1, 0], [-0.05, 0], '', { color: C.blue });
        M.text([6, 0], 'σ = ' + GeoWidget.fmt(r.s, 1) + ' MPa (nén)', { size: 14 });
      } else M.text([6, 0], 'thanh dãn tự do, σ = 0', { size: 14 });
      M.text([6, -0.95], r.m.n + ', ΔT = ' + st.dT + ' °C', { color: C.muted, size: 13 });
      M.text([12 + st.gap * k / 2, 0.85], 'Δ = ' + GeoWidget.fmt(st.gap, 1) + ' mm', { color: C.muted, size: 12 });
    }
    function redraw() {
      var r = calc();
      out('dt', GeoWidget.fmt(r.dT, 2) + ' mm');
      out('tc', GeoWidget.fmt(r.Tc, 1) + ' °C');
      out('bc', GeoWidget.fmt(r.blk, 2) + ' mm');
      out('s', r.blk > 0 ? GeoWidget.fmt(r.s, 1) + ' MPa (nén)' : '0 (chưa chạm tường)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
