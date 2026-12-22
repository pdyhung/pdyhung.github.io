/* ch08_mai.js — Mái đầu hồi phía trước giao mái lớn: mái trước phải ăn sâu ít nhất bằng nửa bề rộng của nó rồi mới lấy giao và xóa thừa. sk3d, đơn vị mét. */
(function () {
  'use strict';
  GeoWidget.register('ch08_mai', function (ui, el) {
    var f = SK.f, L = 10, H = 3, P = 2;
    var st = { W: 8, w: 4, s: 70, d: 1, o: 0.6, trim: false, xray: false };
    var S = GeoWidget.scene3d(ui, { cam: [-5.2, 5, 7], aria: 'Mái lớn và mái đầu hồi phía trước, có thể đẩy mái trước ăn sâu vào mái lớn' }), g = null, first = true;
    function calc() {
      var s = st.s / 100, need = st.w / 2, sec = Math.sqrt(1 + s * s);
      return { s: s, need: need, reach: st.d >= need - 1e-9, h1: H + st.W / 2 * s, h2: H + st.w / 2 * s,
        a1: 2 * L * (st.W / 2 + st.o) * sec, a2: 2 * (P * st.w / 2 + st.w * st.w / 8) * sec };
    }
    function draw() {
      if (st.w > st.W - 1) st.w = st.W - 1;
      var c = calc(), s = c.s, W = st.W, w = st.w, o = st.o, y0 = -W / 2, yf = y0 - P;
      out('need', f(c.need) + ' m (nửa bề rộng)');
      out('now', f(st.d) + ' m' + (c.reach ? ' — đủ' : ' — còn thiếu ' + f(c.need - st.d) + ' m'));
      out('state', !c.reach ? 'Hở: chưa chạm mái lớn' : (st.trim ? 'Đã giao, xóa thừa: có 2 máng xối' : 'Đủ sâu, còn phần thừa bên trong'));
      out('h', f(c.h1) + ' m / ' + f(c.h2) + ' m');
      out('a1', f(c.a1) + ' m²');
      out('a2', c.reach && st.trim ? f(c.a2) + ' m²' : '—');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(5.4 * (ui.stage.clientWidth < 420 ? 1.3 : 1), 0, { reset: first, targetY: 2.4 }); first = false;
      var roof = { color: 0x9a6a5a, opacity: st.xray ? 0.45 : 1 };
      SK.box(S, g, [-L / 2, -W / 2, 0], [L / 2, W / 2, H], { color: 0xf1efe9 });
      SK.box(S, g, [-w / 2, yf, 0], [w / 2, y0, H], { color: 0xf1efe9 });
      var ze = H - o * s, ye = W / 2 + o, hx = L / 2;
      SK.face(S, g, [[-hx, -ye, ze], [hx, -ye, ze], [hx, 0, c.h1], [-hx, 0, c.h1]], roof);
      SK.face(S, g, [[hx, ye, ze], [-hx, ye, ze], [-hx, 0, c.h1], [hx, 0, c.h1]], roof);
      [-hx, hx].forEach(function (x) { SK.face(S, g, [[x, -W / 2, H], [x, W / 2, H], [x, 0, c.h1]], { color: 0xf1efe9, opacity: st.xray ? 0.5 : 1 }); });
      SK.face(S, g, [[-w / 2, yf, H], [w / 2, yf, H], [0, yf, c.h2]], { color: 0xf1efe9 });
      var cut = c.reach && st.trim, yb = y0 + st.d, col = { color: 0x7c8aa5 };
      [-1, 1].forEach(function (k) {
        var x = k * w / 2;
        SK.face(S, g, [[x, yf, H], [x, cut ? y0 : yb, H], [0, cut ? y0 + w / 2 : yb, c.h2], [0, yf, c.h2]], col);
        if (cut) SK.poly(S, g, [[x, y0, H + 0.03], [0, y0 + w / 2, c.h2 + 0.03]], { color: 0xf08c00 });
      });
      if (!c.reach) {
        var zt = H + (W / 2 - (W / 2 - st.d)) * s;
        SK.poly(S, g, [[0, yb, c.h2], [0, y0 + w / 2, c.h2]], { color: 0xd92d20, dashed: true });
        SK.poly(S, g, [[0, yb, zt], [0, yb, c.h2]], { color: 0xd92d20 });
        g.add(S.dot(SK.P(0, y0 + w / 2, c.h2), 0xd92d20, 0.07));
      }
      SK.dim(S, g, [w / 2, y0, 0], [w / 2, yb, 0], f(st.d) + ' m', [1.1, 0, 0]);
    }
    function sl(label, key, min, max, step, dec, unit) { ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, unit: unit, onInput: function (v) { st[key] = v; draw(); } }); }
    sl('Mái trước ăn sâu vào', 'd', 0, 4, 0.1, 1, ' m');
    sl('Bề rộng mái trước', 'w', 2, 6, 0.2, 1, ' m');
    sl('Bề rộng nhà', 'W', 6, 10, 0.5, 1, ' m');
    sl('Độ dốc mái', 's', 30, 100, 5, 0, ' %');
    sl('Độ đua mái lớn', 'o', 0, 1, 0.1, 1, ' m');
    ui.checkbox('Đã Intersect và xóa phần thừa', st.trim, function (v) { st.trim = v; draw(); });
    ui.checkbox('Nhìn xuyên mái lớn', st.xray, function (v) { st.xray = v; draw(); });
    var out = ui.readout([['need', 'Cần ăn sâu tối thiểu'], ['now', 'Đang ăn sâu'], ['state', 'Tình trạng'], ['h', 'Cao đỉnh mái lớn / mái trước'], ['a1', 'Diện tích hai mái lớn'], ['a2', 'Diện tích mái trước']]);
    draw();
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
