/* ch08_taluy.js — Đường trên sườn dốc: taluy đào (mép ăn vào núi) và taluy đắp (mép hở). Taluy 1:m = 1 đứng : m ngang. sk3d, mét. */
(function () {
  'use strict';
  GeoWidget.register('ch08_taluy', function (ui, el) {
    var f = SK.f, X = 7, Y = 12, lastY = 12;
    var st = { k: 30, B: 6, dz: 0, m: 1.5, on: true };
    var S = GeoWidget.scene3d(ui, { cam: [9, 3, 3], aria: 'Đường cắt ngang sườn đồi với mái taluy đào và đắp' }), g = null, first = true;
    function side(s) {
      var k = st.k / 100, edge = s * st.B / 2, diff = k * edge - st.dz;
      if (Math.abs(diff) < 1e-9) return { kind: 'none', t: 0, y: edge, z: st.dz, h: 0 };
      var sg = diff > 0 ? 1 : -1, den = 1 / st.m - sg * s * k;
      if (den <= 1e-6) return { kind: sg > 0 ? 'cut' : 'fill', t: null, y: edge, z: st.dz, h: null };
      var t = Math.abs(diff) / den, y = edge + s * t;
      return { kind: sg > 0 ? 'cut' : 'fill', t: t, y: y, z: k * y, h: Math.abs(k * y - st.dz) };
    }
    function area(a, b) {
      var k = st.k / 100, cut = 0, fill = 0, n = 2000, y0 = a.y, y1 = b.y, h = (y1 - y0) / n;
      for (var i = 0; i < n; i++) {
        var y = y0 + (i + 0.5) * h, z;
        if (y < -st.B / 2) z = st.dz + (a.z - st.dz) * (-st.B / 2 - y) / (-st.B / 2 - a.y);
        else if (y > st.B / 2) z = st.dz + (b.z - st.dz) * (y - st.B / 2) / (b.y - st.B / 2);
        else z = st.dz;
        var d = k * y - z; if (d > 0) cut += d * h; else fill -= d * h;
      }
      return { cut: cut, fill: fill };
    }
    function txt(q) {
      if (q.kind === 'none') return 'ngang mặt đất';
      var name = q.kind === 'cut' ? 'Đào' : 'Đắp';
      if (q.t == null) return name + ': mái không chạm đất';
      return name + ' rộng ' + f(q.t) + ' m, cao ' + f(q.h) + ' m';
    }
    function draw() {
      var a = side(-1), b = side(1), k = st.k / 100, ok = a.t != null && b.t != null;
      Y = ok ? Math.max(12, Math.ceil(Math.max(-a.y, b.y) + 2)) : 12;
      out('lo', txt(a)); out('hi', txt(b));
      var ar = ok ? area(a, b) : null;
      out('area', ar ? 'đào ' + f(ar.cut) + ' m² · đắp ' + f(ar.fill) + ' m²' : '—');
      out('state', !st.on ? 'Chưa hàn: mép đường hở' : (ok ? 'Đã khép tới đất' : 'Giảm m cho mái dốc hơn'));
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(8 * Y / 12 * (ui.stage.clientWidth < 420 ? 1.3 : 1), -4, { reset: first || Y !== lastY, noGrid: true }); first = false; lastY = Y;
      function strip(p, q, col) { SK.face(S, g, [[-X, p[0], p[1]], [X, p[0], p[1]], [X, q[0], q[1]], [-X, q[0], q[1]]], { color: col }); }
      var yl = Math.max(-Y, a.y), yr = Math.min(Y, b.y);
      strip([-Y, -Y * k], [yl, yl * k], 0xa8c690);
      strip([yr, yr * k], [Y, Y * k], 0xa8c690);
      strip([-st.B / 2, st.dz], [st.B / 2, st.dz], 0x7a7f87);
      (function () {
        var x = X - 0.01, z0 = -Y * k - 1.5, prof = [[x, -Y, -Y * k]];
        if (ok) prof.push([x, yl, yl * k], [x, -st.B / 2, st.dz], [x, st.B / 2, st.dz], [x, yr, yr * k]);
        prof.push([x, Y, Y * k], [x, Y, z0], [x, -Y, z0]);
        if (ok && st.on) SK.face(S, g, prof, { color: 0xc9a77c, edges: false });
      })();
      SK.poly(S, g, [[-X, 0, st.dz + 0.04], [X, 0, st.dz + 0.04]], { color: 0xffffff, dashed: true });
      [[a, -1], [b, 1]].forEach(function (p) {
        var q = p[0], e = p[1] * st.B / 2, col = q.kind === 'cut' ? 0xe8a35c : 0x8ecae6;
        if (st.on && q.t) strip([e, st.dz], [q.y, q.z], col);
      });
      [-X, X].forEach(function (x) {
        SK.poly(S, g, [[x, -Y, -Y * k], [x, Y, Y * k]], { color: 0x2f9e44, dashed: true });
        if (ok) SK.poly(S, g, [[x, a.y, a.z], [x, -st.B / 2, st.dz], [x, st.B / 2, st.dz], [x, b.y, b.z]], { color: 0xd92d20 });
      });
    }
    function sl(label, key, min, max, step, dec, unit) { ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec, unit: unit, onInput: function (v) { st[key] = v; draw(); } }); }
    sl('Độ dốc ngang của sườn đồi', 'k', 0, 60, 5, 0, ' %');
    sl('Bề rộng mặt đường', 'B', 4, 10, 0.5, 1, ' m');
    sl('Mặt đường cao hơn đất tại tim', 'dz', -2, 2, 0.1, 1, ' m');
    sl('Hệ số mái taluy m (1 đứng : m ngang)', 'm', 0.5, 2.5, 0.25, 2, '');
    ui.checkbox('Đã hàn mặt taluy (Curviloft)', st.on, function (v) { st.on = v; draw(); });
    var out = ui.readout([['lo', 'Mép xuống dốc'], ['hi', 'Mép lên dốc'], ['area', 'Mặt cắt ngang'], ['state', 'Tình trạng']]);
    draw();
    el.__debug = function () { var a = side(-1), b = side(1); return { st: st, lo: a, hi: b, area: a.t != null && b.t != null ? area(a, b) : null }; };
  });
})();
