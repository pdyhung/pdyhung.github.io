/* ch13_quay_v.js — Kéo v quanh đường tròn, xem khi nào Av cùng phương với v. */
(function () {
  'use strict';
  var R = 2;
  GeoWidget.register('ch13_quay_v', function (ui, el) {
    var C3 = CH13, st = { A: [[2, 1], [1, 2]], th: 20 };
    var mi = LA.matrixInput(ui, { label: 'Ma trận $A$', value: st.A, onChange: function (M) { st.A = LA.num(M); update(); if (B) B.build(draw); } });
    var sl = ui.slider({ label: 'Góc của v (độ)', min: 0, max: 360, step: 1, value: st.th, decimals: 1, onInput: function (v) { st.th = v; update(); if (B) B.board.update(); } });
    var row = ui.row();
    function setTh(t) { st.th = t; sl.set(Math.round(t * 10) / 10); update(); if (B) B.board.update(); }
    ui.button(row, 'Vectơ riêng kế tiếp ▶', function () {
      var list = [];
      C3.eig(st.A).forEach(function (e) { if (e.basis.length === 1) { var a = Math.atan2(e.basis[0][1], e.basis[0][0]) * 180 / Math.PI; [a, a + 180].forEach(function (x) { list.push((x + 720) % 360); }); } });
      list.sort(function (a, b) { return a - b; });
      if (!list.length) { if (C3.eig(st.A).length) update(); return; }
      var nx = list.filter(function (a) { return a > st.th + 0.05; })[0];
      setTh(nx === undefined ? list[0] : nx);
    }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.A = [[2, 1], [1, 2]]; mi.set(st.A); if (B) { B.resetView(); B.build(draw); } setTh(20); }, 'btn secondary');
    var out = ui.readout([['v', 'v'], ['w', 'Av'], ['g', 'Góc giữa v và Av'], ['l', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 7, 7, -7], axis: true, grid: true, aria: 'Vectơ v quay quanh đường tròn và ảnh Av' });
    function v() { var t = st.th * Math.PI / 180; return [R * Math.cos(t), R * Math.sin(t)]; }
    function w() { return C3.mv(st.A, v()); }
    function para() { var a = v(), b = w(), n = Math.hypot(b[0], b[1]); return n < 1e-9 || Math.abs(a[0] * b[1] - a[1] * b[0]) / (R * n) < 0.006; }
    function update() {
      var a = v(), b = w(), n = Math.hypot(b[0], b[1]);
      out('v', C3.tup(a)); out('w', C3.tup(b));
      if (n < 1e-9) out('g', 'Av = 0');
      else out('g', C3.f(Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / (R * n)))) * 180 / Math.PI, 1) + '°');
      var lam = (a[0] * b[0] + a[1] * b[1]) / (R * R);
      var msg = para() ? 'v là vectơ riêng, λ ≈ ' + C3.f(lam) : 'v chưa là vectơ riêng';
      if (!C3.eig(st.A).length) msg += ' (ma trận này không có vectơ riêng thực)';
      out('l', msg);
    }
    function draw(board, C) {
      var O = [0, 0];
      board.create('circle', [O, R], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, fillOpacity: 0 });
      /* đường đi của Av khi v chạy hết vòng tròn */
      var xs = [], ys = [];
      for (var i = 0; i <= 120; i++) { var t = i * Math.PI / 60, q = C3.mv(st.A, [R * Math.cos(t), R * Math.sin(t)]); xs.push(q[0]); ys.push(q[1]); }
      board.create('curve', [xs, ys], { strokeColor: C.green, strokeWidth: 1, strokeOpacity: 0.5, fixed: true, highlight: false });
      var p = board.create('point', [function () { return v()[0]; }, function () { return v()[1]; }], { visible: false, withLabel: false });
      var q = board.create('point', [function () { return w()[0]; }, function () { return w()[1]; }], { name: 'Av', size: 3, color: C.green, fixed: true, label: { offset: [8, -12] } });
      board.create('line', [[0, 0], p], { strokeColor: C.blue, dash: 3, strokeWidth: function () { return para() ? 3 : 1; }, strokeOpacity: 0.6, fixed: true, highlight: false });
      LA.arrow(board, O, q, C.green, { strokeWidth: 4 });
      LA.arrow(board, O, p, C.blue);
      var a = v();
      var h = board.create('point', a, { name: 'v', size: 6, color: C.blue, label: { offset: [10, 10] } });
      h.on('drag', function () {
        st.th = (Math.atan2(h.Y(), h.X()) * 180 / Math.PI + 360) % 360;
        h.moveTo(v()); sl.set(Math.round(st.th * 10) / 10); update();
      });
      board.on('update', function () { var a = v(); if (Math.abs(h.X() - a[0]) > 1e-9 || Math.abs(h.Y() - a[1]) > 1e-9) h.coords.setCoordinates(JXG.COORDS_BY_USER, a); });
    }
    update(); if (B) B.build(draw);
    el.__debug = function () { return st; };
  });
})();
