/* ch09_thoi_gian.js — Từ biến, co ngót và cường độ bê tông theo thời gian (CEB-FIP) */
(function () {
  'use strict';
  GeoWidget.register('ch09_thoi_gian', function (ui, el) {
    var X = CH09, f = MK.f, st = { RH: 70, h0: 150, fck: 40, t0: 7, t: 1000, s: 0.25 };
    var g = ui.group('Vật liệu và môi trường');
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; if (st.t < st.t0) st.t = st.t0; draw(); } }, g); }
    num('Độ ẩm tương đối RH (%)', 'RH', 40, 99, 1);
    num('Kích thước quy đổi h = 2Ac/u (mm)', 'h0', 50, 1000, 10);
    num('Cường độ đặc trưng f’ck (MPa)', 'fck', 20, 80, 1);
    num('Tuổi bắt đầu chịu tải t0 (ngày)', 't0', 1, 90, 1);
    num('Thời điểm xét t (ngày)', 't', 1, 36500, 10);
    ui.select({ label: 'Loại xi măng (s)', value: String(st.s), options: [['0.2', 'RS: cứng nhanh (0,20)'], ['0.25', 'N, R: thường (0,25)'], ['0.38', 'SL: cứng chậm (0,38)']], onChange: function (v) { st.s = +v; draw(); } });
    var out = ui.readout([['fc', 'Cường độ fcm(t)'], ['ec', 'Mô đun E(t)/E28'], ['ph', 'Hệ số từ biến φ(t, t0)'], ['sh', 'Co ngót εsh(t)'], ['fin', 'φ(∞), εsh(∞)']]);
    var K = MK.svg(ui, 600, 300, draw);
    function draw() {
      var C = K.C(), x0 = 70, w = 500, y0 = 24, h = 190, i, n = 70, T0 = 1, T1 = 36500, ph = [], sh = [], fc = [];
      function sx(t) { return x0 + w * Math.log(t / T0) / Math.log(T1 / T0); }
      function sy(v) { return y0 + h * (1 - v); }
      var phInf = X.phi(T1, st.t0, st.RH, st.h0, st.fck), shInf = -X.esh(T1, 3, st.RH, st.h0, st.fck), fInf = X.fcmt(st.fck, T1, st.s);
      K.clear();
      K.line(x0, y0 + h, x0 + w, y0 + h, { stroke: C.muted }); K.line(x0, y0, x0, y0 + h, { stroke: C.muted });
      [1, 10, 100, 1000, 10000].forEach(function (t) { K.line(sx(t), y0 + h, sx(t), y0 + h + 5, { stroke: C.muted }); K.text(sx(t), y0 + h + 24, String(t), { 'text-anchor': 'middle', 'font-size': 17, fill: C.muted }); });
      K.text(x0 + w / 2, y0 + h + 50, 't (ngày, thang log)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      [0, 0.5, 1].forEach(function (v) { K.text(x0 - 8, sy(v) + 6, f(v, 1), { 'text-anchor': 'end', 'font-size': 17, fill: C.muted }); });
      for (i = 0; i <= n; i++) {
        var t = Math.exp(Math.log(T1) * i / n); if (t < 1) t = 1;
        fc.push([sx(t), sy(X.fcmt(st.fck, t, st.s) / fInf)]);
        if (t > st.t0) ph.push([sx(t), sy(X.phi(t, st.t0, st.RH, st.h0, st.fck) / phInf)]);
        sh.push([sx(t), sy(-X.esh(t, 3, st.RH, st.h0, st.fck) / shInf)]);
      }
      K.poly(fc, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.poly(ph, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      K.poly(sh, { open: true, fill: 'none', stroke: C.orange, 'stroke-width': 3 });
      K.line(sx(st.t), y0, sx(st.t), y0 + h, { stroke: C.red, 'stroke-dasharray': '4 4' });
      K.text(x0 + 10, y0 + 22, 'xanh lá: fcm(t)   xanh dương: φ(t)   cam: εsh(t)', { 'font-size': 16, fill: C.muted });
      K.text(x0 + 10, y0 + 44, '(chuẩn hóa theo giá trị tại 100 năm)', { 'font-size': 16, fill: C.muted });
      var ph1 = X.phi(st.t, st.t0, st.RH, st.h0, st.fck), sh1 = -X.esh(st.t, 3, st.RH, st.h0, st.fck), fc1 = X.fcmt(st.fck, st.t, st.s);
      out('fc', f(fc1, 1) + ' MPa');
      out('ec', f(Math.sqrt(X.bcc(st.t, st.s)), 3));
      out('ph', f(ph1, 3));
      out('sh', f(sh1 * 1e6, 0) + '·10⁻⁶');
      out('fin', f(phInf, 2) + '; ' + f(shInf * 1e6, 0) + '·10⁻⁶');
      st.res = { phi: ph1, esh: sh1, fcm: fc1, phiInf: phInf };
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
