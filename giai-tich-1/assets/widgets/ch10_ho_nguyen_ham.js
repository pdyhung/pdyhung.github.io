/* ch10_ho_nguyen_ham — họ nguyên hàm F(x) + C: tịnh tiến theo trục tung, tiếp tuyến song song, điều kiện ban đầu. data-set = luy | thuong */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var SETS = {
    luy: {
      sq: { t: 'f(x) = x²   →   F(x) = x³/3 + C', f: function (x) { return x * x; }, P: function (x) { return x * x * x / 3; }, xr: [-3, 3], x0: 1 },
      cu: { t: 'f(x) = x³   →   F(x) = x⁴/4 + C', f: function (x) { return x * x * x; }, P: function (x) { return Math.pow(x, 4) / 4; }, xr: [-2.5, 2.5], x0: 1 },
      pr: { t: 'f(x) = x² − 2x   →   F(x) = x³/3 − x² + C', f: function (x) { return x * x - 2 * x; }, P: function (x) { return x * x * x / 3 - x * x; }, xr: [-1.5, 3.5], x0: 2 },
      sr: { t: 'f(x) = √x   →   F(x) = (2/3)x^(3/2) + C', f: function (x) { return Math.sqrt(x); }, P: function (x) { return 2 / 3 * Math.pow(x, 1.5); }, xr: [0, 6], x0: 4 },
      iv: { t: 'f(x) = 1/x²   →   F(x) = −1/x + C', f: function (x) { return 1 / (x * x); }, P: function (x) { return -1 / x; }, xr: [0.4, 5], x0: 2 }
    },
    thuong: {
      co: { t: 'f(x) = cos x   →   F(x) = sin x + C', f: function (x) { return Math.cos(x); }, P: function (x) { return Math.sin(x); }, xr: [-1, 7], x0: 1 },
      si: { t: 'f(x) = sin x   →   F(x) = −cos x + C', f: function (x) { return Math.sin(x); }, P: function (x) { return -Math.cos(x); }, xr: [-1, 7], x0: 1 },
      ex: { t: 'f(x) = eˣ   →   F(x) = eˣ + C', f: function (x) { return Math.exp(x); }, P: function (x) { return Math.exp(x); }, xr: [-3, 2], x0: 0 },
      ln: { t: 'f(x) = 1/x   →   F(x) = ln x + C (x > 0)', f: function (x) { return 1 / x; }, P: function (x) { return Math.log(x); }, xr: [0.2, 6], x0: 2 },
      tw: { t: 'f(x) = 2ˣ   →   F(x) = 2ˣ/ln 2 + C', f: function (x) { return Math.pow(2, x); }, P: function (x) { return Math.pow(2, x) / Math.LN2; }, xr: [-3, 2.5], x0: 1 }
    }
  };
  function bboxOf(o) {
    var mn = Infinity, mx = -Infinity, i, v; for (i = 0; i <= 120; i++) { v = o.P(o.xr[0] + (o.xr[1] - o.xr[0]) * i / 120); mn = Math.min(mn, v); mx = Math.max(mx, v); }
    mn = Math.max(mn - 3.5, -12); mx = Math.min(mx + 3.5, 14); var px = (o.xr[1] - o.xr[0]) * 0.08; return [o.xr[0] - px, mx, o.xr[1] + px, mn];
  }
  GeoWidget.register('ch10_ho_nguyen_ham', function (ui, el) {
    var set = el.getAttribute('data-set') === 'thuong' ? 'thuong' : 'luy', L = SETS[set], keys = Object.keys(L);
    var st = { k: keys[0], C: 0, x0: L[keys[0]].x0, y0: 1 };
    var cur = function () { return L[st.k]; }, f = function (x) { return cur().f(x); }, G = function (x) { return cur().P(x) + st.C; };
    var sel = ui.select({ label: 'Hàm f', value: st.k, options: keys.map(function (k) { return [k, L[k].t]; }), onChange: function (v) { st.k = v; st.x0 = cur().x0; sync(); view(); } });
    var sC = ui.slider({ label: 'Hằng số C', min: -5, max: 5, step: 0.1, value: st.C, decimals: 1, onInput: function (v) { st.C = v; refresh(); } });
    var sx = ui.slider({ label: 'Hoành độ x₀ (kéo điểm cam)', min: -3, max: 7, step: 0.05, value: st.x0, decimals: 2, onInput: function (v) { st.x0 = clampX(v); if (P) P.moveTo([st.x0, G(st.x0)]); refresh(); } });
    var grp = ui.group('Điều kiện ban đầu: F(x₀) = y₀');
    var ny = ui.number({ label: 'y₀', value: st.y0, min: -50, max: 50, step: 0.5, onChange: function (v) { st.y0 = v; refresh(); } }, grp);
    var row = ui.row();
    ui.button(row, 'Chọn C để qua (x₀; y₀)', function () { st.C = Math.round((st.y0 - cur().P(st.x0)) * 1000) / 1000; st.C = Math.max(-5, Math.min(5, st.C)); sC.set(st.C); if (P) P.moveTo([st.x0, G(st.x0)]); refresh(); });
    ui.button(row, '↺ Đặt lại', function () { st.k = keys[0]; sel.value = keys[0]; st.C = 0; st.x0 = cur().x0; sync(); view(); }, 'btn secondary');
    var out = ui.readout([['y', 'F(x₀) = P(x₀) + C'], ['m', 'Hệ số góc tiếp tuyến = f(x₀)'], ['n', "(F + C)′(x₀) tính số"], ['c', 'C cần để đồ thị qua (x₀; y₀)'], ['d', 'Khoảng cách dọc giữa hai đường F + C và F']]);
    var B = GeoWidget.board2d(ui, { bbox: bboxOf(cur()), axis: true, grid: true, keepAspect: false, aria: 'Họ nguyên hàm F cộng C và tiếp tuyến tại x0' });
    var P;
    function clampX(v) { return Math.max(cur().xr[0], Math.min(cur().xr[1], v)); }
    function sync() { sx.input.min = cur().xr[0]; sx.input.max = cur().xr[1]; sx.set(st.x0); sC.set(st.C); }
    function refresh() {
      var h = 1e-5, x = st.x0, d = (G(x + h) - G(x - h)) / (2 * h);
      out('y', F(G(x), 4)); out('m', F(f(x), 4)); out('n', F(d, 4)); out('c', F(st.y0 - cur().P(x), 4)); out('d', F(Math.abs(st.C), 3));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(bboxOf(cur()), false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var lo = cur().xr[0], hi = cur().xr[1], c;
      for (c = -4; c <= 4; c += 2) board.create('functiongraph', [(function (cc) { return function (x) { return cur().P(x) + cc; }; })(c), lo, hi], { strokeColor: C.muted, strokeWidth: 1, strokeOpacity: 0.55, highlight: false });
      board.create('functiongraph', [function (x) { return cur().P(x); }, lo, hi], { strokeColor: C.blue, strokeWidth: 2, dash: 2, highlight: false });
      board.create('functiongraph', [G, lo, hi], { strokeColor: C.purple, strokeWidth: 3.5, highlight: false });
      var span = (hi - lo) * 0.16;
      board.create('segment', [[function () { return st.x0 - span; }, function () { return G(st.x0) - span * f(st.x0); }], [function () { return st.x0 + span; }, function () { return G(st.x0) + span * f(st.x0); }]], { strokeColor: C.orange, strokeWidth: 2.5, fixed: true });
      board.create('segment', [[function () { return st.x0 - span; }, function () { return cur().P(st.x0) - span * f(st.x0); }], [function () { return st.x0 + span; }, function () { return cur().P(st.x0) + span * f(st.x0); }]], { strokeColor: C.orange, strokeWidth: 1.5, dash: 2, fixed: true });
      board.create('point', [function () { return st.x0; }, function () { return cur().P(st.x0); }], { name: '', size: 3, color: C.blue, fixed: true });
      board.create('text', [function () { var b = board.getBoundingBox(); return b[0] + (b[2] - b[0]) * 0.02; }, function () { return board.getBoundingBox()[1] - (board.getBoundingBox()[1] - board.getBoundingBox()[3]) * 0.05; }, 'tím: F + C · nét đứt: C = 0 · xám: C = −4…4 · cam: tiếp tuyến'], { color: C.muted, fontSize: 12, fixed: true });
      P = board.create('point', [st.x0, G(st.x0)], { name: 'x₀', size: 5, color: C.orange, label: { offset: [6, 8] } });
      P.on('drag', function () { st.x0 = clampX(Math.round(P.X() * 100) / 100); P.moveTo([st.x0, G(st.x0)]); sx.set(st.x0); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    sync(); refresh();
    el.__debug = function () { return st; };
  });
})();
