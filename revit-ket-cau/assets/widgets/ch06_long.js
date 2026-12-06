/* ch06_long.js — Bài 3 và 5: lồng thép dầm (data-type="dam") / thép cột (data-type="cot") 3D → số đai, chiều dài, khối lượng.
   Giả thiết của sách: thanh dọc thẳng (M_00); đai kín uốn Db = 4Ø, móc 75 mm; đai đầu tiên cách mặt cấu kiện 50 mm. */
(function () {
  'use strict';
  function fm(x, d) { return (+(+x).toFixed(d == null ? 1 : d)).toString().replace('-', '−').replace('.', ','); }
  function calc(t, st) {
    var o = {}, K = 0.00617, r = (4 * st.ds + st.ds) / 2, hl = 75;
    o.nEnd = Math.floor((st.a - 50) / st.s1) + 1;
    var mid = st.L - 2 * st.a; o.iv = mid > 0 ? Math.ceil(mid / st.s2 - 1e-9) : 1; o.nMid = Math.max(0, o.iv - 1);
    o.nStir = 2 * o.nEnd + o.nMid;
    var B = st.b - 2 * st.c - st.ds, H = st.h - 2 * st.c - st.ds;
    o.Ls = 2 * (B + H) - 4 * (2 - Math.PI / 2) * r + 2 * hl;
    o.kgS = K * st.ds * st.ds * o.Ls / 1000 * o.nStir;
    o.V = st.b * st.h * st.L / 1e9;
    if (t === 'dam') {
      o.Lb = st.L + 2 * st.neo; o.nMain = st.n1 + st.n2;
      o.kgM = (K * st.d1 * st.d1 * st.n1 + K * st.d2 * st.d2 * st.n2) * o.Lb / 1000;
      var h1 = st.h - st.c - st.ds - st.d1 / 2, h2 = st.h - st.c - st.ds - st.d2 / 2;
      o.mu1 = st.n1 * Math.PI * st.d1 * st.d1 / 4 / (st.b * h1) * 100; o.mu2 = st.n2 * Math.PI * st.d2 * st.d2 / 4 / (st.b * h2) * 100;
    } else {
      o.Lb = st.L + st.lap; o.nMain = 2 * (st.nb + st.nh) - 4;
      o.kgM = K * st.d1 * st.d1 * o.nMain * o.Lb / 1000;
      o.mu = o.nMain * Math.PI * st.d1 * st.d1 / 4 / (st.b * st.h) * 100;
    }
    o.kg = o.kgM + o.kgS; o.ratio = o.kg / o.V;
    return o;
  }
  GeoWidget.register('ch06_long', function (ui, el) {
    var t = el.getAttribute('data-type') === 'cot' ? 'cot' : 'dam';
    var st = t === 'dam' ? { b: 220, h: 400, L: 3980, c: 25, ds: 8, n1: 3, d1: 20, n2: 2, d2: 16, neo: 300, a: 1000, s1: 100, s2: 200 }
      : { b: 220, h: 300, L: 3600, c: 30, ds: 8, nb: 2, nh: 3, d1: 16, lap: 600, a: 600, s1: 100, s2: 200 };
    var upd = function (k, rb) { return function (v) { st[k] = v; build(!!rb); }; };
    var g = ui.group(t === 'dam' ? 'Dầm (nhập số)' : 'Cột (nhập số)');
    ui.number({ label: 'Bề rộng b (mm)', value: st.b, min: 150, max: 600, step: 10, onChange: upd('b') }, g);
    ui.number({ label: 'Chiều cao h (mm)', value: st.h, min: 150, max: 1000, step: 10, onChange: upd('h') }, g);
    ui.number({ label: t === 'dam' ? 'Chiều dài thông thủy L (mm)' : 'Chiều cao tầng H (mm)', value: st.L, min: 1500, max: 9000, step: 10, onChange: upd('L', true) }, g);
    ui.number({ label: 'Lớp bảo vệ c (mm)', value: st.c, min: 15, max: 60, step: 5, onChange: upd('c') }, g);
    var g2 = ui.group('Thép dọc');
    if (t === 'dam') {
      ui.number({ label: 'Lớp dưới: số thanh', value: st.n1, min: 2, max: 5, step: 1, onChange: upd('n1') }, g2);
      ui.number({ label: 'Lớp dưới: Ø (mm)', value: st.d1, min: 12, max: 32, step: 2, onChange: upd('d1') }, g2);
      ui.number({ label: 'Lớp trên: số thanh', value: st.n2, min: 2, max: 5, step: 1, onChange: upd('n2') }, g2);
      ui.number({ label: 'Lớp trên: Ø (mm)', value: st.d2, min: 12, max: 32, step: 2, onChange: upd('d2') }, g2);
      ui.number({ label: 'Đoạn neo vào cột mỗi đầu (mm)', value: st.neo, min: 0, max: 600, step: 10, onChange: upd('neo') }, g2);
    } else {
      ui.number({ label: 'Số thanh trên cạnh b (cả góc)', value: st.nb, min: 2, max: 5, step: 1, onChange: upd('nb') }, g2);
      ui.number({ label: 'Số thanh trên cạnh h (cả góc)', value: st.nh, min: 2, max: 5, step: 1, onChange: upd('nh') }, g2);
      ui.number({ label: 'Đường kính Ø (mm)', value: st.d1, min: 12, max: 32, step: 2, onChange: upd('d1') }, g2);
      ui.number({ label: 'Đoạn nối chồng lên tầng trên (mm)', value: st.lap, min: 0, max: 1500, step: 10, onChange: upd('lap') }, g2);
    }
    var g3 = ui.group('Cốt đai (Maximum Spacing)');
    ui.number({ label: 'Đường kính đai Ø (mm)', value: st.ds, min: 6, max: 12, step: 2, onChange: upd('ds') }, g3);
    ui.number({ label: 'Vùng đai dày mỗi đầu a (mm)', value: st.a, min: 200, max: 2000, step: 50, onChange: upd('a') }, g3);
    ui.number({ label: 'Bước đai vùng dày s1 (mm)', value: st.s1, min: 50, max: 300, step: 10, onChange: upd('s1') }, g3);
    ui.number({ label: 'Bước đai vùng giữa s2 (mm)', value: st.s2, min: 50, max: 400, step: 10, onChange: upd('s2') }, g3);
    var out = ui.readout(t === 'dam' ? [['Lb', 'Chiều dài mỗi thanh dọc'], ['ns', 'Số đai (2 vùng dày + vùng giữa)'], ['ls', 'Chiều dài một đai'], ['kgm', 'Khối lượng thép dọc'], ['kgs', 'Khối lượng đai'], ['kg', 'Tổng khối lượng thép'], ['ratio', 'Hàm lượng theo thể tích BT'], ['mu', 'Hàm lượng μ lớp dưới / trên']]
      : [['Lb', 'Chiều dài mỗi thanh dọc'], ['nm', 'Tổng số thanh dọc'], ['ns', 'Số đai (2 vùng dày + vùng giữa)'], ['ls', 'Chiều dài một đai'], ['kgm', 'Khối lượng thép dọc'], ['kgs', 'Khối lượng đai'], ['kg', 'Tổng khối lượng thép'], ['ratio', 'Hàm lượng theo thể tích BT'], ['mu', 'Hàm lượng μ = As / (b·h)']]);
    var S = GeoWidget.scene3d(ui, { cam: t === 'dam' ? [3.4, 1.4, 4.8] : [2.6, 1.8, 3.4], aria: t === 'dam' ? 'Lồng thép dầm 3D' : 'Lồng thép cột 3D' }), world = null;
    function build(reset) {
      var o = calc(t, st);
      out('Lb', fm(o.Lb, 0) + ' mm'); out('ns', o.nStir + ' đai (' + o.nEnd + ' + ' + o.nMid + ' + ' + o.nEnd + ')'); out('ls', fm(o.Ls, 0) + ' mm');
      out('kgm', fm(o.kgM, 2) + ' kg'); out('kgs', fm(o.kgS, 2) + ' kg'); out('kg', fm(o.kg, 2) + ' kg'); out('ratio', fm(o.ratio, 1) + ' kg/m³ (V = ' + fm(o.V, 3) + ' m³)');
      if (t === 'dam') out('mu', fm(o.mu1, 2) + '% / ' + fm(o.mu2, 2) + '%'); else { out('nm', o.nMain + ' thanh Ø' + st.d1); out('mu', fm(o.mu, 2) + '%'); }
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var b = st.b / 1000, h = st.h / 1000, L = st.L / 1000, c = st.c / 1000, ds = st.ds / 1000, i, xs;
      var yi = b / 2 - c - ds / 2, e = 0.0;
      function stir(x, zl, zu, col) { RVT.bar(S, world, [[x, -yi, zl], [x, yi, zl], [x, yi, zu], [x, -yi, zu], [x, -yi, zl]], ds, col); }
      function positions() {
        var p = [], a = st.a / 1000, k;
        for (k = 0; k < o.nEnd; k++) { p.push([0.05 + k * st.s1 / 1000, 1]); p.push([L - 0.05 - k * st.s1 / 1000, 1]); }
        var mid = L - 2 * a; for (k = 1; k < o.iv; k++) p.push([a + k * mid / o.iv, 0]);
        return p;
      }
      if (t === 'dam') {
        var xc = L / 2, cw = 0.22, zt = h / 2;
        S.setView(Math.max(1.3, L * 0.37 + 0.3), -h / 2 - 0.3, { reset: reset, targetY: 0, noGrid: true });
        function X(x) { return x - xc; }
        RVT.box(S, world, [X(0), -b / 2, -zt], [X(L), b / 2, zt], RVT.COL.beam, 0.22);
        [[X(-cw), X(0)], [X(L), X(L + cw)]].forEach(function (p) { RVT.box(S, world, [p[0], -cw / 2, -zt - 0.35], [p[1], cw / 2, zt + 0.35], RVT.COL.column, 0.3); });
        var d1 = st.d1 / 1000, d2 = st.d2 / 1000, zb = -zt + c + ds + d1 / 2, zu = zt - c - ds - d2 / 2, xa = X(-st.neo / 1000), xb = X(L + st.neo / 1000);
        function row(n, d, z, col) { for (i = 0; i < n; i++) { var y = n > 1 ? -b / 2 + c + ds + d / 2 + i * (b - 2 * (c + ds) - d) / (n - 1) : 0; RVT.bar(S, world, [[xa, y, z], [xb, y, z]], d, col); } }
        row(st.n1, d1, zb, RVT.COL.rebar); row(st.n2, d2, zu, 0xc2255c);
        positions().forEach(function (p) { stir(X(p[0]), -zt + c + ds / 2, zt - c - ds / 2, p[1] ? RVT.COL.stirrup : 0x74b816); });
        world.add(S.label('L = ' + RVT.f(L, 2) + ' m', RVT.P(0, 0, zt + 0.55), 0.2));
        world.add(S.label(st.n1 + 'Ø' + st.d1 + ' dưới', RVT.P(0, -b / 2 - 0.35, zb), 0.16));
        world.add(S.label(st.n2 + 'Ø' + st.d2 + ' trên', RVT.P(0, -b / 2 - 0.35, zu + 0.1), 0.16));
      } else {
        var H = L, zc = 0.0;
        S.setView(Math.max(1.4, H / 2 + 0.3), 0, { reset: reset, targetY: H / 2, noGrid: true });
        RVT.box(S, world, [-b / 2, -h / 2, 0], [b / 2, h / 2, H], RVT.COL.column, 0.22);
        var d = st.d1 / 1000, a0 = c + ds + d / 2, pts = [], j;
        for (i = 0; i < st.nb; i++) { var x = -b / 2 + a0 + i * (b - 2 * a0) / (st.nb - 1); pts.push([x, -h / 2 + a0]); pts.push([x, h / 2 - a0]); }
        for (j = 1; j < st.nh - 1; j++) { var y = -h / 2 + a0 + j * (h - 2 * a0) / (st.nh - 1); pts.push([-b / 2 + a0, y]); pts.push([b / 2 - a0, y]); }
        pts.forEach(function (p) { RVT.bar(S, world, [[p[0], p[1], -0.05], [p[0], p[1], H + st.lap / 1000]], d, RVT.COL.rebar); });
        var xi = b / 2 - c - ds / 2, yj = h / 2 - c - ds / 2;
        positions().forEach(function (p) { var z = p[0]; RVT.bar(S, world, [[-xi, -yj, z], [xi, -yj, z], [xi, yj, z], [-xi, yj, z], [-xi, -yj, z]], ds, p[1] ? RVT.COL.stirrup : 0x74b816); });
        world.add(S.label('H = ' + RVT.f(H, 2) + ' m', RVT.P(0, -h / 2 - 0.3, H + 0.2), 0.2));
        world.add(S.label(o.nMain + 'Ø' + st.d1, RVT.P(b / 2 + 0.3, -h / 2, H * 0.5), 0.18));
      }
    }
    build(true);
    el.__debug = function () { return { st: st, o: calc(t, st) }; };
  });
})();
