/* ch03_vach.js — Bài 6: lõi/hố thang máy (4 vách + hố pit + ô cửa) và vách giật cấp (Stacked Wall). data-kind="core" | "stacked". */
(function () {
  'use strict';
  var F = function (x, d) { return RVT.f(x, d); };
  GeoWidget.register('ch03_vach', function (ui, el) {
    var kind = el.getAttribute('data-kind') || 'core';
    var A = function (k, d) { var v = el.getAttribute('data-' + k); return v == null ? d : +v; };
    var st = kind === 'core'
      ? { a: A('a', 2200), b: A('b', 2400), t: A('t', 250), H: A('hh', 3600), p: A('p', 700), dw: A('dw', 1000), dh: A('dhh', 2100) }
      : { L: A('l', 3), t1: A('t1', 300), h1: A('h1', 1000), t2: A('t2', 200), h2: A('h2', 1000), off: A('off', 0) };
    var S = GeoWidget.scene3d(ui, { cam: [6, 4, 8], aria: kind === 'core' ? 'Lõi thang máy' : 'Vách giật cấp' }), world = null;
    var g1 = ui.group(kind === 'core' ? 'Lõi thang máy' : 'Vách giật cấp (Stacked Wall)');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; build(false); } }, g1); }
    if (kind === 'core') {
      num('Bề rộng thông thủy a (mm)', 'a', 1000, 6000, 50); num('Bề sâu thông thủy b (mm)', 'b', 1000, 6000, 50);
      num('Chiều dày vách t (mm)', 't', 150, 500, 10); num('Chiều cao từ Level (mm)', 'H', 2000, 8000, 100);
      num('Chiều sâu hố pit (Base Offset âm, mm)', 'p', 0, 2500, 50);
      num('Cửa: rộng (mm)', 'dw', 0, 3000, 50); num('Cửa: cao (mm)', 'dh', 0, 3000, 50);
    } else {
      num('Chiều dài vách L (m)', 'L', 0.5, 12, 0.1);
      num('Đoạn dưới: dày (mm)', 't1', 100, 600, 10); num('Đoạn dưới: cao (mm)', 'h1', 200, 6000, 50);
      num('Đoạn trên: dày (mm)', 't2', 100, 600, 10); num('Đoạn trên: cao (mm)', 'h2', 200, 6000, 50);
      num('Lệch tâm đoạn trên (mm)', 'off', -300, 300, 10);
    }
    var out = ui.readout(kind === 'core' ? [['ext', 'Kích thước ngoài'], ['hh', 'Chiều cao vách tổng'], ['vw', 'Thể tích vách nguyên'], ['vd', 'Trừ ô cửa'], ['v', 'Thể tích bê tông vách']]
      : [['H', 'Chiều cao vách'], ['v1', 'Đoạn dưới'], ['v2', 'Đoạn trên'], ['v', 'Thể tích bê tông'], ['s', 'Diện tích cắt ngang đoạn']]);
    function build(reset) {
      var m = function (x) { return x / 1000; };
      if (kind === 'core') {
        var a = m(st.a), b = m(st.b), t = m(st.t), Ht = m(st.H + st.p), Vn = ((a + 2 * t) * (b + 2 * t) - a * b) * Ht, Vd = Math.min(m(st.dw) * m(st.dh), 1e9) * t;
        out('ext', F(a + 2 * t, 2) + ' × ' + F(b + 2 * t, 2) + ' m'); out('hh', F(Ht, 2) + ' m (từ đáy hố đến đỉnh)');
        out('vw', F(Vn, 3) + ' m³'); out('vd', F(Vd, 3) + ' m³ (cửa ' + F(m(st.dw), 2) + '×' + F(m(st.dh), 2) + ' qua 1 vách dày ' + F(t, 2) + ')'); out('v', F(Vn - Vd, 3) + ' m³');
      } else {
        var L = st.L, v1 = L * m(st.t1) * m(st.h1), v2 = L * m(st.t2) * m(st.h2);
        out('H', F(m(st.h1 + st.h2), 2) + ' m'); out('v1', F(v1, 3) + ' m³ (' + st.t1 + ' dày × ' + st.h1 + ' cao)'); out('v2', F(v2, 3) + ' m³ (' + st.t2 + ' dày × ' + st.h2 + ' cao)');
        out('v', F(v1 + v2, 3) + ' m³'); out('s', F(m(st.t1) * m(st.h1) + m(st.t2) * m(st.h2), 3) + ' m² trên mỗi mét dài × ' + F(L, 1) + ' m');
      }
      if (!S) return;
      S.dispose(world); world = new THREE.Group(); S.scene.add(world);
      var g = new THREE.Group(); world.add(g);
      if (kind === 'core') {
        var a2 = m(st.a), b2 = m(st.b), t2 = m(st.t), z0 = -m(st.p), z1 = m(st.H);
        S.setView(Math.max(a2, b2) + 1.8, z0 - 0.2, { reset: reset, targetY: (z0 + z1) / 2, noGrid: true });
        var col = RVT.COL.wall, dw = m(st.dw), dh = Math.min(m(st.dh), z1 - 0.05);
        var hx = a2 / 2, hy = b2 / 2;
        g.position.fromArray(RVT.P(0, 0, 0));
        RVT.box(S, g, [-hx - t2, -hy - t2, z0], [hx + t2, -hy, z1], col, 0.85);           // vách trước (y âm), có cửa
        RVT.box(S, g, [-hx - t2, hy, z0], [hx + t2, hy + t2, z1], col, 0.85);
        RVT.box(S, g, [-hx - t2, -hy, z0], [-hx, hy, z1], col, 0.85);
        RVT.box(S, g, [hx, -hy, z0], [hx + t2, hy, z1], col, 0.85);
        if (dw > 0 && dh > 0) RVT.box(S, g, [-dw / 2, -hy - t2 - 0.01, 0], [dw / 2, -hy + 0.01, dh], RVT.COL.pick, 0.9);
        RVT.box(S, g, [-hx, -hy, z0 - 0.02], [hx, hy, z0], RVT.COL.found, 0.8);
        g.add(S.line(RVT.P(-hx - t2 - 0.5, 0, 0), RVT.P(hx + t2 + 0.5, 0, 0), { color: RVT.COL.level, dashed: true, depthTest: true }));
        g.add(S.label('Level', RVT.P(hx + t2 + 0.9, 0, 0), 0.3));
      } else {
        var L2 = st.L, h1 = m(st.h1), h2 = m(st.h2), w1 = m(st.t1), w2 = m(st.t2), o = m(st.off);
        S.setView(Math.max(L2, h1 + h2) / 2 + 1.5, 0, { reset: reset, targetY: (h1 + h2) / 2, noGrid: true });
        g.position.fromArray(RVT.P(-L2 / 2, 0, 0));
        RVT.box(S, g, [0, -w1 / 2, 0], [L2, w1 / 2, h1], RVT.COL.wall, 1);
        RVT.box(S, g, [0, o - w2 / 2, h1], [L2, o + w2 / 2, h1 + h2], RVT.COL.column, 1);
      }
    }
    build(true);
    el.__debug = function () { return st; };
  });
})();
