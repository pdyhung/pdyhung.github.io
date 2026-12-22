/* ch08_sandbox.js — Lưới From Scratch 24 × 24 m, Smoove (bán kính, độ phồng), Add Detail, Drape một đường tròn. sk3d, mét. */
(function () {
  'use strict';
  GeoWidget.register('ch08_sandbox', function (ui, el) {
    var f = SK.f, N = 24, RD = 5;
    var st = { g: 2, r: 8, h: 4, x: 0, y: 0, detail: false, drape: false, edges: true };
    var S = GeoWidget.scene3d(ui, { cam: [3.4, 6, 7], aria: 'Lưới địa hình được nặn bằng Smoove và đường tròn chiếu xuống bằng Drape' }), g = null, first = true;
    function bump(x, y) { var d = Math.hypot(x - st.x, y - st.y); return d >= st.r ? 0 : st.h * 0.5 * (1 + Math.cos(Math.PI * d / st.r)); }
    function cell() { return st.detail ? st.g / 2 : st.g; }
    function height(x, y) {
      var c = cell(), i = Math.min(Math.floor((x + N / 2) / c), N / c - 1), j = Math.min(Math.floor((y + N / 2) / c), N / c - 1);
      var x0 = -N / 2 + i * c, y0 = -N / 2 + j * c, u = (x - x0) / c, v = (y - y0) / c;
      var a = bump(x0, y0), b = bump(x0 + c, y0), d = bump(x0 + c, y0 + c), e = bump(x0, y0 + c);
      return u >= v ? a + (b - a) * u + (d - b) * v : a + (d - e) * u + (e - a) * v;
    }
    function calc() {
      var c = cell(), n = N / c, inR = 0, i, j;
      for (i = 0; i <= n; i++) for (j = 0; j <= n; j++) if (Math.hypot(-N / 2 + i * c - st.x, -N / 2 + j * c - st.y) < st.r) inR++;
      var pts = [], len = 0;
      for (i = 0; i <= 96; i++) { var a = i / 96 * 2 * Math.PI, x = RD * Math.cos(a), y = RD * Math.sin(a); pts.push([x, y, height(x, y) + 0.06]); if (i) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); }
      var peak = 0; for (i = 0; i <= n; i++) for (j = 0; j <= n; j++) peak = Math.max(peak, bump(-N / 2 + i * c, -N / 2 + j * c));
      return { n: n, cells: n * n, tri: 2 * n * n, inR: inR, pts: pts, len: len, flat: 2 * Math.PI * RD, peak: peak };
    }
    function draw() {
      var k = calc(), c = cell();
      out('cells', k.n + ' × ' + k.n + ' = ' + k.cells + ' ô (' + k.tri + ' tam giác)');
      out('inr', k.inR + ' đỉnh' + (st.r > N * 0.6 ? ' (nhấc gần cả lưới)' : (k.inR < 9 ? ' (đồi gãy góc)' : '')));
      out('peak', f(k.peak) + ' m');
      out('line', st.drape ? f(k.len) + ' m (bám đất)' : f(k.flat) + ' m (phẳng)');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(11.8 * (ui.stage.clientWidth < 420 ? 1.3 : 1), 0, { reset: first, targetY: 1.5, noGrid: true }); first = false;
      var pos = [], n = k.n, i, j;
      function V(i, j) { var x = -N / 2 + i * c, y = -N / 2 + j * c, p = SK.P(x, y, bump(x, y)); pos.push(p[0], p[1], p[2]); }
      for (i = 0; i < n; i++) for (j = 0; j < n; j++) { V(i, j); V(i + 1, j); V(i + 1, j + 1); V(i, j); V(i + 1, j + 1); V(i, j + 1); }
      var geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      g.add(new THREE.Mesh(geo, S.mat(0xb9cfa6, 1, { flatShading: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
      if (st.edges) for (i = 0; i <= n; i++) {
        var a = [], b = []; for (j = 0; j <= n; j++) { var u = -N / 2 + i * c, v = -N / 2 + j * c; a.push([u, v, bump(u, v)]); b.push([v, u, bump(v, u)]); }
        SK.poly(S, g, a, { color: 0x55604a }); SK.poly(S, g, b, { color: 0x55604a });
      }
      if (st.drape) SK.poly(S, g, k.pts, { color: 0xd92d20 });
      else {
        SK.poly(S, g, k.pts.map(function (p) { return [p[0], p[1], 7]; }), { color: 0xd92d20 });
        [[RD, 0], [-RD, 0], [0, RD], [0, -RD]].forEach(function (p) { SK.poly(S, g, [[p[0], p[1], 7], [p[0], p[1], height(p[0], p[1])]], { color: 0xd92d20, dashed: true }); });
      }
    }
    function sl(label, key, min, max, step, dec, unit) { ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, unit: unit, onInput: function (v) { st[key] = v; draw(); } }); }
    ui.select({ label: 'Grid Spacing (khoảng lưới)', value: String(st.g), options: [['1', '1 m'], ['2', '2 m'], ['4', '4 m'], ['6', '6 m']], onChange: function (v) { st.g = +v; draw(); } });
    sl('Bán kính Smoove', 'r', 2, 24, 0.5, 1, ' m');
    sl('Độ phồng', 'h', -3, 6, 0.5, 1, ' m');
    sl('Tâm nặn theo trục đỏ', 'x', -8, 8, 1, 0, ' m');
    sl('Tâm nặn theo trục xanh lá', 'y', -8, 8, 1, 0, ' m');
    ui.checkbox('Add Detail (chia đôi ô lưới)', st.detail, function (v) { st.detail = v; draw(); });
    ui.checkbox('Đã Drape đường tròn xuống đất', st.drape, function (v) { st.drape = v; draw(); });
    ui.checkbox('Hiện lưới (Hidden Geometry)', st.edges, function (v) { st.edges = v; draw(); });
    var out = ui.readout([['cells', 'Lưới'], ['inr', 'Đỉnh chịu tác động'], ['peak', 'Đỉnh cao nhất'], ['line', 'Đường tròn bán kính 5 m']]);
    draw();
    el.__debug = function () { var k = calc(); delete k.pts; return Object.assign({}, st, k); };
  });
})();
