/* ch13_giai_doan.js — Trình tự semi-top-down của Đồ án 2 trên bộ giải Winkler trong sách: hai tường (trái q lớn, phải q nhỏ), chọn giai đoạn → chuyển vị, M, lực sàn (PK.wall) */
(function () {
  'use strict';
  GeoWidget.register('ch13_giai_doan', function (ui, el) {
    var D = window.DA2W, S0 = D.stages('std'), st = { i: S0.length, qL: 20, qR: 10 }, u = {}, g = ui.group('Giai đoạn và tải');
    ui.number({ label: 'Giai đoạn số (1 đến ' + S0.length + ')', value: st.i, min: 1, max: S0.length, step: 1, onChange: function (v) { st.i = v; draw(); } }, g);
    ui.number({ label: 'Tải tường trái qL (kN/m²)', value: st.qL, min: 0, max: 80, step: 1, onChange: function (v) { st.qL = v; draw(); } }, g);
    ui.number({ label: 'Tải tường phải qR (kN/m²)', value: st.qR, min: 0, max: 80, step: 1, onChange: function (v) { st.qR = v; draw(); } }, g);
    ui.button(g, '◀ Trước', function () { st.i = Math.max(1, Math.round(u.i) - 1); draw(); }, 'btn secondary');
    ui.button(g, 'Sau ▶', function () { st.i = Math.min(S0.length, Math.round(u.i) + 1); draw(); }, 'btn secondary');
    var out = ui.readout([['nm', 'Giai đoạn'], ['ex', 'Đáy đào · mực nước trong hố'], ['w', 'w lớn nhất: tường trái · phải'], ['m', 'M lớn nhất: trái · phải'], ['n', 'Lực sàn B0, B1: trái · phải'], ['dn', 'Chênh lực sàn trái − phải'], ['used', 'Giá trị đang dùng']]);
    var K = MK.svg(ui, 600, 525, draw);
    function draw() {
      var C = K.C(); K.clear();
      u.i = Math.round(D.num(st.i, 1, S0.length, S0.length)); u.qL = D.num(st.qL, 0, 80, 20); u.qR = D.num(st.qR, 0, 80, 10);
      var RL = D.run('std', u.qL, {}), RR = D.run('std', u.qR, {}), a = RL[u.i - 1], b = RR[u.i - 1], sg = S0[u.i - 1], zs = sg.struts.map(function (t) { return t.z; }), s = 7.4, y0 = 62, i;
      D.hole(K, { x0: 8, y0: y0, s: s, mx: 8, zmax: 24, H: sg.exc, gwl: D.gwl, slabs: zs, struts: [], qL: u.qL, qR: u.qR, lo: D.loMo, dL: { z: a.z, w: a.w }, dR: { z: b.z, w: b.w }, sc: 1.2 });
      K.text(300, 512, 'nét đỏ: tường trái · nét xanh: tường phải (chuyển vị ×1,2 px/mm)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var cy = 300, ch = 20 * 7.2, wm = 22, Mm = 600, px = 40, pw = 240, qx = 330, qw = 240;
      function X1(w) { return px + pw * (w * 1000 + 0) / wm; } function X2(M) { return qx + qw * (M + 500) / (Mm + 500); }
      K.line(px, cy, px, cy + ch); K.line(qx, cy, qx, cy + ch); K.line(px, cy, px + pw, cy); K.line(qx, cy, qx + qw, cy);
      K.line(X2(0), cy, X2(0), cy + ch, { stroke: C.muted, 'stroke-dasharray': '4 4' });
      K.text(px + pw / 2, cy - 8, 'w (mm), tối đa ' + wm, { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted }); K.text(qx + qw / 2, cy - 8, 'M (kNm/m), từ −500 đến ' + Mm, { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      [[a, C.red], [b, C.blue]].forEach(function (p) {
        var A = [], B2 = []; for (i = 0; i < p[0].z.length; i++) { A.push([X1(p[0].w[i]), cy + p[0].z[i] * 7.2]); B2.push([X2(p[0].M[i]), cy + p[0].z[i] * 7.2]); }
        K.poly(A, { open: true, fill: 'none', stroke: p[1], 'stroke-width': 3 }); K.poly(B2, { open: true, fill: 'none', stroke: p[1], 'stroke-width': 3 });
      });
      var nf = function (R) { return R.N.length ? R.N.map(function (n) { return MK.f(n.N, 0); }).join(' ; ') : '—'; };
      out('nm', u.i + '. ' + sg.name); out('ex', 'tới −' + MK.f(sg.exc, 1) + ' m · nước hạ tới −' + MK.f(Math.max(sg.exc, D.gwl), 1) + ' m');
      out('w', MK.f(a.wmax * 1000, 1) + ' · ' + MK.f(b.wmax * 1000, 1) + ' mm'); out('m', MK.f(a.Mmax, 0) + ' · ' + MK.f(b.Mmax, 0) + ' kNm/m');
      out('n', nf(a) + ' · ' + nf(b) + ' kN/m'); out('dn', a.N.length ? a.N.map(function (n, k) { return MK.f(n.N - b.N[k].N, 0); }).join(' ; ') + ' kN/m' : '—');
      out('used', 'giai đoạn ' + u.i + '; qL = ' + MK.f(u.qL, 0) + ', qR = ' + MK.f(u.qR, 0) + ' kN/m²' + (a.ok && b.ok ? '' : '; KHÔNG hội tụ'));
    }
    draw(); el.__debug = function () { return { st: st, used: u }; };
  });
})();
