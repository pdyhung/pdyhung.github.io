(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var OPS = { gt: ['>', false, 1], ge: ['≥', true, 1], lt: ['<', false, -1], le: ['≤', true, -1] };
  GeoWidget.register('ch11_bpt', function (ui, el) {
    var D = { a: 1, b: -5, c: 6, op: 'gt' }, st = { a: 1, b: -5, c: 6, op: 'gt' }, S = {};
    ui.select({ label: 'Dấu bất phương trình', value: st.op, options: [['gt', 'ax² + bx + c > 0'], ['ge', 'ax² + bx + c ≥ 0'], ['lt', 'ax² + bx + c < 0'], ['le', 'ax² + bx + c ≤ 0']], onChange: function (v) { st.op = v; B.build(draw); } });
    function mk(k, l, mn, mx, stp, dec) { S[k] = ui.slider({ label: l, min: mn, max: mx, step: stp, value: st[k], decimals: dec, onInput: function (v) { st[k] = v; B.build(draw); } }); }
    mk('a', 'a', -3, 3, 0.5, 1); mk('b', 'b', -8, 8, 0.5, 1); mk('c', 'c', -8, 8, 0.5, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = 1; st.b = -5; st.c = 6; st.op = 'gt'; ['a', 'b', 'c'].forEach(function (k) { S[k].set(st[k]); }); el.querySelector('select').value = 'gt'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['bpt', 'Bất phương trình'], ['dl', 'Δ và nghiệm của phương trình'], ['sg', 'Dấu của f(x)'], ['sol', 'Tập nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 10, 8, -10], axis: true, grid: true, keepAspect: false, aria: 'Parabol và tập nghiệm của bất phương trình bậc hai trên trục hoành' });
    function F(x) { return st.a * x * x + st.b * x + st.c; }
    function roots() {
      if (Math.abs(st.a) < 1e-9) return null;
      var d = st.b * st.b - 4 * st.a * st.c;
      if (d < -1e-9) return [];
      if (Math.abs(d) < 1e-9) return [-st.b / (2 * st.a)];
      return [(-st.b - Math.sqrt(d)) / (2 * st.a), (-st.b + Math.sqrt(d)) / (2 * st.a)].sort(function (p, q) { return p - q; });
    }
    function pieces() {
      var rs = roots(), o = OPS[st.op], pcs = [], i;
      var cuts = [-Infinity].concat(rs, [Infinity]);
      for (i = 0; i + 1 < cuts.length; i++) {
        var lo = cuts[i], hi = cuts[i + 1], mid = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2;
        if (F(mid) * o[2] > 0) pcs.push({ lo: lo, hi: hi, lc: o[1] && lo !== -Infinity, hc: o[1] && hi !== Infinity });
      }
      if (o[1]) rs.forEach(function (r) { if (!pcs.some(function (p) { return p.lo === r || p.hi === r; })) pcs.push({ lo: r, hi: r, lc: true, hc: true }); });
      pcs.sort(function (p, q) { return p.lo - q.lo; });
      var m = [];
      pcs.forEach(function (p) { var l = m[m.length - 1]; if (l && l.hi === p.lo && (l.hc || p.lc)) { l.hi = p.hi; l.hc = p.hc; } else m.push({ lo: p.lo, hi: p.hi, lc: p.lc, hc: p.hc }); });
      return m;
    }
    function txt(m) {
      if (!m.length) return 'không có x nào (tập rỗng)';
      if (m.length === 1 && m[0].lo === -Infinity && m[0].hi === Infinity) return 'mọi số thực x';
      return m.map(function (p) {
        if (p.lo === p.hi) return 'x = ' + f(p.lo);
        if (p.lo === -Infinity) return 'x ' + (p.hc ? '≤ ' : '< ') + f(p.hi);
        if (p.hi === Infinity) return 'x ' + (p.lc ? '≥ ' : '> ') + f(p.lo);
        return f(p.lo) + (p.lc ? ' ≤ ' : ' < ') + 'x' + (p.hc ? ' ≤ ' : ' < ') + f(p.hi);
      }).join(' hoặc ');
    }
    function refresh() {
      var rs = roots(), o = OPS[st.op];
      out('bpt', f(st.a, 1) + 'x² + ' + f(st.b, 1) + 'x + ' + f(st.c, 1) + ' ' + o[0] + ' 0');
      if (rs === null) { out('dl', 'a = 0: không phải bất phương trình bậc hai'); out('sg', '–'); out('sol', '–'); return; }
      var d = st.b * st.b - 4 * st.a * st.c;
      out('dl', 'Δ = ' + f(d) + (rs.length ? '; nghiệm: ' + rs.map(function (x) { return f(x); }).join(' và ') : '; vô nghiệm'));
      out('sg', 'f cùng dấu với a (' + (st.a > 0 ? '+' : '−') + ') ngoài các nghiệm' + (rs.length === 2 ? ', trái dấu a ở giữa' : ''));
      out('sol', txt(pieces()));
    }
    function draw(board, C) {
      board.create('functiongraph', [F], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      if (roots() !== null) {
        pieces().forEach(function (p) {
          var lo = Math.max(p.lo, -8), hi = Math.min(p.hi, 8);
          if (hi > lo) board.create('segment', [[lo, 0], [hi, 0]], { strokeColor: C.orange, strokeWidth: 7, fixed: true, highlight: false });
          [[p.lo, p.lc], [p.hi, p.hc]].forEach(function (e) { if (isFinite(e[0])) board.create('point', [e[0], 0], { name: '', size: 5, color: C.orange, fillColor: e[1] ? C.orange : 'transparent', fixed: true }); });
        });
        roots().forEach(function (r) { board.create('segment', [[r, 0], [r, F(r)]], { strokeColor: C.muted, dash: 2, strokeWidth: 1, fixed: true, highlight: false }); });
      }
      refresh();
    }
    B.build(draw); refresh();
    el.__debug = function () { return st; };
  });
})();
