/* ch11_dah.js — Đường ảnh hưởng lực dọc thanh dàn và vị trí xếp xe bất lợi (Bài 3). Cần ch11_dan.js (CH11). */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  var CH11 = window.CH11;
  GeoWidget.register('ch11_dah', function (ui, el) {
    var st = { type: 'warren', L: 48, h: 8, n: 8, sel: 'D4', veh: 'truck', v: 4.3, want: 'max', T: null, IL: null };
    var g = ui.group('Dàn, thanh và xe');
    ui.select({ label: 'Loại dàn', value: st.type, options: [['warren', 'Warren có thanh đứng'], ['pratt', 'Pratt']], onChange: function (v) { st.type = v; build(); } }, g);
    [['L', 'Nhịp L (m)', 12, 120, 1], ['h', 'Chiều cao h (m)', 3, 20, 0.5], ['n', 'Số khoang n (chẵn)', 4, 12, 2]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = p[0] === 'n' ? Math.max(4, Math.min(12, 2 * Math.round(v / 2))) : v; build(); } }, g);
    });
    var selM = ui.select({ label: 'Thanh', value: st.sel, options: [['D4', 'Cánh dưới D4']], onChange: function (v) { st.sel = v; draw(); } }, g);
    ui.select({ label: 'Xe', value: st.veh, options: [['truck', 'Xe tải HL-93 (35 + 145 + 145)'], ['tandem', 'Xe hai trục 110 + 110']], onChange: function (v) { st.veh = v; draw(); } }, g);
    ui.number({ label: 'Cự ly trục sau của xe tải (m)', value: st.v, min: 4.3, max: 9, step: 0.1, onChange: function (v) { st.v = Math.max(4.3, Math.min(9, v)); draw(); } }, g);
    ui.select({ label: 'Tìm hiệu ứng', value: st.want, options: [['max', 'Lớn nhất (kéo)'], ['min', 'Nhỏ nhất (nén)']], onChange: function (v) { st.want = v; draw(); } }, g);
    var out = ui.readout([['ymax', 'Tung độ ĐAH lớn nhất'], ['ymin', 'Tung độ ĐAH nhỏ nhất'], ['Sp', 'Diện tích dương / âm'], ['lane', 'Tải làn 9,3 kN/m: max / min'], ['veh', 'Xe (chưa hệ số)'], ['pos', 'Trục đầu xe ở x']]);
    var K = MK.svg(ui, 620, 360, draw);
    function build() {
      st.T = CH11.truss({ type: st.type, L: st.L, h: st.h, n: st.n }); st.IL = CH11.il(st.T);
      var opts = st.T.mem.map(function (m) { return [m.id, m.name]; });
      if (!opts.some(function (o) { return o[0] === st.sel; })) st.sel = 'D' + (st.T.n / 2);
      CH11.fillSelect(selM, opts, st.sel); draw();
    }
    function draw() {
      var T = st.T; if (!T) return; var C = K.C(); K.clear();
      var e = -1; T.mem.forEach(function (m, i) { if (m.id === st.sel) e = i; });
      var y = st.IL[e], ar = CH11.areas(y, T.d), ax = CH11.axles(st.veh, st.v), sc = CH11.scan(y, T.d, ax, 0.05);
      var x0 = 40, sx = 540 / T.L, yt = 35, hh = 62, yz = 250, amp = 85;
      function X(x) { return x0 + x * sx; }
      T.mem.forEach(function (m, i) { var a = T.nodes[m.i], b = T.nodes[m.j]; K.line(X(a[0]), yt + hh - a[1] / T.h * hh, X(b[0]), yt + hh - b[1] / T.h * hh, { stroke: i === e ? C.orange : C.muted, 'stroke-width': i === e ? 6 : 2 }); });
      K.line(X(0), yz, X(T.L), yz, { stroke: C.muted });
      var ym = 0; y.forEach(function (v) { ym = Math.max(ym, Math.abs(v)); }); ym = Math.max(ym, 1e-9);
      var pts = []; for (var k = 0; k <= T.n; k++) pts.push([X(k * T.d), yz - y[k] / ym * amp]);
      K.poly([[X(0), yz]].concat(pts).concat([[X(T.L), yz]]), { fill: C.fillBlue, stroke: 'none' });
      K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 });
      for (k = 0; k <= T.n; k++) K.circle(X(k * T.d), yz - y[k] / ym * amp, 4, { fill: C.blue });
      var x0v = st.want === 'max' ? sc.x0max : sc.x0min, dir = st.want === 'max' ? sc.dirmax : sc.dirmin;
      ax.forEach(function (a, i) {
        var xa = x0v - dir * a.o; if (xa < -1 || xa > T.L + 1) return;
        K.arrow(X(xa), yz - amp - 62, X(xa), yz - amp - 14, C.red, 2.5); K.text(X(xa), yz - amp - 70, String(a.P), { 'font-size': 18, fill: C.red, 'text-anchor': 'middle' });
      });
      K.text(x0, 24, 'Thanh chọn (cam) và đường ảnh hưởng N (kéo ở trên trục)', { 'font-size': 18, fill: C.muted });
      K.text(x0 + 540, yz + 32, 'tải đặt ở nút dưới (qua dầm dọc, dầm ngang)', { 'font-size': 18, fill: C.muted, 'text-anchor': 'end' });
      var ymax = Math.max.apply(null, y), ymin = Math.min.apply(null, y);
      out('ymax', MK.f(ymax, 3)); out('ymin', MK.f(ymin, 3));
      out('Sp', MK.f(ar.pos, 2) + ' / ' + MK.f(ar.neg, 2) + ' m');
      out('lane', MK.f(9.3 * ar.pos, 1) + ' / ' + MK.f(9.3 * ar.neg, 1) + ' kN');
      out('veh', MK.f(st.want === 'max' ? sc.max : sc.min, 1) + ' kN');
      out('pos', MK.f(x0v, 2) + ' m, chạy ' + (dir > 0 ? '→' : '←'));
      st.res = { ymax: ymax, ymin: ymin, area: ar, scan: sc, e: e };
    }
    build();
    el.__debug = function () { return st; };
  });
})();
