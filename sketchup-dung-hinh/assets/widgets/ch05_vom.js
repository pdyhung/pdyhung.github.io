/* ch05_vom.js — Phào vòm bằng Follow Me: có và không có đoạn thẳng đứng mồi. */
(function () {
  'use strict';
  GeoWidget.register('ch05_vom', function (ui, el) {
    var st = { n: 6, lead: false, R: 900, w: 300 };
    var S = GeoWidget.scene3d(ui, { cam: [1.6, 1.4, 7], aria: 'Phào chạy theo cung nửa tròn' }), g = null;
    function draw() {
      var R = st.R / 1000, w = st.w / 1000, n = st.n, d = Math.PI / (2 * n), lh = 0.3;
      var sec = st.lead ? st.w : st.w * Math.cos(d);
      out('d', SK.f(d * 180 / Math.PI, 2) + '° (= 90° / ' + n + ')');
      out('tilt', st.lead ? '0°: chân đứng thẳng' : SK.f(d * 180 / Math.PI, 2) + '°: chân xiên');
      out('sec', SK.f(sec, 1) + ' mm'); out('lost', SK.f(st.w - sec, 1) + ' mm');
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var base = st.lead ? lh : 0, H = (base + R + w) / 2;
      /* mỗi phần tử của stations: hàm (u) → [x, z] */
      var stations = [];
      if (st.lead) stations.push(function (u) { return [-R - u, 0]; }, function (u) { return [-R - u, lh + u * Math.tan(d / 2)]; });
      for (var i = 0; i <= n; i++) (function (i) {
        var a = Math.PI - Math.PI * i / n, end = i === 0 || i === n, x = R * Math.cos(a), z = base + R * Math.sin(a);
        if (end && st.lead) return;
        stations.push(function (u) {
          if (end) return [x + (i === 0 ? -u : u), 0];
          var r = st.lead ? u / Math.cos(d) : u; return [x + r * Math.cos(a), z + r * Math.sin(a)];
        });
      })(i);
      if (st.lead) stations.push(function (u) { return [R + u, lh + u * Math.tan(d / 2)]; }, function (u) { return [R + u, 0]; });
      var prof = [[0, 0], [w, 0], [w, 0.14], [w * 0.55, 0.14], [w * 0.55, 0.26], [0, 0.26]];
      function pt(k, j) { var q = stations[k](prof[j][0]); return [q[0], -prof[j][1], q[1] - H]; }
      for (var k = 0; k < stations.length - 1; k++) for (var j = 0; j < prof.length; j++) {
        var jj = (j + 1) % prof.length; SK.face(S, g, [pt(k, j), pt(k, jj), pt(k + 1, jj), pt(k + 1, j)], { color: 0xcfdbea });
      }
      [-1, 1].forEach(function (sg) { SK.poly(S, g, prof.map(function (p) { return [sg * (R + p[0]), -p[1], -H + 0.003]; }), { close: true, color: 0xf08c00 }); });
      var path = []; if (st.lead) path.push([-R, 0.005, -H]);
      for (i = 0; i <= n; i++) { var a = Math.PI - Math.PI * i / n; path.push([R * Math.cos(a), 0.005, base + R * Math.sin(a) - H]); }
      if (st.lead) path.push([R, 0.005, -H]);
      SK.poly(S, g, path, { color: 0x0050ff });
      if (st.lead) [-R, R].forEach(function (x) { g.add(S.line(SK.P(x, 0.03, -H), SK.P(x, 0.03, lh - H), { color: 0xd92d20 })); });
      g.add(S.label(st.lead ? 'có đoạn mồi' : 'không có đoạn mồi', SK.P(0, 0, -H + 0.25), 0.2));
    }
    if (S) S.setView(1.9, -1.3, { reset: true });
    ui.slider({ label: 'Số đoạn của cung', min: 4, max: 48, step: 1, value: st.n, onInput: function (v) { st.n = v; draw(); } });
    ui.slider({ label: 'Bán kính cung (mm)', min: 500, max: 1500, step: 50, value: st.R, onInput: function (v) { st.R = v; draw(); } });
    ui.slider({ label: 'Bề rộng mặt cắt (mm)', min: 100, max: 400, step: 1, value: st.w, onInput: function (v) { st.w = v; draw(); } });
    ui.checkbox('Thêm đoạn thẳng đứng mồi ở hai chân', st.lead, function (v) { st.lead = v; draw(); });
    var out = ui.readout([['d', 'Đoạn đầu lệch phương đứng'], ['tilt', 'Chân vòm'], ['sec', 'Bề rộng tiết diện thật'], ['lost', 'Bị bóp mất']]);
    draw(); el.__debug = function () { return st; };
  });
})();
