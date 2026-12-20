(function () {
  'use strict';
  /* Widget ch05_lon_be: chiều cao vùng nén x của tiết diện chữ nhật đã biết cốt thép, theo lực dọc N (TCVN 5574:2018).
     Lệch tâm lớn: x = (N − Rsc·As' + Rs·As)/(Rb·b), σs = Rs. Nếu x > ξR·h0: lệch tâm bé, σs = (2(1 − ξ)/(1 − ξR) − 1)Rs,
     giải lại phương trình hình chiếu (L.tcvn.checkRect). Vẽ tiết diện, vùng nén, đường ξR·h0 và sơ đồ ứng suất.
     Cấu hình: {"b":300,"h":500,"a":40,"top":[3,20],"bot":[3,20],"B":"B25","thep":"CB400-V","N":800} */
  GeoWidget.register('ch05_lon_be', function (ui, el) {
    var L = window.CotLib, F = L.fmt;
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D0 = { b: cfg.b || 300, h: cfg.h || 500, a: cfg.a || 40, nt: (cfg.top || [3, 20])[0], dt: (cfg.top || [3, 20])[1], nb: (cfg.bot || [3, 20])[0], db: (cfg.bot || [3, 20])[1],
      B: cfg.B || 'B25', thep: cfg.thep || 'CB400-V', N: cfg.N != null ? cfg.N : 800 };
    var st = JSON.parse(JSON.stringify(D0));
    var W = {}, dOpt = [14, 16, 18, 20, 22, 25, 28, 32].map(function (x) { return [String(x), 'Φ' + x]; });
    W.N = ui.slider({ label: 'Lực dọc N (nén)', min: 0, max: cfg.Nmax || 4000, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    W.nt = ui.slider({ label: 'Số thanh As\' (phía nén nhiều)', min: 2, max: 6, step: 1, value: st.nt, onInput: function (v) { st.nt = v; redraw(); } });
    W.dt = ui.select({ label: 'Đường kính As\'', value: String(st.dt), options: dOpt, onChange: function (v) { st.dt = +v; redraw(); } });
    W.nb = ui.slider({ label: 'Số thanh As (phía kéo hoặc nén ít)', min: 2, max: 6, step: 1, value: st.nb, onInput: function (v) { st.nb = v; redraw(); } });
    W.db = ui.select({ label: 'Đường kính As', value: String(st.db), options: dOpt, onChange: function (v) { st.db = +v; redraw(); } });
    W.B = ui.select({ label: 'Cấp bê tông', value: st.B, options: Object.keys(L.TCVN_BT).map(function (k) { return [k, k + ' (Rb = ' + F(L.TCVN_BT[k].Rb, 1) + ' MPa)']; }), onChange: function (v) { st.B = v; redraw(); } });
    W.thep = ui.select({ label: 'Cốt thép', value: st.thep, options: Object.keys(L.TCVN_THEP).map(function (k) { return [k, k]; }), onChange: function (v) { st.thep = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () {
      st = JSON.parse(JSON.stringify(D0));
      Object.keys(W).forEach(function (k) { var w = W[k], v = (k === 'dt' || k === 'db') ? String(st[k]) : st[k]; if (w.set) w.set(v); else w.value = v; });
      redraw();
    }, 'btn secondary');
    var out = ui.readout([['A', 'As\' ; As (mm²)'], ['x1', 'x tính như lệch tâm lớn = (N − Rsc·As\' + Rs·As)/(Rb·b)'], ['xR', 'ξR ; ξR·h₀'], ['k', 'Trường hợp'], ['x', 'x ; ξ = x/h₀'], ['s', 'Ứng suất σs trong As (dương: kéo)']]);
    var g = {};
    function solve() {
      g.m = L.tcvnMat(st.B, st.thep);
      g.As2 = st.nt * L.barArea(st.dt); g.As = st.nb * L.barArea(st.db);
      g.h0 = st.h - st.a;
      g.x1 = (st.N * 1000 - g.m.Rsc * g.As2 + g.m.Rs * g.As) / (g.m.Rb * st.b);
      g.r = L.tcvn.checkRect({ N: st.N, e: st.h / 2 - st.a, b: st.b, h: st.h, a: st.a, As: g.As, As2: g.As2, mat: g.m });
    }
    var B = GeoWidget.board2d(ui, { bbox: [-430, 330, 610, -345], axis: false, grid: false, keepAspect: true, ratio: 0.66, maxH: 500,
      hint: 'Trái: tiết diện, vùng nén x (tô xanh), đường ξR·h₀ (lục) · Phải: sơ đồ ứng suất (mũi tên vào: nén, ra: kéo)', aria: 'Tiết diện cột và sơ đồ ứng suất khi nén lệch tâm' });
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), b = st.b, h = st.h, k = 520 / Math.max(h, b * 1.4), bw = b * k, hh = h * k;
      var X0 = -235, top = hh / 2, bot = -hh / 2, a = st.a * k, r = g.r;
      var xs = Math.max(0, Math.min(r.x, h)) * k;
      Mh.poly([[X0 - bw / 2, bot], [X0 + bw / 2, bot], [X0 + bw / 2, top], [X0 - bw / 2, top]], { fill: C.bg, color: C.text, width: 2 });
      if (xs > 0) Mh.poly([[X0 - bw / 2, top - xs], [X0 + bw / 2, top - xs], [X0 + bw / 2, top], [X0 - bw / 2, top]], { fill: C.fillBlue, color: C.blue, width: 1 });
      var yR = top - r.xR * k;
      Mh.line([X0 - bw / 2 - 20, yR], [X0 + bw / 2 + 20, yR], { color: C.green, width: 2, dash: 2 });
      Mh.text([X0 + bw / 2 + 24, yR], 'ξR·h₀', { size: 12, color: C.green, ax: 'left' });
      var bars = function (n, d, y, col) {
        for (var i = 0; i < n; i++) {
          var x = n === 1 ? X0 : X0 - bw / 2 + a + (bw - 2 * a) * i / (n - 1);
          board.create('circle', [[x, y], Math.max(d * k / 2, 5)], { fixed: true, highlight: false, strokeColor: col, fillColor: col, fillOpacity: 0.8, strokeWidth: 1 });
        }
      };
      var colS = r.sig > 1 ? C.red : r.sig < -1 ? C.blue : C.muted;
      bars(st.nt, st.dt, top - a, C.blue); bars(st.nb, st.db, bot + a, colS);
      Mh.text([X0, bot - 22], b + ' × ' + h + ' mm', { size: 12, color: C.muted, ay: 'top' });
      Mh.text([X0 + bw / 2 + 8, top - a], "As'", { size: 12, ax: 'left' });
      Mh.text([X0 + bw / 2 + 8, bot + a], 'As', { size: 12, ax: 'left' });
      // sơ đồ ứng suất
      var S0 = 60, wB = 70, sx = S0 + wB + 12, sc = 150 / 450;
      Mh.line([S0, top + 10], [S0, bot - 10], { color: C.text, width: 2 });
      if (xs > 0) {
        Mh.poly([[S0, top], [S0 + wB, top], [S0 + wB, top - xs], [S0, top - xs]], { fill: C.fillBlue, color: C.blue, width: 1.5 });
        Mh.text([S0 + wB / 2, top - xs / 2], 'Rb', { size: 13, color: C.blue });
        Mh.dim([S0 - 18, top], [S0 - 18, top - xs], 'x', [-22, 0], { tx: -14, ty: 0, size: 13 });
      }
      var fA2 = g.m.Rsc * sc;
      Mh.force([sx + fA2, top - a], [sx, top - a], '', { color: C.blue, width: 3 });
      Mh.text([sx + fA2 + 8, top - a], "Rsc·As'", { size: 12, color: C.blue, ax: 'left' });
      if (Math.abs(r.sig) > 1) {
        var L2 = Math.abs(r.sig) * sc;
        if (r.sig > 0) Mh.force([sx, bot + a], [sx + L2, bot + a], '', { color: C.red, width: 3 });
        else Mh.force([sx + L2, bot + a], [sx, bot + a], '', { color: C.blue, width: 3 });
        Mh.text([sx + L2 + 8, bot + a], 'σs = ' + F(r.sig, 0) + ' MPa', { size: 12, color: colS, ax: 'left' });
      } else Mh.text([sx, bot + a], 'σs ≈ 0', { size: 12, color: C.muted, ax: 'left' });
      Mh.text([S0 + 230, bot - 40], r.cas === 'lớn' ? 'Lệch tâm lớn: thép As chảy' : 'Lệch tâm bé: thép As chưa đạt Rs', { size: 13, color: r.cas === 'lớn' ? C.green : C.orange });
    }
    function redraw() {
      solve();
      var r = g.r;
      out('A', F(g.As2, 0) + ' ; ' + F(g.As, 0));
      out('x1', F(g.x1, 1) + ' mm');
      out('xR', F(r.xiR, 3) + ' ; ' + F(r.xR, 1) + ' mm');
      out('k', r.cas === 'lớn' ? (r.x < 2 * st.a ? 'Lệch tâm lớn, x < 2a\': lấy mômen quanh As\'' : 'Lệch tâm lớn (x ≤ ξR·h₀)') : 'Lệch tâm bé (x > ξR·h₀)' + (r.x >= st.h ? ', toàn tiết diện chịu nén (x lấy bằng h)' : ''));
      out('x', F(Math.min(r.x, st.h), 1) + ' mm ; ' + F(Math.min(r.x, st.h) / g.h0, 3));
      out('s', F(r.sig, 1) + ' MPa');
      if (B) B.build(draw);
    }
    el.__debug = function () { solve(); return { x1: g.x1, x: g.r.x, cas: g.r.cas, sig: g.r.sig }; };
    redraw();
  });
})();
