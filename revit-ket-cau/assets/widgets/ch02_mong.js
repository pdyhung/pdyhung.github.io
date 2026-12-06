/* ch02_mong.js — Bài 6: móng đơn, móng băng, đài cọc; khối lượng bê tông, thép lưới, cọc. */
(function () {
  'use strict';
  GeoWidget.register('ch02_mong', function (ui, el) {
    var st = { type: el.getAttribute('data-type') || 'don', B: 1500, L: 1500, h: 700, D: 1200, cb: 220, ch: 300, nb: 4, Lb: 11.4, nx: 2, ny: 2, s: 900, e: 300, dp: 250, Lp: 12, d: 14, a: 150 };
    var f = function (x, d) { return RVT.f(x, d); };
    RVT.selectIn(ui, { label: 'Loại móng', value: st.type, options: [['don', 'Móng đơn (Isolated)'], ['bang', 'Móng băng'], ['dai', 'Đài cọc']], onChange: function (v) { st.type = v; vis(); build(true); } });
    var gD = ui.group('Móng đơn / móng băng (mm)'), gB = ui.group('Móng băng'), gP = ui.group('Đài cọc (mm)'), gC = ui.group('Cổ cột và thép lưới (mm)');
    function num(g, lab, k, mn, mx, stp) { return ui.number({ label: lab, value: st[k], min: mn, max: mx, step: stp, onChange: function (v) { st[k] = v; if (k === 'nx' || k === 'ny' || k === 'nb') st[k] = Math.round(v); build(false); } }, g); }
    num(gD, 'Rộng B', 'B', 400, 4000, 50); num(gD, 'Dài L', 'L', 400, 4000, 50); num(gD, 'Dày h', 'h', 300, 2000, 50);
    num(gB, 'Chiều dài băng (m)', 'Lb', 3, 30, 0.1); num(gB, 'Số cột trên băng', 'nb', 2, 8, 1);
    num(gP, 'Số cọc theo X', 'nx', 1, 4, 1); num(gP, 'Số cọc theo Y', 'ny', 1, 4, 1); num(gP, 'Khoảng cách tim cọc', 's', 500, 2000, 50);
    num(gP, 'Từ tim cọc đến mép đài', 'e', 200, 600, 25); num(gP, 'Cạnh cọc vuông', 'dp', 200, 400, 50); num(gP, 'Dài cọc (m)', 'Lp', 3, 40, 0.5);
    num(gP, 'Dày đài h', 'h', 300, 2000, 50);
    num(gC, 'Mặt móng cách Tầng 1 (xuống)', 'D', 500, 3000, 50); num(gC, 'Cổ cột b', 'cb', 150, 600, 10); num(gC, 'Cổ cột h', 'ch', 150, 800, 10);
    num(gC, 'Đường kính thép lưới d', 'd', 10, 25, 2); num(gC, 'Bước thép a', 'a', 100, 300, 25);
    function vis() { gD.style.display = st.type === 'dai' ? 'none' : ''; gB.style.display = st.type === 'bang' ? '' : 'none'; gP.style.display = st.type === 'dai' ? '' : 'none'; }
    var out = ui.readout([['sz', 'Kích thước đế'], ['v', 'Bê tông đế'], ['vc', 'Bê tông cổ cột'], ['vt', 'Tổng bê tông'], ['z', 'Cao độ đáy móng (so với Tầng 1)'], ['st', 'Thép lưới đáy'], ['pi', 'Cọc']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.4, 2.2, 4.4], aria: 'Móng đơn, móng băng hoặc đài cọc' }), world = null;
    vis();
    function dims() {
      var B = st.B / 1000, L = st.L / 1000;
      if (st.type === 'dai') { B = ((st.nx - 1) * st.s + 2 * st.e) / 1000; L = ((st.ny - 1) * st.s + 2 * st.e) / 1000; }
      if (st.type === 'bang') { L = st.Lb; }
      return [B, L];
    }
    function build(reset) {
      var d = dims(), B = d[0], L = d[1], h = st.h / 1000, D = st.D / 1000, nc = st.type === 'bang' ? st.nb : st.type === 'dai' ? 1 : 1;
      var lenCol = D - 0.05, vb = B * L * h, vc = nc * st.cb / 1000 * st.ch / 1000 * lenCol;
      out('sz', st.type === 'bang' ? 'B = ' + f(B, 2) + ' m, dài ' + f(L, 2) + ' m, dày ' + st.h + ' mm' : f(B, 2) + ' × ' + f(L, 2) + ' × ' + f(h, 2) + ' m');
      out('v', f(vb, 3) + ' m³'); out('vc', nc + ' cổ cột ' + st.cb + '×' + st.ch + ' dài ' + f(lenCol, 2) + ' m (Top Offset −50) · ' + f(vc, 3) + ' m³');
      out('vt', f(vb + vc, 3) + ' m³'); out('z', '−' + f(D + h, 3) + ' m');
      if (st.type === 'bang') out('st', 'không tính (xem Ví dụ 3)');
      else {
        var n1 = Math.floor((L * 1000 - 100) / st.a) + 1, n2 = Math.floor((B * 1000 - 100) / st.a) + 1, l1 = B - 0.1, l2 = L - 0.1, len = n1 * l1 + n2 * l2;
        out('st', 'Ø' + st.d + 'a' + st.a + ': ' + n1 + ' thanh dài ' + f(l1, 2) + ' m + ' + n2 + ' thanh dài ' + f(l2, 2) + ' m = ' + f(len, 2) + ' m · ' + f(0.00617 * st.d * st.d * len, 1) + ' kg (lớp bảo vệ 50)');
      }
      out('pi', st.type === 'dai' ? st.nx * st.ny + ' cọc ' + st.dp + '×' + st.dp + ', tổng dài ' + f(st.nx * st.ny * st.Lp, 1) + ' m, bê tông cọc ' + f(st.nx * st.ny * st.dp * st.dp / 1e6 * st.Lp, 2) + ' m³' : 'không có');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var pl = st.type === 'dai' ? Math.min(st.Lp, 3) : 0, ext = Math.max(B, L, D + h + pl) * 0.9 + 1.0;
      S.setView(ext, -D - h - pl, { reset: reset, targetY: -(D + h) / 2, noGrid: true });
      var x0 = -B / 2, y0 = -L / 2, zt = -D, zb = -D - h;
      RVT.box(S, world, [x0, y0, zb], [x0 + B, y0 + L, zt], RVT.COL.found, 0.85);
      var cb = st.cb / 2000, ch = st.ch / 2000, pts = [];
      if (st.type === 'bang') { for (var i = 0; i < st.nb; i++) pts.push([0, -L / 2 + (L) * (st.nb === 1 ? 0.5 : i / (st.nb - 1))]); }
      else pts.push([0, 0]);
      if (st.type === 'bang') { x0 = -B / 2; }
      pts.forEach(function (p) { RVT.box(S, world, [p[0] - cb, p[1] - ch, zt], [p[0] + cb, p[1] + ch, -0.05], RVT.COL.column, 1); });
      if (st.type === 'dai') {
        var r = st.dp / 2000, cx0 = -(st.nx - 1) * st.s / 2000, cy0 = -(st.ny - 1) * st.s / 2000;
        for (var i2 = 0; i2 < st.nx; i2++) for (var j = 0; j < st.ny; j++) RVT.box(S, world, [cx0 + i2 * st.s / 1000 - r, cy0 + j * st.s / 1000 - r, zb - pl], [cx0 + i2 * st.s / 1000 + r, cy0 + j * st.s / 1000 + r, zb], 0x9aa3ad, 1);
      }
      RVT.level(S, world, 0, 'Tầng 1 ±0,000', [-B / 2 - 0.6, -L / 2 - 0.6, B / 2 + 0.6, L / 2 + 0.6]);
      world.add(S.label('mặt móng −' + f(D, 2), RVT.P(B / 2 + 0.7, 0, zt), 0.2));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
