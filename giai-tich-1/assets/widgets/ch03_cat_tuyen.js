/* ch03_cat_tuyen — cát tuyến qua P, Q quay thành tiếp tuyến khi Q → P (h → 0) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var FN = {
    sq: { f: function (x) { return x * x / 4; }, d: function (x) { return x / 2; }, bbox: [-4.5, 5, 4.5, -1.5] },
    cu: { f: function (x) { return x * x * x / 10; }, d: function (x) { return 0.3 * x * x; }, bbox: [-4.5, 3.25, 4.5, -3.25] },
    sin: { f: function (x) { return Math.sin(x); }, d: function (x) { return Math.cos(x); }, bbox: [-4.5, 3.25, 4.5, -3.25] }
  };
  var line = function (m, a, fa) {
    var s = (m < 0 ? '−' : '') + F(Math.abs(m), 3) + 'x';
    var c = fa - m * a;
    return 'y = ' + s + (Math.abs(c) < 5e-4 ? '' : (c < 0 ? ' − ' : ' + ') + F(Math.abs(c), 3));
  };
  GeoWidget.register('ch03_cat_tuyen', function (ui, el) {
    var D = { fn: 'sq', a: 1, h: 1.5 };
    var st = { fn: D.fn, a: D.a, h: D.h }, playing = false, last = 0;
    var sel = ui.select({ label: 'Hàm số', value: st.fn, options: [['sq', 'f(x) = x²/4'], ['cu', 'f(x) = x³/10'], ['sin', 'f(x) = sin x']], onChange: function (v) { st.fn = v; view(); } });
    var sa = ui.slider({ label: 'Hoành độ điểm P: a', min: -3, max: 3, step: 0.05, value: st.a, decimals: 2, onInput: function (v) { st.a = v; sync(); } });
    var sh = ui.slider({ label: 'Hiệu hoành độ h (Q = a + h)', min: -1.5, max: 1.5, step: 0.001, value: st.h, decimals: 3, onInput: function (v) { st.h = fixh(v); sync(); } });
    var row = ui.row();
    ui.button(row, 'h : 10', function () { st.h = fixh(st.h / 10); sh.set(st.h); sync(); }, 'btn secondary');
    ui.button(row, '▶ Cho Q → P', function () { st.h = st.h < 0 ? -1.5 : 1.5; playing = true; last = 0; sh.set(st.h); sync(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { playing = false; st.fn = D.fn; st.a = D.a; st.h = D.h; sel.value = st.fn; sa.set(st.a); sh.set(st.h); view(); }, 'btn secondary');
    var out = ui.readout([['P', 'Điểm P (a ; f(a))'], ['Q', 'Điểm Q (a + h ; f(a + h))'], ['ms', 'Hệ số góc cát tuyến PQ'], ['mt', 'Hệ số góc tiếp tuyến f′(a)'], ['sai', 'Chênh lệch'], ['eqs', 'Cát tuyến PQ'], ['eqt', 'Tiếp tuyến tại P']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.sq.bbox, axis: true, grid: true, aria: 'Đồ thị hàm số, cát tuyến PQ và tiếp tuyến tại P' });
    var P, Q;
    function fixh(v) { return Math.abs(v) < 0.001 ? (v < 0 ? -0.001 : 0.001) : v; }
    function fn() { return FN[st.fn]; }
    function sync() { place(); refresh(); }
    function place() { if (!P) return; P.moveTo([st.a, fn().f(st.a)]); Q.moveTo([st.a + st.h, fn().f(st.a + st.h)]); }
    function refresh() {
      var f = fn(), fa = f.f(st.a), fq = f.f(st.a + st.h), ms = (fq - fa) / st.h, mt = f.d(st.a);
      out('P', '(' + F(st.a, 2) + ' ; ' + F(fa, 3) + ')'); out('Q', '(' + F(st.a + st.h, 3) + ' ; ' + F(fq, 4) + ')');
      out('ms', F(ms, 4)); out('mt', F(mt, 4)); out('sai', F(Math.abs(ms - mt), 4));
      out('eqs', line(ms, st.a, fa)); out('eqt', line(mt, st.a, fa));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, true); B.build(draw); } refresh(); }
    function draw(board, C) {
      var f = fn();
      var G = board.create('functiongraph', [f.f, -4.5, 4.5], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[function () { return st.a; }, function () { return f.f(st.a); }], [function () { return st.a + 1; }, function () { return f.f(st.a) + f.d(st.a); }]], { strokeColor: C.yellow, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('line', [[function () { return st.a; }, function () { return f.f(st.a); }], [function () { return st.a + st.h; }, function () { return f.f(st.a + st.h); }]], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true, highlight: false });
      P = board.create('glider', [st.a, f.f(st.a), G], { name: 'P', size: 5, color: C.blue, label: { offset: [-14, 12] } });
      Q = board.create('glider', [st.a + st.h, f.f(st.a + st.h), G], { name: 'Q', size: 5, color: C.orange, label: { offset: [8, -16] } });
      P.on('drag', function () { st.a = clamp(+P.X().toFixed(2), -3, 3); sa.set(st.a); sync(); });
      Q.on('drag', function () { st.h = clamp(fixh(+(Q.X() - st.a).toFixed(3)), -1.5, 1.5); sh.set(st.h); sync(); });
      refresh();
    }
    ui.loop(function (tm) {
      if (!playing) { last = 0; return; }
      var dt = last ? tm - last : 16; last = tm;
      var sg = st.h < 0 ? -1 : 1;
      st.h = sg * Math.max(0.001, Math.abs(st.h) * Math.exp(-dt / 700)); sh.set(st.h); sync();
      if (Math.abs(st.h) <= 0.001) playing = false;
    });
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
