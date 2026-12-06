/* ch02_dam.js — Bài 4: một dầm giữa hai cột, Z Offset Value, Start/End Level Offset. */
(function () {
  'use strict';
  GeoWidget.register('ch02_dam', function (ui, el) {
    var st = { b: 220, h: 400, L: 4.2, zo: -50, so: 0, eo: 0, t: 120 };
    var f = function (x, d) { return RVT.f(x, d); };
    var gr = ui.group('Dầm (nhập số)');
    [['b (mm)', 'b', 150, 500, 10], ['h (mm)', 'h', 200, 1000, 10], ['Nhịp giữa tim cột L (m)', 'L', 2, 9, 0.1], ['Z Offset Value (mm)', 'zo', -500, 300, 10],
     ['Start Level Offset (mm)', 'so', -500, 500, 10], ['End Level Offset (mm)', 'eo', -500, 500, 10], ['Sàn dày t (mm)', 't', 80, 250, 10]].forEach(function (a) {
      ui.number({ label: a[0], value: st[a[1]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[1]] = v; build(false); } }, gr);
    });
    var out = ui.readout([['top', 'Đỉnh dầm: đầu / cuối (so với Reference Level)'], ['bot', 'Đáy dầm: đầu / cuối'], ['lc', 'Nhịp thông thủy'], ['sl', 'Độ dốc dầm'], ['dep', 'Dầm nhô dưới đáy sàn (đầu)'], ['v', 'Thể tích dầm']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.4, 1.2, 4.8], aria: 'Dầm giữa hai cột với độ lệch cao độ' }), world = null;
    function fm(mm) { return (mm > 0 ? '+' : mm < 0 ? '−' : '±') + Math.abs(Math.round(mm)); }
    function skew(S, g, x0, x1, w, zt0, zt1, h) {
      var T = THREE, p = [[x0, -w, zt0 - h], [x1, -w, zt1 - h], [x1, w, zt1 - h], [x0, w, zt0 - h], [x0, -w, zt0], [x1, -w, zt1], [x1, w, zt1], [x0, w, zt0]], pos = [];
      p.forEach(function (q) { var r = RVT.P(q[0], q[1], q[2]); pos.push(r[0], r[1], r[2]); });
      var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geo.setIndex([0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 1, 5, 0, 5, 4, 3, 7, 6, 3, 6, 2, 0, 4, 7, 0, 7, 3, 1, 2, 6, 1, 6, 5]);
      geo.computeVertexNormals();
      var m = new T.Mesh(geo, S.mat(RVT.COL.beam, 1));
      m.add(new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: 0x2b3a55, transparent: true, opacity: 0.6 })));
      g.add(m);
    }
    function build(reset) {
      var c = 0.22, Lc = st.L - c, t0 = st.zo + st.so, t1 = st.zo + st.eo, dz = (t1 - t0) / 1000;
      out('top', fm(t0) + ' / ' + fm(t1) + ' mm');
      out('bot', fm(t0 - st.h) + ' / ' + fm(t1 - st.h) + ' mm');
      out('lc', f(Lc, 2) + ' m (= L − 0,22)');
      out('sl', f(dz / Lc * 100, 2) + ' %  (chênh ' + Math.round(t1 - t0) + ' mm trên ' + f(Lc, 2) + ' m)');
      out('dep', Math.round(st.h - t0 - st.t) + ' mm (= h − đỉnh − t)');
      out('v', f(st.b / 1000 * st.h / 1000 * Math.sqrt(Lc * Lc + dz * dz), 3) + ' m³ (theo chiều dài dầm nghiêng)');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var L = st.L, x0 = -L / 2, x1 = L / 2, w = st.b / 2000, tt = st.t / 1000;
      S.setView(Math.max(2.4, L * 0.55 + 0.8), -0.9, { reset: reset, targetY: -0.2, noGrid: true });
      [x0, x1].forEach(function (x) { RVT.box(S, world, [x - c / 2, -c / 2, -1.2], [x + c / 2, c / 2, 0.3], RVT.COL.column, 1); });
      skew(S, world, x0 + c / 2, x1 - c / 2, w, t0 / 1000, t1 / 1000, st.h / 1000);
      RVT.box(S, world, [x0 + c / 2, -1.2, -tt], [x1 - c / 2, -w, 0], RVT.COL.slab, 0.4);
      RVT.box(S, world, [x0 + c / 2, w, -tt], [x1 - c / 2, 1.2, 0], RVT.COL.slab, 0.4);
      RVT.level(S, world, 0, null, [x0 - 0.5, -1.2, x1 + 0.2, 1.2]);
      world.add(S.label('Reference Level ±0', RVT.P(x1 + 0.9, -1.2, 0), 0.12));
      world.add(S.label(st.b + '×' + st.h, RVT.P(0, -w - 0.1, t0 / 1000 - st.h / 1000 - 0.25), 0.2));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
