/* ch08_bo_goc.js — Ba kiểu Round Corner trên một khối 1000 × 700 × 400 mm: bo tròn cạnh và góc, bo cạnh giữ góc nhọn, vát cạnh. */
(function () {
  'use strict';
  var A = [1000, 700, 400];
  GeoWidget.register('ch08_bo_goc', function (ui, el) {
    var f = SK.f;
    var st = { r: 100, seg: 6, mode: 'round', edges: true };
    var S = GeoWidget.scene3d(ui, { cam: [3.6, 3.2, 4.6], aria: 'Khối hộp được bo tròn hoặc vát cạnh' }), g = null, first = true;
    function seg() { return st.mode === 'chamfer' ? 1 : st.seg; }
    function calc() {
      var s = seg(), r = st.r, faces = st.mode === 'round' ? 6 + 12 * s + 8 * s * s : (st.mode === 'sharp' ? 6 + 12 * s : 26);
      return { faces: faces, flat: [A[0] - 2 * r, A[1] - 2 * r], prof: st.mode === 'chamfer' ? r * Math.SQRT2 : r * Math.PI / 2 };
    }
    /* Điểm lưới trên mặt hộp → điểm trên mặt đã bo: q = kẹp vào hộp lõi, đẩy ra theo "chuẩn" n */
    function map(p, h, r) {
      var q = p.map(function (v, i) { return Math.max(-h[i] + r, Math.min(h[i] - r, v)); });
      var d = p.map(function (v, i) { return v - q[i]; });
      var n;
      if (st.mode === 'round') n = Math.hypot(d[0], d[1], d[2]);
      else n = Math.max(Math.hypot(d[0], d[1]), Math.hypot(d[1], d[2]), Math.hypot(d[0], d[2]));
      return n < 1e-9 ? p : q.map(function (v, i) { return v + r * d[i] / n; });
    }
    function axis(h, r) {
      var s = seg(), a = [], k;
      for (k = s; k >= 1; k--) a.push(-h + r - r * Math.tan(k / s * Math.PI / 4));
      a.push(-h + r);
      a.push(h - r);
      for (k = 1; k <= s; k++) a.push(h - r + r * Math.tan(k / s * Math.PI / 4));
      return a;
    }
    function chamfer(h, r, pos) {
      function P(s, main) { var p = [0, 1, 2].map(function (i) { return s[i] * (i === main ? h[i] : h[i] - r); }); return SK.P(p[0], p[1], p[2]); }
      function tri(a, b, c) { [a, b, c].forEach(function (p) { pos.push(p[0], p[1], p[2]); }); }
      function quad(a, b, c, d) { tri(a, b, c); tri(a, c, d); }
      [0, 1, 2].forEach(function (ax) {
        var u = (ax + 1) % 3, v = (ax + 2) % 3;
        [-1, 1].forEach(function (s) {
          var q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (t) { var c = []; c[ax] = s; c[u] = t[0]; c[v] = t[1]; return P(c, ax); });
          quad(q[0], q[1], q[2], q[3]);
        });
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (t) {
          var a = [], b = []; a[u] = b[u] = t[0]; a[v] = b[v] = t[1]; a[ax] = -1; b[ax] = 1;
          quad(P(a, u), P(b, u), P(b, v), P(a, v));
        });
      });
      [-1, 1].forEach(function (x) { [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) { var s = [x, y, z]; tri(P(s, 0), P(s, 1), P(s, 2)); }); }); });
    }
    function draw() {
      var c = calc(), r = st.r;
      out('flat', f(c.flat[0], 0) + ' × ' + f(c.flat[1], 0) + ' mm');
      out('prof', f(c.prof, 1) + ' mm');
      out('faces', String(c.faces) );
      out('snap', st.mode === 'round' ? 'mất đỉnh nhọn' : (st.mode === 'sharp' ? 'nét gãy ở góc' : 'đỉnh bị cắt'));
      out('warn', r > 40 ? 'quá lớn cho tủ thật' : 'bo nhẹ nội thất');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(1.1, -0.6, { reset: first }); first = false;
      var h = [A[0] / 1000, A[1] / 1000, A[2] / 1000].map(function (v) { return v; }), hh = [h[0], h[1], h[2]], rr = r * 2 / 1000;
      var pos = [], lines = [];
      if (st.mode === 'chamfer') chamfer(hh, rr, pos);
      else for (var ax = 0; ax < 3; ax++) [-1, 1].forEach(function (sg) {
        var u = (ax + 1) % 3, v = (ax + 2) % 3, U = axis(hh[u], rr), V = axis(hh[v], rr), grid = [], i, j;
        for (i = 0; i < U.length; i++) { grid.push([]); for (j = 0; j < V.length; j++) { var p = [0, 0, 0]; p[ax] = sg * hh[ax]; p[u] = U[i]; p[v] = V[j]; var m = map(p, hh, rr); grid[i].push(SK.P(m[0], m[1], m[2])); } }
        function tri(a, b, c) { [a, b, c].forEach(function (p) { pos.push(p[0], p[1], p[2]); }); }
        for (i = 0; i + 1 < U.length; i++) for (j = 0; j + 1 < V.length; j++) {
          var a = grid[i][j], b = grid[i + 1][j], cc = grid[i + 1][j + 1], d = grid[i][j + 1];
          if (sg > 0) { tri(a, b, cc); tri(a, cc, d); } else { tri(a, cc, b); tri(a, d, cc); }
        }
        if (st.edges) {
          for (i = 0; i < U.length; i++) lines.push(grid[i]);
          for (j = 0; j < V.length; j++) lines.push(grid.map(function (row) { return row[j]; }));
        }
      });
      var geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      var mesh = new THREE.Mesh(geo, S.mat(0xf3ead9, 1, { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })); g.add(mesh);
      lines.forEach(function (l) {
        var lg = new THREE.BufferGeometry().setFromPoints(l.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
        g.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x8a7d66 })));
      });
      if (!st.edges || st.mode === 'chamfer') g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 10), new THREE.LineBasicMaterial({ color: SK.COL.edge })));
      var E = []; [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { E.push([[-hh[0], a * hh[1], b * hh[2]], [hh[0], a * hh[1], b * hh[2]]], [[a * hh[0], -hh[1], b * hh[2]], [a * hh[0], hh[1], b * hh[2]]], [[a * hh[0], b * hh[1], -hh[2]], [a * hh[0], b * hh[1], hh[2]]]); }); });
      E.forEach(function (e) { SK.poly(S, g, e, { color: 0xd92d20, dashed: true }); });
    }
    ui.select({ label: 'Nút Round Corner', value: st.mode, options: [['round', '1. Bo tròn cạnh và góc'], ['sharp', '2. Bo cạnh, giữ góc nhọn'], ['chamfer', '3. Vát cạnh']], onChange: function (v) { st.mode = v; draw(); } });
    ui.slider({ label: 'Offset (khoảng lùi từ cạnh)', min: 1, max: 180, step: 1, value: st.r, unit: ' mm', onInput: function (v) { st.r = v; draw(); } });
    ui.slider({ label: 'Số đoạn của cung bo', min: 1, max: 8, step: 1, value: st.seg, onInput: function (v) { st.seg = v; draw(); } });
    ui.checkbox('Hiện lưới (Hidden Geometry)', st.edges, function (v) { st.edges = v; draw(); });
    var out = ui.readout([['flat', 'Mặt phẳng còn'], ['prof', 'Dải bo'], ['faces', 'Số mặt'], ['snap', 'Góc'], ['warn', 'Nhận xét']]);
    draw();
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
