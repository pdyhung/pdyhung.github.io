/* ch06_chi_phi_can_bien — chi phí/doanh thu cận biên: f'(q) ≈ f(q+1) − f(q) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  var FN = {
    cp: { name: 'Chi phí C(q) = 500 + 20q + 0,05q² (nghìn đồng)', f: function (q) { return 500 + 20 * q + 0.05 * q * q; }, d: function (q) { return 20 + 0.1 * q; }, nm: 'C', lab: 'Chi phí cận biên' },
    dt: { name: 'Doanh thu R(q) = 60q − 0,1q² (nghìn đồng)', f: function (q) { return 60 * q - 0.1 * q * q; }, d: function (q) { return 60 - 0.2 * q; }, nm: 'R', lab: 'Doanh thu cận biên' }
  };
  GeoWidget.register('ch06_chi_phi_can_bien', function (ui, el) {
    var D = { fn: 'cp', q: 100, dq: 10 };
    var st = { fn: D.fn, q: D.q, dq: D.dq };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; view(); } });
    var s1 = ui.slider({ label: 'Sản lượng q', min: 0, max: 190, step: 1, value: st.q, decimals: 0, onInput: function (v) { st.q = v; place(); refresh(); } });
    var s2 = ui.slider({ label: 'Sản xuất thêm Δq', min: 1, max: 10, step: 1, value: st.dq, decimals: 0, onInput: function (v) { st.dq = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'Δq = 1', function () { st.dq = 1; s2.set(1); refresh(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.fn = D.fn; st.q = D.q; st.dq = D.dq; sel.value = st.fn; s1.set(st.q); s2.set(st.dq); view(); }, 'btn secondary');
    var out = ui.readout([['f', 'Giá trị f(q)'], ['m', "Giá trị cận biên f'(q) (đạo hàm)"], ['ex', 'Thay đổi thật f(q + Δq) − f(q)'], ['ap', "Xấp xỉ f'(q)·Δq"], ['er', 'Sai lệch'], ['one', 'f(q + 1) − f(q) (đơn vị kế tiếp)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-15, 9000, 215, -1300], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và tiếp tuyến tại q' });
    var Q;
    function fn() { return FN[st.fn]; }
    function place() { if (Q) Q.moveTo([st.q, 0]); if (B && B.board) B.board.update(); }
    function refresh() {
      var o = fn(), f0 = o.f(st.q), ex = o.f(st.q + st.dq) - f0, ap = o.d(st.q) * st.dq;
      out('f', F(f0, 2)); out('m', F(o.d(st.q), 3) + ' nghìn đồng/sản phẩm'); out('ex', F(ex, 3)); out('ap', F(ap, 3)); out('er', F(Math.abs(ex - ap), 3)); out('one', F(o.f(st.q + 1) - f0, 3));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var o = fn();
      board.create('functiongraph', [o.f, 0, 200], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var P = board.create('point', [function () { return st.q; }, function () { return o.f(st.q); }], { name: 'P', size: 4, color: C.orange, fixed: true });
      var R1 = board.create('point', [function () { return st.q + st.dq; }, function () { return o.f(st.q); }], { name: '', size: 2, color: C.muted, fixed: true, withLabel: false });
      var Qp = board.create('point', [function () { return st.q + st.dq; }, function () { return o.f(st.q + st.dq); }], { name: '', size: 4, color: C.green, fixed: true, withLabel: false });
      var Tp = board.create('point', [function () { return st.q + st.dq; }, function () { return o.f(st.q) + o.d(st.q) * st.dq; }], { name: '', size: 3, color: C.yellow, fixed: true, withLabel: false });
      board.create('line', [P, Tp], { strokeColor: C.yellow, dash: 2, strokeWidth: 2, highlight: false });
      board.create('segment', [P, R1], { strokeColor: C.muted, strokeWidth: 1.5, highlight: false });
      board.create('segment', [R1, Qp], { strokeColor: C.green, strokeWidth: 3, highlight: false });
      Q = board.create('glider', [st.q, 0, board.defaultAxes.x], { name: 'q', size: 5, color: C.orange, label: { offset: [4, -18] } });
      Q.on('drag', function () { st.q = clamp(Math.round(Q.X()), 0, 190); s1.set(st.q); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
