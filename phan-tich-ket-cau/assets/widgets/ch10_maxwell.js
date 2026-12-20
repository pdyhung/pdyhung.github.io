(function () {
  'use strict';
  /* Định lý Maxwell về chuyển vị tương hỗ: δ_ji (chuyển vị tại j do lực 1 tại i) = δ_ij (chuyển vị tại i do lực 1 tại j).
     Có thể đổi lực đơn vị tại i thành ngẫu lực đơn vị: góc xoay tại i do lực 1 tại j bằng độ võng tại j do ngẫu lực 1 tại i. */
  var EI = 2e4;
  var BEAMS = {
    cx: { name: 'Công xôn L = 4 m (ngàm trái)', L: 4, sup: function (n) { return [{ n: 0, type: 'fixed', dir: [-1, 0] }]; } },
    dd: { name: 'Dầm đơn giản L = 6 m', L: 6, sup: function (n) { return [{ n: 0, type: 'pin' }, { n: n - 1, type: 'roller' }]; } },
    dt: { name: 'Dầm đầu thừa: gối tại 0 và 5 m, dài 7 m', L: 7, sup: function (n, xs) { return [{ n: 0, type: 'pin' }, { n: xs.indexOf(5), type: 'roller' }]; }, extra: [5] }
  };
  GeoWidget.register('ch10_maxwell', function (ui, el) {
    var D0 = { b: 'cx', xi: 2, xj: 4, kind: 'P' }, st = Object.assign({}, D0), si, sj;
    ui.select({ label: 'Dầm', value: st.b, options: Object.keys(BEAMS).map(function (k) { return [k, BEAMS[k].name]; }), onChange: function (v) { st.b = v; var L = BEAMS[v].L; st.xi = Math.min(st.xi, L); st.xj = Math.min(st.xj, L); si.input.max = sj.input.max = L; si.set(st.xi); sj.set(st.xj); redraw(); } });
    var sk = ui.select({ label: 'Tác động tại i', value: st.kind, options: [['P', 'Lực đơn vị (đo độ võng tại i)'], ['M', 'Ngẫu lực đơn vị (đo góc xoay tại i)']], onChange: function (v) { st.kind = v; redraw(); } });
    si = ui.slider({ label: 'Vị trí điểm i', min: 0, max: 4, step: 0.25, value: st.xi, decimals: 2, unit: 'm', onInput: function (v) { st.xi = v; redraw(); } });
    sj = ui.slider({ label: 'Vị trí điểm j', min: 0, max: 4, step: 0.25, value: st.xj, decimals: 2, unit: 'm', onInput: function (v) { st.xj = v; redraw(); } });
    var row = ui.row();
    ui.button(row, 'Đổi chỗ i ↔ j', function () { var t = st.xi; st.xi = st.xj; st.xj = t; si.set(st.xi); sj.set(st.xj); redraw(); }, 'chip');
    var out = ui.readout([['a', 'Trạng thái 1: tại j do tác động đơn vị ở i'], ['b', 'Trạng thái 2: tại i do lực đơn vị ở j'], ['c', 'Hiệu hai giá trị']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 3.6, 8, -3.2], axis: false, grid: false, ratio: 0.62, maxH: 420,
      hint: 'Trên: trạng thái 1 · Dưới: trạng thái 2 · Hình biến dạng phóng đại, cùng một tỷ lệ cho cả hai', aria: 'Chuyển vị tương hỗ Maxwell' });
    var R = {};
    function solve(atI, atJ) {
      var c = BEAMS[st.b], xs = [0, c.L, st.xi, st.xj].concat(c.extra || []).sort(function (p, q) { return p - q; }).filter(function (x, k, a) { return k === 0 || x - a[k - 1] > 1e-9; });
      var nodes = xs.map(function (x) { return [x, 0]; }), mem = [];
      for (var k = 1; k < xs.length; k++) mem.push({ i: k - 1, j: k });
      var ni = xs.indexOf(st.xi), nj = xs.indexOf(st.xj), loads = [];
      if (atI) loads.push(st.kind === 'P' ? { t: 'P', n: ni, Fy: -1 } : { t: 'P', n: ni, Mz: -1 });
      if (atJ) loads.push({ t: 'P', n: nj, Fy: -1 });
      var m = { nodes: nodes, members: mem, supports: c.sup(xs.length, xs), loads: loads, EI: EI };
      return { m: m, r: GeoWidget.Frame.solve(m), ni: ni, nj: nj };
    }
    function draw(board, C) {
      var Mh = GeoWidget.mech(board, C), y1 = 1.6, y2 = -1.6, vm = 0;
      [R.s1, R.s2].forEach(function (s) { s.r.mem.forEach(function (o) { o.samples.forEach(function (q) { vm = Math.max(vm, Math.abs(q.v)); }); }); });
      var ds = vm ? 1.1 / vm : 0;
      [[R.s1, y1], [R.s2, y2]].forEach(function (pr, k) {
        var s = pr[0], y = pr[1], m = PTKC9.shift(s.m, 0, y); m.loads = [];
        GeoWidget.drawFrame(board, C, m, s.r, { size: 0.2, diagram: 'none', showReactions: false, dots: false });
        s.r.mem.forEach(function (o) { var a = m.nodes[o.i], xs = [], ys = []; o.samples.forEach(function (q) { xs.push(a[0] + q.x); ys.push(y + q.v * ds); }); board.create('curve', [xs, ys], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false }); });
        var xi = st.xi, xj = st.xj;
        if (k === 0) {
          if (st.kind === 'P') Mh.force([xi, y + 1.2], [xi, y + 0.1], 'i', { lx: 0.25, ly: -0.25, fontSize: 13 });
          else Mh.text([xi, y + 0.5], '↻ i', { color: C.red, size: 15 });
          Mh.line([xj, y - 1.2], [xj, y + 0.8], { color: C.orange, width: 1.2, dash: 2 }); Mh.text([xj + 0.25, y + 0.9], 'j', { color: C.orange, size: 13 });
        } else {
          Mh.force([xj, y + 1.2], [xj, y + 0.1], 'j', { lx: 0.25, ly: -0.25, fontSize: 13 });
          Mh.line([xi, y - 1.2], [xi, y + 0.8], { color: C.orange, width: 1.2, dash: 2 }); Mh.text([xi + 0.25, y + 0.9], 'i', { color: C.orange, size: 13 });
        }
        Mh.text([-0.6, y + 1.3], k === 0 ? 'Trạng thái 1' : 'Trạng thái 2', { color: C.muted, size: 12, ax: 'left' });
      });
    }
    function redraw() {
      R.s1 = solve(true, false); R.s2 = solve(false, true);
      var a = -R.s1.r.d[R.s1.nj][1], b = st.kind === 'P' ? -R.s2.r.d[R.s2.ni][1] : -R.s2.r.d[R.s2.ni][2];
      out('a', 'độ võng δ_ji = ' + GeoWidget.fmt(a * 1000, 4) + ' mm/kN');
      out('b', (st.kind === 'P' ? 'độ võng δ_ij = ' + GeoWidget.fmt(b * 1000, 4) + ' mm/kN' : 'góc xoay = ' + GeoWidget.fmt(b * 1000, 4) + ' ·10⁻³ rad/kN'));
      out('c', GeoWidget.fmt((a - b) * 1000, 6));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return R; };
    void sk;
  });
})();
