/* ch05_cau_thang.js — Bài 6: cầu thang một vế bằng bê tông (family): n bậc, bước r = H/n, mặt bậc t, rộng vế, dày bản. Cần: widgets: ['rvt3d','ch05_cau_thang'] */
(function () {
  'use strict';
  var f = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch05_cau_thang', function (ui, el) {
    var st = { H: 1800, n: 11, t: 280, w: 1200, dl: 120 };
    var g = ui.group('Tham số family (mm)');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = Math.round(v); build(false); } }, g); }
    num('H — chiều cao vế (mm)', 'H', 600, 4000, 50); num('n — số bậc (số chiều cao bậc)', 'n', 4, 30, 1);
    num('t — bề rộng mặt bậc (mm)', 't', 200, 400, 5); num('w — bề rộng vế thang (mm)', 'w', 800, 2500, 50); num('dl — chiều dày bản thang (mm)', 'dl', 80, 250, 10);
    var out = ui.readout([['r', 'Chiều cao bậc r = H/n'], ['ck', 'Kiểm tra 2r + t'], ['nt', 'Số mặt bậc (n − 1)'], ['Lm', 'Chiều dài mặt bằng (n − 1)·t'], ['al', 'Góc dốc α'], ['Ln', 'Chiều dài bản nghiêng'], ['vb', 'V bản thang'], ['vs', 'V các bậc (tam giác)'], ['v', 'Tổng bê tông vế thang']]);
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 1.8, 4.2], aria: 'Vế cầu thang bê tông' }), world = null;
    function build(reset) {
      var r = st.H / st.n, nt = st.n - 1, Lm = nt * st.t, al = Math.atan2(r, st.t), Ln = Math.hypot(Lm, st.H);
      var vb = st.w * st.dl * Ln / 1e9, vs = nt * 0.5 * r * st.t * st.w / 1e9, two = 2 * r + st.t;
      out('r', f(r, 1) + ' mm'); out('ck', f(two, 1) + ' mm — ' + (two >= 600 && two <= 630 ? 'nằm trong 600–630: êm chân' : 'ngoài khoảng 600–630: nên điều chỉnh'));
      out('nt', nt + ' mặt bậc'); out('Lm', f(Lm, 0) + ' mm'); out('al', f(al * 180 / Math.PI, 1) + '°'); out('Ln', f(Ln, 0) + ' mm');
      out('vb', f(vb, 3) + ' m³'); out('vs', f(vs, 3) + ' m³'); out('v', f(vb + vs, 3) + ' m³');
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var m = 1e-3, rr = r * m, tt = st.t * m, w = st.w * m, d = st.dl * m / Math.cos(al), Lh = Lm * m, Hh = st.H * m, span = Math.max(Lh, Hh, w);
      world.position.set(-Lh / 2, -Hh / 2, 0);
      S.setView(Math.max(1.4, span * 0.85), -Hh / 2, { reset: reset, targetY: 0, noGrid: true });
      for (var i = 1; i <= nt; i++) {
        RVT.box(S, world, [(i - 1) * tt, -w / 2, Math.max(0, (i - 1) * rr - d)], [i * tt, w / 2, i * rr], RVT.COL.beam, 1);
      }
      RVT.box(S, world, [Lh, -w / 2, Hh - 0.0 - rr * 0.0 - 0.12], [Lh + 0.35 * span, w / 2, Hh], RVT.COL.slab, 1);
      RVT.box(S, world, [-0.35 * span, -w / 2, -0.12], [0, w / 2, 0], RVT.COL.slab, 1);
      var sz = 0.06 * span;
      world.add(S.label('r = ' + f(r, 0), RVT.P(Lh / 2, -w / 2 - 0.1 * span, Hh * 0.5 - 0.1 * span), sz));
      world.add(S.label('t = ' + st.t, RVT.P(tt / 2, -w / 2 - 0.1 * span, -0.1 * span), sz));
      world.add(S.label('H = ' + st.H, RVT.P(Lh + 0.2 * span, -w / 2 - 0.05 * span, Hh / 2), sz));
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
