/* ch03_loc.js — Bài 1: quét chọn, Filter theo Category, Select All Instances (Visible in View / In Entire Project). */
(function () {
  'use strict';
  var F = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch03_loc', function (ui, el) {
    var st = { floors: +(el.getAttribute('data-floors') || 2), mode: el.getAttribute('data-mode') || 'filter', keep: { col: true, beam: true, slab: true, found: true }, type: 'C1', scope: 'view' };
    var els = CH3.elements({}), S = GeoWidget.scene3d(ui, { cam: [8, 6, 10], aria: 'Khung nhà 2 tầng, các đối tượng được chọn tô màu cam' }), world = null;
    var g1 = ui.group('Phạm vi khung nhìn (Section Box)');
    var nF = ui.number({ label: 'Số tầng giữ lại trong khung nhìn (1–2)', value: st.floors, min: 1, max: 2, step: 1, onChange: function (v) { st.floors = Math.max(1, Math.min(2, Math.round(v))); nF.value = st.floors; build(false); } }, g1);
    var g2 = ui.group('Cách chọn');
    RVT.selectIn(ui, { label: 'Cách chọn', value: st.mode, options: [['filter', 'Quét chọn tất cả, rồi lọc bằng Filter'], ['inst', 'Select All Instances (theo Type)']], onChange: function (v) { st.mode = v; build(false); } }, g2);
    var g3 = ui.group('Filter: giữ lại các Category được đánh dấu');
    ['col', 'beam', 'slab', 'found'].forEach(function (k) { ui.checkbox(CH3.NAME[k], true, function (v) { st.keep[k] = v; build(false); }, g3); });
    var g4 = ui.group('Select All Instances');
    RVT.selectIn(ui, { label: 'Type của đối tượng đã chọn', value: st.type, options: [['C1', 'C1 220×220'], ['C2', 'C2 220×300'], ['D1', 'D1 220×400'], ['S120', 'Sàn 120'], ['M1', 'M1 móng đơn']], onChange: function (v) { st.type = v; build(false); } }, g4);
    RVT.selectIn(ui, { label: 'Phạm vi', value: st.scope, options: [['view', 'Visible in View'], ['proj', 'In Entire Project']], onChange: function (v) { st.scope = v; build(false); } }, g4);
    var out = ui.readout([['sel', 'Số đối tượng được chọn'], ['cat', 'Theo Category'], ['vol', 'Thể tích bê tông được chọn'], ['view', 'Đối tượng trong khung nhìn']]);
    function inView(e) { return e.floor <= st.floors; }
    function picked(e) {
      if (st.mode === 'filter') return inView(e) && st.keep[e.cat];
      return e.type === st.type && (st.scope === 'proj' || inView(e));
    }
    function build(reset) {
      var n = 0, V = 0, c = { col: 0, beam: 0, slab: 0, found: 0 }, nv = 0;
      els.forEach(function (e) { if (inView(e)) nv++; if (picked(e)) { n++; V += e.vol; c[e.cat]++; } });
      out('sel', n + ' đối tượng'); out('vol', F(V, 3) + ' m³');
      out('cat', ['col', 'beam', 'slab', 'found'].map(function (k) { return CH3.SHORT[k] + ' ' + c[k]; }).join(' · '));
      out('view', nv + ' / ' + els.length + ' (' + (st.floors === 2 ? 'cả 2 tầng' : 'chỉ tầng 1') + ')');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      CH3.view(S, reset); var g = CH3.group(S, world);
      CH3.draw(S, g, els, function (e) {
        if (!inView(e)) return null;
        var base = { col: RVT.COL.column, beam: RVT.COL.beam, slab: RVT.COL.slab, found: RVT.COL.found }[e.cat];
        return picked(e) ? { color: RVT.COL.pick, opacity: e.cat === 'slab' ? 0.7 : 1 } : { color: base, opacity: e.cat === 'slab' ? 0.3 : 0.85 };
      });
    }
    build(true);
    el.__debug = function () { return { st: st, picked: els.filter(picked).length }; };
  });
})();
