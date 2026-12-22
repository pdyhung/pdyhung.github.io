/* ch01_boc_khoi_luong.js — Bóc diện tích sơn mặt tiền: mảng tường trừ lỗ cửa sổ, cửa đi (3D, sk3d). */
(function () {
  'use strict';
  GeoWidget.register('ch01_boc_khoi_luong', function (ui, el) {
    var f = SK.f;
    var st = { B: 6000, H: 3300, n: 3, k: 2, ww: 1200, wh: 1400, dw: 1600, dh: 2400, cover: 10, coats: 2, sel: true };
    var S = GeoWidget.scene3d(ui, { cam: [1.6, 1.4, 5.8], aria: 'Mặt tiền nhà có cửa sổ, mảng tường được chọn tô cam' }), g = null;
    function calc() {
      var H = st.H / 1000, B = st.B / 1000;
      var gross = B * H * st.n;
      var upper = Math.max(0, st.n - 1);
      var win = upper * st.k * st.ww * st.wh / 1e6;
      var door = st.dw * st.dh / 1e6;
      var net = gross - win - door;
      return { gross: gross, win: win, door: door, net: net, nwin: upper * st.k, lit: net * st.coats / st.cover };
    }
    function holesFor(i) {
      var B = st.B / 1000, H = st.H / 1000, hs = [];
      if (i === 0) {
        var x = -st.dw / 2000, w = st.dw / 1000, h = st.dh / 1000;
        hs.push([[x, 0.001], [x + w, 0.001], [x + w, h], [x, h]]);
      } else {
        var wm = st.ww / 1000, hm = st.wh / 1000, gap = (B - st.k * wm) / (st.k + 1), z = i * H + Math.min(0.9, H - hm - 0.05);
        for (var j = 0; j < st.k; j++) { var x0 = -B / 2 + gap + j * (wm + gap); hs.push([[x0, z], [x0 + wm, z], [x0 + wm, z + hm], [x0, z + hm]]); }
      }
      return hs;
    }
    function bad() {
      var B = st.B / 1000, H = st.H / 1000;
      return (st.n > 1 && (st.k * st.ww / 1000 > B - 0.1 * (st.k + 1) || st.wh > st.H - 100)) || st.dw > st.B - 100 || st.dh > st.H - 50 ? 'Cửa lớn hơn mảng tường: giảm kích thước cửa.' : '';
    }
    function draw(reset) {
      var r = calc(), msg = bad();
      out('gross', f(r.gross) + ' m²');
      out('open', msg ? '—' : f(r.win + r.door) + ' m² (' + r.nwin + ' cửa sổ + 1 cửa đi)');
      out('net', msg ? msg : f(r.net) + ' m²');
      out('lit', msg ? '—' : f(r.lit, 1) + ' lít');
      if (!S) return;
      var B = st.B / 1000, H = st.H / 1000, T = H * st.n;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(Math.max(T, B) * 0.62, -T / 2, { reset: reset });
      var G = new THREE.Group(); G.position.y = -T / 2; g.add(G);
      for (var i = 0; i < st.n; i++) {
        var z0 = i * H, pts = [[-B / 2, z0], [B / 2, z0], [B / 2, z0 + H], [-B / 2, z0 + H]];
        SK.push(S, G, pts, 0.2, { wall: true, y: 0, holes: msg ? [] : holesFor(i), color: st.sel ? 0xf59f4a : SK.COL.wall, select: st.sel });
        if (!msg) holesFor(i).forEach(function (h) { SK.push(S, G, h, 0.04, { wall: true, y: 0.12, color: i ? SK.COL.glass : SK.COL.wood, opacity: i ? 0.75 : 1 }); });
      }
      SK.dim(S, G, [-B / 2, 0, 0], [B / 2, 0, 0], f(st.B, 0), [0, -0.5, 0]);
      SK.dim(S, G, [B / 2, 0, 0], [B / 2, 0, H], f(st.H, 0), [0.45, 0, 0]);
      SK.man(S, G, [-B / 2 - 0.8, -0.3, 0]);
    }
    function num(label, key, min, max, step, parent) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = key === 'n' || key === 'k' ? Math.round(v) : v; draw(true); } }, parent); }
    var a = ui.group('Mảng tường (mm)');
    num('Rộng mặt tiền', 'B', 3000, 12000, 100, a); num('Cao mỗi tầng', 'H', 2600, 4500, 100, a); num('Số tầng', 'n', 1, 5, 1, a);
    var b = ui.group('Lỗ cửa (mm)');
    num('Cửa sổ mỗi tầng trên', 'k', 0, 4, 1, b); num('Rộng cửa sổ', 'ww', 600, 2400, 100, b); num('Cao cửa sổ', 'wh', 600, 2200, 100, b);
    num('Rộng cửa đi', 'dw', 700, 3000, 100, b); num('Cao cửa đi', 'dh', 2000, 3000, 100, b);
    var c = ui.group('Sơn (số liệu ví dụ)');
    num('1 lít phủ được (m²)', 'cover', 5, 16, 1, c); num('Số lớp', 'coats', 1, 3, 1, c);
    ui.checkbox('Đang chọn mảng tường (tô cam)', st.sel, function (v) { st.sel = v; draw(false); });
    var out = ui.readout([['gross', 'Tường nguyên'], ['open', 'Trừ lỗ cửa'], ['net', 'Diện tích sơn (Area)'], ['lit', 'Lượng sơn']]);
    draw(true);
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
