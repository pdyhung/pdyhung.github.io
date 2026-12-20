(function () {
  'use strict';
  /* Nội lực và tổ hợp nội lực tại 4 tiết diện cột trái của khung ngang (A chân cột, B dưới vai, C trên vai, D đỉnh cột).
     8 trường hợp tải giải bằng GeoWidget.Frame.solve; tổ hợp cơ bản 1 (tĩnh tải + 1 hoạt tải) và cơ bản 2 (tĩnh tải + 0,9 × các hoạt tải bất lợi).
     cfg: {"Q":20,"W0":0.95,"n":6,"sec":"A","case":7} */
  GeoWidget.register('ch01_to_hop', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var L1 = GeoWidget.ch01;
    var D0 = { Q: String(cfg.Q || 20), W0: cfg.W0 || 0.95, n: cfg.n || 6, sec: cfg.sec || 'A', cs: String(cfg.case || 7) };
    var st = JSON.parse(JSON.stringify(D0));
    var G = { L: 24, Hd: 9.05, Ht: 3.75, EIt: 84000, EIg: 1e7 }, SEC = ['A', 'B', 'C', 'D'];
    var SECN = { A: 'A: chân cột', B: 'B: dưới vai cột', C: 'C: trên vai cột', D: 'D: đỉnh cột' };
    var sQ = ui.select({ label: 'Sức trục (hai cầu trục, bước cột 6 m)', value: st.Q, options: L1.CRANES.map(function (c) { return [String(c.Q), c.Q + ' t']; }), onChange: function (v) { st.Q = v; redraw(); } });
    var sW = ui.slider({ label: 'Áp lực gió tiêu chuẩn W₀', min: 0.55, max: 1.55, step: 0.05, value: st.W0, decimals: 2, unit: 'kN/m²', onInput: function (v) { st.W0 = v; redraw(); } });
    var sN = ui.slider({ label: 'Tỷ số độ cứng I_d / I_t', min: 2, max: 12, step: 0.5, value: st.n, decimals: 1, unit: '', onInput: function (v) { st.n = v; redraw(); } });
    var sS = ui.select({ label: 'Tiết diện cột trái', value: st.sec, options: SEC.map(function (s) { return [s, SECN[s]]; }), onChange: function (v) { st.sec = v; redraw(); } });
    var sC = ui.select({ label: 'Biểu đồ M của trường hợp tải', value: st.cs, options: L1.CASES.map(function (c, i) { return [String(i + 1), (i + 1) + '. ' + c.replace(/<\/?sub>/g, '')]; }), onChange: function (v) { st.cs = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D0)); sQ.value = st.Q; sW.set(st.W0); sN.set(st.n); sS.value = st.sec; sC.value = st.cs; redraw(); }, 'btn secondary');
    var tbl = document.createElement('div'); tbl.style.fontSize = '13px'; tbl.style.overflowX = 'auto'; ui.side.appendChild(tbl);
    var res = [], v = [], md, P;
    function compute() {
      var c = L1.crane(+st.Q), w = L1.wheel(c, G.L - 1.5), sy = L1.best(c, 6, true).sy, f = 1.1 * 0.85;
      P = { q: 3.6, Gd: 6, qp: 2.34, Dmax: f * w.Pmax * sy, Dmin: f * w.Pmin * sy, T: f * w.T1 * sy, qd: st.W0 * 1.04 * 0.8 * 1.2 * 6, qh: st.W0 * 1.04 * 0.6 * 1.2 * 6,
        W: st.W0 * 1.08 * 1.4 * 1.2 * 6 * 3, et: 0.25, ek: 0.5, aT: 0.75, L: G.L };
      var o = { L: G.L, Hd: G.Hd, Ht: G.Ht, EIt: G.EIt, EId: st.n * G.EIt, EIg: G.EIg };
      res = []; v = [];
      for (var k = 0; k < 8; k++) { var m = L1.frame(o); m.loads = L1.loads(k, P); var r = GeoWidget.Frame.solve(m); res.push({ m: m, r: r }); v.push(L1.sections(r, G.Hd, G.Ht)); }
    }
    var F = function (x) { return GeoWidget.fmt(x, 1); };
    function table() {
      var si = SEC.indexOf(st.sec), h = '<table style="width:100%;border-collapse:collapse"><tr><th style="text-align:left">' + SECN[st.sec] + '</th><th>M (kN·m)</th><th>N (kN)</th></tr>';
      L1.CASES.forEach(function (c, k) { h += '<tr' + (String(k + 1) === st.cs ? ' style="background:var(--surface-2)"' : '') + '><td>' + (k + 1) + '. ' + c + '</td><td style="text-align:right">' + F(v[k][si][0]) + '</td><td style="text-align:right">' + F(v[k][si][1]) + '</td></tr>'; });
      var vs = v.map(function (x) { return x[si]; });
      [['Mmax', 'M<sub>max</sub>, N tư'], ['Mmin', 'M<sub>min</sub>, N tư'], ['Nmax', 'N<sub>max</sub> (nén), M tư']].forEach(function (t) {
        var cb = L1.combine(vs, t[0]);
        [['c1', 'cơ bản 1'], ['c2', 'cơ bản 2']].forEach(function (q) {
          var x = cb[q[0]];
          h += '<tr style="border-top:1px solid var(--border)"><td><b>' + t[1] + '</b> · ' + q[1] + '<br><span style="color:var(--muted)">' + x.txt + '</span></td><td style="text-align:right">' + F(x.M) + '</td><td style="text-align:right">' + F(x.N) + '</td></tr>';
        });
      });
      tbl.innerHTML = h + '</table><div class="ctl-note">Cột trái đi từ chân lên đỉnh: M &gt; 0 khi căng thớ phải (phía trong nhà). N &gt; 0 là kéo. "−5" là T đổi chiều. Tổ hợp cơ bản 2 chỉ lấy các hoạt tải làm tăng đại lượng cần tìm.</div>';
    }
    function box() { return L1.fit(ui, [-6.5, 17.5, 30.5, -2.6], 0.62, 500); }
    var B = GeoWidget.board2d(ui, { bbox: [-6, 17, 30, -3], axis: false, grid: false, ratio: 0.62, maxH: 500,
      hint: 'Khung ngang L = 24 m, cột bậc H_d = 9,05 m, H_t = 3,75 m · M vẽ về phía thớ căng · Chấm tím: tiết diện đang xem', aria: 'Khung ngang cột bậc và biểu đồ mômen của trường hợp tải đã chọn' });
    function draw(board, C) {
      var k = +st.cs - 1, R = res[k], M = GeoWidget.mech(board, C);
      GeoWidget.drawFrame(board, C, R.m, R.r, { size: 0.55, diagram: 'M', scale: 4.2, showReactions: false, values: true });
      var y = [0, G.Hd - 0.02, G.Hd + 0.02, G.Hd + G.Ht][SEC.indexOf(st.sec)];
      M.dot([0, y], { size: 6, color: C.purple });
      SEC.forEach(function (s, i) { var yy = [0.4, G.Hd - 0.6, G.Hd + 0.6, G.Hd + G.Ht - 0.4][i]; M.text([0.7, yy], s, { color: C.purple, size: 13, ax: 'left' }); });
    }
    function redraw() {
      compute(); table();
      if (B) { if (!B.board) B.bbox = box(); B.build(draw); B.board.setBoundingBox(box(), true); }
    }
    redraw();
    el.__debug = function () { return { st: st, v: v, P: P }; };
  });
})();
