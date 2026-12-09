/* ch11_trung_binh — giá trị trung bình của hàm số: hình chữ nhật cùng diện tích, "san phẳng" đồ thị */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  function simpson(f, a, b, n) { n = n || 400; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function roots(h, a, b) { var out = [], n = 600, prev = h(a), x0 = a; if (Math.abs(prev) < 1e-12) out.push(a); for (var i = 1; i <= n; i++) { var x = a + (b - a) * i / n, v = h(x); if (Math.abs(v) < 1e-12) { if (!out.length || Math.abs(out[out.length - 1] - x) > 1e-6) out.push(x); } else if (prev * v < 0 && Math.abs(prev) > 1e-12) { var lo = x0, hi = x; for (var k = 0; k < 60; k++) { var m = (lo + hi) / 2; if (h(lo) * h(m) <= 0) hi = m; else lo = m; } out.push((lo + hi) / 2); } prev = v; x0 = x; } return out; }
  function region(board, top, bot, a, b, attrs) { var c = board.create('curve', [[], []], Object.assign({ strokeWidth: 0, highlight: false, fixed: true }, attrs)); c.updateDataArray = function () { var A = a(), Bb = b(), n = 120, X = [], Y = [], i, x; for (i = 0; i <= n; i++) { x = A + (Bb - A) * i / n; X.push(x); Y.push(top(x)); } for (i = n; i >= 0; i--) { x = A + (Bb - A) * i / n; X.push(x); Y.push(bot(x)); } this.dataX = X; this.dataY = Y; }; return c; }

  var FN = {
    p: { t: 'f(x) = −x²/2 + 2x + 1', f: function (x) { return -x * x / 2 + 2 * x + 1; }, a: 0, b: 4, bbox: [-1, 4.6, 5.5, -1.2] },
    s: { t: 'f(x) = 2 + sin x', f: function (x) { return 2 + Math.sin(x); }, a: 0, b: 5, bbox: [-1, 4.2, 7.5, -1.2] },
    r: { t: 'f(x) = √x', f: function (x) { return x < 0 ? NaN : Math.sqrt(x); }, a: 0, b: 4, bbox: [-1, 3.4, 9.5, -0.9] },
    e: { t: 'f(x) = e^(x/2)', f: function (x) { return Math.exp(x / 2); }, a: 0, b: 3, bbox: [-1, 6, 5, -1.2] }
  };
  GeoWidget.register('ch11_trung_binh', function (ui, el) {
    var st = { fn: 'p', a: 0, b: 4, t: 0, playing: false };
    var fn = function () { return FN[st.fn]; };
    function g(x) { var y = fn().f(x); return isFinite(y) ? y : 0; }
    function I() { return simpson(g, st.a, st.b); }
    function avg() { return st.b > st.a ? I() / (st.b - st.a) : g(st.a); }
    ui.select({ label: 'Hàm số', value: st.fn, options: Object.keys(FN).map(function (k) { return [k, FN[k].t]; }), onChange: function (v) { st.fn = v; st.a = FN[v].a; st.b = FN[v].b; st.t = 0; syncInputs(); view(); } });
    var grp = ui.group('Đoạn [a; b] (nhập số hoặc kéo trên trục hoành)');
    var na = ui.number({ label: 'a', value: st.a, min: -5, max: 20, step: 0.1, onChange: function (v) { setAB(v, st.b); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: -5, max: 20, step: 0.1, onChange: function (v) { setAB(st.a, v); } }, grp);
    var sT = ui.slider({ label: 'Mức san phẳng (0 = đồ thị, 1 = hình chữ nhật)', min: 0, max: 1, step: 0.01, value: 0, decimals: 2, onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    var play = ui.button(row, '▶ San phẳng', function () { st.playing = true; st.t0 = performance.now(); });
    ui.button(row, '↺ Đặt lại', function () { st.fn = 'p'; st.a = 0; st.b = 4; st.t = 0; st.playing = false; syncInputs(); view(); }, 'btn secondary');
    var out = ui.readout([['I', 'Diện tích dưới đồ thị ∫ f(x) dx'], ['w', 'Độ dài đoạn b − a'], ['avg', 'Giá trị trung bình f_tb'], ['area', 'Diện tích hình đang vẽ'], ['c', 'Điểm c với f(c) = f_tb'], ['mm', 'min f ≤ f_tb ≤ max f']]);
    var B = GeoWidget.board2d(ui, { bbox: FN.p.bbox, axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm số và hình chữ nhật có cùng diện tích' });
    var PA, PB;
    function syncInputs() { na.value = st.a; nb.value = st.b; sT.set(st.t); }
    function setAB(a, b) { a = Math.round(a * 100) / 100; b = Math.round(b * 100) / 100; if (st.fn === 'r') { a = Math.max(0, a); b = Math.max(0, b); } if (b <= a + 0.05) b = a + 0.05; st.a = a; st.b = b; na.value = a; nb.value = b; if (PA) { PA.moveTo([a, 0]); PB.moveTo([b, 0]); } refresh(); }
    function cs() { var m = avg(); return roots(function (x) { return g(x) - m; }, st.a, st.b); }
    function refresh() {
      var i = I(), m = avg(), w = st.b - st.a, c = cs(), mn = Infinity, mx = -Infinity;
      for (var k = 0; k <= 200; k++) { var y = g(st.a + w * k / 200); mn = Math.min(mn, y); mx = Math.max(mx, y); }
      out('I', F(i, 4)); out('w', F(w, 2)); out('avg', F(m, 4));
      out('area', F(simpson(function (x) { return (1 - st.t) * g(x) + st.t * m; }, st.a, st.b), 4) + ' (luôn bằng ∫ f)');
      out('c', c.length ? c.map(function (x) { return F(x, 3); }).join(' ; ') : '—');
      out('mm', F(mn, 3) + ' ≤ ' + F(m, 3) + ' ≤ ' + F(mx, 3));
      if (B && B.board) B.board.update();
    }
    function view() { if (B) { if (B.board) B.board.setBoundingBox(fn().bbox, false); B.build(draw); } refresh(); }
    function draw(board, C) {
      var o = fn();
      var mixed = function (x) { return (1 - st.t) * g(x) + st.t * avg(); };
      region(board, mixed, function () { return 0; }, function () { return st.a; }, function () { return st.b; }, { fillColor: C.fillBlue, fillOpacity: 1 });
      board.create('functiongraph', [function (x) { return o.f(x); }, o.bbox[0], o.bbox[2]], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('functiongraph', [mixed, function () { return st.a; }, function () { return st.b; }], { strokeColor: C.purple, strokeWidth: 2, dash: 0, highlight: false, visible: function () { return st.t > 0.001; } });
      var rect = board.create('curve', [[], []], { strokeColor: C.orange, strokeWidth: 2.5, dash: 2, highlight: false, fixed: true });
      rect.updateDataArray = function () { var m = avg(); this.dataX = [st.a, st.a, st.b, st.b]; this.dataY = [0, m, m, 0]; };
      board.create('text', [function () { return st.b + 0.1; }, function () { return avg(); }, function () { return 'f_tb = ' + F(avg(), 3); }], { color: C.orange, fontSize: 13, fixed: true, anchorY: 'middle' });
      for (var j = 0; j < 2; j++) (function (j) {
        board.create('point', [function () { var c = cs(); return c[j] != null ? c[j] : NaN; }, function () { return avg(); }], { name: j ? '' : 'c', size: 4, color: C.yellow, fixed: true, showInfobox: false, label: { offset: [-4, 14], color: C.yellow } });
        board.create('segment', [[function () { var c = cs(); return c[j] != null ? c[j] : NaN; }, 0], [function () { var c = cs(); return c[j] != null ? c[j] : NaN; }, function () { return avg(); }]], { strokeColor: C.yellow, dash: 2, strokeWidth: 1.5, fixed: true });
      })(j);
      PA = board.create('glider', [st.a, 0, board.defaultAxes.x], { name: 'a', size: 5, color: C.green, label: { offset: [-4, -16] } });
      PB = board.create('glider', [st.b, 0, board.defaultAxes.x], { name: 'b', size: 5, color: C.green, label: { offset: [-4, -16] } });
      PA.on('drag', function () { setAB(PA.X(), st.b); });
      PB.on('drag', function () { setAB(st.a, PB.X()); });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.playing) return;
      st.t = Math.min(1, (t - st.t0) / 2500); sT.set(st.t); refresh();
      if (st.t >= 1) st.playing = false;
    });
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, I: I(), avg: avg(), c: cs() }; };
  });
})();
