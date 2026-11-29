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

  GeoWidget.register('ch06_nghiem_diem', function (ui, el) {
    var D = { a: 2, b: 3, c: 12, op: 'le', px: 2, py: 2 };
    var st = { a: D.a, b: D.b, c: D.c, op: D.op, px: D.px, py: D.py };
    var P = null;
    var ga = ui.slider({ label: 'a (hệ số của x)', min: -5, max: 5, step: 1, value: st.a, decimals: 0, onInput: function (v) { st.a = v; B.build(draw); } });
    var gb = ui.slider({ label: 'b (hệ số của y)', min: -5, max: 5, step: 1, value: st.b, decimals: 0, onInput: function (v) { st.b = v; B.build(draw); } });
    var gc = ui.slider({ label: 'c (vế phải)', min: -20, max: 20, step: 1, value: st.c, decimals: 0, onInput: function (v) { st.c = v; B.build(draw); } });
    ui.select({ label: 'Dấu bất đẳng thức', value: st.op, options: [['le', '≤'], ['lt', '<'], ['ge', '≥'], ['gt', '>']], onChange: function (v) { st.op = v; B.build(draw); } });
    var sx = ui.slider({ label: 'Điểm thử P: hoành độ x', min: -8, max: 8, step: 0.5, value: st.px, decimals: 1, onInput: function (v) { st.px = v; if (P) P.moveTo([st.px, st.py]); refresh(); } });
    var sy = ui.slider({ label: 'Điểm thử P: tung độ y', min: -8, max: 8, step: 0.5, value: st.py, decimals: 1, onInput: function (v) { st.py = v; if (P) P.moveTo([st.px, st.py]); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = D.a; st.b = D.b; st.c = D.c; st.op = D.op; st.px = D.px; st.py = D.py; ga.set(D.a); gb.set(D.b); gc.set(D.c); sx.set(D.px); sy.set(D.py); B.build(draw); }, 'btn secondary');
    var out = ui.readout([['bpt', 'Bất phương trình'], ['val', 'Giá trị ax + by tại P'], ['so', 'So với c'], ['kl', 'Kết luận về P'], ['d', 'Điểm thử O(0; 0)']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 8, 8, -8], axis: true, grid: true, aria: 'Nửa mặt phẳng nghiệm của bất phương trình hai ẩn' });
    function refresh() {
      var deg = st.a === 0 && st.b === 0;
      if (deg) { out('bpt', 'a và b không đồng thời bằng 0'); out('val', '—'); out('so', '—'); out('kl', '—'); out('d', '—'); return; }
      var v = st.a * st.px + st.b * st.py, ok = holds(v, st.c, st.op), strict = st.op === 'lt' || st.op === 'gt';
      out('bpt', ineqText(st.a, st.b, st.c, st.op));
      out('val', f(st.a) + '·' + f(st.px) + ' + ' + f(st.b) + '·' + f(st.py) + ' = ' + f(v));
      out('so', f(v) + ' ' + (v > st.c ? '>' : v < st.c ? '<' : '=') + ' ' + f(st.c));
      out('kl', ok ? 'P là nghiệm (thuộc miền nghiệm)' : (Math.abs(v - st.c) < 1e-9 && strict ? 'P nằm trên đường biên, không là nghiệm (dấu chặt)' : 'P không là nghiệm'));
      out('d', holds(0, st.c, st.op) ? 'O là nghiệm: tô phía chứa O' : 'O không là nghiệm: tô phía không chứa O');
      if (P) P.setAttribute({ fillColor: ok ? '#2e9d57' : '#d64545', strokeColor: ok ? '#2e9d57' : '#d64545' });
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var deg = st.a === 0 && st.b === 0;
      if (!deg) {
        var ge = st.op === 'ge' || st.op === 'gt', strict = st.op === 'lt' || st.op === 'gt';
        var poly = clip([[-BIG, -BIG], [BIG, -BIG], [BIG, BIG], [-BIG, BIG]], st.a, st.b, st.c, ge);
        if (poly.length > 2) board.create('polygon', poly, { vertices: { visible: false, fixed: true }, borders: { visible: false }, fillColor: C.blue, fillOpacity: 0.22, highlight: false, fixed: true, hasInnerPoints: false });
        board.create('line', [-st.c, st.a, st.b], { strokeColor: C.blue, strokeWidth: 3, dash: strict ? 3 : 0, highlight: false, fixed: true });
      }
      P = board.create('point', [st.px, st.py], { name: '', size: 6, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5, color: C.green, label: { visible: false } });
      P.on('drag', function () { st.px = Math.round(P.X() * 2) / 2; st.py = Math.round(P.Y() * 2) / 2; sx.set(st.px); sy.set(st.py); refresh(); });
      board.create('text', [function () { return st.px + 0.3; }, function () { return st.py + 0.4; }, function () { return 'P(' + f(st.px) + '; ' + f(st.py) + ')'; }], { color: C.text, fixed: true });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
