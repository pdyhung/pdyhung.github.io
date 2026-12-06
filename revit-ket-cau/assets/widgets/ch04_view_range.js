/* ch04_view_range.js — Bài 1: View Range (Top, Cut Plane, Bottom, View Depth) của mặt bằng Tầng 2 (+3,600) trên mô hình 3D. */
(function () {
  'use strict';
  var LV2 = 3.6;
  /* Đối tượng: [khóa, tên, z đáy, z đỉnh] (cao độ tuyệt đối, m) */
  var ITEMS = [
    ['mong', 'Móng đơn', -1.0, -0.4],
    ['c1', 'Cột tầng 1', -0.4, 3.6],
    ['d1', 'Dầm sàn tầng 2', 3.2, 3.6],
    ['s2', 'Sàn tầng 2', 3.48, 3.6],
    ['c2', 'Cột tầng 2', 3.6, 6.9],
    ['d2', 'Dầm sàn tầng 3', 6.5, 6.9],
    ['s3', 'Sàn tầng 3', 6.78, 6.9]
  ];
  var TXT = { cut: 'Bị cắt', vis: 'Thấy (hình chiếu)', far: 'Thấy mờ (vùng View Depth)', hid: 'Ẩn' };
  /* Quy tắc rút gọn: z0 > Top ẩn; z0 ≤ Cut ≤ z1 bị cắt; dưới Cut: z1 ≥ Bottom thấy; Depth ≤ z1 < Bottom thấy mờ; z1 < Depth ẩn */
  function classify(z0, z1, T, C, B, D) {
    if (z0 > T + 1e-9) return 'hid';
    if (z0 <= C + 1e-9 && z1 >= C - 1e-9) return 'cut';
    if (z0 > C) return 'vis';
    if (z1 >= B - 1e-9) return 'vis';
    if (z1 >= D - 1e-9) return 'far';
    return 'hid';
  }
  GeoWidget.register('ch04_view_range', function (ui, el) {
    var st = { top: 2300, cut: 1200, bot: 0, dep: 0, scale: 100 };
    var xs = [0, 3.6, 7.8, 11.4], ys = [0, 4.5, 7.5], cx = 5.7, cy = 3.75;
    var g = ui.group('View Range của Tầng 2 (mm, tính từ Level 2 = +3,600)'), inp = {};
    function num(k, label) {
      inp[k] = ui.number({ label: label, value: st[k], min: -3000, max: 6000, step: 50, onChange: function (v) { st[k] = v; build(false); } }, g);
    }
    num('top', 'Top (mm)'); num('cut', 'Cut plane (mm)'); num('bot', 'Bottom (mm)'); num('dep', 'View Depth (mm)');
    var g2 = ui.group('In ấn');
    ui.number({ label: 'Tỉ lệ 1 : n', value: st.scale, min: 20, max: 500, step: 10, onChange: function (v) { st.scale = v; build(false); } }, g2);
    var keys = [['rng', 'Các mặt phẳng (cao độ)'], ['sc', 'Mặt bằng trên giấy (tim trục)']].concat(ITEMS.map(function (i) { return [i[0], i[1]]; }));
    var out = ui.readout(keys);
    var S = GeoWidget.scene3d(ui, { cam: [1.15, 0.8, 1.45], aria: 'Mô hình 3D khung nhà và các mặt phẳng View Range', maxH: 560 }), world = null;
    function fixOrder() {
      var t = st.top, c = Math.min(st.cut, t), b = Math.min(st.bot, c), d = Math.min(st.dep, b);
      var ch = (t !== st.top || c !== st.cut || b !== st.bot || d !== st.dep);
      st.cut = c; st.bot = b; st.dep = d;
      if (inp.cut) { inp.cut.value = c; inp.bot.value = b; inp.dep.value = d; }
      return ch;
    }
    function f3(z) { return (z >= 0 ? '+' : '−') + RVT.f(Math.abs(z), 3); }
    function build(reset) {
      fixOrder();
      var T = LV2 + st.top / 1000, C = LV2 + st.cut / 1000, B = LV2 + st.bot / 1000, D = LV2 + st.dep / 1000;
      out('rng', 'Top ' + f3(T) + ' · Cut ' + f3(C) + ' · Bottom ' + f3(B) + ' · Depth ' + f3(D));
      out('sc', RVT.f(11400 / st.scale, 1) + ' × ' + RVT.f(7500 / st.scale, 1) + ' mm (1 : ' + st.scale + ')');
      var cls = {};
      ITEMS.forEach(function (it) { cls[it[0]] = classify(it[2], it[3], T, C, B, D); out(it[0], TXT[cls[it[0]]]); });
      st.cls = cls;
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      S.setView(27, -1.0, { reset: reset, targetY: 2.6, noGrid: true });
      world.position.set(-cx, 0, cy);
      var COLS = { cut: [0xf08c00, 1], vis: [0x4c8bd8, 1], far: [0x8d99a8, 0.55], hid: [0xb0b8c4, 0.07] };
      function mk(k, a, b2, edges) { var c = COLS[cls[k]], op = (k === 's2' || k === 's3') ? c[1] * 0.4 : c[1]; RVT.box(S, world, a, b2, c[0], op, { edges: cls[k] !== 'hid' && edges !== false }); }
      var it = {}; ITEMS.forEach(function (i) { it[i[0]] = i; });
      var hc = 0.11, bw = 0.11;
      xs.forEach(function (x) { ys.forEach(function (y) {
        var m = it.mong; mk('mong', [x - 0.6, y - 0.6, m[2]], [x + 0.6, y + 0.6, m[3]]);
        ['c1', 'c2'].forEach(function (k) { mk(k, [x - hc, y - hc, it[k][2]], [x + hc, y + hc, it[k][3]]); });
      }); });
      [['d1', 's2'], ['d2', 's3']].forEach(function (p) {
        var d = it[p[0]];
        ys.forEach(function (y) { for (var i = 0; i < 3; i++) mk(p[0], [xs[i] + hc, y - bw, d[2]], [xs[i + 1] - hc, y + bw, d[3] - 0.12]); });
        xs.forEach(function (x) { for (var j = 0; j < 2; j++) mk(p[0], [x - bw, ys[j] + hc, d[2]], [x + bw, ys[j + 1] - hc, d[3] - 0.12]); });
        mk(p[1], [-hc, -hc, it[p[1]][2]], [11.4 + hc, 7.5 + hc, it[p[1]][3]]);
      });
      var pl = [['Top', T, 0x2f9e44], ['Cut plane', C, 0xe03131], ['Bottom', B, 0x1c7ed6], ['View Depth', D, 0x7048e8]];
      var X0 = -0.9, X1 = 12.3, Y0 = -0.9, Y1 = 8.4;
      pl.forEach(function (p, i) {
        var c = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]];
        for (var k = 0; k < 4; k++) world.add(S.line(RVT.P(c[k][0], c[k][1], p[1]), RVT.P(c[k + 1][0], c[k + 1][1], p[1]), { color: p[2], dashed: i !== 1, depthTest: true }));
      });
      var ord = pl.slice().sort(function (a, b) { return b[1] - a[1]; }), lastZ = null, ofs = 0;
      ord.forEach(function (p) { ofs = (lastZ != null && Math.abs(lastZ - p[1]) < 0.35) ? ofs + 0.45 : 0; lastZ = p[1];
        world.add(S.label(p[0] + ' ' + f3(p[1]), RVT.P(X1 + 0.5, Y0 + 1.5, p[1] + ofs * 0.5), 0.065)); });
      world.add(S.label('Level 2 +3,600', RVT.P(X0 - 0.4, Y0, LV2), 0.065));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
