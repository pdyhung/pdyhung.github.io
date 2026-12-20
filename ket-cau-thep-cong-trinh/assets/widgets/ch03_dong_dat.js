(function () {
  'use strict';
  /* Phương pháp lực ngang tương đương: lực cắt đáy F_b = β·ΣW (β minh họa, thay cho S_d(T1)·λ), phân phối theo chiều cao
     F_i = F_b·z_i·W_i / Σ z_j·W_j (dạng tam giác) hoặc theo khối lượng F_i = F_b·W_i/ΣW (để so sánh).
     cfg: {"n":6,"h":3.6,"Wf":4000,"roof":1,"beta":8,"mode":"z"} */
  GeoWidget.register('ch03_dong_dat', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { n: cfg.n || 6, h: cfg.h || 3.6, Wf: cfg.Wf || 4000, roof: cfg.roof || 1, beta: cfg.beta || 8, mode: cfg.mode || 'z' };
    var st = JSON.parse(JSON.stringify(D0)), L3 = GeoWidget.ch03, sl = {};
    var selM = ui.select({ label: 'Cách phân phối F_b theo chiều cao', value: st.mode, options: [['z', 'Tỉ lệ z·W (dạng tam giác)'], ['u', 'Tỉ lệ W (đều, để so sánh)']], onChange: function (v) { st.mode = v; redraw(); } });
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('n', 'Số tầng n', 2, 13, 1, '');
    S('h', 'Chiều cao tầng h', 3, 4.2, 0.1, 'm', 1);
    S('Wf', 'Trọng lượng mỗi sàn W', 1000, 8000, 100, 'kN');
    S('roof', 'Trọng lượng mái so với sàn', 0.3, 2, 0.1, 'lần', 1);
    S('beta', 'Hệ số lực cắt đáy F_b/ΣW (minh họa)', 2, 20, 0.5, '%', 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); st.mode = D0.mode; selM.value = D0.mode; redraw(); }, 'btn secondary');
    var out = ui.readout([['w', 'Tổng trọng lượng ΣW'], ['fb', 'Lực cắt đáy F_b'], ['ft', 'Lực ở mái / ở sàn tầng 1'], ['mb', 'Mômen lật chân nhà'], ['arm', 'Cao độ hợp lực'], ['t1', 'Chu kỳ ước lượng T₁ = 0,085·H^0,75']]);
    var F = [], Wl = [];
    function compute() {
      Wl = []; for (var i = 1; i <= st.n; i++) Wl.push(i === st.n ? st.Wf * st.roof : st.Wf);
      var SW = Wl.reduce(function (a, b) { return a + b; }, 0), Fb = st.beta / 100 * SW, den = 0;
      Wl.forEach(function (w, i) { den += (st.mode === 'z' ? (i + 1) * st.h : 1) * w; });
      F = Wl.map(function (w, i) { return Fb * (st.mode === 'z' ? (i + 1) * st.h : 1) * w / den; });
      st.SW = SW; st.Fb = Fb;
    }
    var f1 = function (x) { return GeoWidget.fmt(x, 1); };
    function readouts() {
      var H = st.n * st.h, s = L3.sums(F, st.h);
      out('w', GeoWidget.fmt(st.SW, 0) + ' kN');
      out('fb', f1(st.Fb) + ' kN');
      out('ft', f1(F[st.n - 1]) + ' / ' + f1(F[0]) + ' kN');
      out('mb', GeoWidget.fmt(s.Mb, 0) + ' kN·m');
      out('arm', f1(s.Mb / s.Vb) + ' m = ' + GeoWidget.fmt(s.Mb / s.Vb / H, 3) + 'H');
      out('t1', GeoWidget.fmt(0.085 * Math.pow(H, 0.75), 2) + ' s (H = ' + f1(H) + ' m; khung thép chịu mômen, H ≤ 40 m)');
    }
    var Bd = GeoWidget.board2d(ui, { bbox: [-3.6, 11.6, 12.2, -1], axis: false, grid: false, ratio: 0.72, maxH: 480,
      hint: 'Trái: lực động đất tương đương ở các sàn; chấm tím: trọng lượng sàn. Phải: lực cắt tầng và mômen lật. Chiều cao nhà luôn vẽ bằng nhau.', aria: 'Phân phối lực động đất theo chiều cao nhà' });
    function draw(board, C) {
      var wm = Math.max.apply(null, Wl);
      L3.elevation(board, C, { n: st.n, h: st.h, F: F, title: 'F động đất (kN)', dots: Wl.map(function (w) { return w / wm; }) });
    }
    function redraw() { compute(); readouts(); if (Bd) Bd.build(draw); }
    redraw();
    el.__debug = function () { return { st: st, F: F }; };
  });
})();
