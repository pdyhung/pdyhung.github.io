/* ch03_bo_cua.js — Bộ cửa đi hai cánh: khuôn chữ U, cánh khung kính, mở cánh, lấy đối xứng, copy dọc hành lang (3D). */
(function () {
  'use strict';
  GeoWidget.register('ch03_bo_cua', function (ui, el) {
    var f = SK.f;
    var st = { W: 1600, H: 2400, t: 60, rail: 100, ang: 45, n: 1, gap: 3000, mirror: true, glass: true };
    var S = GeoWidget.scene3d(ui, { cam: [2.2, 1.8, 4.6], aria: 'Bộ cửa gồm khuôn hình chữ U, hai cánh khung kính đang mở' }), g = null;
    function calc() {
      var lw = (st.W - 2 * st.t) / 2, lh = st.H - st.t, gw = lw - 2 * st.rail, gh = lh - 2 * st.rail;
      return { lw: lw, lh: lh, gw: gw, gh: gh, glass: gw * gh / 1e6 };
    }
    function leaf(parent, c, hinge, dirSign, open) {
      var G = new THREE.Group(), lw = c.lw / 1000, lh = c.lh / 1000, r = st.rail / 1000, d = 0.04;
      var x0 = 0, x1 = lw * dirSign, holes = [[[x0 + r * dirSign, r], [x1 - r * dirSign, r], [x1 - r * dirSign, lh - r], [x0 + r * dirSign, lh - r]]];
      SK.push(S, G, [[x0, 0], [x1, 0], [x1, lh], [x0, lh]], d, { wall: true, y: -d / 2, holes: holes, color: SK.COL.wood, select: true });
      if (st.glass) SK.push(S, G, holes[0], 0.008, { wall: true, y: -0.004, color: SK.COL.glass, opacity: 0.55 });
      SK.box(S, G, [x1 - r * dirSign * 0.6, -d / 2 - 0.05, lh / 2 - 0.02], [x1 - r * dirSign * 0.4, -d / 2, lh / 2 + 0.1], { color: 0x444a52, edges: false });
      G.position.fromArray(SK.P(hinge, 0, 0)); G.rotation.y = -open * dirSign * Math.PI / 180; parent.add(G);
    }
    function door(parent, c, x, open) {
      var G = new THREE.Group(), W = st.W / 1000, H = st.H / 1000, t = st.t / 1000, D = G;
      SK.push(S, G, [[-W / 2, 0], [-W / 2 + t, 0], [-W / 2 + t, H - t], [W / 2 - t, H - t], [W / 2 - t, 0], [W / 2, 0], [W / 2, H], [-W / 2, H]], 0.1, { wall: true, y: -0.05, color: 0x8d6235 });
      leaf(D, c, -W / 2 + t, 1, open);
      if (st.mirror) leaf(D, c, W / 2 - t, -1, open);
      else leaf(D, c, 0, 1, open);
      G.position.fromArray(SK.P(x, 0, 0)); parent.add(G);
    }
    function bad(c) { return c.gw < 100 || c.gh < 100 ? 'Khung cánh quá rộng so với cửa: giảm bề rộng khung.' : st.gap < st.W + 100 && st.n > 1 ? 'Bước copy nhỏ hơn bề rộng cửa: các bộ cửa đè nhau.' : ''; }
    function draw(reset) {
      var c = calc(), msg = bad(c);
      out('lw', f(c.lw, 0) + ' × ' + f(c.lh, 0) + ' mm');
      out('gl', st.glass ? f(c.gw, 0) + ' × ' + f(c.gh, 0) + ' mm = ' + f(c.glass, 3) + ' m²' : 'không có kính');
      out('def', st.glass ? '4: bộ cửa, khuôn, cánh, kính' : '3: bộ cửa, khuôn, cánh');
      out('inst', st.n + ' bộ cửa · ' + 2 * st.n + ' cánh' + (st.glass ? ' · ' + 2 * st.n + ' tấm kính (' + f(2 * st.n * c.glass, 2) + ' m²)' : ''));
      out('msg', msg || (st.mirror ? 'Cánh phải là bản đối xứng của cánh trái: bản lề ở hai mép ngoài.' : 'Chỉ copy, không đối xứng: cánh thứ hai có bản lề ở giữa cửa, mở sai phía.'));
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var W = st.W / 1000, H = st.H / 1000, step = st.gap / 1000, total = (st.n - 1) * step;
      var G = new THREE.Group(); G.position.y = -H / 2; g.add(G);
      S.setView(Math.max((total + W) * 0.55, H * 0.8), -H / 2, { reset: reset });
      for (var i = 0; i < st.n; i++) door(G, c, -total / 2 + i * step, st.ang);
      SK.dim(S, G, [-total / 2 - W / 2, 0, H], [-total / 2 + W / 2, 0, H], f(st.W, 0), [0, 0, 0.3]);
      SK.dim(S, G, [total / 2 + W / 2, 0, 0], [total / 2 + W / 2, 0, H], f(st.H, 0), [0.35, 0, 0]);
    }
    function num(label, key, min, max, step, parent) { return ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = key === 'n' ? Math.round(v) : v; draw(true); } }, parent); }
    var a = ui.group('Kích thước (mm)');
    num('Rộng bộ cửa', 'W', 900, 2400, 100, a); num('Cao bộ cửa', 'H', 2000, 3000, 100, a); num('Bề rộng khuôn', 't', 40, 120, 10, a); num('Bề rộng thanh khung cánh', 'rail', 50, 200, 10, a);
    var b = ui.group('Copy dọc hành lang');
    num('Số bộ cửa', 'n', 1, 5, 1, b); num('Bước tim – tim (mm)', 'gap', 1000, 5000, 100, b);
    ui.slider({ label: 'Góc mở cánh (°)', min: 0, max: 90, step: 5, value: st.ang, onInput: function (v) { st.ang = v; draw(false); } });
    ui.checkbox('Cánh phải lấy đối xứng (mirror)', st.mirror, function (v) { st.mirror = v; draw(false); });
    ui.checkbox('Tấm kính là component riêng', st.glass, function (v) { st.glass = v; draw(false); });
    var out = ui.readout([['lw', 'Mỗi cánh'], ['gl', 'Ô kính mỗi cánh'], ['def', 'Định nghĩa component'], ['inst', 'Số bản đang đặt'], ['msg', 'Nhận xét']]);
    draw(true);
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
