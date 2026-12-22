/* ch07_solid.js — Solid Tools trên hai khối hộp chồng góc: thể tích A, B, phần giao và kết quả. */
(function () {
  'use strict';
  GeoWidget.register('ch07_solid', function (ui, el) {
    var st = { op: 'split', a: 2000, ha: 1200, b: 1400, hb: 1000, dx: 1200, dz: 600, d: 1000, hole: false };
    var S = GeoWidget.scene3d(ui, { cam: [2.4, 2.4, 7], aria: 'Hai khối hộp A và B chồng nhau' }), g = null;
    function draw() {
      var a = st.a / 1000, ha = st.ha / 1000, b = st.b / 1000, hb = st.hb / 1000, dx = Math.min(st.dx / 1000, a - 0.1), dz = Math.min(st.dz / 1000, ha - 0.1), D = st.d / 1000;
      var bx = Math.max(dx + b, a + 0.1), bz = Math.max(dz + hb, ha + 0.1);
      var A = [[0, 0], [a, 0], [a, ha], [0, ha]], B = [[dx, dz], [bx, dz], [bx, bz], [dx, bz]], I = [[dx, dz], [a, dz], [a, ha], [dx, ha]];
      var AmB = [[0, 0], [a, 0], [a, dz], [dx, dz], [dx, ha], [0, ha]], BmA = [[a, dz], [bx, dz], [bx, bz], [dx, bz], [dx, ha], [a, ha]];
      var U = [[0, 0], [a, 0], [a, dz], [bx, dz], [bx, bz], [dx, bz], [dx, ha], [0, ha]];
      var vA = SK.area(A) * D, vB = SK.area(B) * D, vI = SK.area(I) * D, V = function (x) { return SK.f(x, 3) + ' m³'; };
      out('a', V(vA)); out('b', V(vB)); out('i', V(vI));
      var R = { none: ['chưa làm gì: 2 khối ' + V(vA) + ' và ' + V(vB), 2], shell: ['1 khối ' + V(vA + vB - vI), 1], union: ['1 khối ' + V(vA + vB - vI), 1], inter: ['1 khối ' + V(vI), 1],
        sub: ['1 khối A − B = ' + V(vA - vI) + ' (B bị xóa)', 1], trim: ['A còn ' + V(vA - vI) + ', B giữ nguyên ' + V(vB), 2], split: ['3 khối: ' + V(vA - vI) + '; ' + V(vI) + '; ' + V(vB - vI), 3] }[st.op];
      out('r', st.hole && st.op !== 'none' ? 'SketchUp từ chối: A không phải solid' : R[0]);
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var x0 = -(bx) / 2;
      function put(pts, color, ox, oz, op) {
        SK.push(S, g, pts.map(function (p) { return [p[0] + x0 + (ox || 0), p[1] + (oz || 0)]; }), D, { wall: true, y: -D / 2, color: color, opacity: op == null ? 1 : op });
      }
      var blue = 0x9fc0e8, orange = 0xf5b971, green = 0xa8d5a2;
      if (st.hole) {
        var P = function (x, y, z) { return [x + x0, y, z]; }, y0 = -D / 2, y1 = D / 2;
        [[[0, y0, 0], [a, y0, 0], [a, y1, 0], [0, y1, 0]], [[0, y1, 0], [a, y1, 0], [a, y1, ha], [0, y1, ha]], [[0, y0, 0], [0, y1, 0], [0, y1, ha], [0, y0, ha]], [[a, y0, 0], [a, y1, 0], [a, y1, ha], [a, y0, ha]], [[0, y0, ha], [a, y0, ha], [a, y1, ha], [0, y1, ha]]]
          .forEach(function (f) { SK.face(S, g, f.map(function (p) { return P(p[0], p[1], p[2]); }), { color: blue }); });
        put(B, orange, 0, 0, 0.55); return;
      }
      if (st.op === 'none') { put(A, blue, 0, 0, 0.65); put(B, orange, 0, 0, 0.65); }
      else if (st.op === 'shell' || st.op === 'union') put(U, green);
      else if (st.op === 'inter') put(I, green);
      else if (st.op === 'sub') put(AmB, blue);
      else if (st.op === 'trim') { put(AmB, blue, -0.3, 0); put(B, orange, 0.3, 0); }
      else { put(AmB, blue, -0.35, 0); put(I, green, 0, 0); put(BmA, orange, 0.35, 0.25); }
    }
    if (S) S.setView(2.4, -0.4, { reset: true, targetY: 0.8 });
    ui.select({ label: 'Lệnh (A: khối xanh, B: khối cam)', value: st.op, options: [['none', 'Chưa dùng lệnh'], ['shell', 'Outer Shell'], ['union', 'Union'], ['inter', 'Intersect'], ['sub', 'Subtract: chọn B trước, rồi A'], ['trim', 'Trim: chọn B trước, rồi A'], ['split', 'Split']], onChange: function (v) { st.op = v; draw(); } });
    var G = ui.group('Kích thước (mm)');
    [['a', 'Dài A', 1000, 3000], ['ha', 'Cao A', 600, 1800], ['dx', 'B cách mép trái A', 300, 2500], ['dz', 'B cách đáy A', 100, 1500], ['d', 'Bề dày chung', 300, 2000]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: 100, onChange: function (v) { st[q[0]] = v; draw(); } }, G);
    });
    ui.checkbox('Lỗi: A bị thiếu một mặt (không còn solid)', st.hole, function (v) { st.hole = v; draw(); });
    var out = ui.readout([['a', 'Thể tích A'], ['b', 'Thể tích B'], ['i', 'Phần giao'], ['r', 'Kết quả']]);
    draw(); el.__debug = function () { return st; };
  });
})();
