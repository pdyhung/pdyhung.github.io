/* ch02_khung.js — Bài 3, 4, 5: khung nhà BTCT từ lưới trục (cột, dầm, sàn) và bảng khối lượng. data-show="col,beam,slab". */
(function () {
  'use strict';
  var SX = [3.6, 4.2, 3.6, 4.2], SY = [4.5, 3.0, 4.5], HT = [3.6, 3.3, 3.3, 3.3, 3.3];
  GeoWidget.register('ch02_khung', function (ui, el) {
    var sh = (el.getAttribute('data-show') || 'col,beam,slab').split(',');
    var st = { nX: 4, nY: 3, nT: 3, cb: 220, ch: 220, bb: 220, bh: 400, t: 120, col: sh.indexOf('col') >= 0, beam: sh.indexOf('beam') >= 0, slab: sh.indexOf('slab') >= 0 };
    var f = function (x, d) { return RVT.f(x, d); };
    var gr = ui.group('Lưới trục và số tầng (nhập số)');
    ui.number({ label: 'Số trục theo X (1, 2, 3…)', value: st.nX, min: 2, max: 5, step: 1, onChange: function (v) { st.nX = Math.round(v); build(true); } }, gr);
    ui.number({ label: 'Số trục theo Y (A, B, C…)', value: st.nY, min: 2, max: 4, step: 1, onChange: function (v) { st.nY = Math.round(v); build(true); } }, gr);
    ui.number({ label: 'Số tầng', value: st.nT, min: 1, max: 5, step: 1, onChange: function (v) { st.nT = Math.round(v); build(true); } }, gr);
    var g2 = ui.group('Tiết diện (mm)');
    [['Cột b', 'cb', 150, 600], ['Cột h', 'ch', 150, 800], ['Dầm b', 'bb', 150, 500], ['Dầm h', 'bh', 250, 1000], ['Sàn dày t', 't', 80, 250]].forEach(function (a) {
      ui.number({ label: a[0], value: st[a[1]], min: a[2], max: a[3], step: 10, onChange: function (v) { st[a[1]] = v; build(false); } }, g2);
    });
    var g3 = ui.group('Hiển thị');
    ui.checkbox('Cột', st.col, function (v) { st.col = v; build(false); }, g3);
    ui.checkbox('Dầm', st.beam, function (v) { st.beam = v; build(false); }, g3);
    ui.checkbox('Sàn', st.slab, function (v) { st.slab = v; build(false); }, g3);
    var out = ui.readout([['g', 'Lưới · chiều cao'], ['c', 'Cột'], ['b', 'Dầm (phần dưới sàn)'], ['s', 'Sàn'], ['t', 'Tổng bê tông'], ['r', 'Bê tông / m² sàn']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.0, 2.2, 3.6], aria: 'Khung nhà bê tông cốt thép: cột, dầm, sàn' }), world = null;
    function calc() {
      var xs = [0], ys = [0], zs = [0], i;
      for (i = 0; i < st.nX - 1; i++) xs.push(xs[i] + SX[i]);
      for (i = 0; i < st.nY - 1; i++) ys.push(ys[i] + SY[i]);
      for (i = 0; i < st.nT; i++) zs.push(zs[i] + HT[i]);
      var b = st.cb / 1000, h = st.ch / 1000, bw = st.bb / 1000, bh = st.bh / 1000, t = st.t / 1000, v = { col: 0, beam: 0, slab: 0, nCol: 0, nBeam: 0 };
      for (var k = 0; k < st.nT; k++) {
        var H = zs[k + 1] - zs[k];
        v.nCol += st.nX * st.nY; v.col += st.nX * st.nY * b * h * H;
        for (var j = 0; j < st.nY; j++) for (i = 0; i < st.nX - 1; i++) { v.beam += bw * (bh - t) * (xs[i + 1] - xs[i] - b); v.nBeam++; }
        for (i = 0; i < st.nX; i++) for (j = 0; j < st.nY - 1; j++) { v.beam += bw * (bh - t) * (ys[j + 1] - ys[j] - h); v.nBeam++; }
      }
      var A = (xs[xs.length - 1] + b) * (ys[ys.length - 1] + h); v.slab = A * t * st.nT; v.A = A; v.xs = xs; v.ys = ys; v.zs = zs;
      return v;
    }
    function build(reset) {
      var v = calc(), xs = v.xs, ys = v.ys, zs = v.zs, tx = xs[xs.length - 1], ty = ys[ys.length - 1], H = zs[zs.length - 1];
      out('g', st.nX + ' × ' + st.nY + ' trục · ' + st.nT + ' tầng · ' + f(tx, 1) + ' × ' + f(ty, 1) + ' m · cao ' + f(H, 1) + ' m');
      out('c', v.nCol + ' cột ' + st.cb + '×' + st.ch + ' · ' + f(v.col, 2) + ' m³');
      out('b', v.nBeam + ' đoạn dầm ' + st.bb + '×' + st.bh + ' · ' + f(v.beam, 2) + ' m³');
      out('s', f(v.A, 2) + ' m² × ' + st.nT + ' sàn dày ' + st.t + ' · ' + f(v.slab, 2) + ' m³');
      var tot = v.col + v.beam + v.slab;
      out('t', f(tot, 2) + ' m³');
      out('r', f(tot / (v.A * st.nT), 3) + ' m³/m²');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      S.setView(Math.max(tx, ty, H) * 0.95 + 1.5, -0.2, { reset: reset, targetY: H / 3, noGrid: true });
      var cx = tx / 2, cy = ty / 2, X = xs.map(function (x) { return x - cx; }), Y = ys.map(function (y) { return y - cy; });
      RVT.grids(S, world, X, Y, { z: 0, size: 0.25, ext: 1.0 });
      RVT.frame(S, world, { xs: X, ys: Y, z: zs, col: [st.cb / 1000, st.ch / 1000], beam: [st.bb / 1000, st.bh / 1000], slab: st.t / 1000, show: { col: st.col, beam: st.beam, slab: st.slab }, opacity: st.slab ? 0.9 : 1 });
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
