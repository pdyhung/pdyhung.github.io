(function () {
  'use strict';
  /* Nhân biểu đồ theo Vêrêsaghin trên một đoạn dài L:
     biểu đồ thứ nhất M(x) = hình thang (a, b) + parabol bậc hai có độ vồng f ở giữa (như do tải đều: f = wL²/8);
     biểu đồ thứ hai m(x) tuyến tính (c, d). ∫ M m dx = Ω · y_c = L/6 (2ac + 2bd + ad + bc) + (2/3) f L (c + d)/2.
     Tung độ dương vẽ phía dưới đường chuẩn (thớ dưới căng). */
  var PRE = [
    ['Nửa dầm tải đều × tam giác', { L: 3, a: 0, b: 54, f: 13.5, c: 0, d: 1.5 }],
    ['Chữ nhật × tam giác', { L: 4, a: 30, b: 30, f: 0, c: 0, d: 2 }],
    ['Tam giác × tam giác (cùng phía)', { L: 4, a: 0, b: 30, f: 0, c: 0, d: 2 }],
    ['Tam giác × tam giác (ngược phía)', { L: 4, a: 30, b: 0, f: 0, c: 0, d: 2 }],
    ['Parabol × chữ nhật', { L: 6, a: 0, b: 0, f: 54, c: 1, d: 1 }],
    ['Hình thang đổi dấu × hình thang', { L: 5, a: 40, b: -20, f: 0, c: 1, d: 3 }]
  ];
  GeoWidget.register('ch09_nhan_bieu_do', function (ui, el) {
    var st = Object.assign({}, PRE[0][1]), S = {};
    function sl(k, label, min, max, step, unit) { return S[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: step < 1 ? 1 : 0, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    var sel = ui.select({ label: 'Mẫu có sẵn', value: '0', options: PRE.map(function (p, i) { return [String(i), p[0]]; }), onChange: function (v) { apply(PRE[+v][1]); } });
    sl('L', 'Chiều dài đoạn L', 1, 8, 0.5, 'm');
    sl('a', 'M: tung độ đầu trái a', -60, 60, 1, 'kN·m');
    sl('b', 'M: tung độ đầu phải b', -60, 60, 1, 'kN·m');
    sl('f', 'M: độ vồng parabol f (= wL²/8)', -60, 60, 0.5, 'kN·m');
    sl('c', 'm̄: tung độ đầu trái c', -3, 3, 0.1, '');
    sl('d', 'm̄: tung độ đầu phải d', -3, 3, 0.1, '');
    function apply(p) { st = Object.assign({}, p); Object.keys(S).forEach(function (k) { S[k].set(st[k]); }); redraw(); }
    var out = ui.readout([['A', 'Diện tích Ω của biểu đồ M'], ['x', 'Trọng tâm x_c (từ đầu trái)'], ['y', 'Tung độ y_c của m̄ dưới trọng tâm'], ['V', 'Vêrêsaghin: Ω · y_c'], ['S', 'Công thức L/6(2ac+2bd+ad+bc) + ⅔fL(c+d)/2'], ['I', 'Tích phân số ∫ M·m̄ dx']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1.4, 4.9, 5.6, -3.9], axis: false, grid: false, ratio: 0.78, maxH: 470,
      hint: 'Tung độ dương vẽ phía dưới đường chuẩn · Đường gạch: vị trí trọng tâm của Ω, chiếu xuống biểu đồ m̄', aria: 'Nhân hai biểu đồ theo Vêrêsaghin' });
    function M(x) { var L = st.L; return st.a + (st.b - st.a) * x / L + 4 * st.f * x * (L - x) / (L * L); }
    function m(x) { return st.c + (st.d - st.c) * x / st.L; }
    var R = {};
    function calc() {
      var L = st.L, A1 = L * (st.a + st.b) / 2, A2 = 2 * st.f * L / 3;
      R.A = A1 + A2;
      R.mx = L * L * (st.a + 2 * st.b) / 6 + A2 * L / 2;           // mômen tĩnh quanh đầu trái
      R.xc = Math.abs(R.A) > 1e-9 ? R.mx / R.A : NaN;
      R.yc = isFinite(R.xc) ? m(R.xc) : NaN;
      R.V = isFinite(R.xc) ? R.A * R.yc : NaN;
      R.S = L / 6 * (2 * st.a * st.c + 2 * st.b * st.d + st.a * st.d + st.b * st.c) + A2 * (st.c + st.d) / 2;
      var n = 400, s = 0; for (var i = 0; i < n; i++) { var x = L * (i + 0.5) / n; s += M(x) * m(x) * L / n; } R.I = s;
      var sy = 0; for (i = 0; i < n; i++) { x = L * (i + 0.5) / n; sy += M(x) * M(x) / 2 * L / n; } R.yb = Math.abs(R.A) > 1e-9 ? sy / R.A : 0;
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), L = st.L, n = 60, i, y1 = 2.9, y2 = -1.2;
      var mx = 1e-9, mm = 1e-9; for (i = 0; i <= n; i++) { var x = L * i / n; mx = Math.max(mx, Math.abs(M(x))); }
      mm = Math.max(Math.abs(st.c), Math.abs(st.d), 1e-9);
      var k1 = 1.55 / mx, k2 = 1.5 / mm;
      function poly(f, y0, k, fill, col) {
        var p = [[0, y0]]; for (var j = 0; j <= n; j++) { var t = L * j / n; p.push([t, y0 - f(t) * k]); } p.push([L, y0]);
        board.create('polygon', p, { fixed: true, highlight: false, fillColor: fill, fillOpacity: 1, withLines: false, vertices: { visible: false } });
        board.create('curve', [p.slice(1, -1).map(function (q) { return q[0]; }), p.slice(1, -1).map(function (q) { return q[1]; })], { strokeColor: col, strokeWidth: 2, fixed: true, highlight: false });
        Mh.line([0, y0], [L, y0], { color: C.text, width: 2.5 });
      }
      poly(M, y1, k1, C.fillBlue, C.blue); poly(m, y2, k2, C.fillOrange, C.orange);
      Mh.text([-0.6, y1], 'M', { color: C.blue, size: 15 }); Mh.text([-0.6, y2], 'm̄', { color: C.orange, size: 15 });
      [[0, st.a], [L, st.b]].forEach(function (q) { if (Math.abs(q[1]) > 1e-9) Mh.text([q[0] + (q[0] ? 0.35 : -0.35), y1 - q[1] * k1], GeoWidget.fmt(q[1], 1), { color: C.blue, size: 12 }); });
      if (Math.abs(st.f) > 1e-9) Mh.text([L / 2 + 0.2, y1 - M(L / 2) * k1 + (M(L / 2) >= 0 ? -0.3 : 0.3)], GeoWidget.fmt(M(L / 2), 1), { color: C.blue, size: 12 });
      [[0, st.c], [L, st.d]].forEach(function (q) { if (Math.abs(q[1]) > 1e-9) Mh.text([q[0] + (q[0] ? 0.35 : -0.35), y2 - q[1] * k2], GeoWidget.fmt(q[1], 2), { color: C.orange, size: 12 }); });
      Mh.dim([0, y2 - 2.0], [L, y2 - 2.0], 'L = ' + GeoWidget.fmt(L, 1) + ' m', [0, -0.25]);
      if (isFinite(R.xc)) {
        var xc = R.xc;
        Mh.line([xc, y1 + 1.0], [xc, y2 - R.yc * k2], { color: C.purple, width: 1.5, dash: 2 });
        Mh.dot([xc, y1 - R.yb * k1], { size: 4, color: C.purple });
        Mh.text([xc + 0.25, y1 + 1.2], 'trọng tâm Ω', { color: C.purple, size: 12, ax: 'left' });
        Mh.line([xc, y2], [xc, y2 - R.yc * k2], { color: C.purple, width: 3 });
        Mh.dot([xc, y2 - R.yc * k2], { size: 4, color: C.purple });
        Mh.text([xc + 0.25, y2 - R.yc * k2 * 0.5], 'y_c = ' + GeoWidget.fmt(R.yc, 3), { color: C.purple, size: 12, ax: 'left' });
      } else Mh.text([L / 2, y1 + 1.2], 'Ω = 0: chia M thành các phần rồi nhân từng phần', { color: C.purple, size: 12 });
    }
    function redraw() {
      calc();
      out('A', GeoWidget.fmt(R.A, 2) + ' kN·m²');
      out('x', isFinite(R.xc) ? GeoWidget.fmt(R.xc, 3) + ' m' : '—');
      out('y', isFinite(R.yc) ? GeoWidget.fmt(R.yc, 3) : '—');
      out('V', isFinite(R.V) ? GeoWidget.fmt(R.V, 2) : '—');
      out('S', GeoWidget.fmt(R.S, 2));
      out('I', GeoWidget.fmt(R.I, 2));
      if (B) {
        var nb = [-1.4, 4.9, Math.max(st.L, 4) + 1.6, -3.9], k = nb.join();
        if (k !== lastBB && B.board) { lastBB = k; B.board.setBoundingBox(nb, true); }
        B.build(draw);
      }
    }
    var lastBB = '';
    redraw();
    el.__debug = function () { return R; };
    void sel;
  });
})();
