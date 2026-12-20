/* ch08_vong_mohr.js — Ba vòng Mohr từ ba mẫu ba trục → c, φ bằng hồi quy s–t (tổng và hữu hiệu) */
(function () {
  'use strict';
  GeoWidget.register('ch08_vong_mohr', function (ui, el) {
    var PRE = {
      cu: { ten: 'CU có đo u (sét nửa cứng, lớp 5)', m: [[100, 275, 40], [200, 450, 85], [300, 625, 130]] },
      cd: { ten: 'CD thoát nước (sét nửa cứng, lớp 5)', m: [[100, 330, 0], [200, 567, 0], [300, 804, 0]] },
      uu: { ten: 'UU không thoát nước (sét mềm, lớp 2)', m: [[50, 81, 0], [100, 132, 0], [150, 181, 0]] }
    };
    var st = { pre: 'cu', m: PRE.cu.m.map(function (r) { return r.slice(); }) }, inputs = [], D = Math.PI / 180;
    var sel = ui.select({ label: 'Bộ số liệu mẫu', value: 'cu', options: Object.keys(PRE).map(function (k) { return [k, PRE[k].ten]; }), onChange: function (v) {
      st.pre = v; st.m = PRE[v].m.map(function (r) { return r.slice(); }); inputs.forEach(function (n, k) { n.value = st.m[Math.floor(k / 3)][k % 3]; n.classList.remove('invalid'); }); draw();
    } });
    st.m.forEach(function (r, j) {
      var g = ui.group('Mẫu ' + (j + 1));
      [['σ3 (kN/m²)', 0], ['σ1 lúc phá hoại (kN/m²)', 1], ['u lúc phá hoại (kN/m²)', 2]].forEach(function (a) {
        var n = ui.number({ label: a[0], value: r[a[1]], min: 0, max: 5000, step: 1, onChange: function (v) {
          var t = r.slice(); t[a[1]] = v;
          if (!(t[1] > t[0]) || t[2] >= t[0]) { n.classList.add('invalid'); n.title = 'Cần σ1 > σ3 và u < σ3'; n.value = r[a[1]]; return; }
          n.classList.remove('invalid'); n.title = ''; r[a[1]] = v; draw();
        } }, g);
        inputs.push(n);
      });
    });
    var out = ui.readout([['tot', 'Theo ứng suất tổng c, φ'], ['eff', 'Theo hữu hiệu c′, φ′'], ['q', 'Độ lệch trung bình σ1−σ3'], ['su', 'su = (σ1−σ3)/2 trung bình'], ['err', 'Sai số hồi quy (RMS)']]);
    var K = MK.svg(ui, 600, 440, draw);
    function fit(pts) {
      var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0, i;
      pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
      var den = n * sxx - sx * sx; if (Math.abs(den) < 1e-9) return null;
      var b = (n * sxy - sx * sy) / den, a = (sy - b * sx) / n, rms = 0;
      pts.forEach(function (p) { rms += Math.pow(p[1] - a - b * p[0], 2); });
      if (Math.abs(b) >= 1) return null;
      var phi = Math.asin(b) / D;
      return { a: a, b: b, phi: phi, c: a / Math.cos(phi * D), rms: Math.sqrt(rms / n) };
    }
    function pts(eff) { return st.m.map(function (r) { var u = eff ? r[2] : 0; return [(r[1] + r[0]) / 2 - u, (r[1] - r[0]) / 2]; }); }
    function draw() {
      var C = K.C(); K.clear(); var hasU = st.m.some(function (r) { return r[2] > 0; }), x0 = 60, y0 = 385, i;
      var xm = Math.max.apply(null, st.m.map(function (r) { return r[1]; })) * 1.05, rm = Math.max.apply(null, st.m.map(function (r) { return (r[1] - r[0]) / 2; }));
      var k = Math.min(520 / xm, 325 / (rm * 1.3)), X = function (v) { return x0 + v * k; }, Y = function (v) { return y0 - v * k; };
      K.line(x0, y0, x0 + 530, y0, { 'stroke-width': 2 }); K.line(x0, y0, x0, 40, { 'stroke-width': 2 });
      var step = [10, 20, 50, 100, 200, 500, 1000].filter(function (v) { return xm / v <= 7; })[0] || 1000;
      for (i = 0; i * step <= xm; i++) { K.line(X(i * step), y0, X(i * step), y0 + 6); K.text(X(i * step), y0 + 26, MK.f(i * step, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); }
      K.text(x0 + 530, y0 + 52, 'σ (kN/m²)', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(x0 + 8, 34, 'τ', { 'font-size': 20, fill: C.muted });
      function circles(eff, col) {
        st.m.forEach(function (r) {
          var u = eff ? r[2] : 0, a = r[0] - u, b = r[1] - u, c = (a + b) / 2, R = (b - a) / 2, p = [];
          for (var j = 0; j <= 60; j++) { var t = Math.PI * j / 60; p.push([X(c + R * Math.cos(t)), Y(R * Math.sin(t))]); }
          K.poly(p, { open: true, fill: 'none', stroke: col, 'stroke-width': 3 });
        });
      }
      function env(f, col, dash) {
        if (!f) return; var xe = xm, ye = f.a + f.b * xe, x1 = 0;
        var ymax = (y0 - 40) / k; if (ye > ymax) { xe = (ymax - f.a) / f.b; ye = ymax; }
        K.line(X(x1), Y(f.a), X(xe), Y(ye), { stroke: col, 'stroke-width': 2, 'stroke-dasharray': dash });
      }
      var ft = fit(pts(false)), fe = fit(pts(true));
      circles(false, C.blue); if (hasU) circles(true, C.orange);
      env(ft, C.blue, '6 4'); if (hasU) env(fe, C.orange, '6 4');
      var f = hasU ? fe : ft, col = hasU ? C.orange : C.blue;
      if (f) {
        K.circle(X(0), Y(f.a), 5, { fill: col });
        K.text(X(0) + 10, Y(f.a) - 8, hasU ? 'c′' : 'c', { 'font-size': 18, fill: col });
      }
      K.text(x0 + 530, 34, 'tổng', { 'text-anchor': 'end', 'font-size': 18, fill: C.blue });
      if (hasU) K.text(x0 + 530, 58, 'hữu hiệu (σ − u)', { 'text-anchor': 'end', 'font-size': 18, fill: C.orange });
      function fm(f, a, b) { return f ? a + ' = ' + MK.f(f.c, 1) + ' kN/m², ' + b + ' = ' + MK.f(f.phi, 1) + '°' : 'không xác định'; }
      out('tot', fm(ft, 'c', 'φ')); out('eff', hasU ? fm(fe, 'c′', 'φ′') : 'u = 0: trùng với ứng suất tổng');
      out('q', MK.f(st.m.reduce(function (s, r) { return s + r[1] - r[0]; }, 0) / 3, 1) + ' kN/m²');
      out('su', MK.f(st.m.reduce(function (s, r) { return s + (r[1] - r[0]) / 2; }, 0) / 3, 1) + ' kN/m²');
      out('err', (f ? MK.f(f.rms, 2) : '—') + ' kN/m²');
    }
    draw(); el.__debug = function () { return { st: st, fit: [fit(pts(false)), fit(pts(true))] }; };
  });
})();
