/* ch08_curviloft.js — Đường dốc cong: dựng khung 3D rồi Skinning, so với kéo một đầu mặt phẳng xuống; khung hở thì không phủ được. sk3d, mét. */
(function () {
  'use strict';
  GeoWidget.register('ch08_curviloft', function (ui, el) {
    var f = SK.f, B = 4;
    var st = { R: 8, ang: 120, H: 1.5, e: 0.3, n: 12, mode: 'khung', open: false };
    var S = GeoWidget.scene3d(ui, { cam: [1.8, 3.2, 7.4], aria: 'Đường dốc cong dựng từ khung 3D' }), g = null, first = true;
    function z(t, outer) {
      var zz = st.mode === 'khung' ? st.H * t : (t > 1 - 1 / st.n / 2 ? st.H : 0);
      return zz + (outer ? st.e : 0) * (st.mode === 'khung' ? 1 : 0);
    }
    function calc() {
      var len = st.R * st.ang * Math.PI / 180, seg = len / st.n;
      return { len: len, seg: seg, slope: st.H / len * 100, max: (st.mode === 'khung' ? st.H / len : st.H / seg) * 100, cross: st.mode === 'khung' ? st.e / B * 100 : 0 };
    }
    function P(t, outer) {
      var a0 = (-90 - st.ang / 2) * Math.PI / 180, a = a0 + t * st.ang * Math.PI / 180, r = st.R + (outer ? B / 2 : -B / 2);
      return [r * Math.cos(a), r * Math.sin(a) + st.R * (1 + Math.cos(st.ang * Math.PI / 360)) / 2, z(t, outer)];
    }
    function draw() {
      var c = calc();
      out('len', f(c.len) + ' m');
      out('slope', f(c.slope, 1) + ' %');
      out('max', f(c.max, 1) + ' %' + (st.mode === 'keo' ? ' (đoạn cuối)' : ''));
      out('cross', f(c.cross, 1) + ' %');
      out('surf', st.open ? 'Không ra mặt: khung hở' : (2 * st.n) + ' tam giác, ' + (st.mode === 'khung' ? 'đều' : 'gãy đột ngột'));
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(6 * (ui.stage.clientWidth < 420 ? 1.3 : 1), 0, { reset: first, targetY: 0.3 }); first = false;
      var inner = [], outer = [], i;
      for (i = 0; i <= st.n; i++) { inner.push(P(i / st.n, false)); outer.push(P(i / st.n, true)); }
      SK.poly(S, g, inner, { color: 0x1f5fe0 }); SK.poly(S, g, outer, { color: 0x1f5fe0 });
      SK.poly(S, g, [inner[0], outer[0]], { color: 0x1f5fe0 });
      if (!st.open) SK.poly(S, g, [inner[st.n], outer[st.n]], { color: 0x1f5fe0 });
      else { g.add(S.dot(SK.P(inner[st.n][0], inner[st.n][1], inner[st.n][2]), 0xd92d20, 0.07)); g.add(S.dot(SK.P(outer[st.n][0], outer[st.n][1], outer[st.n][2]), 0xd92d20, 0.07)); }
      for (i = 0; i < st.n && !st.open; i++) {
        SK.face(S, g, [inner[i], outer[i], outer[i + 1]], { color: 0xc9ced6 });
        SK.face(S, g, [inner[i], outer[i + 1], inner[i + 1]], { color: 0xc9ced6 });
      }
      [inner, outer].forEach(function (a) { [0, st.n].forEach(function (k) { SK.poly(S, g, [a[k], [a[k][0], a[k][1], 0]], { color: 0x868e96, dashed: true }); }); });
    }
    function sl(label, key, min, max, step, dec, unit) { ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, unit: unit, onInput: function (v) { st[key] = v; draw(); } }); }
    ui.select({ label: 'Cách làm', value: st.mode, options: [['khung', 'Dựng khung 3D rồi Skinning'], ['keo', 'Kéo một đầu mặt phẳng lên']], onChange: function (v) { st.mode = v; draw(); } });
    ui.checkbox('Khung bị hở một đầu', st.open, function (v) { st.open = v; draw(); });
    sl('Bán kính tim đường', 'R', 6, 12, 0.5, 1, ' m');
    sl('Góc ôm', 'ang', 60, 180, 5, 0, '°');
    sl('Chênh cao hai đầu', 'H', 0, 3, 0.1, 1, ' m');
    sl('Siêu cao mép ngoài', 'e', 0, 0.6, 0.05, 2, ' m');
    sl('Số đoạn chia cung', 'n', 4, 36, 1, 0, '');
    var out = ui.readout([['len', 'Chiều dài dốc'], ['slope', 'Độ dốc dọc trung bình'], ['max', 'Độ dốc lớn nhất'], ['cross', 'Dốc ngang'], ['surf', 'Mặt phủ']]);
    draw();
    el.__debug = function () { return Object.assign({}, st, calc()); };
  });
})();
