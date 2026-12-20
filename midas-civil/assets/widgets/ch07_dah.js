/* ch07_dah.js — Đường ảnh hưởng (Bài 4) và tìm vị trí xếp tải bất lợi (Bài 5). Cần ch07_hl93.js nạp trước (window.CH7). */
(function () {
  'use strict';
  if (typeof GeoWidget === 'undefined') return;
  var CH7 = window.CH7;
  var TYPES = [['1', 'Dầm giản đơn'], ['2', 'Dầm liên tục 2 nhịp'], ['3', 'Dầm liên tục 3 nhịp']];
  function spansOf(st) { var t = +st.type; return [st.L1, st.L2, st.L3].slice(0, t === 1 ? 1 : t === 2 ? 2 : 3); }
  function makeModel(st) {
    var sp = spansOf(st), mx = Math.max.apply(null, sp);
    return CH7.model(sp, Math.max(12, Math.min(40, Math.round(mx / 2.5))), st.kind === 'R' ? undefined : st.x);
  }
  function spanInputs(ui, st, g, redo) {
    [['L1', 'Nhịp 1 (m)'], ['L2', 'Nhịp 2 (m)'], ['L3', 'Nhịp 3 (m)']].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: 5, max: 150, step: 0.5, onChange: function (v) { st[p[0]] = v; redo(); } }, g);
    });
  }
  /* vẽ dầm + ĐAH; opts: {yb, yz, hmax, axles:[{x,P}]} */
  function drawBeamIL(K, C, m, il, opts) {
    var x0p = 40, W = 520, s = W / m.L, yb = opts.yb, yz = opts.yz;
    function X(x) { return x0p + x * s; }
    K.line(X(0), yb, X(m.L), yb, { stroke: C.blue, 'stroke-width': 7 });
    m.supX.forEach(function (x, j) {
      K.poly([[X(x), yb + 4], [X(x) - 11, yb + 24], [X(x) + 11, yb + 24]], { fill: 'none', stroke: C.text, 'stroke-width': 2 });
      K.text(X(x), yb + 46, String.fromCharCode(65 + j), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
    });
    var mxa = 1e-9; il.y.forEach(function (v) { mxa = Math.max(mxa, Math.abs(v)); });
    var sc = opts.hmax / mxa;
    K.line(X(0), yz, X(m.L), yz, { stroke: C.muted });
    function pieces(sign) {
      var pts = [[X(il.xs[0]), yz]], i;
      for (i = 0; i < il.xs.length; i++) {
        var a = il.y[i] * sign; var xa = il.xs[i];
        if (i > 0) { var pb = il.y[i - 1] * sign; if (pb * a < 0) { var z = il.xs[i - 1] + (xa - il.xs[i - 1]) * pb / (pb - a); pts.push([X(z), yz]); } }
        pts.push([X(xa), yz - Math.max(a, 0) * sign * sc * (sign > 0 ? 1 : -1) * 0 - Math.max(a, 0) * sc * 1]);
      }
      return pts;
    }
    [1, -1].forEach(function (sign) {
      var pts = [[X(il.xs[0]), yz]];
      for (var i = 0; i < il.xs.length; i++) {
        var a = il.y[i] * sign, xa = il.xs[i];
        if (i > 0) { var pb = il.y[i - 1] * sign; if (pb * a < 0) { var z = il.xs[i - 1] + (xa - il.xs[i - 1]) * pb / (pb - a); pts.push([X(z), yz]); } }
        pts.push([X(xa), yz - Math.max(a, 0) * sign * sc]);
      }
      pts.push([X(il.xs[il.xs.length - 1]), yz]);
      K.poly(pts, { fill: sign > 0 ? C.fillGreen : C.fillRed, stroke: 'none' });
    });
    var pl = il.xs.map(function (x, i) { return [X(x), yz - il.y[i] * sc]; });
    K.poly(pl, { open: true, fill: 'none', stroke: C.text, 'stroke-width': 2 });
    if (il.kind !== 'R') {
      K.line(X(il.x), yb - 30, X(il.x), yz + opts.hmax + 12, { stroke: C.purple, 'stroke-dasharray': '5 4' });
      K.text(X(il.x), yb - 36, 'mặt cắt x = ' + MK.f(il.x, 2), { 'text-anchor': 'middle', 'font-size': 18, fill: C.purple });
    }
    var imax = 0, imin = 0;
    il.y.forEach(function (v, i) { if (v > il.y[imax]) imax = i; if (v < il.y[imin]) imin = i; });
    if (il.y[imax] > 1e-6) K.text(X(il.xs[imax]), yz - il.y[imax] * sc - 8, MK.f(il.y[imax], 3), { 'text-anchor': 'middle', 'font-size': 18, fill: C.green });
    if (il.y[imin] < -1e-6) K.text(X(il.xs[imin]), yz - il.y[imin] * sc + 22, MK.f(il.y[imin], 3), { 'text-anchor': 'middle', 'font-size': 18, fill: C.red });
    return { X: X, sc: sc };
  }
  CH7.drawBeamIL = drawBeamIL; CH7.spansOf = spansOf; CH7.makeModel = makeModel;
  var UNIT = { M: 'm', V: '', R: '' };

  /* ---------- Bài 4: ĐAH nội lực ---------- */
  GeoWidget.register('ch07_dah', function (ui, el) {
    var st = { type: '1', L1: 32.4, L2: 40, L3: 32.4, kind: 'M', x: 16.2, sup: 2, xp: 8.1 };
    var m, il;
    var g = ui.group('Dầm và đại lượng cần tìm');
    ui.select({ label: 'Sơ đồ', value: st.type, options: TYPES, onChange: function (v) { st.type = v; rebuild(); } });
    spanInputs(ui, st, g, rebuild);
    ui.select({ label: 'Đại lượng', value: st.kind, options: [['M', 'Mô men uốn M tại mặt cắt'], ['V', 'Lực cắt V tại mặt cắt (ngay bên phải)'], ['R', 'Phản lực gối']], onChange: function (v) { st.kind = v; rebuild(); } });
    ui.number({ label: 'Mặt cắt x (m, tính từ gối A)', value: st.x, min: 0, max: 450, step: 0.1, onChange: function (v) { st.x = v; rebuild(); } }, g);
    ui.number({ label: 'Gối số (khi chọn phản lực)', value: st.sup, min: 1, max: 4, step: 1, onChange: function (v) { st.sup = Math.round(v); rebuild(); } }, g);
    ui.number({ label: 'Đặt lực P = 1 kN tại x_P (m)', value: st.xp, min: 0, max: 450, step: 0.1, onChange: function (v) { st.xp = v; draw(); } }, g);
    var out = ui.readout([['xs', 'Mặt cắt x'], ['yp', 'Tung độ ĐAH tại x_P'], ['ymax', 'Tung độ lớn nhất'], ['ymin', 'Tung độ nhỏ nhất'], ['Ap', 'Diện tích phần dương'], ['An', 'Diện tích phần âm'], ['As', 'Tổng đại số hai diện tích']]);
    var K = MK.svg(ui, 600, 300, draw);
    function rebuild() {
      m = makeModel(st);
      var ns = m.supX.length;
      st.sup = Math.min(Math.max(st.sup, 1), ns);
      st.x = Math.min(Math.max(st.x, 0), m.L);
      il = CH7.il(m, st.kind, st.kind === 'R' ? st.sup - 1 : st.x);
      draw();
    }
    function draw() {
      var C = K.C(); K.clear();
      var ar = CH7.areas(il), mxv = Math.max.apply(null, il.y), mnv = Math.min.apply(null, il.y);
      var d = drawBeamIL(K, C, m, il, { yb: 80, yz: 200, hmax: 70 });
      var xp = Math.min(Math.max(st.xp, 0), m.L), yp = CH7.at(il, xp);
      K.arrow(d.X(xp), 36, d.X(xp), 76, C.red, 3);
      K.text(d.X(xp), 28, 'P = 1', { 'text-anchor': 'middle', 'font-size': 18, fill: C.red });
      K.line(d.X(xp), 200, d.X(xp), 200 - yp * d.sc, { stroke: C.red, 'stroke-width': 3 });
      K.text(300, 292, 'ĐAH ' + (st.kind === 'M' ? 'M' : st.kind === 'V' ? 'V' : 'R') + ' (dương vẽ lên trên)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      out('xs', st.kind === 'R' ? 'gối ' + String.fromCharCode(64 + st.sup) + ' (x = ' + MK.f(il.x, 1) + ' m)' : MK.f(il.x, 2) + ' m');
      out('yp', MK.f(yp, 4) + (st.kind === 'M' ? ' m' : ''));
      out('ymax', MK.f(mxv, 4)); out('ymin', MK.f(mnv, 4));
      out('Ap', MK.f(ar.pos, 3)); out('An', MK.f(ar.neg, 3)); out('As', MK.f(ar.pos + ar.neg, 3));
      st.res = { yp: yp, ymax: mxv, ymin: mnv, Ap: ar.pos, An: ar.neg };
    }
    rebuild();
    el.__debug = function () { return st; };
  });
})();
