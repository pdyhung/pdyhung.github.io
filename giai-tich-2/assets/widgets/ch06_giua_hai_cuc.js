/* ch06_giua_hai_cuc — diện tích giữa hai đường cong cực A = ½∫(R² − r²)dθ. */
(function () {
  'use strict';
  var PI = Math.PI;
  var F = function (x, d) { if (!isFinite(x)) return '—'; var s = (+(+x).toFixed(d == null ? 3 : d)).toString(); if (s === '-0') s = '0'; return s.replace('.', ',').replace('-', '−'); };
  var deg = function (t) { return t * 180 / PI; }, rad = function (d) { return d * PI / 180; };
  function simpson(f, a, b, n) { n = n || 600; if (a === b) return 0; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  /* góc (độ) trong [c-w, c+w] mà điểm đường cong r(θ) gần (x; y) nhất */
  function near(fr, x, y, c, w) { var best = c, bd = 1e18; for (var d = c - w; d <= c + w; d += 0.5) { var t = rad(d), r = fr(t), dx = r * Math.cos(t) - x, dy = r * Math.sin(t) - y, q = dx * dx + dy * dy; if (q < bd) { bd = q; best = d; } } return best; }
  /* lưới cực: các đường tròn r = 1..5 và các tia cách nhau 30° */
  function polarGrid(board, C) {
    var i, a;
    for (i = 1; i <= 5; i++) (function (R) { board.create('curve', [function (t) { return R * Math.cos(t); }, function (t) { return R * Math.sin(t); }, 0, 2 * PI], { strokeColor: C.muted, strokeWidth: 0.8, strokeOpacity: 0.4, highlight: false, fixed: true }); })(i);
    for (i = 0; i < 12; i++) { a = i * PI / 6; board.create('segment', [[0, 0], [5 * Math.cos(a), 5 * Math.sin(a)]], { strokeColor: C.muted, strokeWidth: 0.7, strokeOpacity: 0.4, highlight: false, fixed: true }); board.create('text', [5.45 * Math.cos(a) - 0.25, 5.45 * Math.sin(a) - 0.1, (i * 30) + '°'], { fontSize: 11, strokeColor: C.muted, fixed: true, highlight: false }); }
  }
  var BB = [-7.8, 5.9, 7.8, -5.9];

  var s = Math.sin, c = Math.cos;
  var SET = {
    p1: { t: 'Trong r = 3sinθ, ngoài r = 1 + sinθ', f: function (t) { return 3 * s(t); }, g: function (t) { return 1 + s(t); }, seg: [[PI / 6, 5 * PI / 6, 'f', 'g']], th: 90 },
    p2: { t: 'Trong r = 1 + cosθ, ngoài r = 1', f: function (t) { return 1 + c(t); }, g: function (t) { return 1; }, seg: [[-PI / 2, PI / 2, 'f', 'g']], th: 0 },
    p3: { t: 'Phần chung của r = 3cosθ và r = 1 + cosθ', f: function (t) { return 3 * c(t); }, g: function (t) { return 1 + c(t); }, seg: [[-PI / 3, PI / 3, 'g', 0], [PI / 3, PI / 2, 'f', 0], [-PI / 2, -PI / 3, 'f', 0]], th: 20 },
    p4: { t: 'Phần chung của r = 2cosθ và r = 2sinθ', f: function (t) { return 2 * c(t); }, g: function (t) { return 2 * s(t); }, seg: [[0, PI / 4, 'g', 0], [PI / 4, PI / 2, 'f', 0]], th: 30 },
    p5: { t: 'Trong r = 2, ngoài r = 2 − 2cosθ', f: function (t) { return 2; }, g: function (t) { return 2 - 2 * c(t); }, seg: [[-PI / 2, PI / 2, 'f', 'g']], th: 0 }
  };
  GeoWidget.register('ch06_giua_hai_cuc', function (ui, el) {
    var k0 = el.getAttribute('data-set') || 'p1';
    var st = { k: k0, th: SET[k0].th, n: 8 };
    var cur = function () { return SET[st.k]; };
    var fn = function (w, t) { return w === 0 ? 0 : cur()[w](t); };
    function exact() { var A = 0; cur().seg.forEach(function (q) { A += 0.5 * simpson(function (t) { var R = fn(q[2], t), r = fn(q[3], t); return R * R - r * r; }, q[0], q[1], 1200); }); return A; }
    function slices() { var A = 0; cur().seg.forEach(function (q) { var h = (q[1] - q[0]) / st.n; for (var i = 0; i < st.n; i++) { var t = q[0] + (i + 0.5) * h, R = fn(q[2], t), r = fn(q[3], t); A += 0.5 * (R * R - r * r) * h; } }); return A; }
    var sel = ui.select({ label: 'Cặp đường cong', value: st.k, options: Object.keys(SET).map(function (k) { return [k, SET[k].t]; }), onChange: function (x) { st.k = x; st.th = SET[x].th; sync(); upd(true); } });
    var grp = ui.group('Tia quan sát (nhập số)');
    var nt = ui.number({ label: 'θ (độ)', value: st.th, min: -360, max: 360, step: 5, onChange: function (v) { st.th = v; upd(true); } }, grp);
    var sl = ui.slider({ label: 'Góc tia θ (độ)', min: -180, max: 180, step: 1, value: st.th, decimals: 0, onInput: function (v) { st.th = v; upd(true); } });
    var sN = ui.slider({ label: 'Số hình quạt khuyết n (mỗi đoạn góc)', min: 1, max: 40, step: 1, value: st.n, decimals: 0, onInput: function (v) { st.n = Math.round(v); upd(false); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.k = k0; sel.value = k0; st.th = SET[k0].th; st.n = 8; sN.set(8); sync(); upd(true); }, 'btn secondary');
    var out = ui.readout([['rf', 'Đường xanh: r tại tia'], ['rg', 'Đường cam: r tại tia'], ['ang', 'Các đoạn góc của miền'], ['A', 'Diện tích A = ½∫(R² − r²)dθ'], ['S', 'Tổng n hình quạt khuyết'], ['err', 'Sai lệch']]);
    var B = GeoWidget.board2d(ui, { bbox: BB, axis: true, grid: false, aria: 'Miền giữa hai đường cong cực' });
    var pt = null;
    function sync() { nt.value = +st.th.toFixed(2); sl.set(Math.max(-180, Math.min(180, +st.th.toFixed(1)))); }
    function refresh() {
      var t = rad(st.th), A = exact(), S = slices();
      out('rf', F(cur().f(t), 3)); out('rg', F(cur().g(t), 3));
      out('ang', cur().seg.map(function (q) { return '[' + F(deg(q[0]), 1) + '°; ' + F(deg(q[1]), 1) + '°]'; }).join(' '));
      out('A', F(A, 4)); out('S', F(S, 4) + ' (n = ' + st.n + ')'); out('err', F(Math.abs(A - S), 4));
    }
    function upd(move) { if (move && pt) { var t = rad(st.th), r = cur().f(t); pt.moveTo([r * Math.cos(t), r * Math.sin(t)]); } sync(); if (B && B.board) B.board.update(); refresh(); }
    function draw(board, C) {
      polarGrid(board, C);
      var reg = board.create('curve', [[], []], { strokeWidth: 0, fillColor: C.green, fillOpacity: 0.3, highlight: false, fixed: true });
      reg.updateDataArray = function () {
        var X = [], Y = [], n = 160;
        cur().seg.forEach(function (q) {
          var i, t;
          for (i = 0; i <= n; i++) { t = q[0] + (q[1] - q[0]) * i / n; X.push(fn(q[2], t) * Math.cos(t)); Y.push(fn(q[2], t) * Math.sin(t)); }
          for (i = n; i >= 0; i--) { t = q[0] + (q[1] - q[0]) * i / n; X.push(fn(q[3], t) * Math.cos(t)); Y.push(fn(q[3], t) * Math.sin(t)); }
          X.push(NaN); Y.push(NaN);
        });
        this.dataX = X; this.dataY = Y;
      };
      var sec = board.create('curve', [[], []], { strokeColor: C.orange, strokeWidth: 1, highlight: false, fixed: true });
      sec.updateDataArray = function () {
        var X = [], Y = [];
        cur().seg.forEach(function (q) { var h = (q[1] - q[0]) / st.n; for (var i = 0; i < st.n; i++) { var t0 = q[0] + i * h, m = t0 + h / 2, R = fn(q[2], m), r = fn(q[3], m), j; for (j = 0; j <= 8; j++) { var t = t0 + h * j / 8; X.push(R * Math.cos(t)); Y.push(R * Math.sin(t)); } for (j = 8; j >= 0; j--) { var u = t0 + h * j / 8; X.push(r * Math.cos(u)); Y.push(r * Math.sin(u)); } X.push(R * Math.cos(t0)); Y.push(R * Math.sin(t0)); X.push(NaN); Y.push(NaN); } });
        this.dataX = X; this.dataY = Y;
      };
      board.create('curve', [function (t) { return cur().f(t) * Math.cos(t); }, function (t) { return cur().f(t) * Math.sin(t); }, 0, 2 * PI], { strokeColor: C.blue, strokeWidth: 3, highlight: false, fixed: true, numberPoints: 500 });
      board.create('curve', [function (t) { return cur().g(t) * Math.cos(t); }, function (t) { return cur().g(t) * Math.sin(t); }, 0, 2 * PI], { strokeColor: C.orange, strokeWidth: 3, highlight: false, fixed: true, numberPoints: 500 });
      var t0 = rad(st.th), r0 = cur().f(t0);
      pt = board.create('point', [r0 * Math.cos(t0), r0 * Math.sin(t0)], { name: 'P', size: 6, color: C.red, fillColor: C.red, strokeColor: C.red, label: { offset: [8, 8] } });
      board.create('segment', [[0, 0], pt], { strokeColor: C.red, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
      pt.on('drag', function () { st.th = near(function (t) { return cur().f(t); }, pt.X(), pt.Y(), 0, 180); sync(); board.update(); refresh(); });
      pt.on('up', function () { upd(true); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, A: exact(), S: slices() }; };
  });
})();
