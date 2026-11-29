(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var P = function (x) { return x < 0 ? '(' + f(x) + ')' : f(x); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  GeoWidget.register('ch08_mo_hinh', function (ui, el) {
    var D = { mode: 'loi', p: 30, c: 12, F: 90, q: 10, H: 2400, v: 30, T0: 25, t: 20 };
    var st = {}; for (var k0 in D) st[k0] = D[k0];
    var G = 0.0065;
    ui.select({ label: 'Mô hình', value: st.mode, options: [['loi', 'Kết hợp hàm: lợi nhuận P = R − C'], ['hop', 'Hàm hợp: nhiệt độ của người nhảy dù']], onChange: function (v) { st.mode = v; B.build(draw); } });
    var sl = {};
    var mk = function (label, key, mn, mx, stp, dec) { sl[key] = ui.slider({ label: label, min: mn, max: mx, step: stp, value: st[key], decimals: dec, onInput: function (v) { st[key] = v; B.build(draw); } }); };
    mk('Giá bán mỗi sản phẩm p (nghìn đồng)', 'p', 10, 60, 1, 0); mk('Chi phí mỗi sản phẩm c (nghìn đồng)', 'c', 2, 40, 1, 0); mk('Chi phí cố định F (nghìn đồng)', 'F', 0, 200, 10, 0); mk('Số sản phẩm q', 'q', 0, 70, 1, 0);
    mk('Độ cao ban đầu H₀ (m)', 'H', 1000, 3000, 100, 0); mk('Vận tốc rơi v (m/s)', 'v', 20, 60, 1, 0); mk('Nhiệt độ mặt đất T₀ (°C)', 'T0', 10, 30, 1, 0); mk('Thời gian t (s)', 't', 0, 150, 1, 0);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { for (var k in D) st[k] = D[k]; for (var s in sl) sl[s].set(D[s]); el.querySelector('select').value = 'loi'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['a', 'Công thức'], ['b', 'Giá trị 1'], ['c', 'Giá trị 2'], ['d', 'Kết quả'], ['e', 'Ghi chú']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 340, 80, -120], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị mô hình kết hợp và hàm hợp' });
    var R = function (q) { return st.p * q; }, Cq = function (q) { return st.F + st.c * q; };
    var h = function (t) { return st.H - st.v * t; }, T = function (hh) { return st.T0 - G * hh; };
    function refresh() {
      if (st.mode === 'loi') {
        out('a', 'R(q) = ' + f(st.p) + 'q;  C(q) = ' + f(st.c) + 'q + ' + f(st.F) + ';  P(q) = ' + f(st.p - st.c) + 'q − ' + f(st.F));
        out('b', 'R(' + st.q + ') = ' + f(R(st.q)) + ';  C(' + st.q + ') = ' + f(Cq(st.q)));
        out('c', 'P(' + st.q + ') = R − C = ' + f(R(st.q) - Cq(st.q)) + ' nghìn đồng');
        out('d', st.p > st.c ? 'Hòa vốn khi q = ' + f(st.F / (st.p - st.c)) + ' sản phẩm' : 'Giá bán không lớn hơn chi phí: luôn lỗ');
        out('e', R(st.q) - Cq(st.q) >= 0 ? 'đang có lãi hoặc hòa vốn' : 'đang lỗ');
      } else {
        var tm = st.H / st.v;
        out('a', 'h(t) = ' + f(st.H) + ' − ' + f(st.v) + 't;  T(h) = ' + f(st.T0) + ' − 0,0065h');
        out('b', 'h(' + st.t + ') = ' + f(h(st.t)) + ' m');
        out('c', 'T(h(' + st.t + ')) = ' + f(T(h(st.t))) + ' °C');
        out('d', '(T∘h)(t) = ' + f(st.T0 - G * st.H) + ' + ' + f(G * st.v) + 't');
        out('e', 'Chạm đất tại t = ' + f(tm) + ' s' + (st.t > tm ? ' (t hiện tại đã quá thời điểm chạm đất)' : ''));
      }
    }
    function draw(board, C) {
      if (st.mode === 'loi') {
        board.setBoundingBox([-6, 340, 80, -120], false);
        board.create('functiongraph', [R], { strokeColor: C.green, strokeWidth: 3, highlight: false });
        board.create('functiongraph', [Cq], { strokeColor: C.red, strokeWidth: 3, highlight: false });
        board.create('functiongraph', [function (q) { return R(q) - Cq(q); }], { strokeColor: C.purple, strokeWidth: 3.5, highlight: false });
        board.create('point', [st.q, R(st.q) - Cq(st.q)], { name: '', size: 5, color: C.purple, fixed: true });
        board.create('text', [st.q + 1, R(st.q) - Cq(st.q) + 15, 'P = ' + f(R(st.q) - Cq(st.q))], { color: C.text, fixed: true });
      } else {
        board.setBoundingBox([-10, 34, 160, -6], false);
        var tm = st.H / st.v;
        board.create('functiongraph', [function (t) { return t >= 0 && t <= tm ? T(h(t)) : NaN; }], { strokeColor: C.purple, strokeWidth: 3.5, highlight: false });
        if (st.t <= tm) {
          board.create('point', [st.t, T(h(st.t))], { name: '', size: 5, color: C.orange, fixed: true });
          board.create('text', [st.t + 3, T(h(st.t)) + 1.5, 'T = ' + f(T(h(st.t))) + ' °C'], { color: C.text, fixed: true });
        }
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
