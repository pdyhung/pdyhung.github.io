/* ch06_tuyen_tinh.js — Thử hai điều kiện tuyến tính: T(a+b) so với T(a)+T(b), T(ca) so với cT(a). */
(function () {
  'use strict';
  var TS = {
    xien: { t: 'T(x; y) = (x + y; y)', f: function (p) { return [p[0] + p[1], p[1]]; } },
    xoay: { t: 'T(x; y) = (−y; x)', f: function (p) { return [-p[1], p[0]]; } },
    doi: { t: 'T(x; y) = (x + 1; y)', f: function (p) { return [p[0] + 1, p[1]]; } },
    binh: { t: 'T(x; y) = (x²/2; y)', f: function (p) { return [p[0] * p[0] / 2, p[1]]; } },
    tri: { t: 'T(x; y) = (|x|; y)', f: function (p) { return [Math.abs(p[0]), p[1]]; } }
  };
  GeoWidget.register('ch06_tuyen_tinh', function (ui, el) {
    var H = window.CH06, st = { key: 'xien', a: [1, 2], b: [2, -1], c: -1, mode: 'cong' }, inp = {};
    ui.select({ label: 'Phép biến đổi', value: st.key, options: Object.keys(TS).map(function (k) { return [k, TS[k].t]; }), onChange: function (v) { st.key = v; B.build(draw); } });
    ui.select({ label: 'Điều kiện đang thử', value: st.mode, options: [['cong', 'Cộng: T(a + b) và T(a) + T(b)'], ['nhan', 'Nhân: T(ca) và cT(a)']], onChange: function (v) { st.mode = v; B.build(draw); } });
    ['a', 'b'].forEach(function (k) {
      var g = ui.group('Vectơ ' + k); inp[k] = [0, 1].map(function (i) {
        return ui.number({ label: 'Thành phần ' + (i + 1), value: st[k][i], min: -5, max: 5, step: 0.5, onChange: function (v) { st[k][i] = v; B.build(draw); } }, g);
      });
    });
    var sl = ui.slider({ label: 'Hệ số c', min: -2, max: 3, step: 0.5, value: st.c, decimals: 1, onInput: function (v) { st.c = v; if (B) { B.board.update(); } refresh(); } });
    var out = ui.readout([['l', 'Vế trái'], ['r', 'Vế phải'], ['k', 'Kết luận với bộ số này']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 7, 8, -7], axis: true, grid: true, aria: 'So sánh hai vế của điều kiện tuyến tính' });
    function T(p) { return TS[st.key].f(p); }
    function add(p, q) { return [p[0] + q[0], p[1] + q[1]]; }
    function mul(c, p) { return [c * p[0], c * p[1]]; }
    function L() { return st.mode === 'cong' ? T(add(st.a, st.b)) : T(mul(st.c, st.a)); }
    function Rr() { return st.mode === 'cong' ? add(T(st.a), T(st.b)) : mul(st.c, T(st.a)); }
    function refresh() {
      ['a', 'b'].forEach(function (k) { H.sync(inp[k][0], st[k][0]); H.sync(inp[k][1], st[k][1]); });
      var l = L(), r = Rr(), ok = Math.abs(l[0] - r[0]) < 1e-9 && Math.abs(l[1] - r[1]) < 1e-9;
      var n = st.mode === 'cong' ? ['T(a + b) = ', 'T(a) + T(b) = '] : ['T(ca) = ', 'cT(a) = '];
      out('l', n[0] + H.pair(l)); out('r', n[1] + H.pair(r)); out('k', ok ? 'hai vế bằng nhau' : 'hai vế KHÁC nhau → không tuyến tính');
    }
    function draw(board, C) {
      H.drag(board, st, 'a', C.blue, 'a', refresh); H.vec(board, function () { return st.a; }, C.blue);
      if (st.mode === 'cong') { H.drag(board, st, 'b', C.orange, 'b', refresh); H.vec(board, function () { return st.b; }, C.orange); }
      var Ta = function () { return T(st.a); }, Tb = function () { return T(st.b); };
      H.vec(board, Ta, C.blue, { dash: 2 }); H.label(board, Ta, 'T(a)', C.blue);
      if (st.mode === 'cong') {
        H.vec(board, Tb, C.orange, { dash: 2 }); H.label(board, Tb, 'T(b)', C.orange);
      }
      H.vec(board, Rr, C.green, { strokeWidth: 7, strokeOpacity: 0.45 }); H.vec(board, L, C.purple);
      board.create('text', [0.4, 6.3, 'tím: vế trái · xanh lá (nét dày): vế phải'], { color: C.muted, fontSize: 13, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
