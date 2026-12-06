/* ch07_dai_mong.js — Bài 1: thép lớp dưới đài móng (hai phương) dạng 3D. Cần: widgets: ['rvt3d','ch07_dai_mong'] */
(function () {
  'use strict';
  var f = function (x, d) { return RVT.f(x, d); };
  function nMax(span, s) { return span <= 0 ? 1 : Math.ceil(span / s - 1e-9) + 1; }
  function kgm(d) { return 0.00617 * d * d; }
  GeoWidget.register('ch07_dai_mong', function (ui, el) {
    var st = { Bx: 1600, By: 2000, H: 800, c: 50, dx: 16, sx: 200, dy: 16, sy: 200, hk: 300, conc: true };
    var g = ui.group('Kích thước đài (mm)');
    function num(label, key, min, max, step, grp) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; build(false); } }, grp); }
    num('Bx — cạnh theo trục X', 'Bx', 800, 4000, 50, g); num('By — cạnh theo trục Y', 'By', 800, 4000, 50, g); num('H — chiều cao đài', 'H', 400, 2000, 50, g);
    num('c — lớp bảo vệ', 'c', 30, 100, 5, g);
    var g2 = ui.group('Thép lớp dưới');
    num('Ø thép song song X (mm)', 'dx', 10, 32, 2, g2); num('Bước thép song song X (mm)', 'sx', 80, 400, 10, g2);
    num('Ø thép song song Y (mm)', 'dy', 10, 32, 2, g2); num('Bước thép song song Y (mm)', 'sy', 80, 400, 10, g2);
    num('hk — đoạn bẻ lên mỗi đầu (mm)', 'hk', 0, 600, 10, g2);
    ui.checkbox('Hiện khối bê tông', true, function (v) { st.conc = v; build(false); }, g2);
    var out = ui.readout([['nx', 'Thép song song X: số thanh × dài'], ['ny', 'Thép song song Y: số thanh × dài'], ['px', 'Bước thực song song X'], ['py', 'Bước thực song song Y'], ['L', 'Tổng chiều dài thép'], ['kg', 'Khối lượng thép'], ['kgm2', 'Thép trên 1 m² đáy đài'], ['v', 'Thể tích bê tông đài'], ['hl', 'Hàm lượng thép']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 2.2, 4.0], aria: 'Lưới thép lớp dưới của đài móng' }), world = null;
    function calc() {
      var spY = st.By - 2 * st.c, spX = st.Bx - 2 * st.c;
      var nx = nMax(spY, st.sx), ny = nMax(spX, st.sy);
      var lx = st.Bx - 2 * st.c + 2 * st.hk, ly = st.By - 2 * st.c + 2 * st.hk;
      var kx = nx * lx / 1000 * kgm(st.dx), ky = ny * ly / 1000 * kgm(st.dy), kg = kx + ky;
      var v = st.Bx * st.By * st.H / 1e9;
      return { nx: nx, ny: ny, lx: lx, ly: ly, px: nx > 1 ? spY / (nx - 1) : 0, py: ny > 1 ? spX / (ny - 1) : 0, L: (nx * lx + ny * ly) / 1000, kg: kg, kgm2: kg / (st.Bx * st.By / 1e6), v: v, hl: kg / v };
    }
    function build(reset) {
      var q = calc();
      out('nx', q.nx + ' × ' + f(q.lx, 0) + ' mm'); out('ny', q.ny + ' × ' + f(q.ly, 0) + ' mm');
      out('px', f(q.px, 1) + ' mm' + (q.px <= st.sx + 1e-9 ? ' (≤ ' + st.sx + ')' : '')); out('py', f(q.py, 1) + ' mm' + (q.py <= st.sy + 1e-9 ? ' (≤ ' + st.sy + ')' : ''));
      out('L', f(q.L, 1) + ' m'); out('kg', f(q.kg, 1) + ' kg'); out('kgm2', f(q.kgm2, 1) + ' kg/m²'); out('v', f(q.v, 3) + ' m³'); out('hl', f(q.hl, 1) + ' kg/m³');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var m = 1e-3, bx = st.Bx * m, by = st.By * m, H = st.H * m, c = st.c * m, span = Math.max(bx, by, H);
      world.position.set(0, -H / 2, 0);
      S.setView(Math.max(1.1, span * 1.0), -H / 2, { reset: reset, targetY: 0, noGrid: true });
      if (st.conc) RVT.box(S, world, [-bx / 2, -by / 2, 0], [bx / 2, by / 2, H], RVT.COL.found, 0.22);
      var zx = c + st.dx * m / 2, zy = c + st.dx * m + st.dy * m / 2, hk = Math.min(st.hk * m, H - c - zy);
      for (var i = 0; i < q.nx; i++) {
        var y = -by / 2 + c + (q.nx > 1 ? i * (by - 2 * c) / (q.nx - 1) : 0), a = -bx / 2 + c, b = bx / 2 - c;
        RVT.bar(S, world, [[a, y, zx + hk], [a, y, zx], [b, y, zx], [b, y, zx + hk]], st.dx * m, RVT.COL.rebar);
      }
      for (var j = 0; j < q.ny; j++) {
        var x = -bx / 2 + c + (q.ny > 1 ? j * (bx - 2 * c) / (q.ny - 1) : 0), a2 = -by / 2 + c, b2 = by / 2 - c;
        RVT.bar(S, world, [[x, a2, zy + hk], [x, a2, zy], [x, b2, zy], [x, b2, zy + hk]], st.dy * m, RVT.COL.stirrup);
      }
      var sz = 0.055 * span;
      world.add(S.label('Bx = ' + f(st.Bx, 0), RVT.P(0, -by / 2 - 0.12 * span, 0), sz));
      world.add(S.label('By = ' + f(st.By, 0), RVT.P(bx / 2 + 0.16 * span, 0, 0), sz));
      world.add(S.label('H = ' + f(st.H, 0), RVT.P(-bx / 2 - 0.14 * span, -by / 2, H / 2), sz));
    }
    build(true);
    el.__debug = function () { var q = calc(); q.st = st; return q; };
  });
})();
