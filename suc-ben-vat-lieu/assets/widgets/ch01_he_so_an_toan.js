(function () {
  'use strict';
  GeoWidget.register('ch01_he_so_an_toan', function (ui, el) {
    var D = { su: 400, fs: 2.5, pd: 20, pl: 30 };
    var st = Object.assign({}, D), gD = 1.2, gL = 1.6, phi = 0.9;
    var s1 = ui.slider({ label: 'Ứng suất giới hạn σ_U', min: 200, max: 600, step: 10, value: st.su, unit: 'MPa', onInput: function (v) { st.su = v; redraw(); } });
    var s2 = ui.slider({ label: 'Hệ số an toàn FS', min: 1.2, max: 4, step: 0.05, value: st.fs, decimals: 2, onInput: function (v) { st.fs = v; redraw(); } });
    var s3 = ui.slider({ label: 'Tĩnh tải P_D', min: 0, max: 100, step: 1, value: st.pd, unit: 'kN', onInput: function (v) { st.pd = v; redraw(); } });
    var s4 = ui.slider({ label: 'Hoạt tải P_L', min: 0, max: 100, step: 1, value: st.pl, unit: 'kN', onInput: function (v) { st.pl = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.su); s2.set(st.fs); s3.set(st.pd); s4.set(st.pl); redraw(); }, 'btn secondary');
    var out = ui.readout([['cp', 'σ_cp = σ_U / FS'], ['a1', 'Ứng suất cho phép: A ≥ (P_D + P_L)/σ_cp'], ['a2', 'Hệ số tải trọng: A ≥ (1,2P_D + 1,6P_L)/(0,9σ_U)'], ['fe', 'FS tương đương của cách 2']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.5, 1.25, 4.5, -0.3], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 380,
      hint: 'Chiều cao cột là diện tích cần thiết; số dưới cột là đường kính tròn đã làm tròn lên', aria: 'So sánh diện tích cần theo hai phương pháp' });
    function calc() {
      var P = (st.pd + st.pl) * 1000, cp = st.su / st.fs, a1 = P / cp, Pu = (gD * st.pd + gL * st.pl) * 1000, a2 = Pu / (phi * st.su);
      var dd = function (a) { return Math.ceil(Math.sqrt(4 * a / Math.PI) - 1e-9); };
      return { cp: cp, a1: a1, a2: a2, d1: dd(a1), d2: dd(a2), fe: P > 0 ? st.su * a2 / P : NaN };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), m = Math.max(r.a1, r.a2, 1);
      M.line([0, 0], [4.2, 0], { color: C.muted, width: 1 });
      [[1, r.a1, r.d1, 'Ứng suất cho phép', C.blue], [3, r.a2, r.d2, 'Hệ số tải trọng', C.orange]].forEach(function (b) {
        var hgt = b[1] / m;
        if (hgt > 0) M.poly([[b[0] - 0.55, 0], [b[0] + 0.55, 0], [b[0] + 0.55, hgt], [b[0] - 0.55, hgt]], { fill: b[4], opacity: 0.55, color: b[4] });
        M.text([b[0], hgt + 0.08], GeoWidget.fmt(b[1], 1) + ' mm²', { size: 14 });
        M.text([b[0], -0.1], b[3], { color: C.muted, size: 13 });
        M.text([b[0], -0.22], 'd = ' + (b[1] > 0 ? b[2] : 0) + ' mm', { size: 13 });
      });
    }
    function redraw() {
      var r = calc();
      out('cp', GeoWidget.fmt(r.cp, 1) + ' MPa');
      out('a1', GeoWidget.fmt(r.a1, 1) + ' mm² → d = ' + r.d1 + ' mm');
      out('a2', GeoWidget.fmt(r.a2, 1) + ' mm² → d = ' + r.d2 + ' mm');
      out('fe', isFinite(r.fe) ? GeoWidget.fmt(r.fe, 2) : '—');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
