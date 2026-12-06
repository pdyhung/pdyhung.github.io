/* ch01_doi_tuong.js — Bài 5: Category ▸ Family ▸ Type ▸ Instance. Sửa Type thì mọi Instance cùng Type đổi; sửa Instance chỉ đổi một. */
(function () {
  'use strict';
  GeoWidget.register('ch01_doi_tuong', function (ui, el) {
    var st = { types: { C1: { b: 220, h: 220 }, C2: { b: 220, h: 300 } }, inst: [], editType: 'C1', pick: 0 };
    var XS = [0, 3.6, 7.8], YS = [0, 4.5], H = 3.6;
    XS.forEach(function (x, i) { YS.forEach(function (y, j) { st.inst.push({ x: x, y: y, type: j === 0 ? 'C1' : 'C2', top: 0, name: String(i + 1) + '-' + 'AB'[j] }); }); });
    var gT = ui.group('Tham số Type (Edit Type)');
    RVT.selectIn(ui, { label: 'Type cần sửa', value: 'C1', options: [['C1', 'C1'], ['C2', 'C2']], onChange: function (v) { st.editType = v; syncType(); } }, gT);
    var nb = ui.number({ label: 'b (mm)', value: 220, min: 150, max: 800, step: 10, onChange: function (v) { st.types[st.editType].b = v; build(false); } }, gT);
    var nh = ui.number({ label: 'h (mm)', value: 220, min: 150, max: 800, step: 10, onChange: function (v) { st.types[st.editType].h = v; build(false); } }, gT);
    var gI = ui.group('Tham số Instance (Properties)');
    RVT.selectIn(ui, { label: 'Cột đang chọn (trục)', value: '0', options: st.inst.map(function (c, i) { return [String(i), 'Cột ' + c.name]; }), onChange: function (v) { st.pick = +v; syncInst(); build(false); } }, gI);
    var selType = RVT.selectIn(ui, { label: 'Type của cột này', value: st.inst[0].type, options: [['C1', 'C1'], ['C2', 'C2']], onChange: function (v) { st.inst[st.pick].type = v; build(false); } }, gI);
    var nTop = ui.number({ label: 'Top Offset (mm)', value: 0, min: -1500, max: 1500, step: 50, onChange: function (v) { st.inst[st.pick].top = v; build(false); } }, gI);
    var out = ui.readout([['cat', 'Category'], ['fam', 'Family'], ['c1', 'Số Instance C1'], ['c2', 'Số Instance C2'], ['me', 'Cột đang chọn'], ['v', 'Tổng thể tích cột']]);
    function setVal(x, v) { x.value = v; }
    function syncType() { setVal(nb, st.types[st.editType].b); setVal(nh, st.types[st.editType].h); }
    function syncInst() { var c = st.inst[st.pick]; selType.value = c.type; setVal(nTop, c.top); }
    var S = GeoWidget.scene3d(ui, { cam: [6, 5, 8], aria: 'Sáu cột bê tông thuộc hai Type C1 và C2' }), world = null;
    function build(reset) {
      var n = { C1: 0, C2: 0 }, V = 0;
      st.inst.forEach(function (c) { var t = st.types[c.type]; n[c.type]++; V += t.b * t.h / 1e6 * (H + c.top / 1000); });
      var me = st.inst[st.pick], mt = st.types[me.type];
      out('cat', 'Structural Columns'); out('fam', 'M_Concrete-Rectangular-Column');
      out('c1', n.C1 + ' (' + st.types.C1.b + '×' + st.types.C1.h + ')'); out('c2', n.C2 + ' (' + st.types.C2.b + '×' + st.types.C2.h + ')');
      out('me', 'Trục ' + me.name + ': ' + me.type + ', cao ' + RVT.f(H + me.top / 1000, 2) + ' m');
      out('v', RVT.f(V, 3) + ' m³');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      S.setView(4.4, 0, { reset: reset, targetY: 1.6 });
      var cx = (XS[0] + XS[XS.length - 1]) / 2, cy = (YS[0] + YS[1]) / 2;
      var g2 = new THREE.Group(); g2.position.fromArray(RVT.P(-cx, -cy, 0)); world.add(g2);
      RVT.grids(S, g2, XS, YS, { ext: 1 });
      st.inst.forEach(function (c, i) {
        var t = st.types[c.type], b = t.b / 2000, h = t.h / 2000;
        RVT.box(S, g2, [c.x - b, c.y - h, 0], [c.x + b, c.y + h, H + c.top / 1000], i === st.pick ? RVT.COL.pick : (c.type === 'C1' ? RVT.COL.column : 0x63b38f), 1);
        g2.add(S.label(c.type, RVT.P(c.x, c.y, H + c.top / 1000 + 0.4), 0.3));
      });
    }
    syncType(); build(true);
    el.__debug = function () { return st; };
  });
})();
