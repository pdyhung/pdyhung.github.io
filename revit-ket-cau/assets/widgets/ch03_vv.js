/* ch03_vv.js — Bài 4: bật/tắt Category kiểu VV/VG trên mô hình 3D; ẩn vĩnh viễn (VV, VH) khác ẩn tạm (HH). */
(function () {
  'use strict';
  var F = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch03_vv', function (ui, el) {
    var st = { vis: { col: true, beam: true, slab: true, found: true }, mode: el.getAttribute('data-mode') || 'vv', tr: +(el.getAttribute('data-tr') || 0) };
    var els = CH3.elements({}), S = GeoWidget.scene3d(ui, { cam: [8, 6, 10], aria: 'Khung nhà 2 tầng, bật tắt từng Category' }), world = null;
    var g1 = ui.group('Model Categories (Visibility/Graphics)');
    ['col', 'beam', 'slab', 'found'].forEach(function (k) { ui.checkbox(CH3.NAME[k], true, function (v) { st.vis[k] = v; build(false); }, g1); });
    var g2 = ui.group('Cách ẩn và hiệu ứng');
    RVT.selectIn(ui, { label: 'Cách ẩn', value: st.mode, options: [['vv', 'Ẩn vĩnh viễn: bỏ dấu ở VV/VG (hoặc VH)'], ['temp', 'Ẩn tạm thời: Temporary Hide/Isolate (HH, HI, kính râm)']], onChange: function (v) { st.mode = v; build(false); } }, g2);
    var nT = ui.number({ label: 'Transparency của Floors (%)', value: st.tr, min: 0, max: 90, step: 5, onChange: function (v) { st.tr = Math.max(0, Math.min(90, v)); build(false); } }, g2);
    var out = ui.readout([['n', 'Số đối tượng đang hiện'], ['v', 'Thể tích bê tông đang hiện'], ['h', 'Category bị ẩn'], ['p', 'Khi in ra bản vẽ'], ['t', 'Độ đục của sàn']]);
    function build(reset) {
      var n = 0, V = 0, hid = [];
      els.forEach(function (e) { if (st.vis[e.cat]) { n++; V += e.vol; } });
      Object.keys(st.vis).forEach(function (k) { if (!st.vis[k]) hid.push(CH3.SHORT[k]); });
      out('n', n + ' / ' + els.length); out('v', F(V, 3) + ' m³'); out('h', hid.length ? hid.join(', ') : 'không có');
      out('p', !hid.length ? 'đủ mọi đối tượng' : (st.mode === 'vv' ? 'KHÔNG in: ' + hid.join(', ') : 'VẪN in đủ (ẩn tạm chỉ ảnh hưởng màn hình)'));
      out('t', (100 - st.tr) + '%');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      CH3.view(S, reset); var g = CH3.group(S, world);
      CH3.draw(S, g, els, function (e) {
        if (!st.vis[e.cat]) return null;
        var base = { col: RVT.COL.column, beam: RVT.COL.beam, slab: RVT.COL.slab, found: RVT.COL.found }[e.cat];
        return { color: base, opacity: e.cat === 'slab' ? Math.max(0.05, 1 - st.tr / 100) : 1 };
      });
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
