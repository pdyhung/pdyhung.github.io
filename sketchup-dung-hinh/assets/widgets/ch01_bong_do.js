/* ch01_bong_do.js — Bóng đổ của một khối nhà theo vĩ độ, ngày, giờ (giờ mặt trời). 3D, sk3d. Trục xanh lá = hướng Bắc. */
(function () {
  'use strict';
  var R = Math.PI / 180, MD = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  function sun(lat, day, hour) {
    var dec = 23.45 * Math.sin(360 * (284 + day) / 365 * R), Ha = 15 * (hour - 12);
    var sp = Math.sin(lat * R), cp = Math.cos(lat * R), sd = Math.sin(dec * R), cd = Math.cos(dec * R);
    var alt = Math.asin(sp * sd + cp * cd * Math.cos(Ha * R));
    var e = -cd * Math.sin(Ha * R), n = cp * sd - sp * cd * Math.cos(Ha * R), u = Math.sin(alt);
    var az = (Math.atan2(e, n) / R + 360) % 360;
    return { alt: alt / R, az: az, v: [e, n, u], dec: dec };
  }
  window.CH01_SUN = sun;
  function hull(P) {
    P = P.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], up = [];
    P.forEach(function (p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
    P.slice().reverse().forEach(function (p) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); });
    lo.pop(); up.pop(); return lo.concat(up);
  }
  GeoWidget.register('ch01_bong_do', function (ui, el) {
    var f = SK.f;
    var st = { lat: 21, month: 6, day: 21, hour: 9, H: 6 };
    var A = 4, B = 3;
    var S = GeoWidget.scene3d(ui, { cam: [3.2, 5.2, 4.6], aria: 'Khối nhà và bóng đổ trên mặt đất theo vị trí mặt trời' }), g = null;
    function draw(reset) {
      var doy = MD[st.month - 1] + st.day, s = sun(st.lat, doy, st.hour);
      out('dec', f(s.dec, 1) + '°');
      var up = s.alt > 0.5;
      out('alt', f(s.alt, 1) + '°');
      var names = ['Bắc', 'Đông Bắc', 'Đông', 'Đông Nam', 'Nam', 'Tây Nam', 'Tây', 'Tây Bắc'];
      out('az', up ? f(s.az, 0) + '° (' + names[Math.round(s.az / 45) % 8] + ')' : '—');
      var len = up ? st.H / Math.tan(s.alt * R) : 0;
      out('len', up ? f(len) + ' m' : 'mặt trời dưới chân trời');
      if (!S) return;
      if (g) S.dispose(g); g = new THREE.Group(); S.scene.add(g);
      S.setView(9, 0, { reset: reset, noGrid: true });
      SK.box(S, g, [-11, -11, -0.12], [11, 11, -0.02], { color: up ? 0xd9d4c5 : 0x8a8f99, edges: false });
      SK.axes(S, g, 7);
      var lN = S.label('Bắc', SK.P(0, 7.6, 0.2), 0.34); g.add(lN);
      var lE = S.label('Đông', SK.P(7.8, 0, 0.2), 0.34); g.add(lE);
      SK.box(S, g, [-A / 2, -B / 2, 0], [A / 2, B / 2, st.H], { color: 0xf1efe9 });
      if (up) {
        var t = st.H / s.v[2];
        var base = [[-A / 2, -B / 2], [A / 2, -B / 2], [A / 2, B / 2], [-A / 2, B / 2]];
        var pts = base.concat(base.map(function (p) { var x = p[0] - s.v[0] * t, y = p[1] - s.v[1] * t, d = Math.hypot(x, y); if (d > 14) { x *= 14 / d; y *= 14 / d; } return [x, y]; }));
        SK.face(S, g, hull(pts).map(function (p) { return [p[0], p[1], 0.005]; }), { color: 0x6b6f78, edges: false, opacity: 0.85 });
        var D = 8, sp = [s.v[0] * D, s.v[1] * D, s.v[2] * D];
        SK.poly(S, g, [sp, [0, 0, 0]], { color: 0xf08c00, dashed: true });
        g.add(S.dot(SK.P(sp[0], sp[1], sp[2]), 0xffb000, 0.22));
      }
    }
    function sl(label, key, min, max, step, dec) { ui.slider({ label: label, min: min, max: max, step: step, value: st[key], decimals: dec || 0, onInput: function (v) { st[key] = v; draw(false); } }); }
    sl('Vĩ độ (°, dương là Bắc)', 'lat', -60, 66, 1);
    sl('Tháng', 'month', 1, 12, 1);
    sl('Ngày trong tháng', 'day', 1, 28, 1);
    sl('Giờ mặt trời (12 = chính ngọ)', 'hour', 5, 19, 0.5, 1);
    sl('Chiều cao khối (m)', 'H', 2, 10, 0.5, 1);
    var out = ui.readout([['dec', 'Xích vĩ mặt trời'], ['alt', 'Độ cao mặt trời'], ['az', 'Hướng mặt trời'], ['len', 'Bóng của khối']]);
    draw(true);
    el.__debug = function () { var s = sun(st.lat, MD[st.month - 1] + st.day, st.hour); return Object.assign({}, st, s); };
  });
})();
