(function () {
  'use strict';
  /* Widget ch04_lech_tam: độ lệch tâm ngẫu nhiên ea ≥ max(l/600; h/30; 10 mm) và độ lệch tâm ban đầu e0 (TCVN 5574:2018):
     siêu tĩnh e0 = max(M/N; ea), tĩnh định e0 = M/N + ea. So với độ lệch tâm tối thiểu của ACI 318-19: M2,min = Pu(15 + 0,03h).
     Cấu hình: {"l":3.6 (m), "h":500 (mm), "N":1200 (kN), "M":12 (kN·m), "st":true (siêu tĩnh)} */
  GeoWidget.register('ch04_lech_tam', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { l: cfg.l || 3.6, h: cfg.h || 500, N: cfg.N != null ? cfg.N : 1200, M: cfg.M != null ? cfg.M : 12, st: cfg.st !== false };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {};
    W.st = ui.select({ label: 'Loại kết cấu', value: st.st ? '1' : '0', options: [['1', 'Siêu tĩnh: e₀ = max(M/N ; eₐ)'], ['0', 'Tĩnh định: e₀ = M/N + eₐ']], onChange: function (v) { st.st = v === '1'; redraw(); } });
    W.l = ui.slider({ label: 'Chiều dài cột l', min: 2, max: 15, step: 0.1, decimals: 1, value: st.l, unit: 'm', onInput: function (v) { st.l = v; redraw(); } });
    W.h = ui.slider({ label: 'Cạnh h theo phương uốn', min: 200, max: 1500, step: 25, value: st.h, unit: 'mm', onInput: function (v) { st.h = v; redraw(); } });
    W.N = ui.slider({ label: 'Lực dọc N', min: 100, max: 8000, step: 50, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    W.M = ui.slider({ label: 'Mômen M từ phân tích', min: 0, max: 200, step: 1, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      W.st.value = st.st ? '1' : '0'; W.l.set(st.l); W.h.set(st.h); W.N.set(st.N); W.M.set(st.M);
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['c', 'l/600 ; h/30 ; 10 mm'], ['ea', 'Độ lệch tâm ngẫu nhiên eₐ'], ['e1', 'e₁ = M/N'], ['e0', 'Độ lệch tâm ban đầu e₀ ; mômen N·e₀'], ['aci', 'ACI: 15 + 0,03h ; M₂,min = Pu(15 + 0,03h)']]);
    var g = {};
    function solve() {
      g.c = [st.l * 1000 / 600, st.h / 30, 10];
      g.ea = L.tcvn.ea(st.l * 1000, st.h);
      g.e1 = st.M / st.N * 1000;
      g.e0 = L.tcvn.e0(st.M, st.N, g.ea, st.st);
      g.eA = 15 + 0.03 * st.h;
      g.MA = L.aci.M2min(st.N, st.h);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-0.8, 100, 10.2, -16], axis: false, grid: false, keepAspect: false, ratio: 0.62, maxH: 460,
      hint: 'Cột tô đậm: giá trị được chọn · Trục đứng: mm', aria: 'Biểu đồ cột so sánh các độ lệch tâm' });
    function nice(v) { var p = Math.pow(10, Math.floor(Math.log10(v / 5))), r = v / 5 / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C);
      var vals = g.c.concat([g.e1, g.e0, g.eA]), top = Math.max.apply(null, vals) * 1.12 + 1, sy = 80 / top, k;
      var Y = function (v) { return Math.min(v, top) * sy; };
      var step = nice(top);
      for (k = 0; k <= top; k += step) { Mh.line([0, Y(k)], [10, Y(k)], { color: C.border, width: 1 }); Mh.text([-0.1, Y(k)], F(k, 0), { size: 11, color: C.muted, ax: 'right' }); }
      Mh.line([0, 0], [10, 0], { color: C.muted, width: 1.5 });
      var bar = function (x, v, col, fill, lab, val, strong) {
        Mh.poly([[x - 0.32, 0], [x + 0.32, 0], [x + 0.32, Y(v)], [x - 0.32, Y(v)]], { fill: strong ? col : fill, color: col, width: strong ? 2 : 1.5, opacity: strong ? 0.85 : 1 });
        Mh.text([x, Y(v) + 3], val, { size: 12, color: col, ay: 'bottom' });
        Mh.text([x, -4], lab, { size: 12, ay: 'top' });
      };
      var imax = g.c.indexOf(Math.max.apply(null, g.c));
      var labs = ['l/600', 'h/30', '10 mm'];
      g.c.forEach(function (v, i) { bar(0.7 + i * 1.05, v, C.blue, C.fillBlue, labs[i], F(v, 1), i === imax); });
      Mh.text([1.75, 96], 'eₐ = max(…) = ' + F(g.ea, 1) + ' mm', { size: 13, color: C.blue });
      bar(4.5, g.e1, C.muted, C.bg, 'M/N', F(g.e1, 1), false);
      bar(5.6, g.e0, C.purple, C.fillPurple, 'e₀', F(g.e0, 1), true);
      if (!st.st) { // phần eₐ cộng thêm
        Mh.line([5.28, Y(g.e1)], [5.92, Y(g.e1)], { color: C.bg, width: 2, dash: 2 });
      }
      Mh.text([5.05, 96], st.st ? 'e₀ = max(M/N ; eₐ)' : 'e₀ = M/N + eₐ', { size: 13, color: C.purple });
      bar(8.6, g.eA, C.orange, C.fillOrange, '15 + 0,03h', F(g.eA, 1), true);
      Mh.text([8.6, 96], 'ACI: mômen tối thiểu', { size: 13, color: C.orange });
      Mh.line([3.6, -12], [3.6, 98], { color: C.border, width: 1, dash: 2 });
      Mh.line([7.3, -12], [7.3, 98], { color: C.border, width: 1, dash: 2 });
    }
    function redraw() {
      solve();
      out('c', F(g.c[0], 1) + ' ; ' + F(g.c[1], 1) + ' ; 10 mm');
      out('ea', F(g.ea, 1) + ' mm');
      out('e1', F(g.e1, 1) + ' mm' + (g.e1 < g.ea ? ' (nhỏ hơn eₐ)' : ''));
      out('e0', F(g.e0, 1) + ' mm ; ' + F(st.N * g.e0 / 1000, 1) + ' kN·m');
      out('aci', F(g.eA, 1) + ' mm ; ' + F(g.MA, 1) + ' kN·m');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { ea: g.ea, e1: g.e1, e0: g.e0, M2min: g.MA }; };
    redraw();
  });
})();
