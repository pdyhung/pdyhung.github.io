/* ch05_dai_coc.js — Bài 4: đài cọc có n cọc vuông cạnh d, khoảng cách tim cọc k·d, mép đài c. Cần: widgets: ['rvt3d','ch05_dai_coc'] */
(function () {
  'use strict';
  var f = function (x, d) { return RVT.f(x, d); };
  function piles(n, s) {
    var h = s * Math.sqrt(3) / 2;
    if (n === 1) return [[0, 0]];
    if (n === 2) return [[-s / 2, 0], [s / 2, 0]];
    if (n === 3) return [[-s / 2, -h / 3], [s / 2, -h / 3], [0, 2 * h / 3]];
    if (n === 4) return [[-s / 2, -s / 2], [s / 2, -s / 2], [-s / 2, s / 2], [s / 2, s / 2]];
    return [[-s, -s / 2], [0, -s / 2], [s, -s / 2], [-s, s / 2], [0, s / 2], [s, s / 2]];
  }
  GeoWidget.register('ch05_dai_coc', function (ui, el) {
    var st = { n: +(el.getAttribute('data-n') || 4), d: 300, k: 3, c: 200, H: 800, Lc: 12 };
    RVT.selectIn(ui, { label: 'Số cọc n', value: String(st.n), options: [['1', '1 cọc'], ['2', '2 cọc'], ['3', '3 cọc'], ['4', '4 cọc'], ['6', '6 cọc']], onChange: function (v) { st.n = +v; build(false); } });
    var g = ui.group('Tham số family');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; build(false); } }, g); }
    num('d — cạnh cọc vuông (mm)', 'd', 200, 600, 10); num('k — khoảng cách tim cọc = k·d', 'k', 2, 6, 0.1);
    num('c — mép cọc đến mép đài (mm)', 'c', 50, 600, 10); num('H — chiều cao đài (mm)', 'H', 400, 2000, 50); num('Lc — chiều dài cọc (m)', 'Lc', 3, 40, 1);
    var out = ui.readout([['s', 'Khoảng cách tim cọc s = k·d'], ['p', 'Kiểm tra s ≥ 3d'], ['bx', 'Kích thước đài Bx × By'], ['vd', 'Thể tích đài'], ['vc', 'Thể tích cọc (tất cả)'], ['Ltot', 'Tổng chiều dài cọc'], ['pos', 'Tọa độ tim cọc (mm, gốc ở giữa bao)']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.4, 2.6, 4.2], aria: 'Đài cọc và các cọc vuông bên dưới' }), world = null;
    function build(reset) {
      var s = st.k * st.d, P = piles(st.n, s), xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, Bx = (x1 - x0) + st.d + 2 * st.c, By = (y1 - y0) + st.d + 2 * st.c;
      P = P.map(function (p) { return [p[0] - cx, p[1] - cy]; });
      out('s', st.n === 1 ? '(không có)' : f(s, 0) + ' mm');
      out('p', st.n === 1 ? 'Không áp dụng' : (st.k >= 3 - 1e-9 ? 'Đạt (k = ' + f(st.k, 1) + ' ≥ 3)' : 'Chưa đạt (k = ' + f(st.k, 1) + ' < 3)'));
      out('bx', f(Bx, 0) + ' × ' + f(By, 0) + ' mm');
      out('vd', f(Bx * By * st.H / 1e9, 3) + ' m³');
      out('vc', f(st.n * st.d * st.d * st.Lc / 1e6, 3) + ' m³');
      out('Ltot', f(st.n * st.Lc, 0) + ' m');
      out('pos', P.map(function (p) { return '(' + f(p[0], 0) + '; ' + f(p[1], 0) + ')'; }).join('  '));
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var m = 1e-3, Lv = Math.min(st.Lc, 2.5), bx = Bx * m, by = By * m, H = st.H * m, tot = H + Lv, span = Math.max(bx, by, tot);
      world.position.set(0, -(H - Lv) / 2, 0);
      S.setView(Math.max(1.1, span * 0.9), -tot / 2, { reset: reset, targetY: 0, noGrid: true });
      RVT.box(S, world, [-bx / 2, -by / 2, 0], [bx / 2, by / 2, H], RVT.COL.found, 0.85);
      P.forEach(function (p, i) {
        RVT.box(S, world, [p[0] * m - st.d * m / 2, p[1] * m - st.d * m / 2, -Lv], [p[0] * m + st.d * m / 2, p[1] * m + st.d * m / 2, 0.0], RVT.COL.mass, 1);
        if (st.n <= 4) world.add(S.label('C' + (i + 1), RVT.P(p[0] * m, p[1] * m, H + 0.05 * span), 0.06 * span));
      });
      var sz = 0.06 * span;
      world.add(S.label('Bx = ' + f(Bx, 0), RVT.P(0, -by / 2 - 0.12 * span, H), sz));
      world.add(S.label('By = ' + f(By, 0), RVT.P(bx / 2 + 0.16 * span, 0, H), sz));
      world.add(S.label('cọc dài ' + st.Lc + ' m (vẽ rút gọn)', RVT.P(0, -by / 2 - 0.1 * span, -Lv), sz));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
