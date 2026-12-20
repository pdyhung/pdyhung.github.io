/* ch09_giai_doan.js — Dòng thời gian thi công: nhóm kích hoạt và ứng suất giữa nhịp theo giai đoạn */
(function () {
  'use strict';
  GeoWidget.register('ch09_giai_doan', function (ui, el) {
    var X = CH09, f = MK.f, st = { k: 2, Pi: 4380, Pe: 3650, dw: 4, fck: 40 };
    var g = ui.group('Số liệu');
    var sb = ui.slider({ label: 'Giai đoạn (CS)', min: 1, max: 7, step: 1, value: st.k, decimals: 0, onInput: function (v) { st.k = Math.round(v); draw(); } });
    function num(label, key, min, max, step) { ui.number({ label: label, value: st[key], min: min, max: max, step: step, onChange: function (v) { st[key] = v; draw(); } }, g); }
    num('Lực cáp sau mất mát tức thời Pi (kN)', 'Pi', 0, 10000, 50);
    num('Lực cáp sau mất mát dài hạn Pe (kN)', 'Pe', 0, 10000, 50);
    num('Lớp phủ + lan can (kN/m)', 'dw', 0, 30, 0.5);
    num('Cường độ dầm f’c (MPa)', 'fck', 20, 80, 1);
    var out = ui.readout([['nm', 'Giai đoạn'], ['tm', 'Ngày'], ['top', 'Thớ trên dầm'], ['bot', 'Thớ dưới dầm'], ['slab', 'Thớ trên bản'], ['chk', 'Kiểm tra giới hạn']]);
    var K = MK.svg(ui, 600, 350, draw);
    function draw() {
      var p = {}, kk, C = K.C(), k = st.k, S = X.stages[k - 1], i;
      for (kk in X.D) p[kk] = X.D[kk]; p.dw = st.dw;
      var s = X.stress(p, st.Pi, st.Pe, k), x0 = 30, w = 540, yT = 60, vs = 36, yB = yT + 1.6 * vs;
      K.clear();
      /* giản đồ dầm */
      var ys = yT + 1.6 * vs;
      if (k >= 4) K.poly([[x0, yT - 0.2 * vs], [x0 + w, yT - 0.2 * vs], [x0 + w, yT], [x0, yT]], { fill: k === 4 ? C.fillBlue : C.steel, stroke: C.muted });
      K.poly([[x0, yT], [x0 + w, yT], [x0 + w, ys], [x0, ys]], { fill: k >= 2 ? C.concrete : C.fillOrange, stroke: C.muted, 'stroke-width': 1.5 });
      if (k >= 2) { var pts = [], n = 40; for (i = 0; i <= n; i++) pts.push([x0 + w * i / n, ys - (p.yb - X.e(p, p.L * i / n)) * vs]); K.poly(pts, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); }
      var gx = k < 3 ? [x0 + 60, x0 + w - 60] : [x0, x0 + w];
      gx.forEach(function (xx) { K.poly([[xx, ys + 2], [xx - 11, ys + 20], [xx + 11, ys + 20]], { fill: k < 3 ? C.fillOrange : 'none', stroke: C.text, 'stroke-width': 2 }); });
      if (k >= 6) for (i = 0; i <= 12; i++) K.arrow(x0 + w * i / 12, yT - 0.2 * vs - 34, x0 + w * i / 12, yT - 0.2 * vs - 4, C.red, 1.5);
      K.text(x0, 24, S.name, { 'font-size': 19, fill: C.text });
      /* thanh thời gian */
      var tl0 = 40, tlw = 520, ty = 140;
      K.line(tl0, ty, tl0 + tlw, ty, { stroke: C.muted, 'stroke-width': 2 });
      for (i = 1; i <= 7; i++) { var tx = tl0 + tlw * (i - 1) / 6; K.circle(tx, ty, i === k ? 9 : 6, { fill: i <= k ? C.orange : C.panel, stroke: C.text }); K.text(tx, ty + 24, 'CS' + i, { 'text-anchor': 'middle', 'font-size': 17, fill: i === k ? C.orange : C.muted }); }
      /* biểu đồ ứng suất */
      var vals = [['Bản trên', s.slab, k >= 6], ['Dầm trên', s.top, k >= 2], ['Dầm dưới', s.bot, k >= 2]], zx = 330, sc = 170 / 16000, by0 = 190;
      K.line(zx, by0 - 8, zx, by0 + 3 * 42 - 8, { stroke: C.muted });
      K.text(zx, by0 - 14, '0', { 'text-anchor': 'middle', 'font-size': 16, fill: C.muted });
      vals.forEach(function (v, j) {
        var y = by0 + j * 42, len = v[1] * sc;
        K.text(8, y + 22, v[0], { 'font-size': 18, fill: C.text });
        if (v[2]) {
          K.poly([[zx, y], [zx + len, y], [zx + len, y + 30], [zx, y + 30]], { fill: v[1] <= 0 ? C.fillBlue : C.fillRed, stroke: v[1] <= 0 ? C.blue : C.red, 'stroke-width': 2 });
          K.text(len < 0 ? zx + 6 : zx - 6, y + 22, f(v[1] / 1000, 2), { 'text-anchor': len < 0 ? 'start' : 'end', 'font-size': 18, fill: C.text });
        } else K.text(zx + 6, y + 22, 'chưa có', { 'font-size': 17, fill: C.muted });
      });
      K.text(zx - 160, by0 + 3 * 42 + 22, 'nén (−) ←', { 'font-size': 17, fill: C.muted }); K.text(zx + 8, by0 + 3 * 42 + 22, '→ kéo (+)  MPa', { 'font-size': 17, fill: C.muted });
      var cmax = 0.6 * st.fck, tmax = 0.25 * Math.sqrt(st.fck), a = [s.top / 1000, s.bot / 1000], okc = a.every(function (v) { return v >= -cmax - 1e-9; }), okt = a.every(function (v) { return v <= tmax + 1e-9; });
      out('nm', S.name); out('tm', S.t0 + ' → ' + S.t1);
      out('top', f(s.top / 1000, 2) + ' MPa'); out('bot', f(s.bot / 1000, 2) + ' MPa');
      out('slab', k >= 6 ? f(s.slab / 1000, 2) + ' MPa' : 'chưa có');
      out('chk', k < 2 ? 'chưa có ứng suất' : (okc && okt ? 'đạt' : (okc ? 'kéo quá giới hạn' : 'nén quá giới hạn')) + ' (nén ≤ ' + f(cmax, 1) + '; kéo ≤ ' + f(tmax, 2) + ')');
      st.res = s;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
