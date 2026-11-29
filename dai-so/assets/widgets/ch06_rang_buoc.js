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

  GeoWidget.register('ch06_rang_buoc', function (ui, el) {
    var D = { p: 5, q: 8, N: 40, y0: 2 };
    var st = { p: D.p, q: D.q, N: D.N, y0: D.y0 }, ctl = {};
    function sl(key, label, min, max) { ctl[key] = ui.slider({ label: label, min: min, max: max, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = v; B.build(draw); } }); }
    sl('p', 'p: giá một món loại x (nghìn đồng)', 2, 10);
    sl('q', 'q: giá một món loại y (nghìn đồng)', 2, 10);
    sl('N', 'N: ngân sách (nghìn đồng)', 10, 40);
    sl('y0', 'Số món loại y đã chọn', 0, 20);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; ctl[k].set(D[k]); }); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['bpt', 'Bất phương trình'], ['n', 'Số nghiệm nguyên không âm'], ['xm', 'x lớn nhất khi y = số đã chọn'], ['tm', 'Tổng x + y lớn nhất'], ['cl', 'Ràng buộc']]);
    var B = GeoWidget.board2d(ui, { bbox: [-2, 21, 21, -2], axis: true, grid: false, aria: 'Các nghiệm nguyên không âm của bất phương trình px + qy nhỏ hơn hoặc bằng N' });
    function sols() { var L = []; for (var x = 0; x <= 20; x++) for (var y = 0; y <= 20; y++) if (st.p * x + st.q * y <= st.N) L.push([x, y]); return L; }
    function refresh() {
      var L = sols(), best = 0;
      L.forEach(function (s) { if (s[0] + s[1] > best) best = s[0] + s[1]; });
      var rest = st.N - st.q * st.y0;
      out('bpt', f(st.p) + 'x + ' + f(st.q) + 'y ≤ ' + f(st.N));
      out('n', L.length + ' cặp (x; y)');
      out('xm', rest < 0 ? 'không có (y = ' + st.y0 + ' đã vượt ngân sách)' : 'x ≤ ' + f(rest / st.p) + ' nên x lớn nhất là ' + Math.floor(rest / st.p + 1e-9));
      out('tm', best + ' món');
      out('cl', 'x, y là số nguyên, x ≥ 0, y ≥ 0');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var poly = region([[st.p, st.q, st.N, false], [1, 0, 0, true], [0, 1, 0, true]]);
      if (poly.length > 2) board.create('polygon', poly, { vertices: { visible: false, fixed: true }, borders: { visible: false }, fillColor: C.blue, fillOpacity: 0.15, highlight: false, fixed: true, hasInnerPoints: false });
      board.create('line', [-st.N, st.p, st.q], { strokeColor: C.blue, strokeWidth: 2.5, highlight: false, fixed: true });
      for (var x = 0; x <= 20; x++) for (var y = 0; y <= 20; y++) {
        var ok = st.p * x + st.q * y <= st.N;
        board.create('point', [x, y], { name: '', size: ok ? 3 : 1, color: ok ? C.green : C.muted, fixed: true, highlight: false, label: { visible: false }, fillOpacity: ok ? 1 : 0.5 });
      }
      board.create('line', [[0, st.y0], [1, st.y0]], { strokeColor: C.orange, strokeWidth: 1.5, dash: 2, highlight: false, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
