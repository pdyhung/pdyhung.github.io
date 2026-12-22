/* ch07_ban_tra.js — Bàn trà ống hộp bo góc, hai bên khoét cong bằng khối dao; thể tích gỗ tính bằng số. */
(function () {
  'use strict';
  GeoWidget.register('ch07_ban_tra', function (ui, el) {
    var st = { L: 1200, W: 600, H: 400, r: 80, t: 40, d: 120, ln: 560, mirror: true };
    var S = GeoWidget.scene3d(ui, { cam: [1.5, 1.45, 2.1], aria: 'Bàn trà hình ống hộp, hai cạnh dài bị khoét cong' }), g = null;
    function draw() {
      var L = st.L / 1000, W = st.W / 1000, H = st.H / 1000, r = st.r / 1000, t = st.t / 1000, d = st.d / 1000, ln = Math.min(st.ln, st.L - 200) / 1000;
      r = Math.min(r, H / 2 - 0.01); var ri = Math.max(0, r - t), wi = W / 2 - t, rc = Math.min(0.12, d, ln / 2);
      function cut(x) {
        var a = Math.abs(x); if (a >= ln / 2 || !d) return 0; var q = a - (ln / 2 - rc);
        return q <= 0 ? d : d - rc + Math.sqrt(Math.max(0, rc * rc - q * q));
      }
      function zo(y) { var q = Math.abs(y) - (W / 2 - r); return q <= 0 ? H : H - r + Math.sqrt(Math.max(0, r * r - q * q)); }
      function zi(y) { var a = Math.abs(y); if (a > wi) return H / 2; var q = a - (wi - ri); return q <= 0 ? H - t : H - t - ri + Math.sqrt(Math.max(0, ri * ri - q * q)); }
      var ys = [], i, xs = [];
      function add(v) { ys.push(v); ys.push(-v); }
      for (i = 0; i <= 6; i++) { var an = i / 6 * Math.PI / 2; add(W / 2 - r + r * Math.sin(an)); add(wi - ri + ri * Math.sin(an)); }
      add(wi + 1e-5); ys.push(0); ys.sort(function (a, b) { return a - b; });
      xs.push(-L / 2); if (d) { [-1, 1].forEach(function (s) { xs.push(s * ln / 2 + (s < 0 ? -1e-4 : 1e-4)); xs.push(s * ln / 2 - s * 1e-4); for (var j = 1; j <= 8; j++) xs.push(s * (ln / 2 - rc + rc * Math.cos(j / 8 * Math.PI / 2))); }); }
      xs.push(L / 2); xs.sort(function (a, b) { return a - b; });
      function yR(x) { return W / 2 - cut(x); }
      function yL(x) { return st.mirror ? -(W / 2 - cut(x)) : -W / 2; }
      /* thể tích: 2 nửa trên + dưới */
      var vol = 0, N = 160, M = 120;
      for (i = 0; i < N; i++) {
        var x = -L / 2 + (i + 0.5) * L / N, a = yL(x), b = yR(x), s = 0;
        for (var j = 0; j < M; j++) { var y = a + (j + 0.5) * (b - a) / M; s += zo(y) - zi(y); }
        vol += 2 * s * (b - a) / M * L / N;
      }
      out('vol', SK.f(vol, 4) + ' m³');
      out('mid', st.mirror ? SK.f((st.W - 2 * st.d)) + ' mm' : SK.f(st.W - st.d) + ' mm');
      out('wall', !st.d ? 'chưa khoét' : st.d > st.t ? 'khoét thủng thành bên, thấy lòng ống' : 'chưa thủng: vết khoét nông hơn thành ' + st.t + ' mm');
      out('sym', st.mirror ? 'đối xứng hai bên' : 'lỗi: quên lấy đối xứng khối dao');
      if (!S) return;
      S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      var pos = [];
      function P(x, y, z) { return SK.P(x, y, z); }
      function quad(p, q, u, v) { [p, q, u, p, u, v].forEach(function (k) { pos.push(k[0], k[1], k[2]); }); }
      var cl = function (y, x) { return Math.max(yL(x), Math.min(yR(x), y)); };
      var zz = [function (y) { return zo(y); }, function (y) { return zi(y); }, function (y) { return H - zo(y); }, function (y) { return H - zi(y); }];
      for (i = 0; i < xs.length - 1; i++) {
        var x0 = xs[i], x1 = xs[i + 1];
        zz.forEach(function (f) {
          for (var j = 0; j < ys.length - 1; j++) {
            var a0 = cl(ys[j], x0), b0 = cl(ys[j + 1], x0), a1 = cl(ys[j], x1), b1 = cl(ys[j + 1], x1);
            quad(P(x0, a0, f(a0)), P(x0, b0, f(b0)), P(x1, b1, f(b1)), P(x1, a1, f(a1)));
          }
        });
        [yL, yR].forEach(function (e) {
          var a = e(x0), b = e(x1);
          quad(P(x0, a, zo(a)), P(x1, b, zo(b)), P(x1, b, zi(b)), P(x0, a, zi(a)));
          quad(P(x0, a, H - zo(a)), P(x1, b, H - zo(b)), P(x1, b, H - zi(b)), P(x0, a, H - zi(a)));
        });
      }
      [-L / 2, L / 2].forEach(function (x) {
        for (var j = 0; j < ys.length - 1; j++) { var a = cl(ys[j], x), b = cl(ys[j + 1], x); quad(P(x, a, zo(a)), P(x, b, zo(b)), P(x, b, zi(b)), P(x, a, zi(a))); quad(P(x, a, H - zo(a)), P(x, b, H - zo(b)), P(x, b, H - zi(b)), P(x, a, H - zi(a))); }
      });
      var geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      var mat = S.mat(0xe2c39a, 1); mat.side = THREE.DoubleSide; g.add(new THREE.Mesh(geo, mat));
      /* cạnh */
      function along(e, f) { SK.poly(S, g, xs.map(function (x) { var y = e(x); return [x, y, f(y)]; })); }
      [yL, yR].forEach(function (e) {
        along(e, zz[0]); along(e, zz[2]);
        var inner = function (x) { var y = e(x); return Math.max(-wi, Math.min(wi, y)); };
        along(inner, zz[1]); along(inner, zz[3]);
      });
      [-L / 2, L / 2].forEach(function (x) {
        [0, 1].forEach(function (k) {
          var w = k ? wi : W / 2, f = k ? zz[1] : zz[0], h = k ? zz[3] : zz[2], p = [];
          var q = ys.filter(function (y) { return Math.abs(y) <= w + 1e-9; });
          q.forEach(function (y) { p.push([x, y, f(y)]); }); q.slice().reverse().forEach(function (y) { p.push([x, y, h(y)]); });
          SK.poly(S, g, p, { close: true });
        });
      });
    }
    if (S) S.setView(1.15, -0.25, { reset: true, targetY: 0.2 });
    var G = ui.group('Kích thước (mm)');
    [['L', 'Dài', 800, 1600], ['W', 'Rộng', 450, 800], ['H', 'Cao', 280, 500], ['r', 'Bo góc', 20, 140], ['t', 'Dày thành', 20, 60]].forEach(function (q) {
      ui.number({ label: q[1], value: st[q[0]], min: q[2], max: q[3], step: 10, onChange: function (v) { st[q[0]] = v; draw(); } }, G);
    });
    ui.slider({ label: 'Khối dao ăn sâu (mm)', min: 0, max: 200, step: 10, value: st.d, onInput: function (v) { st.d = v; draw(); } });
    ui.slider({ label: 'Dài khối dao (mm)', min: 200, max: 900, step: 20, value: st.ln, onInput: function (v) { st.ln = v; draw(); } });
    ui.checkbox('Đã lấy đối xứng khối dao (Mirror)', st.mirror, function (v) { st.mirror = v; draw(); });
    var out = ui.readout([['mid', 'Bề rộng chỗ thắt'], ['wall', 'Vết khoét'], ['sym', 'Đối xứng'], ['vol', 'Thể tích gỗ']]);
    draw(); el.__debug = function () { return st; };
  });
})();
