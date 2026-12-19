(function () {
  'use strict';
  /* Ba vòng tròn Mohr từ ba ứng suất chính (MPa) */
  GeoWidget.register('ch07_ba_chieu', function (ui, el) {
    var D = { a: 100, b: 40, c: 0 };
    var st = Object.assign({}, D);
    var mk = function (k, lab) { return ui.slider({ label: lab, min: -150, max: 150, step: 1, value: st[k], unit: 'MPa', onInput: function (v) { st[k] = v; redraw(); } }); };
    var s1 = mk('a', 'Ứng suất chính σ₁'), s2 = mk('b', 'Ứng suất chính σ₂'), s3 = mk('c', 'Ứng suất chính σ₃ (ứng suất phẳng: 0)');
    var row = ui.row();
    ui.button(row, 'Ứng suất phẳng (σ₃ = 0)', function () { st.c = 0; s3.set(0); redraw(); }, 'chip');
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); s1.set(st.a); s2.set(st.b); s3.set(st.c); redraw(); }, 'btn secondary');
    var out = ui.readout([['s', 'Sắp xếp σ_a ≥ σ_b ≥ σ_c'], ['r', 'Bán kính ba vòng'], ['m', 'τ_max tuyệt đối']]);
    var B = GeoWidget.board2d(ui, { bbox: [-170, 110, 170, -110], axis: false, grid: false, keepAspect: true, ratio: 0.62, maxH: 380,
      hint: 'Vùng tô: các cặp (σ, τ) có thể có trên mặt nghiêng bất kỳ', aria: 'Ba vòng tròn Mohr' });
    function sorted() { return [st.a, st.b, st.c].sort(function (x, y) { return y - x; }); }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), s = sorted(), sa = s[0], sb = s[1], sc = s[2];
      M.line([-165, 0], [165, 0], { color: C.muted, width: 1 }); M.line([0, -105], [0, 105], { color: C.muted, width: 1 });
      M.text([160, 8], 'σ', { color: C.muted, size: 13 }); M.text([6, -100], 'τ', { color: C.muted, size: 13, ax: 'left' });
      var circ = function (p, q, col, w, fill) { board.create('circle', [[(p + q) / 2, 0], Math.max(Math.abs(p - q) / 2, 1e-6)], { strokeColor: col, strokeWidth: w, fillColor: fill || 'none', fillOpacity: fill ? 0.4 : 0, fixed: true, highlight: false }); };
      circ(sc, sa, C.orange, 3, C.fillBlue);
      circ(sb, sa, C.blue, 2, C.bg); circ(sc, sb, C.blue, 2, C.bg);
      [sa, sb, sc].forEach(function (v, i) { M.dot([v, 0], { color: C.red, size: 3 }); M.text([v, i === 1 ? -10 : 10], ['σ_a', 'σ_b', 'σ_c'][i], { color: C.red, size: 12 }); });
      M.dot([(sa + sc) / 2, -(sa - sc) / 2], { color: C.orange, size: 4 });
      M.text([(sa + sc) / 2 + 6, -(sa - sc) / 2 - 8], 'τ_max', { color: C.orange, size: 12, ax: 'left' });
    }
    function redraw() {
      var s = sorted(), f = function (v) { return GeoWidget.fmt(v, 1); };
      out('s', f(s[0]) + ' ≥ ' + f(s[1]) + ' ≥ ' + f(s[2]) + ' MPa');
      out('r', f((s[0] - s[2]) / 2) + '; ' + f((s[0] - s[1]) / 2) + '; ' + f((s[1] - s[2]) / 2) + ' MPa');
      out('m', f((s[0] - s[2]) / 2) + ' MPa');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st }; };
  });
})();
