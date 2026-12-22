/* ch10_nha_pho.js — Đồ án 1: nhà phố hai mặt tiền dựng theo giai đoạn, kèm lỗi hay gặp (3D, sk3d). Kích thước là số liệu ví dụ. */
(function () {
  'use strict';
  GeoWidget.register('ch10_nha_pho', function (ui, el) {
    var f = SK.f, T = 0.22;
    var st = { W: 5000, D: 12000, n: 4, H1: 3900, H: 3300, stage: 6, err: 'khong' };
    var S = GeoWidget.scene3d(ui, { cam: [3, 2, 4.6], aria: 'Nhà phố hai mặt tiền dựng theo từng giai đoạn' }), g = null;
    function calc() {
      var H1 = st.H1 / 1000, H = st.H / 1000;
      return { top: H1 + (st.n - 1) * H, floor: st.n * st.W * st.D / 1e6, win: 2 * (st.n - 1) + 3 * st.n };
    }
    function rect(a, b, c, d) { return [[a, c], [b, c], [b, d], [a, d]]; }
    function level(i) { return i === 0 ? 0 : st.H1 / 1000 + (i - 1) * st.H / 1000; }
    function hgt(i) { return (i === 0 ? st.H1 : st.H) / 1000; }
    function frontHoles(i, z) {
      var W = st.W / 1000, h = hgt(i);
      if (i === 0) return [rect(W / 2 - 0.9, W / 2 + 0.9, z + 0.001, z + Math.min(2.7, h - 0.3))];
      var w = Math.min(1.2, (W - 0.9) / 2), gap = (W - 2 * w) / 3, hh = Math.min(1.6, h - 1.2);
      return [rect(gap, gap + w, z + 0.9, z + 0.9 + hh), rect(2 * gap + w, 2 * gap + 2 * w, z + 0.9, z + 0.9 + hh)];
    }
    function sideHoles(i, z) {
      var D = st.D / 1000, h = hgt(i), hh = Math.min(1.6, h - 1.2), step = (D - T) / 3, out = [];
      for (var j = 0; j < 3; j++) { var c = T + step * (j + 0.5); out.push(rect(c - 0.6, c + 0.6, z + 0.9, z + 0.9 + hh)); }
      return out;
    }
    function storey(G, i, z, h) {
      var W = st.W / 1000, D = st.D / 1000, col = st.err === 'lat' ? SK.COL.back : SK.COL.wall;
      var fh = frontHoles(i, z), sh = sideHoles(i, z);
      SK.push(S, G, rect(0, W, z, z + h), T, { wall: true, y: 0, holes: fh, color: col });
      var side = new THREE.Group(); side.rotation.y = Math.PI / 2; G.add(side);
      SK.push(S, side, rect(T, D, z, z + h), T, { wall: true, y: -W, holes: sh, color: col });
      SK.box(S, G, [0, D - T, z], [W - T, D, z + h], { color: col });
      SK.box(S, G, [0, T, z], [T, D - T, z + h], { color: col });
      fh.forEach(function (q) { SK.push(S, G, q, 0.04, { wall: true, y: 0.12, color: i ? SK.COL.glass : SK.COL.wood }); });
      sh.forEach(function (q) { SK.push(S, side, q, 0.04, { wall: true, y: -W + 0.12, color: SK.COL.glass }); });
    }
    function lines(G, z) {
      var W = st.W / 1000, D = st.D / 1000, gapped = st.err === 'ho';
      if (gapped) SK.poly(S, G, [[0.45, 0, z], [W, 0, z], [W, D, z], [0, D, z], [0, 0, z]]);
      else SK.poly(S, G, [[0, 0, z], [W, 0, z], [W, D, z], [0, D, z]], { close: true });
      SK.poly(S, G, [[T, T, z], [W - T, T, z], [W - T, D - T, z], [T, D - T, z]], { close: true });
    }
    function elevations(G) {
      var W = st.W / 1000, D = st.D / 1000, dz = st.err === 'cot' ? 0.6 : 0, c = SK.COL.pick;
      for (var i = 0; i < st.n; i++) {
        var z = level(i) + dz, h = hgt(i);
        SK.poly(S, G, [[0, -2, z], [W, -2, z], [W, -2, z + h], [0, -2, z + h]], { close: true, color: c });
        frontHoles(i, z).forEach(function (q) { SK.poly(S, G, q.map(function (p) { return [p[0], -2, p[1]]; }), { close: true, color: c }); });
        SK.poly(S, G, [[W + 2, 0, z], [W + 2, D, z], [W + 2, D, z + h], [W + 2, 0, z + h]], { close: true, color: c });
        sideHoles(i, z).forEach(function (q) { SK.poly(S, G, q.map(function (p) { return [W + 2, p[0], p[1]]; }), { close: true, color: c }); });
      }
    }
    var names = ['', '1. CAD đã lọc: chỉ còn nét', '2. Vá hở, phủ mặt mặt bằng', '3. Đặt mặt đứng quanh mặt bằng', '4. Push/Pull tường tầng 1, đục cửa', '5. Component tầng điển hình, chồng tầng', '6. Bệ, sàn, sân thượng, lan can'];
    var errs = { khong: 'Không có lỗi', ho: 'Đường bao bị hở ở một góc', cot: 'Mặt đứng đặt lệch cốt', buoc: 'Copy tầng sai bước (quên 150 mm sàn)', lat: 'Mặt tường bị lật (mặt trái)' };
    function message() {
      var e = st.err, s = st.stage;
      if (e === 'ho' && s >= 2) return 'Góc hở 450 mm: không phủ được mặt nên chưa Push/Pull được. Dò hở rồi vá.';
      if (e === 'ho') return 'Nhìn kỹ góc trước bên trái: hai nét chưa nối nhau.';
      if (e === 'cot' && s >= 3) return 'Khung mặt đứng cao hơn sàn 600 mm: bắt điểm theo nó thì mọi cửa đều lệch.';
      if (e === 'buoc' && s >= 5) return 'Mỗi tầng ăn chồng 150 mm: chiều cao công trình thiếu ' + f((st.n - 1) * 150, 0) + ' mm.';
      if (e === 'lat' && s >= 4) return 'Tường hiện màu xanh xám của mặt sau: chọn mặt rồi Reverse Faces.';
      return e === 'khong' ? 'Đúng quy trình.' : 'Lỗi này chưa lộ ra ở giai đoạn hiện tại, hãy đi tiếp giai đoạn sau.';
    }
    function draw(reset) {
      var r = calc(), W = st.W / 1000, D = st.D / 1000, e = st.err, s = st.stage;
      var top = r.top;
      if (e === 'buoc' && s >= 5) top -= (st.n - 1) * 0.15;
      out('h', f(top, 2) + ' m');
      out('a', f(r.floor, 1) + ' m²');
      out('w', r.win + ' cửa sổ + 1 cửa đi');
      out('msg', message());
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var H = r.top + 1.1, ext = Math.sqrt(W * W + D * D + H * H) / 2 * 1.28 + 1;
      S.setView(ext, -H / 2 - 0.45 + H * 0.1 + D * 0.08, { reset: reset });
      var G = new THREE.Group(); G.position.set(-W / 2, -H / 2 + 0.25 + H * 0.1 + D * 0.08, D / 2); g.add(G);
      var blocked = e === 'ho';
      if (s === 1) lines(G, 0);
      else if (s <= 3 || blocked) {
        lines(G, 0.002);
        if (!blocked) SK.push(S, G, rect(0, W, 0, D), 0.02, { holes: [rect(T, W - T, T, D - T)], z: -0.02 });
      }
      if (blocked) SK.poly(S, G, [[-0.1, -0.35, 0.01], [0.55, -0.35, 0.01], [0.55, 0.35, 0.01], [-0.1, 0.35, 0.01]], { close: true, color: SK.COL.red });
      if (s === 3 || s === 4) elevations(G);
      if (!blocked && s === 4) storey(G, 0, 0, hgt(0));
      if (!blocked && s >= 5) {
        for (var i = 0; i < st.n; i++) {
          var z = level(i) - (e === 'buoc' ? 0.15 * i : 0);
          storey(G, i, z, hgt(i));
          if (i) SK.box(S, G, [-0.08, -0.08, z - 0.08], [W + 0.08, 0.02, z], { color: SK.COL.floor });
        }
      }
      if (!blocked && s >= 6) {
        SK.box(S, G, [-0.2, -0.2, -0.45], [W + 0.2, D + 0.2, 0], { color: SK.COL.floor });
        var zt = top;
        SK.box(S, G, [0, 0, zt], [W, D, zt + 0.15], { color: SK.COL.floor });
        for (var j = 0; j <= 10; j++) { var x = j * W / 10; SK.box(S, G, [Math.min(x, W - 0.04), 0, zt + 0.15], [Math.min(x, W - 0.04) + 0.04, 0.04, zt + 1.05], { color: SK.COL.roof }); }
        for (var k = 1; k <= 18; k++) { var y = k * D / 18; SK.box(S, G, [W - 0.04, y - 0.04, zt + 0.15], [W, y, zt + 1.05], { color: SK.COL.roof }); }
        SK.box(S, G, [0, 0, zt + 1.05], [W, 0.06, zt + 1.1], { color: SK.COL.roof });
        SK.box(S, G, [W - 0.06, 0, zt + 1.05], [W, D, zt + 1.1], { color: SK.COL.roof });
      }
      SK.man(S, G, [-0.9, -0.6, s >= 6 ? -0.45 : 0]);
    }
    function num(label, key, min, max, step, parent) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = key === 'n' ? Math.round(v) : v; draw(true); } }, parent); }
    var opts = names.slice(1).map(function (t, i) { return [String(i + 1), t]; });
    ui.select({ label: 'Giai đoạn', value: String(st.stage), options: opts, onChange: function (v) { st.stage = +v; draw(false); } });
    ui.select({ label: 'Thử một lỗi', value: st.err, options: Object.keys(errs).map(function (k) { return [k, errs[k]]; }), onChange: function (v) { st.err = v; draw(false); } });
    var a = ui.group('Kích thước (mm, số liệu ví dụ)');
    num('Mặt tiền chính', 'W', 3500, 8000, 100, a); num('Mặt tiền bên', 'D', 6000, 18000, 500, a);
    num('Số tầng', 'n', 2, 5, 1, a); num('Cao tầng 1', 'H1', 3000, 4500, 100, a); num('Cao tầng trên', 'H', 2800, 3900, 100, a);
    var out = ui.readout([['h', 'Cao đến sàn sân thượng'], ['a', 'Tổng diện tích sàn'], ['w', 'Cửa cần đục'], ['msg', 'Nhận xét']]);
    draw(true);
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
