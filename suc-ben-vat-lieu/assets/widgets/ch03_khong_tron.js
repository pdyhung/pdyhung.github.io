(function () {
  'use strict';
  /* Xoắn thanh chữ nhật đặc (c1, c2 nội suy) và ống chữ nhật thành mỏng kín */
  var AB = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 10], C1 = [0.208, 0.219, 0.231, 0.246, 0.258, 0.267, 0.282, 0.291, 0.312], C2 = [0.1406, 0.1661, 0.1958, 0.229, 0.249, 0.263, 0.281, 0.291, 0.312];
  function interp(x, xs, ys) {
    if (x >= xs[xs.length - 1]) { var q = 1 / 3 * (1 - 0.63 / x); return Math.max(q, ys[ys.length - 1]); }
    for (var i = 1; i < xs.length; i++) if (x <= xs[i]) { var t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[i - 1] + t * (ys[i] - ys[i - 1]); }
    return ys[0];
  }
  GeoWidget.register('ch03_khong_tron', function (ui, el) {
    var G = 77000, L = 1000;
    var D = { m: 'dac', T: 0.5, a: 60, b: 30, t: 4 };
    var st = Object.assign({}, D);
    var sel = ui.select({ label: 'Tiết diện', value: st.m, options: [['dac', 'Chữ nhật đặc'], ['ong', 'Ống chữ nhật thành mỏng kín']], onChange: function (v) { st.m = v; if (v === 'ong') { st.T = 2; st.a = 100; st.b = 60; } else { st.T = 0.5; st.a = 60; st.b = 30; } sT.set(st.T); sa.set(st.a); sb.set(st.b); redraw(); } });
    var sT = ui.slider({ label: 'Mômen xoắn T', min: 0.1, max: 5, step: 0.05, value: st.T, decimals: 2, unit: 'kN·m', onInput: function (v) { st.T = v; redraw(); } });
    var sa = ui.slider({ label: 'Cạnh dài a (ống: đường trung bình)', min: 20, max: 200, step: 1, value: st.a, unit: 'mm', onInput: function (v) { st.a = v; redraw(); } });
    var sb = ui.slider({ label: 'Cạnh ngắn b (ống: đường trung bình)', min: 5, max: 120, step: 1, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    var stt = ui.slider({ label: 'Chiều dày thành t (ống)', min: 1, max: 15, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var out = ui.readout([['k', 'Hệ số / diện tích bao 𝒜'], ['tau', 'τ_max'], ['phi', 'Góc xoắn trên 1 m'], ['A', 'Diện tích vật liệu']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3.4, 2.6, 3.4, -2.6], axis: false, grid: false, ratio: 0.72, maxH: 380,
      hint: 'Mặt cắt vẽ theo tỉ lệ; chấm đỏ là nơi ứng suất tiếp lớn nhất', aria: 'Mặt cắt chữ nhật hoặc ống chịu xoắn' });
    function calc() {
      var a = Math.max(st.a, st.b), b = Math.min(st.a, st.b), T = st.T * 1e6;
      if (st.m === 'dac') { var r = a / b, c1 = interp(r, AB, C1), c2 = interp(r, AB, C2); return { a: a, b: b, c1: c1, c2: c2, tau: T / (c1 * a * b * b), phi: T * L / (c2 * a * b * b * b * G), A: a * b }; }
      var Aa = a * b, s = 2 * (a + b) / st.t;
      return { a: a, b: b, Ab: Aa, tau: T / (2 * st.t * Aa), phi: T * L / (4 * Aa * Aa * G) * s, A: 2 * (a + b) * st.t };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), s = 2.2 / Math.max(r.a, 1) * 2.2 / 2.2 * 2, w = r.a * s / 2, h = r.b * s / 2;
      if (w > 3) { s *= 3 / w; w = 3; h = r.b * s / 2; }
      if (st.m === 'dac') {
        M.poly([[-w, -h], [w, -h], [w, h], [-w, h]], { fill: C.fillBlue, color: C.text, width: 2 });
        M.dot([0, h], { color: C.red, size: 5 }); M.dot([0, -h], { color: C.red, size: 5 });
      } else {
        var tt = st.t * s / 2;
        M.poly([[-w - tt, -h - tt], [w + tt, -h - tt], [w + tt, h + tt], [-w - tt, h + tt]], { fill: C.fillBlue, color: C.text, width: 1.5 });
        M.poly([[-w + tt, -h + tt], [w - tt, -h + tt], [w - tt, h - tt], [-w + tt, h - tt]], { fill: C.bg, color: C.text, width: 1.5 });
        M.poly([[-w, -h], [w, -h], [w, h], [-w, h]], { fill: 'none', opacity: 0, color: C.orange, width: 1 });
        M.text([0, 0], '𝒜 = ' + GeoWidget.fmt(r.Ab, 0) + ' mm²', { color: C.orange, size: 13 });
      }
      M.text([0, -h - 0.45], 'a = ' + r.a + ' mm, b = ' + r.b + ' mm', { size: 13, color: C.muted });
    }
    function redraw() {
      var r = calc();
      out('k', st.m === 'dac' ? 'a/b = ' + GeoWidget.fmt(r.a / r.b, 2) + ': c₁ = ' + GeoWidget.fmt(r.c1, 3) + ', c₂ = ' + GeoWidget.fmt(r.c2, 3) : '𝒜 = ' + GeoWidget.fmt(r.Ab, 0) + ' mm²');
      out('tau', GeoWidget.fmt(r.tau, 1) + ' MPa');
      out('phi', GeoWidget.fmt(r.phi, 4) + ' rad = ' + GeoWidget.fmt(r.phi * 180 / Math.PI, 2) + '°');
      out('A', GeoWidget.fmt(r.A, 0) + ' mm²');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
