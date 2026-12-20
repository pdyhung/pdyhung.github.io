(function () {
  'use strict';
  /* Khung một tầng chịu tải đứng phân bố đều trên dầm: điểm uốn thật trên dầm so với giả thiết 0,1L. */
  GeoWidget.register('ch07_khung_tai_dung', function (ui, el) {
    var D0 = { nb: 1, L: 8, h: 4, w: 20, ratio: 1, base: 'fixed', g: 1 };
    var st = JSON.parse(JSON.stringify(D0)), EIb = 4e4;
    var sl = {};
    function S(k, label, min, max, step, unit, dec) { sl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec || 0, unit: unit, onInput: function (v) { st[k] = v; if (k === 'nb' && st.g > v) { st.g = v; sl.g.set(v); } redraw(); } }); }
    S('nb', 'Số nhịp', 1, 3, 1, '');
    S('L', 'Nhịp dầm L', 4, 12, 0.5, 'm', 1);
    S('h', 'Chiều cao cột h', 2.5, 6, 0.5, 'm', 1);
    S('w', 'Tải đều trên dầm w', 5, 40, 1, 'kN/m');
    S('ratio', 'Độ cứng cột / dầm I_c/I_d', 0.05, 5, 0.05, '', 2);
    S('g', 'Xét dầm số', 1, 3, 1, '');
    ui.select({ label: 'Liên kết chân cột', value: st.base, options: [['fixed', 'Ngàm'], ['pin', 'Khớp']], onChange: function (v) { st.base = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(sl).forEach(function (k) { st[k] = D0[k]; sl[k].set(D0[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['x1', 'Điểm uốn trái (chính xác)'], ['x2', 'Điểm uốn phải (chính xác)'], ['Mp', 'M dương lớn nhất: chính xác | 0,08wL²'], ['Ml', 'M đầu trái: chính xác | −0,045wL²'], ['Mr', 'M đầu phải: chính xác | −0,045wL²']]);
    var md, res;
    function compute() {
      md = GeoWidget.ch07.frame({ ns: 1, nb: st.nb, h: st.h, b: st.L, F: [0], EIc: st.ratio * EIb, EIb: EIb, EA: 1e7, base: st.base, wg: st.w });
      res = GeoWidget.Frame.solve(md);
    }
    function zeros(o) {
      var z = [], n = 400, prev = o.M(0);
      for (var i = 1; i <= n; i++) { var x = o.L * i / n, m = o.M(x); if (prev * m < 0) z.push(x - o.L / n * m / (m - prev)); prev = m; }
      return z;
    }
    var W = function (x) { return GeoWidget.fmt(x, 1); };
    function bbox() { var w = st.nb * st.L, pad = 0.14 * Math.max(w, st.h * 2), sc = 0.15 * Math.max(st.L, st.h * 1.5); return [-pad - sc * 2.6, st.h + sc + pad * 0.8, w + pad + sc * 2.6, -pad * 0.9]; }
    var bb0 = bbox(), B = GeoWidget.board2d(ui, { bbox: bb0, axis: false, grid: false, ratio: Math.max(0.45, Math.min(0.9, (bb0[1] - bb0[3]) / (bb0[2] - bb0[0]))), maxH: 460,
      hint: 'Tô xanh: M chính xác. Nét đứt cam: M gần đúng của dầm theo giả thiết điểm uốn cách mỗi đầu 0,1L. Chấm cam: điểm uốn thật.', aria: 'Khung chịu tải đứng, biểu đồ mômen và điểm uốn' });
    function draw(board, C) {
      var ext = GeoWidget.Frame.extremes(res, 'M'), big = Math.max(Math.abs(ext.max), Math.abs(ext.min)) || 1, scale = 0.15 * Math.max(st.L, st.h * 1.5), sc = scale / big;
      var sz = Math.max(st.nb * st.L, st.h) / 38;
      GeoWidget.drawFrame(board, C, md, res, { size: sz, diagram: 'M', scale: scale, values: true, showReactions: false });
      var M = GeoWidget.mech(board, C);
      md.girs.forEach(function (gg) {
        var p = md.nodes[gg.m === undefined ? 0 : md.members[gg.m].i], L = st.L, xs = [], ys = [];
        for (var i = 0; i <= 60; i++) { var x = L * i / 60, m = st.w / 2 * (x - 0.1 * L) * (0.9 * L - x); xs.push(p[0] + x); ys.push(p[1] - m * sc); }
        board.create('curve', [xs, ys], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
        zeros(res.mem[gg.m]).forEach(function (x) { M.dot([p[0] + x, p[1]], { size: 4, color: C.orange, fill: C.orange }); });
      });
    }
    function redraw() {
      st.g = Math.min(st.g, st.nb);
      compute();
      var o = res.mem[md.girs[st.g - 1].m], z = zeros(o), L = st.L, wl2 = st.w * L * L;
      var e = { max: -1e9 }; for (var i = 0; i <= 200; i++) { var m = o.M(L * i / 200); if (m > e.max) e.max = m; }
      out('x1', z.length ? GeoWidget.fmt(z[0], 2) + ' m = ' + GeoWidget.fmt(z[0] / L, 3) + 'L' : 'không có');
      out('x2', z.length > 1 ? 'cách đầu phải ' + GeoWidget.fmt(L - z[z.length - 1], 2) + ' m = ' + GeoWidget.fmt((L - z[z.length - 1]) / L, 3) + 'L' : 'không có');
      out('Mp', W(e.max) + ' | ' + W(0.08 * wl2) + ' kN·m');
      out('Ml', W(o.M(0)) + ' | ' + W(-0.045 * wl2) + ' kN·m');
      out('Mr', W(o.M(L)) + ' | ' + W(-0.045 * wl2) + ' kN·m');
      if (B) { B.build(draw); if (B.board) B.board.setBoundingBox(bbox(), true); }
    }
    redraw();
    el.__debug = function () { return { st: st, res: res }; };
  });
})();
