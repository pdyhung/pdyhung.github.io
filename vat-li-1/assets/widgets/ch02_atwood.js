/* ch02_atwood.js — Hai vật nối dây qua ròng rọc. Atwood: a = (m2 − m1)g/(m1 + m2), T = 2 m1 m2 g/(m1 + m2).
   Vật trên bàn nối vật treo: a = (m2 − μ m1)g/(m1 + m2), T = m2 (g − a). */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  function fitBox(B, x0, x1, ym) {
    if (!B || !B.board) return;
    var A = B.board.canvasWidth / B.board.canvasHeight, w = x1 - x0, h = w / A;
    B.board.setBoundingBox([x0, ym + h / 2, x1, ym - h / 2], true);
  }
  function arr(board, p, q, col, w, dash, vis) {
    return board.create('arrow', [p, q], { strokeColor: col, strokeWidth: w || 3, fixed: true, highlight: false, dash: dash || 0, visible: vis === undefined ? true : vis });
  }
  function txt(board, x, y, s, col, fs) {
    return board.create('text', [x, y, s], { color: col, fontSize: fs || 13, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_atwood', function (ui, el) {
    var D0 = { m1: 3, m2: 5, mu: 0, mode: 'atwood' };
    var st = { m1: D0.m1, m2: D0.m2, mu: D0.mu, mode: D0.mode, t: 0, playing: false, last: 0 }, SMAX = 1.8;
    function atw() { return st.mode === 'atwood'; }
    function acc() { return atw() ? (st.m2 - st.m1) * G / (st.m1 + st.m2) : Math.max(0, (st.m2 - st.mu * st.m1) * G / (st.m1 + st.m2)); }
    function tens() { return atw() ? 2 * st.m1 * st.m2 * G / (st.m1 + st.m2) : st.m2 * (G - acc()); }
    function tmax() { var a = Math.abs(acc()); return a < 1e-9 ? 0 : Math.sqrt(2 * SMAX / a); }
    function tt() { return Math.min(st.t, tmax()); }
    function s() { return 0.5 * acc() * tt() * tt(); }
    var sm1 = ui.slider({ label: 'Khối lượng m₁', min: 0.5, max: 10, step: 0.5, value: st.m1, decimals: 1, unit: 'kg', onInput: function (v) { st.m1 = v; stopAnim(); refresh(); } });
    var sm2 = ui.slider({ label: 'Khối lượng m₂', min: 0.5, max: 10, step: 0.5, value: st.m2, decimals: 1, unit: 'kg', onInput: function (v) { st.m2 = v; stopAnim(); refresh(); } });
    var smu = ui.slider({ label: 'Hệ số ma sát μ của m₁ với bàn (chỉ chế độ bàn)', min: 0, max: 0.8, step: 0.05, value: st.mu, decimals: 2, onInput: function (v) { st.mu = v; stopAnim(); refresh(); } });
    var sel = ui.select({ label: 'Cách bố trí', value: st.mode, options: [['atwood', 'Máy Atwood (hai vật treo)'], ['ban', 'm₁ trên bàn, m₂ treo']], onChange: function (v) { st.mode = v; stopAnim(); if (B) B.build(draw); refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Thả', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.m1 = D0.m1; st.m2 = D0.m2; st.mu = D0.mu; st.mode = D0.mode; sm1.set(D0.m1); sm2.set(D0.m2); smu.set(D0.mu); sel.value = D0.mode; stopAnim(); if (B) B.build(draw); refresh(); }, 'btn secondary');
    var out = ui.readout([['a', 'Gia tốc a'], ['T', 'Lực căng dây T'], ['dir', 'Chuyển động'], ['t', 'Thời gian t'], ['s', 'Quãng đường s'], ['v', 'Tốc độ v = at']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 9, 7, -2], axis: false, grid: false, aria: 'Hai vật nối dây qua ròng rọc: máy Atwood hoặc vật trên bàn nối vật treo', hint: 'Đổi khối lượng rồi bấm ▶ Thả · Hoạt ảnh dừng khi đi hết đoạn đường mẫu' });
    function stopAnim() { st.t = 0; st.playing = false; }
    function fit() { fitBox(B, -7, 7, 3.4); }
    function refresh() {
      var a = acc();
      out('a', f(a) + ' m/s²'); out('T', f(tens()) + ' N');
      out('dir', atw() ? (Math.abs(st.m1 - st.m2) < 1e-9 ? 'cân bằng, đứng yên' : (st.m2 > st.m1 ? 'm₂ đi xuống, m₁ đi lên' : 'm₁ đi xuống, m₂ đi lên')) : (a > 0 ? 'm₂ đi xuống, m₁ trượt về phía ròng rọc' : 'đứng yên (ma sát giữ lại)'));
      out('t', f(tt()) + ' s'); out('s', f(s()) + ' m'); out('v', f(Math.abs(a) * tt()) + ' m/s');
      if (B && B.board) B.board.update();
    }
    function box(board, C, cxf, cyf, col, fill, label) {
      var h = 0.65;
      var c = function (dx, dy) { return [function () { return cxf() + dx; }, function () { return cyf() + dy; }]; };
      board.create('polygon', [c(-h, -h), c(h, -h), c(h, h), c(-h, h)], { fillColor: fill, borders: { strokeColor: col, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
      txt(board, function () { return cxf() - 0.45; }, function () { return cyf() - 0.15; }, label, C.text, 13);
    }
    function draw(board, C) {
      if (atw()) {
        var d = function () { return s() / SMAX * 1.8; };
        board.create('circle', [[0, 6], 0.7], { strokeColor: C.muted, strokeWidth: 3, fillColor: C.fillPurple, fixed: true, highlight: false });
        board.create('point', [0, 6], { name: '', size: 2, color: C.muted, fixed: true });
        var y1 = function () { return 3 + d(); }, y2 = function () { return 3 - d(); };   // m2 đi xuống khi a > 0
        board.create('segment', [[-0.7, 6], [-0.7, function () { return y1() + 0.65; }]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
        board.create('segment', [[0.7, 6], [0.7, function () { return y2() + 0.65; }]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
        box(board, C, function () { return -0.7; }, y1, C.blue, C.fillBlue, 'm₁');
        box(board, C, function () { return 0.7; }, y2, C.orange, C.fillOrange, 'm₂');
        board.create('segment', [[-2, 7], [2, 7]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
        board.create('segment', [[0, 6.7], [0, 7]], { strokeColor: C.muted, strokeWidth: 3, fixed: true, highlight: false });
      } else {
        board.create('polygon', [[-6.5, 2.9], [4.6, 2.9], [4.6, 2.5], [-6.5, 2.5]], { fillColor: C.fillPurple, borders: { strokeColor: C.muted, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false });
        board.create('circle', [[4.6, 3.6], 0.7], { strokeColor: C.muted, strokeWidth: 3, fillColor: C.fillPurple, fixed: true, highlight: false });
        var x1 = function () { return -2.5 + s() / SMAX * 2.5; }, y2b = function () { return 1.2 - s() / SMAX * 2.5 * 0.6; };
        box(board, C, x1, function () { return 3.55; }, C.blue, C.fillBlue, 'm₁');
        board.create('segment', [[function () { return x1() + 0.65; }, 3.55], [4.6, 3.55]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
        board.create('segment', [[5.3, 3.6], [5.3, function () { return y2b() + 0.65; }]], { strokeColor: C.muted, strokeWidth: 2, fixed: true, highlight: false });
        box(board, C, function () { return 5.3; }, y2b, C.orange, C.fillOrange, 'm₂');
      }
      fit(); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(fit).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t += (now - st.last) / 1000; st.last = now;
        if (st.t >= tmax()) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { mode: st.mode, m1: st.m1, m2: st.m2, a: acc(), T: tens(), t: tt(), s: s() }; };
  });
})();
