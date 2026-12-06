/* ch03_vat_lieu.js — Bài 3: gán vật liệu (cấp độ bền B) cho từng Category; thể tích, trọng lượng, đặc trưng theo TCVN 5574:2018. */
(function () {
  'use strict';
  var F = function (x, d) { return RVT.f(x, d); };
  var MAT = { B15: { rb: 8.5, rbt: 0.75, eb: 24000, c: 0x6fb3a0 }, B20: { rb: 11.5, rbt: 0.9, eb: 27500, c: 0x7aa2d6 }, B25: { rb: 14.5, rbt: 1.05, eb: 30000, c: 0xe0a458 }, B30: { rb: 17, rbt: 1.15, eb: 32500, c: 0xc47fd0 } };
  var GAMMA = 25; /* kN/m³, bê tông cốt thép */
  GeoWidget.register('ch03_vat_lieu', function (ui, el) {
    var st = { m: { col: 'B20', beam: 'B20', slab: 'B20', found: 'B20' }, beamH: 400, slabT: 120, look: 'B20' };
    var els = null, S = GeoWidget.scene3d(ui, { cam: [8, 6, 10], aria: 'Khung nhà tô màu theo vật liệu được gán' }), world = null;
    var opts = Object.keys(MAT).map(function (k) { return [k, 'Bê tông ' + k]; });
    var g1 = ui.group('Gán vật liệu (Structural Material / Material trong Edit Type)');
    [['col', 'Cột'], ['beam', 'Dầm'], ['slab', 'Sàn (Edit Type ▸ Structure)'], ['found', 'Móng']].forEach(function (p) {
      RVT.selectIn(ui, { label: p[1], value: 'B20', options: opts, onChange: function (v) { st.m[p[0]] = v; build(false); } }, g1);
    });
    var g2 = ui.group('Kích thước');
    ui.number({ label: 'Chiều cao dầm h (mm)', value: st.beamH, min: 250, max: 800, step: 10, onChange: function (v) { st.beamH = v; build(false); } }, g2);
    ui.number({ label: 'Chiều dày sàn t (mm)', value: st.slabT, min: 80, max: 250, step: 10, onChange: function (v) { st.slabT = v; build(false); } }, g2);
    var g3 = ui.group('Tra đặc trưng vật liệu (Physical)');
    RVT.selectIn(ui, { label: 'Vật liệu cần xem', value: st.look, options: opts, onChange: function (v) { st.look = v; build(false); } }, g3);
    var out = ui.readout([['vc', 'V cột'], ['vb', 'V dầm'], ['vs', 'V sàn'], ['vf', 'V móng'], ['tot', 'Tổng thể tích'], ['w', 'Trọng lượng bản thân (25 kN/m³)'], ['mat', 'Theo từng vật liệu'], ['pr', 'Đặc trưng vật liệu xem']]);
    function build(reset) {
      els = CH3.elements({ beamH: st.beamH, slabT: st.slabT });
      var V = { col: 0, beam: 0, slab: 0, found: 0 }, byM = {}, tot = 0;
      els.forEach(function (e) { V[e.cat] += e.vol; byM[st.m[e.cat]] = (byM[st.m[e.cat]] || 0) + e.vol; tot += e.vol; });
      out('vc', F(V.col, 3) + ' m³ (' + st.m.col + ')'); out('vb', F(V.beam, 3) + ' m³ (' + st.m.beam + ')');
      out('vs', F(V.slab, 3) + ' m³ (' + st.m.slab + ')'); out('vf', F(V.found, 3) + ' m³ (' + st.m.found + ')');
      out('tot', F(tot, 3) + ' m³'); out('w', F(tot * GAMMA, 1) + ' kN');
      out('mat', Object.keys(byM).sort().map(function (k) { return k + ': ' + F(byM[k], 3) + ' m³ = ' + F(byM[k] * GAMMA, 1) + ' kN'; }).join(' · '));
      var p = MAT[st.look]; out('pr', st.look + ': Rb = ' + F(p.rb, 1) + ' MPa, Rbt = ' + F(p.rbt, 2) + ' MPa, Eb = ' + p.eb + ' MPa');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      CH3.view(S, reset); var g = CH3.group(S, world);
      CH3.draw(S, g, els, function (e) { return { color: MAT[st.m[e.cat]].c, opacity: e.cat === 'slab' ? 0.5 : 1 }; });
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
