/* ch11_ket_qua.js — Đọc kết quả thanh dàn: bảng lực dọc theo trường hợp tải, tổ hợp TH1/TH2 và kiểm tra nhanh (Bài 4). Cần ch11_dan.js. */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  var CH11 = window.CH11;
  GeoWidget.register('ch11_ket_qua', function (ui, el) {
    var st = { type: 'warren', sel: 'D4', DC: 20.55, DW: 45.65, g: 1.292, IM: 1.25, qn: 4.5, gn: 1.5, A: 400, r: 18, Fy: 345, T: null, IL: null };
    var T0 = CH11.truss({ type: 'warren', L: 48, h: 8, n: 8 });
    var g = ui.group('Thanh và hệ số');
    ui.select({ label: 'Loại dàn (L = 48 m, h = 8 m, 8 khoang)', value: st.type, options: [['warren', 'Warren có thanh đứng'], ['pratt', 'Pratt']], onChange: function (v) { st.type = v; build(); } }, g);
    var selM = ui.select({ label: 'Thanh', value: st.sel, options: T0.mem.map(function (m) { return [m.id, m.name]; }), onChange: function (v) { st.sel = v; draw(); } }, g);
    [['DC', 'DC trên một mặt dàn (kN/m)', 0, 100, 0.05], ['DW', 'DW trên một mặt dàn (kN/m)', 0, 100, 0.05], ['g', 'Hệ số phân bố g (xe)', 0.3, 2, 0.001], ['IM', 'Hệ số 1 + IM', 1, 1.5, 0.01], ['qn', 'Tải người q (kN/m)', 0, 20, 0.1], ['gn', 'Hệ số phân bố người', 0, 2, 0.1], ['A', 'Diện tích thanh A (cm²)', 10, 3000, 10], ['r', 'Bán kính quán tính r (cm)', 2, 40, 0.5], ['Fy', 'Giới hạn chảy Fy (MPa)', 200, 700, 5]].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
    });
    var out = ui.readout([['dc', 'DC / DW'], ['K', 'HL93K: max / min'], ['M', 'HL93M: max / min'], ['ng', 'Người: max / min'], ['t1', 'TH1: max / min'], ['t2', 'TH2: max / min'], ['lam', 'Độ mảnh KL/r (giới hạn 120)'], ['cap', 'φPn nén / φPy kéo'], ['dcr', 'Hệ số sử dụng']]);
    var K = MK.svg(ui, 620, 270, draw);
    function build() { st.T = CH11.truss({ type: st.type, L: 48, h: 8, n: 8 }); st.IL = CH11.il(st.T);
      var opts = st.T.mem.map(function (m) { return [m.id, m.name]; }); CH11.fillSelect(selM, opts, st.sel); draw(); }
    function draw() {
      var T = st.T; if (!T) return; var C = K.C(); K.clear();
      var e = -1; T.mem.forEach(function (m, i) { if (m.id === st.sel) e = i; });
      var par = { DC: st.DC, DW: st.DW, g: st.g, IM: st.IM, qn: st.qn, gn: st.gn, v: 4.3 }, r = CH11.live(T, st.IL, e, par);
      var Ar = st.A / 1e4, cap = CH11.cap(Ar, st.r / 100, T.mem[e].len, st.Fy * 1000, T.E);
      var vals = [['DC', r.dc], ['DW', r.dw], ['HL93K+', r.K.max], ['HL93K−', r.K.min], ['Người+', r.ng.max], ['TH1 max', r.th1.max], ['TH1 min', r.th1.min]];
      var x0 = 50, w = 520, xz = x0 + w / 2, ym = 0; vals.forEach(function (v) { ym = Math.max(ym, Math.abs(v[1])); }); ym = Math.max(ym, 1e-9);
      vals.forEach(function (v, i) {
        var y = 28 + i * 34, len = v[1] / ym * (w / 2 - 150), col = v[1] >= 0 ? C.blue : C.red;
        K.el('rect', { x: Math.min(xz, xz + len), y: y, width: Math.max(Math.abs(len), 1), height: 22, fill: col, opacity: 0.8 });
        K.text(x0 - 6, y + 17, v[0], { 'font-size': 18, fill: C.text, 'text-anchor': 'start' });
        K.text(v[1] >= 0 ? xz + len + 6 : xz + len - 6, y + 17, MK.f(v[1], 0), { 'font-size': 18, fill: C.text, 'text-anchor': v[1] >= 0 ? 'start' : 'end' });
      });
      K.line(xz, 20, xz, 262, { stroke: C.muted });
      var Pu = Math.min(r.th1.min, r.th2.min), Tu = Math.max(r.th1.max, r.th2.max);
      var dcr = Math.max(Pu < 0 ? -Pu / cap.phiPn : 0, Tu > 0 ? Tu / cap.Ty : 0);
      out('dc', MK.f(r.dc, 0) + ' / ' + MK.f(r.dw, 0) + ' kN');
      out('K', MK.f(r.K.max, 0) + ' / ' + MK.f(r.K.min, 0) + ' kN');
      out('M', MK.f(r.M.max, 0) + ' / ' + MK.f(r.M.min, 0) + ' kN');
      out('ng', MK.f(r.ng.max, 0) + ' / ' + MK.f(r.ng.min, 0) + ' kN');
      out('t1', MK.f(r.th1.max, 0) + ' / ' + MK.f(r.th1.min, 0) + ' kN');
      out('t2', MK.f(r.th2.max, 0) + ' / ' + MK.f(r.th2.min, 0) + ' kN');
      out('lam', MK.f(cap.slender, 1) + (cap.slender > 120 ? ' (vượt)' : ' (đạt)'));
      out('cap', MK.f(cap.phiPn, 0) + ' / ' + MK.f(cap.Ty, 0) + ' kN');
      out('dcr', MK.f(dcr, 2) + (dcr <= 1 ? ' (đạt)' : ' (không đạt)'));
      st.res = { r: r, cap: cap, dcr: dcr, len: T.mem[e].len };
    }
    build();
    el.__debug = function () { return st; };
  });
})();
