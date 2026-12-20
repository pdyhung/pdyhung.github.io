/* ch12_giai_doan.js — Trình tự đồ án 1 trên bộ giải Winkler trong sách: chọn giai đoạn → chuyển vị, mô men, lực chống (PK.wall) */
(function () {
  'use strict';
  GeoWidget.register('ch12_giai_doan', function (ui, el) {
    var D = window.DA1W, res = D.run(), st = { i: res.length }, u = {}, g = ui.group('Giai đoạn');
    ui.number({ label: 'Giai đoạn số (1 đến ' + res.length + ')', value: st.i, min: 1, max: res.length, step: 1, onChange: function (v) { st.i = v; draw(); } }, g);
    ui.button(g, '◀ Trước', function () { st.i = Math.max(1, Math.round(u.i) - 1); draw(); }, 'btn secondary');
    ui.button(g, 'Sau ▶', function () { st.i = Math.min(res.length, Math.round(u.i) + 1); draw(); }, 'btn secondary');
    var out = ui.readout([['nm', 'Giai đoạn'], ['ex', 'Đáy đào'], ['hf', 'Chiều cao công xôn'], ['w', 'Chuyển vị lớn nhất'], ['m', 'Mô men M lớn nhất / nhỏ nhất'], ['n', 'Lực các tầng chống'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 470, draw);
    function draw() {
      var C = K.C(); K.clear(); u.i = Math.round(D.num(st.i, 1, res.length, res.length));
      var S = res[u.i - 1], sg = D.stages[u.i - 1], zs = sg.struts.map(function (t) { return t.z; }), s = 9.5, y0 = 70, x0 = 130, i;
      D.section(K, { x0: x0, y0: y0, s: s, xL: 10, xR: 215, zmax: 33, H: S.exc, L: D.L, gwl: D.gwl, t: D.t, struts: zs, q: S.exc >= 0, defl: { z: S.z, w: S.w, sc: 3 }, names: false });
      K.text(10, 22, 'Mặt cắt; nét đỏ: tường võng, ×3', { 'font-size': 18, fill: C.muted });
      var wm = 30, Mm = 1200, px = 250, pw = 150, qx = 440, qw = 150, h = 30 * s;
      function X1(w) { return px + pw * (w * 1000 + 5) / (wm + 5); } function X2(M) { return qx + qw * (M + 700) / (Mm + 700); }
      K.line(px, y0, px, y0 + h); K.line(qx, y0, qx, y0 + h); K.line(px, y0, px + pw, y0); K.line(qx, y0, qx + qw, y0);
      K.line(X1(0), y0, X1(0), y0 + h, { stroke: C.muted, 'stroke-dasharray': '4 4' }); K.line(X2(0), y0, X2(0), y0 + h, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(px + pw / 2, y0 - 12, 'w (mm)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.blue }); K.text(qx + qw / 2, y0 - 12, 'M (kNm/m)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.green });
      var A = [], B = []; for (i = 0; i < S.z.length; i++) { if (S.z[i] > 30.001) break; A.push([X1(S.w[i]), y0 + S.z[i] * s]); B.push([X2(S.M[i]), y0 + S.z[i] * s]); }
      K.poly(A, { open: true, fill: 'none', stroke: C.blue, 'stroke-width': 3 }); K.poly(B, { open: true, fill: 'none', stroke: C.green, 'stroke-width': 3 });
      K.text(px + pw, y0 + h + 24, '30 mm', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(qx + qw, y0 + h + 24, '1200', { 'text-anchor': 'end', 'font-size': 18, fill: C.muted });
      var zl = zs.length ? Math.max.apply(null, zs) : 0;
      out('nm', u.i + '. ' + sg.name); out('ex', 'tới −' + MK.f(S.exc, 1) + ' m'); out('hf', MK.f(S.exc - zl, 1) + ' m dưới tầng chống thấp nhất');
      out('w', MK.f(S.wmax * 1000, 1) + ' mm'); out('m', MK.f(S.Mmax, 0) + ' / ' + MK.f(S.Mmin, 0) + ' kNm/m');
      out('n', S.N.length ? S.N.map(function (n) { return MK.f(n.N, 0); }).join(' ; ') + ' kN/m' : 'chưa có thanh chống'); out('used', 'giai đoạn ' + u.i + (S.ok ? ', bộ giải hội tụ' : ', KHÔNG hội tụ'));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
