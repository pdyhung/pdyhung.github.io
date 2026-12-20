(function () {
  'use strict';
  /* Nguyên lý Müller-Breslau: bỏ liên kết ứng với đại lượng cần tìm, cho chuyển vị đơn vị → hình biến dạng (cơ cấu) chính là ĐAH.
     Kết cấu: dầm đơn giản, dầm có đầu thừa, dầm ghép có khớp (dầm Gerber). Tung độ tính bằng bộ giải GeoWidget.Frame. */
  var STR = {
    ss: { name: 'Dầm đơn giản', xs: [0, 10], sup: [[0, 'pin'], [1, 'roller']], labels: ['A', 'B'], R: [[0, 'A'], [1, 'B']] },
    oh: { name: 'Dầm có đầu thừa', xs: [0, 8, 11], sup: [[0, 'pin'], [1, 'roller']], labels: ['A', 'B', 'C'], R: [[0, 'A'], [1, 'B']] },
    ger: { name: 'Dầm ghép có khớp C', xs: [0, 8, 10, 16], sup: [[0, 'pin'], [1, 'roller'], [3, 'roller']], hinge: [2], labels: ['A', 'B', 'C', 'D'], R: [[0, 'A'], [1, 'B'], [3, 'D']] }
  };
  GeoWidget.register('ch06_muller', function (ui, el) {
    var cfg = {};
    try { cfg = JSON.parse(el.getAttribute('data-cfg') || '{}'); } catch (e) { cfg = {}; }
    var D = { s: cfg.s || 'ger', q: cfg.q || 'R1', xk: cfg.xk != null ? cfg.xk : 4, t: cfg.t != null ? cfg.t : 1 };
    var st = JSON.parse(JSON.stringify(D));
    var sS = ui.select({ label: 'Kết cấu', value: st.s, options: Object.keys(STR).map(function (k) { return [k, STR[k].name]; }), onChange: function (v) { st.s = v; fixQ(); clampK(); redraw(); } });
    var sQ = ui.select({ label: 'Đại lượng (liên kết bị bỏ)', value: st.q, options: [['R0', 'R']], onChange: function (v) { st.q = v; redraw(); } });
    var sK = ui.slider({ label: 'Vị trí mặt cắt K', min: 0.25, max: 15.75, step: 0.25, value: st.xk, decimals: 2, unit: 'm', onInput: function (v) { st.xk = v; clampK(); redraw(); } });
    var sT = ui.slider({ label: 'Cho chuyển vị (0 → đơn vị)', min: 0, max: 1, step: 0.05, value: st.t, decimals: 2, unit: '', onInput: function (v) { st.t = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = JSON.parse(JSON.stringify(D)); sS.value = st.s; fixQ(); sQ.value = st.q; sK.set(st.xk); sT.set(st.t); redraw(); }, 'btn secondary');
    var out = ui.readout([['how', 'Liên kết bỏ đi và chuyển vị'], ['mx', 'Tung độ lớn nhất'], ['mn', 'Tung độ nhỏ nhất']]);
    function fixQ() {
      var S = STR[st.s], opts = S.R.map(function (r) { return ['R' + r[0], 'Phản lực gối ' + r[1]]; }).concat([['V', 'Lực cắt tại K'], ['M', 'Mômen tại K']]);
      sQ.innerHTML = '';
      opts.forEach(function (o) { var x = document.createElement('option'); x.value = o[0]; x.textContent = o[1]; sQ.appendChild(x); });
      if (!opts.some(function (o) { return o[0] === st.q; })) st.q = opts[0][0];
      sQ.value = st.q;
    }
    function clampK() { var xs = STR[st.s].xs; st.xk = Math.max(xs[0] + 0.25, Math.min(xs[xs.length - 1] - 0.25, st.xk)); sK.set(st.xk); }
    var beam, q, pts, W, x0, x1, sc, y0, S;
    function solve() {
      S = STR[st.s];
      beam = GeoWidget.IL.beam({ xs: S.xs, sup: S.sup, hinge: S.hinge });
      q = st.q.charAt(0) === 'R' ? { k: 'R', n: +st.q.slice(1) } : { k: st.q, x: st.xk };
      pts = beam.line(q, 2);
      x0 = S.xs[0]; x1 = S.xs[S.xs.length - 1]; W = x1 - x0;
      var big = 0; pts.forEach(function (p) { big = Math.max(big, Math.abs(p[1])); });
      sc = 0.13 * W / (big || 1); y0 = -0.42 * W;
    }
    var B = GeoWidget.board2d(ui, { bbox: [-3, 4, 17, -9], axis: false, grid: false, ratio: 0.78, maxH: 540,
      hint: 'Trên: kết cấu khi bỏ liên kết và cho chuyển vị · Dưới: ĐAH (cùng hình dạng, tung độ ghi số)', aria: 'Hình biến dạng theo nguyên lý Müller-Breslau và ĐAH' });
    function draw(board, C) {
      var sz = W / 40, Mh = GeoWidget.mech(board, C), rel = q.k === 'R' ? q.n : -1;
      var mdl = beam.model([]);
      var sup = mdl.supports.filter(function (s) { return s.n !== rel; });
      GeoWidget.drawFrame(board, C, { nodes: mdl.nodes, members: mdl.members, supports: sup, loads: [] }, null,
        { size: sz, diagram: 'none', labels: S.labels, labelOff: S.labels.map(function () { return [-0.9, 1.6]; }), memberColor: function () { return C.muted; } });
      if (rel >= 0) {   // gối bị bỏ: vẽ mờ, mũi tên chuyển vị
        var p = S.xs[rel];
        Mh.poly([[p, 0], [p - sz, -sz * 1.2], [p + sz, -sz * 1.2]], { fill: 'none', opacity: 0, color: C.muted, width: 1 });
        var yt = Math.max(sz * 1.5, st.t * sc);
        Mh.force([p, 0], [p, yt], 'δ = ' + GeoWidget.fmt(st.t, 2), { color: C.green, width: 2, labelAt: [p - sz * 3.2, yt * 0.55], fontSize: 13 });
      } else {
        Mh.line([st.xk, 0.2 * W], [st.xk, y0 - 0.12 * W], { color: C.purple, width: 1.3, dash: 2 });
        Mh.text([st.xk + sz * 1.2, 0.21 * W], 'K', { color: C.purple, size: 14 });
      }
      // hình biến dạng (cơ cấu)
      var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1] * sc * st.t; });
      board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 4, fixed: true, highlight: false });
      S.xs.forEach(function (x, k) { if (S.hinge && S.hinge.indexOf(k) >= 0) Mh.dot([x, GeoWidget.IL.interp(pts, x) * sc * st.t], { size: 4, fill: C.bg, color: C.blue }); });
      if (q.k === 'M') {
        var yk = GeoWidget.IL.interp(pts, st.xk) * sc * st.t;
        Mh.dot([st.xk, yk], { size: 4, fill: C.bg, color: C.blue });
        Mh.text([st.xk, yk - sz * 2.6], 'θ = 1', { color: C.green, size: 13 });
      }
      if (q.k === 'V') {
        var ya = GeoWidget.IL.interp(pts, st.xk - 1e-4) * sc * st.t, yb = GeoWidget.IL.interp(pts, st.xk + 1e-4) * sc * st.t;
        Mh.line([st.xk, ya], [st.xk, yb], { color: C.green, width: 2 });
        Mh.text([st.xk + sz * 2.6, Math.max(ya, yb) - sz * 0.8], 'Δ = 1', { color: C.green, size: 13, ax: 'left' });
      }
      GeoWidget.IL.draw(board, C, pts, { y0: y0, sc: sc, x0: x0, x1: x1, off: 0.03 * W, dx: W / 12, label: 'ĐAH ' + (q.k === 'R' ? 'R<sub>' + S.labels[q.n] + '</sub>' : q.k + '<sub>K</sub>'), labelDx: 0.02 * W, labelAt: [x0, y0 + 0.18 * W] });
    }
    var lastBB = '';
    function redraw() {
      solve();
      var mx = -Infinity, mn = Infinity;
      pts.forEach(function (p) { mx = Math.max(mx, p[1]); mn = Math.min(mn, p[1]); });
      var u = q.k === 'M' ? ' m' : '';
      var nm = q.k === 'R' ? S.labels[q.n] : '';
      out('how', q.k === 'R' ? 'Bỏ gối ' + nm + ', cho ' + nm + ' dời lên δ = 1' : q.k === 'V' ? 'Cắt tại K, nối bằng ngàm trượt; hai bên trượt lệch Δ = 1, vẫn song song' : 'Đặt khớp tại K; hai bên xoay lệch nhau θ = 1 rad');
      out('mx', GeoWidget.IL.fmtY(mx) + u); out('mn', GeoWidget.IL.fmtY(mn) + u);
      if (B) {
        var bb = [x0 - 0.08 * W, 0.3 * W, x1 + 0.1 * W, y0 - 0.2 * W], s = JSON.stringify(bb);
        if (s !== lastBB) { lastBB = s; if (B.board) B.board.setBoundingBox(bb, true); else B.bbox = bb; }
        B.build(draw);
      }
    }
    fixQ(); clampK(); redraw();
    el.__debug = function () { return { st: st, pts: pts }; };
  });
})();
