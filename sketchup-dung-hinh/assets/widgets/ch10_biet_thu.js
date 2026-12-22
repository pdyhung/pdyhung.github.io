/* ch10_biet_thu.js — Đồ án 2: biệt thự mái dốc (mái chính + mái phụ giao nhau), phào chỉ, theo giai đoạn (3D, sk3d). Số liệu ví dụ. */
(function () {
  'use strict';
  GeoWidget.register('ch10_biet_thu', function (ui, el) {
    var f = SK.f, T = 0.22, BW = 4, P = 1.5;
    var st = { W: 10000, D: 8000, H: 3300, n: 2, i: 60, a: 600, stage: 6, err: 'khong' };
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 2.4, 4.8], aria: 'Biệt thự mái dốc nhiều phào dựng theo giai đoạn' }), g = null;
    function calc() {
      var W = st.W / 1000, D = st.D / 1000, a = st.a / 1000, i = st.i / 100, Hw = st.n * st.H / 1000, k = Math.sqrt(1 + i * i);
      var gross = (W + 2 * a) * (D + 2 * a) * k, cut = Math.pow(BW / 2 + a, 2) * k;
      return { Hw: Hw, ridge: Hw + D / 2 * i, eave: Hw - a * i, gross: gross, cut: cut, net: gross - cut, per: 2 * (W + D), deg: Math.atan(i) * 180 / Math.PI };
    }
    function rect(a, b, c, d) { return [[a, c], [b, c], [b, d], [a, d]]; }
    function walls(G, open) {
      var W = st.W / 1000, D = st.D / 1000, H = st.H / 1000;
      for (var k = 0; k < st.n; k++) {
        var z = k * H, holes = [], hs = [];
        if (open) {
          [W * 0.13, W * 0.87].forEach(function (c) { holes.push(rect(c - 0.6, c + 0.6, z + 0.9, z + 2.4)); });
          holes.push(k ? rect(W / 2 - 0.9, W / 2 + 0.9, z + 0.9, z + 2.4) : rect(W / 2 - 0.8, W / 2 + 0.8, z + 0.001, z + 2.6));
          [D * 0.3, D * 0.7].forEach(function (c) { hs.push(rect(c - 0.6, c + 0.6, z + 0.9, z + 2.4)); });
        }
        SK.push(S, G, rect(0, W, z, z + H), T, { wall: true, y: 0, holes: holes, color: SK.COL.wall });
        var side = new THREE.Group(); side.rotation.y = Math.PI / 2; G.add(side);
        SK.push(S, side, rect(T, D, z, z + H), T, { wall: true, y: -W, holes: hs, color: SK.COL.wall });
        SK.box(S, G, [0, D - T, z], [W - T, D, z + H], { color: SK.COL.wall });
        SK.box(S, G, [0, T, z], [T, D - T, z + H], { color: SK.COL.wall });
        if (st.stage >= 6) {
          holes.forEach(function (q) { SK.push(S, G, q, 0.04, { wall: true, y: 0.12, color: SK.COL.glass }); });
          hs.forEach(function (q) { SK.push(S, side, q, 0.04, { wall: true, y: -W + 0.12, color: SK.COL.glass }); });
        }
      }
    }
    function roofColor() { return st.err === 'lat' ? SK.COL.back : (st.stage >= 6 ? 0x3d5a80 : 0xd9dbe0); }
    function mainRoof(G, c) {
      var W = st.W / 1000, D = st.D / 1000, a = c.a, Hw = c.Hw, ze = c.eave, zr = c.ridge;
      SK.face(S, G, [[-a, -a, ze], [W + a, -a, ze], [W + a, D / 2, zr], [-a, D / 2, zr]], { color: roofColor() });
      SK.face(S, G, [[W + a, D + a, ze], [-a, D + a, ze], [-a, D / 2, zr], [W + a, D / 2, zr]], { color: roofColor() });
      [0, W].forEach(function (x) { SK.face(S, G, [[x, 0, Hw], [x, D, Hw], [x, D / 2, zr]], { color: SK.COL.wall }); });
    }
    function subRoof(G, c) {
      var W = st.W / 1000, a = c.a, Hw = c.Hw, ze = c.eave, i = st.i / 100, zr = Hw + BW / 2 * i, cx = W / 2, x0 = cx - BW / 2, x1 = cx + BW / 2;
      var back = st.err === 'ho' ? 0 : BW / 2, joint = st.err === 'ho' ? 0 : -a;
      SK.face(S, G, [[x0 - a, -P - a, ze], [cx, -P - a, zr], [cx, back, zr], [x0 - a, joint, ze]], { color: roofColor() });
      SK.face(S, G, [[cx, -P - a, zr], [x1 + a, -P - a, ze], [x1 + a, joint, ze], [cx, back, zr]], { color: roofColor() });
      SK.face(S, G, [[x0, -P, Hw], [x1, -P, Hw], [cx, -P, zr]], { color: SK.COL.wall });
      if (st.err !== 'ho') {
        SK.poly(S, G, [[x0 - a, -a, ze + 0.02], [cx, BW / 2, zr + 0.02], [x1 + a, -a, ze + 0.02]], { color: SK.COL.red });
      }
    }
    function molding(G, z) {
      var W = st.W / 1000, D = st.D / 1000, s = st.err === 'moi' ? 0.25 : 1;
      var pr = [[0, 0], [0.07, 0], [0.1, 0.09], [0.2, 0.15], [0.2, 0.24], [0, 0.24]].map(function (q) { return [q[0] * s, q[1]]; });
      SK.follow(S, G, pr, [[0, 0, z], [W, 0, z], [W, D, z], [0, D, z]], { close: true, color: st.err === 'moi' ? 0xf7b267 : 0xe9e3d3 });
    }
    var names = ['', '1. Tường thô, khoét lỗ cửa', '2. Sàn, cột hiên', '3. Mái chính đua ra khỏi tường', '4. Mái phụ, lấy giao với mái chính', '5. Phào chỉ bằng Follow Me', '6. Cửa, mái ngói, hoàn thiện'];
    var errs = { khong: 'Không có lỗi', duai: 'Quên độ đua mái', ho: 'Mái phụ chưa giao mái chính', lat: 'Mái bị lật (mặt trái)', moi: 'Phào bị bóp (thiếu đoạn mồi)' };
    var need = { duai: 3, ho: 4, lat: 3, moi: 5 };
    var tips = { duai: 'Mép mái nằm ngay tại tường: mưa tạt thẳng vào tường. Mái thường đua ra, ví dụ 600 mm.', ho: 'Mái phụ dừng ở mép tường, để lại khe với mái chính: kéo dài rồi lấy giao (Intersect) và xóa phần thừa.', lat: 'Mái hiện màu mặt sau: chọn mặt rồi Reverse Faces.', moi: 'Đoạn đầu đường dẫn không vuông góc mặt cắt nên tiết diện bị bóp lại.' };
    function draw(reset) {
      var c = calc(); c.a = st.err === 'duai' ? 0 : st.a / 1000;
      var W = st.W / 1000, D = st.D / 1000, s = st.stage, i = st.i / 100;
      if (st.err === 'duai') { var k = Math.sqrt(1 + i * i); c.eave = c.Hw; c.gross = W * D * k; c.cut = Math.pow(BW / 2, 2) * k; c.net = c.gross - c.cut; }
      out('ridge', '+' + f(c.ridge, 2) + ' m (dốc ' + f(c.deg, 1) + '°)');
      out('eave', '+' + f(c.eave, 2) + ' m');
      out('area', f(c.net, 1) + ' m² (đã trừ ' + f(c.cut, 1) + ' m² bị mái phụ che)');
      out('per', f(c.per, 1) + ' m mỗi vòng');
      out('msg', st.err === 'khong' ? 'Đúng quy trình.' : (s >= need[st.err] ? tips[st.err] : 'Lỗi này chưa lộ ra, hãy đi tiếp giai đoạn sau.'));
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var top = Math.max(c.ridge, c.Hw + BW / 2 * i), ext = Math.sqrt(Math.pow(W + 1.2, 2) + Math.pow(D + P + 1.2, 2) + top * top) / 2 + 0.4;
      S.setView(ext, -top / 2 - 0.15, { reset: reset });
      var G = new THREE.Group(); G.position.set(-W / 2, -top / 2, (D - P) / 2); g.add(G);
      walls(G, true);
      if (s >= 2) {
        SK.box(S, G, [-0.1, -P - 0.1, -0.15], [W + 0.1, D + 0.1, 0], { color: SK.COL.floor });
        for (var k2 = 1; k2 < st.n; k2++) SK.box(S, G, [W / 2 - BW / 2, -P, k2 * st.H / 1000 - 0.15], [W / 2 + BW / 2, 0, k2 * st.H / 1000], { color: SK.COL.floor });
        [W / 2 - BW / 2, W / 2 + BW / 2 - 0.25].forEach(function (x) { SK.box(S, G, [x, -P, 0], [x + 0.25, -P + 0.25, c.Hw - 0.2], { color: SK.COL.wall }); });
        SK.box(S, G, [W / 2 - BW / 2, -P, c.Hw - 0.2], [W / 2 + BW / 2, 0, c.Hw], { color: SK.COL.floor });
      }
      if (s >= 3) mainRoof(G, c);
      if (s >= 4) subRoof(G, c);
      if (s >= 5) for (var k3 = 1; k3 <= st.n; k3++) molding(G, k3 * st.H / 1000 - 0.24);
      SK.man(S, G, [-1.2, -P, 0]);
    }
    function num(label, key, min, max, step, parent) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = key === 'n' ? Math.round(v) : v; draw(true); } }, parent); }
    ui.select({ label: 'Giai đoạn', value: String(st.stage), options: names.slice(1).map(function (t, i) { return [String(i + 1), t]; }), onChange: function (v) { st.stage = +v; draw(false); } });
    ui.select({ label: 'Thử một lỗi', value: st.err, options: Object.keys(errs).map(function (k) { return [k, errs[k]]; }), onChange: function (v) { st.err = v; draw(false); } });
    var a = ui.group('Kích thước (số liệu ví dụ)');
    num('Rộng nhà (mm)', 'W', 7000, 14000, 500, a); num('Sâu nhà (mm)', 'D', 6000, 12000, 500, a); num('Cao tầng (mm)', 'H', 2900, 4200, 100, a); num('Số tầng', 'n', 1, 3, 1, a);
    num('Độ dốc mái (%)', 'i', 30, 100, 5, a); num('Độ đua mái (mm)', 'a', 0, 1200, 100, a);
    var out = ui.readout([['ridge', 'Cốt đỉnh mái chính'], ['eave', 'Cốt mép mái'], ['area', 'Diện tích mái chính'], ['per', 'Phào chỉ'], ['msg', 'Nhận xét']]);
    draw(true);
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
