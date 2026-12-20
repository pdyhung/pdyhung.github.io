(function () {
  'use strict';
  /* Tải gió tĩnh lên nhà cao tầng: W(z) = W0·k(z)·c·γ, k(z) = (z/10)^0,18 (minh họa), lực tập trung ở mỗi sàn F_i = W(z_i)·B·h_i,
     lực cắt tầng và mômen lật theo chiều cao. cfg: {"n":10,"h":3.6,"B":30,"W0":0.95} */
  GeoWidget.register('ch03_gio', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { n: cfg.n || 10, h: cfg.h || 3.6, B: cfg.B || 30, W0: cfg.W0 || 0.95, c: cfg.c || 1.4, g: cfg.g || 1.2 };
    var st = JSON.parse(JSON.stringify(D0)), L3 = GeoWidget.ch03, sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    S('n', 'Số tầng n', 3, 40, 1, '');
    S('h', 'Chiều cao tầng h', 3, 4.2, 0.1, 'm', 1);
    S('B', 'Bề rộng mặt đón gió B', 10, 60, 1, 'm');
    S('W0', 'Áp lực gió tiêu chuẩn W₀', 0.55, 1.85, 0.05, 'kN/m²', 2);
    S('c', 'Hệ số khí động c (đón + hút)', 0.8, 2, 0.1, '', 1);
    S('g', 'Hệ số độ tin cậy γ', 1, 1.4, 0.05, '', 2);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['w10', 'W ở cao 10 m'], ['wt', 'W ở đỉnh nhà'], ['ft', 'Lực ở mái / ở sàn tầng 1'], ['vb', 'Lực cắt chân nhà V₀'], ['mb', 'Mômen lật chân nhà M₀'], ['arm', 'Cao độ hợp lực M₀/V₀']]);
    var F = [], prof = [];
    function W(z) { return st.W0 * L3.kz(z) * st.c * st.g; }
    function compute() {
      F = []; prof = [];
      for (var i = 1; i <= st.n; i++) F.push(W(i * st.h) * st.B * (i < st.n ? st.h : st.h / 2));
      for (var k = 0; k <= 40; k++) { var z = st.n * st.h * k / 40; prof.push([z, W(z)]); }
    }
    var f1 = function (x) { return GeoWidget.fmt(x, 1); }, f2 = function (x) { return GeoWidget.fmt(x, 2); };
    function readouts() {
      var H = st.n * st.h, s = L3.sums(F, st.h);
      out('w10', f2(W(10)) + ' kN/m² (k = 1)');
      out('wt', f2(W(H)) + ' kN/m² (k = ' + GeoWidget.fmt(L3.kz(H), 3) + ', H = ' + f1(H) + ' m)');
      out('ft', f1(F[st.n - 1]) + ' / ' + f1(F[0]) + ' kN');
      out('vb', f1(s.Vb) + ' kN');
      out('mb', GeoWidget.fmt(s.Mb, 0) + ' kN·m');
      out('arm', f1(s.Mb / s.Vb) + ' m = ' + GeoWidget.fmt(s.Mb / s.Vb / H, 3) + 'H');
    }
    var Bd = GeoWidget.board2d(ui, { bbox: [-3.6, 11.6, 12.2, -1], axis: false, grid: false, ratio: 0.72, maxH: 480,
      hint: 'Trái: lực gió tập trung ở các sàn (mũi tên đỏ, mái nhận nửa tầng). Phải: lực cắt tầng V và mômen lật M theo chiều cao. Chiều cao nhà luôn vẽ bằng nhau.', aria: 'Mặt đứng nhà cao tầng, lực gió theo độ cao, lực cắt tầng và mômen lật' });
    function draw(board, C) { L3.elevation(board, C, { n: st.n, h: st.h, F: F, title: 'F gió (kN)' }); }
    function redraw() { compute(); readouts(); if (Bd) Bd.build(draw); }
    redraw();
    el.__debug = function () { return { st: st, F: F, s: L3.sums(F, st.h) }; };
  });
})();
