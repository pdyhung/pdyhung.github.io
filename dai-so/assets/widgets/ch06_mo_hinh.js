(function () {
  'use strict';
  var BIG = 30;
  function f(x) { var r = Math.round(x * 100) / 100; if (Object.is(r, -0)) r = 0; return String(r).replace('.', ',').replace('-', '−'); }
  var OPS = { le: '≤', lt: '<', ge: '≥', gt: '>' };
  function holds(v, c, op) { var e = 1e-9; return op === 'le' ? v <= c + e : op === 'lt' ? v < c - e : op === 'ge' ? v >= c - e : v > c + e; }
  function lhs(a, b) {
    var s = '';
    if (a !== 0) s += (a === 1 ? '' : a === -1 ? '−' : f(a)) + 'x';
    if (b !== 0) { var ab = Math.abs(b), t = (ab === 1 ? '' : f(ab)) + 'y'; s += s ? (b < 0 ? ' − ' : ' + ') + t : (b < 0 ? '−' : '') + t; }
    return s || '0';
  }
  function ineqText(a, b, c, op) { return lhs(a, b) + ' ' + OPS[op] + ' ' + f(c); }
  /* cắt đa giác theo nửa mặt phẳng a x + b y >= c (ge) hoặc <= c */
  function clip(poly, a, b, c, ge) {
    var s = ge ? 1 : -1, out = [], n = poly.length;
    function g(p) { return s * (a * p[0] + b * p[1] - c); }
    for (var i = 0; i < n; i++) {
      var P = poly[i], Q = poly[(i + 1) % n], gp = g(P), gq = g(Q);
      if (gp >= 0) out.push(P);
      if ((gp > 0 && gq < 0) || (gp < 0 && gq > 0)) { var t = gp / (gp - gq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
    }
    return out;
  }
  function region(cons) {
    var poly = [[-BIG, -BIG], [BIG, -BIG], [BIG, BIG], [-BIG, BIG]];
    cons.forEach(function (k) { if (poly.length) poly = clip(poly, k[0], k[1], k[2], k[3]); });
    var res = [];
    poly.forEach(function (p) { var q = res[res.length - 1]; if (!q || Math.abs(q[0] - p[0]) > 1e-9 || Math.abs(q[1] - p[1]) > 1e-9) res.push(p); });
    if (res.length > 1 && Math.abs(res[0][0] - res[res.length - 1][0]) < 1e-9 && Math.abs(res[0][1] - res[res.length - 1][1]) < 1e-9) res.pop();
    return res;
  }
  function bounded(poly) { return poly.every(function (p) { return Math.abs(p[0]) < BIG - 1e-6 && Math.abs(p[1]) < BIG - 1e-6; }); }
  function area(poly) { var s = 0; for (var i = 0; i < poly.length; i++) { var p = poly[i], q = poly[(i + 1) % poly.length]; s += p[0] * q[1] - q[0] * p[1]; } return Math.abs(s) / 2; }
  function pt(p) { return '(' + f(p[0]) + '; ' + f(p[1]) + ')'; }

  GeoWidget.register('ch06_mo_hinh', function (ui, el) {
    var D = { P: 40, Q: 45, m: 3, n: 4 };
    var st = { P: D.P, Q: D.Q, m: D.m, n: D.n }, ctl = {};
    function sl(key, label, min, max, step) { ctl[key] = ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: 0, onInput: function (v) { st[key] = v; B.build(draw); } }); }
    sl('P', 'Vải có (mét): 2x + y ≤ P', 10, 80, 5);
    sl('Q', 'Công có (giờ): x + 3y ≤ Q', 15, 90, 5);
    sl('m', 'Lãi mỗi áo x (triệu đồng)', 1, 8, 1);
    sl('n', 'Lãi mỗi quần y (triệu đồng)', 1, 8, 1);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; ctl[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sys', 'Hệ ràng buộc'], ['vs', 'Các đỉnh (x; y) và F = mx + ny'], ['best', 'Đỉnh cho F lớn nhất'], ['fm', 'F lớn nhất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 66, 46, -6], axis: true, grid: true, keepAspect: false, aria: 'Miền nghiệm của bài toán sản xuất và đường mức của hàm lãi' });
    function cons() { return [[2, 1, st.P, false], [1, 3, st.Q, false], [1, 0, 0, true], [0, 1, 0, true]]; }
    function refresh() {
      var poly = region(cons()), bi = -1, bv = -1e9;
      poly.forEach(function (p, i) { var F = st.m * p[0] + st.n * p[1]; if (F > bv + 1e-9) { bv = F; bi = i; } });
      out('sys', '2x + y ≤ ' + st.P + ';  x + 3y ≤ ' + st.Q + ';  x ≥ 0;  y ≥ 0');
      out('vs', poly.map(function (p) { return pt(p) + ': F = ' + f(st.m * p[0] + st.n * p[1]); }).join('  |  '));
      out('best', bi >= 0 ? pt(poly[bi]) : '—');
      out('fm', bi >= 0 ? f(bv) + ' triệu đồng' : '—');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var poly = region(cons());
      if (poly.length > 2) board.create('polygon', poly, { vertices: { visible: false, fixed: true }, borders: { strokeColor: C.blue, strokeWidth: 2 }, fillColor: C.green, fillOpacity: 0.3, highlight: false, fixed: true, hasInnerPoints: false });
      var bv = -1e9, bp = null;
      poly.forEach(function (p) {
        var F = st.m * p[0] + st.n * p[1];
        if (F > bv + 1e-9) { bv = F; bp = p; }
        board.create('point', [p[0], p[1]], { name: '', size: 3, color: C.purple, fixed: true, highlight: false, label: { visible: false } });
      });
      if (bp) {
        board.create('line', [-bv, st.m, st.n], { strokeColor: C.orange, strokeWidth: 2, dash: 2, highlight: false, fixed: true });
        board.create('point', [bp[0], bp[1]], { name: '', size: 6, color: C.red, fixed: true, label: { visible: false } });
        board.create('text', [bp[0] + 1, bp[1] + 2, 'F max tại ' + pt(bp)], { color: C.text, fixed: true });
      }
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
