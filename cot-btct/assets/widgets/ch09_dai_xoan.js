(function () {
  'use strict';
  /* Widget ch09_dai_xoan: cột tròn đai xoắn theo ACI 318-19. Tính lõi Dc, Ach, ρs tối thiểu (25.7.3.3),
     ρs của bước xoắn đã chọn (gần đúng ρs = 4Asp/(Dc·s)), khoảng hở bước xoắn (25–75 mm, 25.7.3.1),
     Po, Pn,max = 0,85Po và φPn,max (φ = 0,75) so với đai thường (0,80Po, φ = 0,65).
     Cấu hình JSON: {"D":600,"c":40,"dsp":10,"fc":30,"fyt":420,"s":55,"n":8,"d":25} */
  GeoWidget.register('ch09_dai_xoan', function (ui, el) {
    var L = window.CotLib, F = L.fmt, cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { D: cfg.D || 600, c: cfg.c || 40, dsp: cfg.dsp || 10, fc: cfg.fc || 30, fyt: cfg.fyt || 420, s: cfg.s || 55, n: cfg.n || 8, d: cfg.d || 25 };
    var st = JSON.parse(JSON.stringify(D0)), W = {};
    W.D = ui.slider({ label: 'Đường kính cột D', min: 300, max: 1500, step: 25, value: st.D, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    W.c = ui.slider({ label: 'Lớp bảo vệ tới mặt ngoài đai xoắn', min: 25, max: 75, step: 5, value: st.c, unit: 'mm', onInput: function (v) { st.c = v; redraw(); } });
    W.dsp = ui.select({ label: 'Đường kính thanh đai xoắn', value: String(st.dsp), options: [[8, 'Φ8'], [10, 'Φ10'], [12, 'Φ12'], [14, 'Φ14'], [16, 'Φ16']].map(function (o) { return [String(o[0]), o[1]]; }), onChange: function (v) { st.dsp = +v; redraw(); } });
    W.s = ui.slider({ label: 'Bước xoắn s (tim đến tim)', min: 30, max: 120, step: 1, value: st.s, unit: 'mm', onInput: function (v) { st.s = v; redraw(); } });
    W.fc = ui.slider({ label: 'f\'c', min: 20, max: 60, step: 1, value: st.fc, unit: 'MPa', onInput: function (v) { st.fc = v; redraw(); } });
    W.fyt = ui.select({ label: 'fyt của đai xoắn', value: String(st.fyt), options: [['280', '280 MPa'], ['420', '420 MPa'], ['520', '520 MPa']], onChange: function (v) { st.fyt = +v; redraw(); } });
    W.n = ui.slider({ label: 'Số thanh cốt dọc (≥ 6 khi đai xoắn)', min: 4, max: 24, step: 1, value: st.n, onInput: function (v) { st.n = v; redraw(); } });
    W.d = ui.select({ label: 'Đường kính cốt dọc', value: String(st.d), options: [16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; }), onChange: function (v) { st.d = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k]; if (w.set) w.set(st[k]); else w.value = String(st[k]); });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['core', 'Dc ; Ag/Ach'], ['rho', 'ρs tối thiểu ; ρs đã chọn'], ['smax', 'Bước lớn nhất theo ρs ; khoảng hở bước'], ['bars', 'Cốt dọc ; ρg ; số thanh'],
      ['po', 'Po'], ['cmp', 'φPn,max: đai xoắn ; đai thường']]);
    var g = {};
    function solve() {
      var D = st.D, Dc = D - 2 * st.c, Asp = L.barArea(st.dsp);
      g.Dc = Dc; g.Ag = Math.PI * D * D / 4; g.Ach = Math.PI * Dc * Dc / 4;
      g.rmin = L.aci.rhoSpiral(g.Ag, g.Ach, st.fc, st.fyt);
      g.rs = 4 * Asp / (Dc * st.s);
      g.smax = 4 * Asp / (Dc * g.rmin);
      g.clear = st.s - st.dsp;
      var a = st.c + st.dsp + st.d / 2;
      g.sec = L.circle({ D: D, a: a, n: st.n, d: st.d });
      var ms = L.aciMat(st.fc, 420, { tie: 'spiral' }), mt = L.aciMat(st.fc, 420, { tie: 'tied' });
      g.Po = L.N0(g.sec, ms); g.Psp = 0.75 * L.PnMax(g.sec, ms); g.Pt = 0.65 * L.PnMax(g.sec, mt);
    }
    var B = GeoWidget.board2d(ui, { bbox: [-0.8, 1.3, 2.3, -1.3], axis: false, grid: false, keepAspect: true, ratio: 0.62, maxH: 460,
      hint: 'Trái: mặt đứng một đoạn cột với đai xoắn (nét đứt: nửa phía sau) · Phải: mặt cắt, vùng lõi Ach tô xanh',
      aria: 'Mặt đứng và mặt cắt cột tròn có đai xoắn' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), D = st.D, k = 1 / D, R = 0.5, Rc = g.Dc / 2 * k, ok = g.rs >= g.rmin && g.clear >= 25 && g.clear <= 75;
      // mặt đứng
      var H = 1.05;
      Mh.poly([[-R, -H], [R, -H], [R, H], [-R, H]], { fill: C.bg, color: C.text, width: 2 });
      var rb = st.d * k / 2, xr = R - (st.c + st.dsp + st.d / 2) * k;
      [-xr, 0, xr].forEach(function (x) { Mh.line([x - rb, -H], [x - rb, H], { color: C.muted, width: 1 }); Mh.line([x + rb, -H], [x + rb, H], { color: C.muted, width: 1 }); });
      var p = st.s * k, col = ok ? C.blue : C.red, y;
      for (y = -H; y < H - 1e-9; y += p) {
        var y1 = Math.min(y + p / 2, H), y2 = Math.min(y + p, H);
        Mh.line([-Rc, y], [-Rc + 2 * Rc * (y1 - y) / (p / 2), y1], { color: col, width: 1.6 });
        if (y2 > y1) Mh.line([Rc, y1], [Rc - 2 * Rc * (y2 - y1) / (p / 2), y2], { color: col, width: 1, dash: 2 });
      }
      Mh.dim([R, 0], [R, p], 's = ' + st.s, [0.12, 0], { tx: 0.17, ty: 0, size: 12 });
      Mh.text([0, -H - 0.13], 'Mặt đứng', { size: 12, color: C.muted });
      // mặt cắt
      var cx = 1.45, cpts = function (r) { var a = []; for (var i = 0; i < 72; i++) a.push([cx + r * Math.cos(i * Math.PI / 36), r * Math.sin(i * Math.PI / 36)]); return a; };
      Mh.poly(cpts(R), { fill: C.bg, color: C.text, width: 2 });
      Mh.poly(cpts(Rc), { fill: C.fillBlue, color: col, width: 2.5 });
      g.sec.bars.forEach(function (b) { board.create('circle', [[cx + b.x * k, b.y * k], Math.max(rb, 0.012)], { fixed: true, highlight: false, strokeColor: C.text, fillColor: C.text, fillOpacity: 0.8, strokeWidth: 1 }); });
      Mh.dim([cx - Rc, 0], [cx + Rc, 0], 'Dc = ' + F(g.Dc, 0), [0, -0.0], { ty: 0.07, size: 12, color: C.blue });
      Mh.text([cx, -R - 0.13], 'D = ' + D + ' mm ; ' + g.sec.bars.length + 'Φ' + st.d + ' ; xoắn Φ' + st.dsp + ' bước ' + st.s, { size: 12, color: C.muted });
    }
    function redraw() {
      solve();
      out('core', F(g.Dc, 0) + ' mm ; ' + F(g.Ag / g.Ach, 3));
      out('rho', F(g.rmin * 100, 3) + '% ; ' + F(g.rs * 100, 3) + '%' + (g.rs >= g.rmin ? ' ✓' : ' ✗ thiếu'));
      out('smax', F(g.smax, 1) + ' mm ; ' + F(g.clear, 0) + ' mm' + (g.clear >= 25 && g.clear <= 75 ? ' ✓ (25–75)' : ' ✗ ngoài 25–75'));
      out('bars', F(g.sec.As, 0) + ' mm² ; ' + F(g.sec.As / g.Ag * 100, 2) + '% ; ' + st.n + (st.n >= 6 ? ' ✓' : ' ✗ cần ≥ 6'));
      out('po', F(g.Po, 0) + ' kN');
      out('cmp', F(g.Psp, 0) + ' kN ; ' + F(g.Pt, 0) + ' kN (tăng ' + F((g.Psp / g.Pt - 1) * 100, 1) + '%)');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { rmin: g.rmin, rs: g.rs, smax: g.smax, Po: g.Po, Psp: g.Psp, Pt: g.Pt }; };
    redraw();
  });
})();
