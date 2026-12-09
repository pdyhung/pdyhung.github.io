/* ch03_kha_vi — phóng to quanh điểm a: hàm khả vi trông như đường thẳng, góc nhọn / tiếp tuyến thẳng đứng / gián đoạn thì không */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var FN = {
    sq: { f: function (x) { return x * x; }, name: 'f(x) = x²' },
    abs: { f: function (x) { return Math.abs(x); }, name: 'f(x) = |x|' },
    cbrt: { f: function (x) { return Math.cbrt(x); }, name: 'f(x) = ∛x' },
    cusp: { f: function (x) { return Math.pow(Math.abs(x), 2 / 3); }, name: 'f(x) = x^(2/3)' },
    jump: { f: function (x) { return x < 0 ? x : x + 1; }, name: 'f(x) = x (x < 0), x + 1 (x ≥ 0)' }
  };
  GeoWidget.register('ch03_kha_vi', function (ui, el) {
    var D = { fn: 'abs', a: 0, k: 0 };
    var st = { fn: D.fn, a: D.a, k: D.k };
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].name]; }), onChange: function (v) { st.fn = v; view(); } });
    var sa = ui.slider({ label: 'Điểm a', min: -1, max: 1, step: 0.05, value: st.a, decimals: 2, onInput: function (v) { st.a = v; zoom(); } });
    var sk = ui.slider({ label: 'Phóng to 10^k lần: k', min: 0, max: 4, step: 0.05, value: st.k, decimals: 2, onInput: function (v) { st.k = v; zoom(); } });
    var row = ui.row();
    ui.button(row, '▶ Phóng to dần', function () { st.k = 0; play = true; last = 0; sk.set(0); zoom(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { play = false; st.fn = D.fn; st.a = D.a; st.k = D.k; sel.value = st.fn; sa.set(st.a); sk.set(st.k); view(); }, 'btn secondary');
    var out = ui.readout([['w', 'Cửa sổ nhìn (độ rộng nửa khung)'], ['h', 'Bước h = nửa cửa sổ'], ['l', 'Hệ số góc bên trái [f(a) − f(a−h)]/h'], ['r', 'Hệ số góc bên phải [f(a+h) − f(a)]/h'], ['c', 'Liên tục tại a?'], ['v', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 2, 2, -2], axis: false, grid: false, aria: 'Đồ thị hàm số được phóng to quanh điểm a' });
    var play = false, last = 0;
    function fn() { return FN[st.fn].f; }
    function win() { return 2 / Math.pow(10, st.k); }
    function refresh() {
      var f = fn(), a = st.a, h = win() / 2, e = 1e-6;
      var lq = (f(a) - f(a - h)) / h, rq = (f(a + h) - f(a)) / h;
      out('w', '±' + F(win(), 5)); out('h', F(h, 5)); out('l', F(lq, 4)); out('r', F(rq, 4));
      var cont = Math.abs(f(a + e) - f(a)) < 1e-3 && Math.abs(f(a - e) - f(a)) < 1e-3;
      out('c', cont ? 'Có' : 'Không (gián đoạn)');
      var l1 = (f(a) - f(a - e)) / e, r1 = (f(a + e) - f(a)) / e, v;
      if (Math.abs(l1) > 1e3 && Math.abs(r1) > 1e3 && l1 * r1 > 0) v = 'Không khả vi: tiếp tuyến thẳng đứng';
      else if (Math.abs(l1 - r1) < 1e-3 * (1 + Math.abs(l1))) v = 'Khả vi, f′(a) ≈ ' + F((l1 + r1) / 2, 3);
      else v = cont ? 'Không khả vi: hai hệ số góc một phía khác nhau' : 'Không khả vi: hàm gián đoạn tại a';
      out('v', v);
    }
    function zoom() {
      if (B && B.board) { var f = fn(), w = win(), a = st.a; B.board.setBoundingBox([a - w, f(a) + w, a + w, f(a) - w], true); B.board.fullUpdate(); }
      refresh();
    }
    function view() { zoom(); if (B) B.build(draw); refresh(); }
    function draw(board, C) {
      var f = fn(), L = 1e3;
      if (st.fn === 'jump') {
        board.create('functiongraph', [function (x) { return x; }, -L, 0], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('functiongraph', [function (x) { return x + 1; }, 0, L], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      } else board.create('functiongraph', [f, -L, L], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var A = [function () { return st.a; }, function () { return f(st.a); }];
      var hh = function () { return win() / 2; };
      board.create('segment', [A, [function () { return st.a - hh(); }, function () { return f(st.a - hh()); }]], { strokeColor: C.orange, strokeWidth: 2.5, highlight: false });
      board.create('segment', [A, [function () { return st.a + hh(); }, function () { return f(st.a + hh()); }]], { strokeColor: C.green, strokeWidth: 2.5, highlight: false });
      board.create('point', A, { name: '', size: 5, fixed: true, strokeColor: C.red, fillColor: C.red, showInfobox: false });
      var bb = board.getBoundingBox();
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.03; }, function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * 0.07; }, function () { return 'Nửa cửa sổ: ' + F(win(), 5); }], { fontSize: 13, strokeColor: C.muted, fixed: true });
      refresh();
    }
    ui.loop(function (tm) {
      if (!play) { last = 0; return; }
      var dt = last ? tm - last : 16; last = tm;
      st.k = Math.min(4, st.k + dt / 1000 * 0.6); sk.set(st.k); zoom();
      if (st.k >= 4) play = false;
    });
    if (B) { B.build(draw); zoom(); }
    el.__debug = function () { return st; };
  });
})();
