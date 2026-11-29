(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 3); };
  var M = {
    hh: { n: 'Hai vòi cùng chảy: 1/x + 1/(x + 3) so với c', g: function (x) { return 1 / x + 1 / (x + 3); }, lo: 0.3, hi: 10, ymin: -0.3, ymax: 3, c: 0.5, cmin: 0.05, cmax: 3, xl: 'x (giờ)', yl: 'phần bể chảy được trong 1 giờ' },
    bh: { n: 'Quả bóng ném lên: h(t) = −5t² + 20t + 1 so với c', g: function (x) { return -5 * x * x + 20 * x + 1; }, lo: 0, hi: 4.2, ymin: -3, ymax: 26, c: 16, cmin: -2, cmax: 25, xl: 't (giây)', yl: 'h (m)' },
    mu: { n: 'Vi khuẩn nhân đôi mỗi 3 giờ: N(t) = 200 · 2^(t/3) so với c', g: function (x) { return 200 * Math.pow(2, x / 3); }, lo: 0, hi: 20, ymin: -2000, ymax: 22000, c: 6400, cmin: 0, cmax: 20000, xl: 't (giờ)', yl: 'N (con)' }
  };
  function roots(g, c, lo, hi) {
    var r = [], n = 4000, px = lo, pv = g(lo) - c;
    for (var i = 1; i <= n; i++) {
      var x = lo + (hi - lo) * i / n, v = g(x) - c;
      if (pv === 0) r.push(px);
      else if (pv * v < 0) { var a = px, b = x; for (var k = 0; k < 60; k++) { var m = (a + b) / 2; if ((g(a) - c) * (g(m) - c) <= 0) b = m; else a = m; } r.push((a + b) / 2); }
      px = x; pv = v;
    }
    return r;
  }
  GeoWidget.register('ch19_mo_hinh_1_bien', function (ui, el) {
    var st = { m: 'hh', rel: 'eq', c: 0.5 };
    ui.select({ label: 'Mô hình', value: st.m, options: Object.keys(M).map(function (k) { return [k, M[k].n]; }), onChange: function (v) { st.m = v; st.c = M[v].c; ic.value = st.c; B.build(draw); } });
    ui.select({ label: 'Quan hệ với c', value: st.rel, options: [['eq', 'g(x) = c'], ['gt', 'g(x) lớn hơn c'], ['lt', 'g(x) nhỏ hơn c']], onChange: function (v) { st.rel = v; B.build(draw); } });
    var grp = ui.group('Mức c (kéo điểm trên trục đứng hoặc nhập số)');
    var ic = ui.number({ label: 'c =', value: st.c, min: -100000, max: 100000, step: 'any', onChange: function (v) { st.c = v; B.build(draw); } }, grp);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.m = 'hh'; st.rel = 'eq'; st.c = 0.5; ic.value = 0.5; var s = el.querySelectorAll('select'); if (s[0]) s[0].value = 'hh'; if (s[1]) s[1].value = 'eq'; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['g', 'Mô hình g(x)'], ['c', 'Mức c'], ['r', 'Nghiệm của g(x) = c'], ['s', 'Tập nghiệm của yêu cầu'], ['n', 'Số nghiệm']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 3, 11, -0.3], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị mô hình một biến và đường ngang y = c' });
    function sol() {
      var m = M[st.m], r = roots(m.g, st.c, m.lo, m.hi), pts = [m.lo].concat(r).concat([m.hi]), iv = [];
      for (var i = 0; i < pts.length - 1; i++) {
        if (pts[i + 1] - pts[i] < 1e-6) continue;
        var mid = (pts[i] + pts[i + 1]) / 2, v = m.g(mid) - st.c;
        if ((st.rel === 'gt' && v > 0) || (st.rel === 'lt' && v < 0)) iv.push([pts[i], pts[i + 1]]);
      }
      return { r: r, iv: iv };
    }
    function refresh() {
      var m = M[st.m], s = sol();
      out('g', m.n.split(' so với')[0]);
      out('c', f(st.c));
      out('r', s.r.length ? s.r.map(function (x) { return f(x); }).join(' ; ') : 'không có nghiệm trong khoảng đang vẽ');
      out('n', String(s.r.length));
      out('s', st.rel === 'eq' ? (s.r.length ? 'x ∈ { ' + s.r.map(function (x) { return f(x); }).join(' ; ') + ' }' : 'rỗng') : (s.iv.length ? s.iv.map(function (q) { return '(' + f(q[0]) + ' ; ' + f(q[1]) + ')'; }).join(' ∪ ') : 'rỗng'));
    }
    function draw(board, C) {
      var m = M[st.m], s = sol();
      board.setBoundingBox([m.lo - (m.hi - m.lo) * 0.08, m.ymax, m.hi + (m.hi - m.lo) * 0.04, m.ymin], false);
      board.create('functiongraph', [m.g, m.lo, m.hi], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[0, st.c], [1, st.c]], { strokeColor: C.green, dash: 2, strokeWidth: 2, highlight: false, fixed: true });
      s.iv.forEach(function (q) { board.create('segment', [[q[0], 0], [q[1], 0]], { strokeColor: C.orange, strokeWidth: 7, highlight: false, fixed: true }); });
      s.r.forEach(function (x) {
        board.create('point', [x, st.c], { name: '', size: 5, color: C.red, fixed: true });
        board.create('text', [x, st.c + (m.ymax - m.ymin) * 0.05, 'x = ' + f(x)], { color: C.text, fixed: true });
      });
      var p = board.create('point', [m.lo, st.c], { name: '', size: 6, color: C.green });
      p.on('drag', function () { st.c = Math.max(m.cmin, Math.min(m.cmax, p.Y())); ic.value = Math.round(st.c * 1000) / 1000; refresh(); });
      p.on('up', function () { B.build(draw); });
      board.create('text', [m.lo + (m.hi - m.lo) * 0.02, m.ymax - (m.ymax - m.ymin) * 0.06, m.xl + ' — ' + m.yl], { color: C.muted, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
