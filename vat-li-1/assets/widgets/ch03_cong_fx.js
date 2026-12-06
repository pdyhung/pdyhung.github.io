/* ch03_cong_fx.js — Công = diện tích dưới đồ thị F–x: lực không đổi, lò xo, lực tăng đều, lực tăng rồi không đổi. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  GeoWidget.register('ch03_cong_fx', function (ui, el) {
    var MODES = {
      spring: { name: 'Lò xo (F = kx)', P: [['k', 'Độ cứng k', 10, 500, 5, 200, 0, 'N/m'], ['x', 'Độ giãn x', 0, 0.6, 0.01, 0.3, 2, 'm']],
        X: function (p) { return p.x; }, F: function (p, x) { return p.k * x; }, V: function (p) { return [[0, 0], [p.x, 0], [p.x, p.k * p.x], [0, 0]]; },
        W: function (p) { return 0.5 * p.k * p.x * p.x; }, txt: 'W = ½ k x² (tam giác)' },
      const: { name: 'Lực không đổi', P: [['F0', 'Lực F', 0, 100, 1, 40, 0, 'N'], ['d', 'Độ dời d', 0, 10, 0.1, 5, 1, 'm']],
        X: function (p) { return p.d; }, F: function (p, x) { return p.F0; }, V: function (p) { return [[0, 0], [p.d, 0], [p.d, p.F0], [0, p.F0]]; },
        W: function (p) { return p.F0 * p.d; }, txt: 'W = F d (hình chữ nhật)' },
      lin: { name: 'Lực tăng đều từ F₁ đến F₂', P: [['F1', 'Lực đầu F₁', 0, 100, 1, 10, 0, 'N'], ['F2', 'Lực cuối F₂', 0, 100, 1, 40, 0, 'N'], ['d', 'Độ dời d', 0, 10, 0.1, 5, 1, 'm']],
        X: function (p) { return p.d; }, F: function (p, x) { return p.F1 + (p.F2 - p.F1) * x / Math.max(p.d, 1e-9); }, V: function (p) { return [[0, 0], [p.d, 0], [p.d, p.F2], [0, p.F1]]; },
        W: function (p) { return (p.F1 + p.F2) / 2 * p.d; }, txt: 'W = ½(F₁ + F₂) d (hình thang)' },
      ramp: { name: 'Tăng đều từ 0 rồi không đổi', P: [['F2', 'Lực cực đại F', 0, 100, 1, 8, 0, 'N'], ['d1', 'Đoạn tăng d₁', 0.1, 10, 0.1, 2, 1, 'm'], ['d', 'Tổng độ dời d', 0.1, 10, 0.1, 5, 1, 'm']],
        X: function (p) { return Math.max(p.d, p.d1); }, F: function (p, x) { return x < p.d1 ? p.F2 * x / p.d1 : p.F2; }, V: function (p) { var d = Math.max(p.d, p.d1); return [[0, 0], [d, 0], [d, p.F2], [p.d1, p.F2]]; },
        W: function (p) { var d = Math.max(p.d, p.d1); return 0.5 * p.F2 * p.d1 + p.F2 * (d - p.d1); }, txt: 'W = tam giác + hình chữ nhật' }
    };
    var st = { mode: 'spring', p: {} };
    Object.keys(MODES).forEach(function (k) { var o = {}; MODES[k].P.forEach(function (q) { o[q[0]] = q[5]; }); st['p_' + k] = o; });
    function cur() { return st['p_' + st.mode]; }
    ui.select({ label: 'Loại lực', value: st.mode, options: Object.keys(MODES).map(function (k) { return [k, MODES[k].name]; }), onChange: function (v) { st.mode = v; showGroups(); fit(); refresh(); } });
    var groups = {}, sliders = {};
    Object.keys(MODES).forEach(function (k) {
      var g = ui.group(MODES[k].name); groups[k] = g; sliders[k] = {};
      MODES[k].P.forEach(function (q) {
        var s = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: q[5], decimals: q[6], unit: q[7], onInput: function (v) { st['p_' + k][q[0]] = v; fit(); refresh(); } });
        g.appendChild(s.input.parentNode); sliders[k][q[0]] = s;
      });
    });
    function showGroups() { Object.keys(groups).forEach(function (k) { groups[k].style.display = k === st.mode ? '' : 'none'; }); }
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(MODES).forEach(function (k) { MODES[k].P.forEach(function (q) { st['p_' + k][q[0]] = q[5]; sliders[k][q[0]].set(q[5]); }); }); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['W', 'Công = diện tích dưới đồ thị F–x'], ['rule', 'Công thức hình học'], ['shoe', 'Diện tích tính từ tọa độ các đỉnh'], ['Wsp', 'Công của lực lò xo lên vật (nếu là lò xo)'], ['Fend', 'Lực ở cuối đoạn đường']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.1, 80, 0.4, -10], axis: true, grid: false, keepAspect: false, ratio: 0.5, maxH: 380, aria: 'Đồ thị lực F theo vị trí x, phần diện tích bên dưới được tô màu', hint: 'Chọn loại lực, đổi thông số · Cuộn để phóng to' });
    function ext() { var M = MODES[st.mode], p = cur(), V = M.V(p), X = Math.max(M.X(p), 0.01), Fm = 0.01; V.forEach(function (q) { Fm = Math.max(Fm, q[1]); }); return { X: X, Fm: Fm, V: V }; }
    function fit() {
      if (!B || !B.board) return;
      var e = ext();
      B.board.setBoundingBox([-0.2 * e.X, e.Fm * 1.28, 1.25 * e.X, -0.32 * e.Fm], false);
    }
    function refresh() {
      var M = MODES[st.mode], p = cur(), e = ext(), W = M.W(p), S = 0, V = e.V;
      for (var i = 0; i < V.length; i++) { var a = V[i], b = V[(i + 1) % V.length]; S += a[0] * b[1] - b[0] * a[1]; }
      out('W', f(W, 3) + ' J'); out('rule', M.txt); out('shoe', f(Math.abs(S) / 2, 3) + ' J');
      out('Wsp', st.mode === 'spring' ? f(-W, 3) + ' J (âm: lò xo cản lại độ dãn)' : '—');
      out('Fend', f(M.F(p, e.X)) + ' N');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var vx = function (i) { return function () { return ext().V[i][0]; }; }, vy = function (i) { return function () { return ext().V[i][1]; }; };
      board.create('polygon', [[vx(0), vy(0)], [vx(1), vy(1)], [vx(2), vy(2)], [vx(3), vy(3)]], { fillColor: C.blue, fillOpacity: 0.28, borders: { strokeColor: C.blue, strokeWidth: 3 }, vertices: { visible: false }, fixed: true, highlight: false });
      var bb = function () { return board.getBoundingBox(); };
      board.create('text', [function () { return bb()[2] - (bb()[2] - bb()[0]) * 0.14; }, function () { return bb()[3] * 0.0 - bb()[1] * 0.1; }, 'x (m)'], { fontSize: 13, color: C.muted, fixed: true });
      board.create('text', [function () { return bb()[0] + (bb()[2] - bb()[0]) * 0.03; }, function () { return bb()[1] * 0.96; }, 'F (N)'], { fontSize: 13, color: C.muted, fixed: true });
      board.create('text', [function () { return ext().X * 0.3; }, function () { return ext().Fm * 0.3; }, function () { return 'W = ' + f(MODES[st.mode].W(cur()), 2) + ' J'; }], { fontSize: 15, color: C.text, fixed: true });
      showGroups(); fit(); refresh();
    }
    showGroups();
    if (B) B.build(draw);
    if (B && window.ResizeObserver) new ResizeObserver(function () { fit(); if (B.board) B.board.update(); }).observe(ui.stage);
    refresh();
    el.__debug = function () { return { mode: st.mode, p: cur(), W: MODES[st.mode].W(cur()) }; };
  });
})();
