/* ch06_chong_tang.js — Chồng bệ, tầng 1, sàn (trần), tầng 2 theo cốt; thử đặt sai cốt và giữ mặt trùng. */
(function () {
  'use strict';
  GeoWidget.register('ch06_chong_tang', function (ui, el) {
    var st = { c0: 0, c1: 1800, c2: 5150, slab: 150, wall: 3200, gap: 0, del: true };
    var S = GeoWidget.scene3d(ui, { cam: [7, 4.2, 9], aria: 'Chồng bệ nhà và hai tầng' }), g = null;
    var OUT = [[-4, -3], [1.5, -3], [1.5, -2], [4, -2], [4, 3], [-4, 3]];
    function draw() {
      var z1 = st.c1 / 1000, z2 = st.c2 / 1000, z0 = st.c0 / 1000, sl = st.slab / 1000, e = st.gap / 1000, wall = st.wall / 1000;
      var diff = st.c1 + st.wall + st.slab - st.c2;
      if (S) {
        if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
        var dz = -2.6;
        function walls(z, h) { [[-4, -3, 1.5, -2.78], [1.5, -2, 4, -1.78], [3.78, -2, 4, 3], [-4, 2.78, 4, 3], [-4, -3, -3.78, 3], [1.28, -3, 1.5, -1.78]].forEach(function (r) { SK.box(S, g, [r[0], r[1], z + dz], [r[2], r[3], z + h + dz], { color: SK.COL.wall }); }); }
        SK.push(S, g, OUT, z1 - z0, { z: z0 + dz, color: 0xc9b79c });
        if (!st.del) SK.face(S, g, OUT.map(function (p) { return [p[0], p[1], z1 + dz + 0.012]; }), { color: 0xff8787 });
        walls(z1 + e, wall);
        SK.push(S, g, OUT, sl, { z: z1 + wall + 2 * e + dz, color: 0x8ecae6 });
        walls(z2 + 3 * e, 2.4);
        g.add(S.label('bệ', SK.P(4.9, -2, (z0 + z1) / 2 + dz), 0.45));
        g.add(S.label('tầng 1', SK.P(4.9, -2, z1 + wall / 2 + e + dz), 0.45));
        g.add(S.label('tầng 2', SK.P(4.9, -2, z2 + 1.2 + 3 * e + dz), 0.45));
      }
      out('be', (st.c1 - st.c0) + ' mm');
      out('t1', (st.c2 - st.c1) + ' mm');
      out('diff', diff === 0 ? 'khít' : diff > 0 ? 'chồng lấn ' + diff + ' mm' : 'hở ' + (-diff) + ' mm');
      out('face', st.del ? 'đã xóa mặt trên của bệ' : 'còn mặt trùng tại cốt +' + SK.f(st.c1 / 1000, 3));
    }
    var gp = ui.group('Cốt và chiều dày (mm)');
    [['c0', 'Cốt chân bệ', -1300, 600], ['c1', 'Cốt sàn tầng 1', 600, 2400], ['c2', 'Cốt sàn tầng 2', 3600, 6000], ['wall', 'Cao tường tầng 1', 2400, 4000], ['slab', 'Dày sàn (ví dụ)', 80, 400]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: 50, onChange: function (v) { st[p[0]] = v; draw(); } }, gp);
    });
    ui.slider({ label: 'Tách rời để quan sát', min: 0, max: 800, step: 100, value: st.gap, scale: 1, decimals: 0, unit: ' mm', onInput: function (v) { st.gap = v; draw(); } });
    ui.checkbox('Đã xóa mặt trên của bệ', st.del, function (v) { st.del = v; draw(); });
    var out = ui.readout([['be', 'Cao bệ'], ['t1', 'Cao tầng 1 (sàn đến sàn)'], ['diff', 'Tường + sàn so với cốt tầng 2'], ['face', 'Mặt trùng']]);
    if (S) S.setView(5.8, -2.6, { reset: true, targetY: 1.1 });
    draw();
    el.__debug = function () { return st; };
  });
})();
