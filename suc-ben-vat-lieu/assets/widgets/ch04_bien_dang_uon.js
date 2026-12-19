(function () {
  'use strict';
  /* Đoạn dầm uốn thuần túy: cung tròn bán kính ρ, mặt cắt phẳng, ε = −y/ρ */
  GeoWidget.register('ch04_bien_dang_uon', function (ui, el) {
    var E = 200000;
    var D = { rho: 30, h: 60 };
    var st = Object.assign({}, D);
    var s1 = ui.slider({ label: 'Bán kính cong ρ', min: 2, max: 100, step: 0.5, value: st.rho, decimals: 1, unit: 'm', onInput: function (v) { st.rho = v; redraw(); } });
    var s2 = ui.slider({ label: 'Chiều cao mặt cắt h', min: 20, max: 200, step: 5, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'ρ gấp đôi', function () { st.rho = Math.min(100, st.rho * 2); s1.set(st.rho); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.rho); s2.set(st.h); redraw(); }, 'btn secondary');
    var out = ui.readout([['k', 'Độ cong 1/ρ'], ['t', 'ε thớ trên; σ'], ['b', 'ε thớ dưới; σ'], ['n', 'Trục trung hòa']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6.2, 3.6, 6.2, -3.6], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 380,
      hint: 'Trái: đoạn dầm (độ cong phóng đại). Phải: biến dạng theo chiều cao', aria: 'Đoạn dầm cong và biểu đồ biến dạng tuyến tính' });
    function calc() { var c = st.h / 2, em = c / (st.rho * 1000); return { c: c, em: em, sm: E * em }; }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc();
      var Rv = 1.6 + st.rho * 0.22, hv = 0.35 + st.h / 200 * 1.5, cx = -2.9, yc = -0.6 + Rv, a = 2.2 / Rv, i, n = 40;
      function P(rad, t) { return [cx + rad * Math.sin(t), yc - rad * Math.cos(t)]; }
      var top = [], bot = [];
      for (i = 0; i <= n; i++) { var t = -a + 2 * a * i / n; top.push(P(Rv - hv / 2, t)); bot.push(P(Rv + hv / 2, t)); }
      M.poly(top.concat(bot.reverse()), { fill: C.fillBlue, color: C.text, width: 1.5 });
      var mid = []; for (i = 0; i <= n; i++) mid.push(P(Rv, -a + 2 * a * i / n));
      board.create('curve', [mid.map(function (p) { return p[0]; }), mid.map(function (p) { return p[1]; })], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      [-1, -0.5, 0, 0.5, 1].forEach(function (k) { var t = a * k * 0.9; M.line(P(Rv - hv / 2, t), P(Rv + hv / 2, t), { color: C.text, width: 1.2 }); });
      if (Rv < 9) { M.dot([cx, yc], { size: 2, color: C.muted }); M.line([cx, yc], P(Rv, a * 0.5), { color: C.muted, width: 1, dash: 2 }); M.text([cx + 0.35, Math.min(yc, 3.2) - 0.3], 'ρ', { color: C.muted, size: 14 }); }
      M.text([cx, -3.2], 'mặt trung hòa (nét đứt)', { color: C.orange, size: 12 });
      var arr = function (s) { var p = P(Rv, s * a), q = P(Rv, s * (a + 0.12)); return [p, q]; };
      M.text(P(Rv - hv / 2 - 0.3, -a), 'M', { color: C.red, size: 14 }); M.text(P(Rv - hv / 2 - 0.3, a), 'M', { color: C.red, size: 14 });
      /* phải: biểu đồ biến dạng */
      var x0 = 3.2, H = 2.6, sc = 2.2 / 0.005, et = -r.em, eb = r.em;
      var cl = function (v) { return Math.max(-2.6, Math.min(2.6, v)); };
      M.line([x0, -H / 2 - 0.3], [x0, H / 2 + 0.3], { color: C.muted, width: 1 });
      M.line([x0 - 2.7, 0], [x0 + 2.7, 0], { color: C.orange, width: 1.2, dash: 2 });
      M.poly([[x0, 0], [x0 + cl(et * sc), H / 2], [x0, H / 2]], { fill: M.heat(-0.7), color: C.blue, width: 1.5 });
      M.poly([[x0, 0], [x0 + cl(eb * sc), -H / 2], [x0, -H / 2]], { fill: M.heat(0.7), color: C.orange, width: 1.5 });
      M.text([x0 + cl(et * sc) - 0.1, H / 2 + 0.35], GeoWidget.fmt(et * 1e6, 0) + ' με', { color: C.blue, size: 12, ax: 'right' });
      M.text([x0 + cl(eb * sc) + 0.1, -H / 2 - 0.35], '+' + GeoWidget.fmt(eb * 1e6, 0) + ' με', { color: C.orange, size: 12, ax: 'left' });
      M.text([x0 + 2.5, 0.25], 'trục trung hòa', { color: C.orange, size: 11, ax: 'right' });
      M.text([x0, -3.2], 'ε = −y/ρ', { size: 13 });
      void arr;
    }
    function redraw() {
      var r = calc();
      out('k', GeoWidget.sig(1 / (st.rho * 1000), 3) + ' 1/mm');
      out('t', '−' + GeoWidget.fmt(r.em * 1e6, 0) + ' με; −' + GeoWidget.fmt(r.sm, 1) + ' MPa (nén)');
      out('b', '+' + GeoWidget.fmt(r.em * 1e6, 0) + ' με; +' + GeoWidget.fmt(r.sm, 1) + ' MPa (kéo)');
      out('n', 'giữa chiều cao (mặt cắt đối xứng)');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
