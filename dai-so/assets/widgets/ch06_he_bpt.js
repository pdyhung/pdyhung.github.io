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

  GeoWidget.register('ch06_he_bpt', function (ui, el) {
    var D = { a1: 1, b1: 1, c1: 5, o1: 'le', a2: 2, b2: 1, c2: 8, o2: 'le', nn: true, px: 1, py: 1 };
    var st = { a1: D.a1, b1: D.b1, c1: D.c1, o1: D.o1, a2: D.a2, b2: D.b2, c2: D.c2, o2: D.o2, nn: D.nn, px: D.px, py: D.py };
    var P = null, ctl = {};
    var OPT = [['le', '≤'], ['lt', '<'], ['ge', '≥'], ['gt', '>']];
    function sl(key, label, min, max) { ctl[key] = ui.slider({ label: label, min: min, max: max, step: 1, value: st[key], decimals: 0, onInput: function (v) { st[key] = v; B.build(draw); } }); }
    sl('a1', '(1) a₁', -5, 5); sl('b1', 'b₁', -5, 5); sl('c1', 'c₁', -20, 20);
    ui.select({ label: 'Dấu (1)', value: st.o1, options: OPT, onChange: function (v) { st.o1 = v; B.build(draw); } });
    sl('a2', '(2) a₂', -5, 5); sl('b2', 'b₂', -5, 5); sl('c2', 'c₂', -20, 20);
    ui.select({ label: 'Dấu (2)', value: st.o2, options: OPT, onChange: function (v) { st.o2 = v; B.build(draw); } });
    ui.checkbox('Thêm ràng buộc x ≥ 0, y ≥ 0', st.nn, function (v) { st.nn = !!v; B.build(draw); });
    var sx = ui.slider({ label: 'Điểm thử P: x', min: -8, max: 8, step: 0.5, value: st.px, decimals: 1, onInput: function (v) { st.px = v; if (P) P.moveTo([st.px, st.py]); refresh(); } });
    var sy = ui.slider({ label: 'Điểm thử P: y', min: -8, max: 8, step: 0.5, value: st.py, decimals: 1, onInput: function (v) { st.py = v; if (P) P.moveTo([st.px, st.py]); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; if (ctl[k]) ctl[k].set(D[k]); }); sx.set(D.px); sy.set(D.py); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['sys', 'Hệ bất phương trình'], ['v', 'Các đỉnh của miền nghiệm'], ['s', 'Diện tích miền (nếu bị chặn)'], ['p1', 'P với (1)'], ['p2', 'P với (2)'], ['kl', 'P có là nghiệm của hệ?']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Miền nghiệm của hệ hai bất phương trình hai ẩn' });
    function cons() {
      var c = [];
      if (!(st.a1 === 0 && st.b1 === 0)) c.push([st.a1, st.b1, st.c1, st.o1 === 'ge' || st.o1 === 'gt']);
      if (!(st.a2 === 0 && st.b2 === 0)) c.push([st.a2, st.b2, st.c2, st.o2 === 'ge' || st.o2 === 'gt']);
      if (st.nn) { c.push([1, 0, 0, true]); c.push([0, 1, 0, true]); }
      return c;
    }
    function refresh() {
      var poly = region(cons()), v1 = st.a1 * st.px + st.b1 * st.py, v2 = st.a2 * st.px + st.b2 * st.py;
      var ok1 = holds(v1, st.c1, st.o1), ok2 = holds(v2, st.c2, st.o2), okn = !st.nn || (st.px >= 0 && st.py >= 0), ok = ok1 && ok2 && okn;
      out('sys', '(1) ' + ineqText(st.a1, st.b1, st.c1, st.o1) + ';  (2) ' + ineqText(st.a2, st.b2, st.c2, st.o2) + (st.nn ? ';  x ≥ 0, y ≥ 0' : ''));
      var vs = poly.filter(function (p) { return Math.abs(p[0]) < BIG - 1e-6 && Math.abs(p[1]) < BIG - 1e-6; });
      out('v', poly.length < 3 ? 'Miền rỗng (không có nghiệm)' : vs.map(pt).join('  ') + (bounded(poly) ? '' : '  (miền không bị chặn)'));
      out('s', poly.length >= 3 && bounded(poly) ? f(area(poly)) + ' (đơn vị diện tích)' : '—');
      out('p1', f(v1) + ' ' + OPS[st.o1] + ' ' + f(st.c1) + ': ' + (ok1 ? 'đúng' : 'sai'));
      out('p2', f(v2) + ' ' + OPS[st.o2] + ' ' + f(st.c2) + ': ' + (ok2 ? 'đúng' : 'sai'));
      out('kl', ok ? 'Có: P thỏa mọi bất phương trình' : 'Không: P vi phạm ít nhất một bất phương trình');
      if (P) P.setAttribute({ fillColor: ok ? '#2e9d57' : '#d64545', strokeColor: ok ? '#2e9d57' : '#d64545' });
      if (B && B.board) B.board.update();
    }
    function half(board, C, a, b, c, op, col) {
      if (a === 0 && b === 0) return;
      var ge = op === 'ge' || op === 'gt', strict = op === 'lt' || op === 'gt';
      var poly = clip([[-BIG, -BIG], [BIG, -BIG], [BIG, BIG], [-BIG, BIG]], a, b, c, ge);
      if (poly.length > 2) board.create('polygon', poly, { vertices: { visible: false, fixed: true }, borders: { visible: false }, fillColor: col, fillOpacity: 0.12, highlight: false, fixed: true, hasInnerPoints: false });
      board.create('line', [-c, a, b], { strokeColor: col, strokeWidth: 2.5, dash: strict ? 3 : 0, highlight: false, fixed: true });
    }
    function draw(board, C) {
      half(board, C, st.a1, st.b1, st.c1, st.o1, C.blue);
      half(board, C, st.a2, st.b2, st.c2, st.o2, C.orange);
      var poly = region(cons());
      if (poly.length > 2) board.create('polygon', poly, { vertices: { visible: false, fixed: true }, borders: { visible: false }, fillColor: C.green, fillOpacity: 0.4, highlight: false, fixed: true, hasInnerPoints: false });
      poly.forEach(function (p) {
        if (Math.abs(p[0]) < BIG - 1e-6 && Math.abs(p[1]) < BIG - 1e-6 && poly.length > 2) {
          board.create('point', [p[0], p[1]], { name: '', size: 3, color: C.purple, fixed: true, highlight: false, label: { visible: false } });
          board.create('text', [p[0] + 0.25, p[1] + 0.35, pt(p)], { color: C.text, fixed: true, fontSize: 11 });
        }
      });
      P = board.create('point', [st.px, st.py], { name: '', size: 6, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5, color: C.red, label: { visible: false } });
      P.on('drag', function () { st.px = Math.round(P.X() * 2) / 2; st.py = Math.round(P.Y() * 2) / 2; sx.set(st.px); sy.set(st.py); refresh(); });
      board.create('text', [function () { return st.px + 0.3; }, function () { return st.py - 0.7; }, function () { return 'P'; }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
