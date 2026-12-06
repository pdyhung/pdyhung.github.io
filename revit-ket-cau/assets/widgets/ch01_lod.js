/* ch01_lod.js — Bài 1: Mức độ phát triển thông tin LOD 100 → 400 trên cùng một dầm BTCT. */
(function () {
  'use strict';
  var LOD = {
    100: ['Khái niệm', 'Khối tượng trưng, chỉ có vị trí và kích thước tổng thể.', 'Diện tích, thể tích sơ bộ'],
    200: ['Hình học gần đúng', 'Cấu kiện chung chung, kích thước và vị trí gần đúng.', 'Loại cấu kiện, kích thước gần đúng'],
    300: ['Hình học chính xác', 'Kích thước, vị trí, hình dạng chính xác; đủ để ra bản vẽ thiết kế.', 'Tiết diện, vật liệu, cao độ'],
    350: ['Thêm giao diện liên kết', 'Thêm phần giao với cấu kiện khác: sàn, cột, lỗ xuyên dầm cho đường ống.', 'Liên kết, lỗ mở, phối hợp bộ môn'],
    400: ['Chi tiết chế tạo', 'Đủ chi tiết để gia công, lắp dựng: cốt thép chủ, cốt đai.', 'Số thanh, đường kính, bước đai, khối lượng thép']
  };
  GeoWidget.register('ch01_lod', function (ui, el) {
    var st = { lod: +(el.getAttribute('data-lod') || 300), b: 220, h: 400, L: 4.2, s: 150 };
    ui.select({ label: 'Mức LOD', value: String(st.lod), options: [['100', 'LOD 100'], ['200', 'LOD 200'], ['300', 'LOD 300'], ['350', 'LOD 350'], ['400', 'LOD 400']],
      onChange: function (v) { st.lod = +v; build(false); } });
    var gr = ui.group('Kích thước dầm (nhập số)');
    ui.number({ label: 'Bề rộng b (mm)', value: st.b, min: 150, max: 600, step: 10, onChange: function (v) { st.b = v; build(false); } }, gr);
    ui.number({ label: 'Chiều cao h (mm)', value: st.h, min: 200, max: 1200, step: 10, onChange: function (v) { st.h = v; build(false); } }, gr);
    ui.number({ label: 'Nhịp L giữa tim cột (m)', value: st.L, min: 2, max: 9, step: 0.1, onChange: function (v) { st.L = v; build(true); } }, gr);
    ui.number({ label: 'Bước cốt đai s (mm)', value: st.s, min: 50, max: 300, step: 10, onChange: function (v) { st.s = v; build(false); } }, gr);
    var out = ui.readout([['n', 'Tên mức'], ['g', 'Hình học'], ['i', 'Thông tin có trong mô hình'], ['v', 'Thể tích dầm'], ['d', 'Số cốt đai']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.4, 1.2, 4.8], aria: 'Dầm bê tông cốt thép ở các mức LOD' }), world = null;
    function build(reset) {
      var b = st.b / 1000, h = st.h / 1000, L = st.L, c = 0.22, clear = L - c, info = LOD[st.lod];
      var nd = Math.floor((clear - 0.1) / (st.s / 1000)) + 1;
      out('n', 'LOD ' + st.lod + ': ' + info[0]); out('g', info[1]); out('i', info[2]);
      out('v', st.lod >= 300 ? RVT.f(b * h * clear, 3) + ' m³ (b·h·L thông thủy = ' + RVT.f(b, 2) + '·' + RVT.f(h, 2) + '·' + RVT.f(clear, 2) + ')' : '≈ ' + RVT.f(0.25 * 0.5 * L, 2) + ' m³ (ước lượng)');
      out('d', st.lod >= 400 ? nd + ' đai (cách mép cột 50 mm)' : '— (chưa mô hình)');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var x0 = -L / 2, x1 = L / 2, zt = 0.6, H = 1.4;
      S.setView(Math.max(1.6, L / 2 + 0.6), zt - H, { reset: reset, targetY: zt - 0.4, noGrid: true });
      if (st.lod === 100) {
        RVT.box(S, world, [x0 - 0.3, -0.5, zt - 0.5], [x1 + 0.3, 0.5, zt + 0.2], RVT.COL.mass, 0.45);
        world.add(S.label('Khối khái niệm', RVT.P(0, 0, zt + 0.5)));
      } else {
        var gen = st.lod === 200, cc = gen ? 0x9aa3ad : RVT.COL.column, bc = gen ? 0x9aa3ad : RVT.COL.beam;
        var bb = gen ? 0.25 : b, hh = gen ? 0.5 : h;
        [x0, x1].forEach(function (x) { RVT.box(S, world, [x - c / 2, -c / 2, zt - H], [x + c / 2, c / 2, zt + 0.3], cc, st.lod >= 400 ? 0.35 : 1); });
        RVT.box(S, world, [x0 + c / 2, -bb / 2, zt - hh], [x1 - c / 2, bb / 2, zt], bc, st.lod >= 400 ? 0.28 : 1);
        if (st.lod >= 350) {
          RVT.box(S, world, [x0 + c / 2, -1.0, zt - 0.12], [x1 - c / 2, -bb / 2, zt], RVT.COL.slab, 0.25);
          RVT.box(S, world, [x0 + c / 2, bb / 2, zt - 0.12], [x1 - c / 2, 1.0, zt], RVT.COL.slab, 0.25);
          var sl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, bb + 0.1, 20), S.mat(0x495057, 1));
          sl.rotation.x = Math.PI / 2; sl.position.fromArray(RVT.P(L * 0.15, 0, zt - hh / 2)); world.add(sl);
          world.add(S.label('lỗ xuyên dầm Ø100', RVT.P(L * 0.2, -0.3, zt - hh - 0.35), 0.16));
        }
        if (st.lod >= 400) {
          var cv = 0.025, d = 0.018, ds = 0.008, xa = x0 - c / 2 + 0.03, xb = x1 + c / 2 - 0.03;
          var yi = b / 2 - cv - ds - d / 2, zTop = zt - cv - ds - d / 2, zBot = zt - h + cv + ds + d / 2;
          [-yi, yi].forEach(function (y) { RVT.bar(S, world, [[xa, y, zTop - 0.25], [xa, y, zTop], [xb, y, zTop], [xb, y, zTop - 0.25]], d); });
          [-yi, 0, yi].forEach(function (y) { RVT.bar(S, world, [[xa, y, zBot + 0.2], [xa, y, zBot], [xb, y, zBot], [xb, y, zBot + 0.2]], d); });
          var ye = b / 2 - cv - ds / 2, zu = zt - cv - ds / 2, zl = zt - h + cv + ds / 2;
          for (var i = 0; i < nd; i++) {
            var x = x0 + c / 2 + 0.05 + i * st.s / 1000;
            RVT.bar(S, world, [[x, -ye, zl], [x, ye, zl], [x, ye, zu], [x, -ye, zu], [x, -ye, zl]], ds, RVT.COL.stirrup);
          }
        }
        if (st.lod >= 300) {
          world.add(S.label(st.b + '×' + st.h, RVT.P(-L / 4, -bb / 2 - 0.3, zt - hh - 0.2), 0.2));
          world.add(S.label('L = ' + RVT.f(L, 2) + ' m', RVT.P(0, 0, zt + 0.35), 0.2));
        } else world.add(S.label('Dầm chung chung ~250×500', RVT.P(0, -0.6, zt - 0.7), 0.18));
      }
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
