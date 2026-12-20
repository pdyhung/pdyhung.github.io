/* ch11_bao_peck.js — Bao áp lực Peck (PK.peck) cho cát, sét mềm, sét cứng: lực trên mỗi tầng chống theo diện chịu tải, cộng áp lực nước chênh (cát); so với lực chống của bộ giải Winkler (PK.wall) */
(function () {
  'use strict';
  GeoWidget.register('ch11_bao_peck', function (ui, el) {
    var D = CH11.da(el), RES = CH11.run(D), FIN = RES[RES.length - 1], NW = FIN.N;
    var st = { type: 'sand', g: D.gEff, H: D.H, phi: 30, su: 25, gwl: D.gwl }, used = {};
    ui.select({ label: 'Loại đất', value: 'sand', options: [['sand', 'Cát (Peck: chữ nhật, cộng thêm áp lực nước)'], ['soft', 'Sét mềm đến trung bình (hình thang, ứng suất tổng)'], ['stiff', 'Sét cứng (hình thang, ứng suất tổng)']], onChange: function (v) { st.type = v; draw(); } });
    var def = [['g', 'Trọng lượng riêng γ (kN/m³): cát = γ đẩy nổi trung bình', 5, 25, 0.1], ['H', 'Chiều sâu đào H (m)', 3, 25, 0.5], ['phi', 'Góc ma sát φ′ của cát (độ)', 20, 45, 1], ['su', 'Sức chống cắt không thoát nước su của sét (kN/m²)', 5, 200, 5], ['gwl', 'Mực nước ngoài, độ sâu (m)', 0, 30, 0.5]];
    var g = ui.group('Số liệu');
    def.forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['p', 'Cường độ p của bao Peck'], ['ps', 'Hợp lực đất (Peck)'], ['pw', 'Hợp lực nước chênh'], ['pt', 'Tổng Peck'], ['wk', 'Σ lực chống Winkler (đồ án 1)'], ['tl', 'Peck / Winkler'], ['tg', 'Từng tầng: Peck | Winkler'], ['dung', 'Đang dùng']]);
    var K = MK.svg(ui, 640, 400, draw);
    function draw() {
      var C = K.C(); K.clear(); var i; def.forEach(function (a) { used[a[0]] = CH11.clamp(isFinite(st[a[0]]) ? st[a[0]] : a[2], a[2], a[3]); });
      var H = used.H, pk = PK.peck({ type: st.type, g: used.g, H: H, phi: used.phi, su: used.su }), p = pk.p, zt = pk.zt, zb = pk.zb, sand = st.type === 'sand', gw = sand ? used.gwl : 1e9;
      function ps(z) { return z < zt ? p * z / zt : (z <= zb ? p : p * (H - z) / (H - zb)); }
      function pw(z) { return z > gw && z <= H ? PK.GW * (z - gw) : 0; }
      function integ(f, a, b) { var s = 0, n = 200, dz = (b - a) / n; for (var k = 0; k < n; k++) s += f(a + (k + 0.5) * dz) * dz; return s; }
      var zs = D.struts.map(function (t) { return t.z; }).filter(function (z) { return z < H; }), bd = [0];
      for (i = 0; i + 1 < zs.length; i++) bd.push((zs[i] + zs[i + 1]) / 2); bd.push(H);
      var Ps = [], Pw = []; zs.forEach(function (z, j) { Ps.push(integ(ps, bd[j], bd[j + 1])); Pw.push(integ(pw, bd[j], bd[j + 1])); });
      var tot = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); }, Tp = tot(Ps) + tot(Pw), same = Math.abs(H - D.H) < 1e-9, SN = tot(NW.map(function (t) { return t.N; }));
      var y0 = 64, s = Math.min(18, 300 / Math.max(H, 13)), xw = 90, ps_ = Math.min(4, 190 / Math.max(p, Math.max.apply(null, [1, PK.GW * Math.max(0, H - gw)]))), pm = Math.max(p, sand ? PK.GW * Math.max(0, H - gw) : 0) || 1, sc = 190 / pm;
      K.text(xw - 40, 30, 'Bao áp lực (kN/m²)', { 'font-size': 18 });
      K.el('rect', { x: xw - 28, y: y0, width: 28, height: H * s, fill: C.panel, stroke: C.border }); K.line(xw, y0, xw, y0 + H * s, { 'stroke-width': 3 });
      var A = [[xw, y0]]; for (i = 0; i <= 60; i++) { var zz = H * i / 60; A.push([xw + sc * ps(zz), y0 + zz * s]); } A.push([xw, y0 + H * s]);
      K.poly(A, { fill: C.fillOrange, stroke: C.orange, 'stroke-width': 3 });
      if (sand && gw < H) { var B = [[xw, y0 + gw * s]]; for (i = 0; i <= 30; i++) { var z2 = gw + (H - gw) * i / 30; B.push([xw + sc * pw(z2), y0 + z2 * s]); } B.push([xw, y0 + H * s]); K.poly(B, { fill: C.fillBlue, stroke: C.blue, 'stroke-width': 2, 'stroke-dasharray': '6 4' }); }
      K.text(xw + sc * p + 6, y0 + 22, MK.f(p, 1), { 'font-size': 18, fill: C.orange });
      zs.forEach(function (z) { K.el('rect', { x: xw - 14, y: y0 + z * s - 5, width: 14, height: 10, fill: C.red }); });
      bd.slice(1, -1).forEach(function (b) { K.line(xw - 28, y0 + b * s, xw + 8, y0 + b * s, { stroke: C.muted, 'stroke-dasharray': '3 3' }); });
      K.text(xw - 40, y0 + H * s + 28, '■ chống   ┄ ranh diện chịu tải', { 'font-size': 18, fill: C.muted });
      var xb = 380, wb = 180, mx = Math.max(10, Math.max.apply(null, Ps.map(function (v, j) { return v + Pw[j]; })), same ? Math.max.apply(null, NW.map(function (t) { return t.N; })) : 0);
      K.text(xb - 20, 30, 'Lực chống (kN/m)', { 'font-size': 18 }); K.line(xb, y0 - 10, xb, y0 + H * s, { stroke: C.muted });
      zs.forEach(function (z, j) { var yy = y0 + z * s, v = Ps[j] + Pw[j], nw = NW[j] ? NW[j].N : 0, lo = Math.max(0, wb * v / mx);
        K.el('rect', { x: xb, y: yy - 18, width: lo, height: 16, fill: C.orange, opacity: 0.85 }); K.text(xb + lo + 6, yy - 4, MK.f(v, 0), { 'font-size': 18, fill: C.orange });
        if (same) { K.el('rect', { x: xb, y: yy + 2, width: Math.max(0, wb * nw / mx), height: 16, fill: C.blue, opacity: 0.85 }); K.text(xb + Math.max(0, wb * nw / mx) + 6, yy + 17, MK.f(nw, 0), { 'font-size': 18, fill: C.blue }); } });
      K.text(xb - 20, 382, '■ Peck (đất + nước)   ■ Winkler', { 'font-size': 18, fill: C.muted });
      out('p', MK.f(p, 1) + ' kN/m² (' + (sand ? 'phân bố đều' : 'zt = ' + MK.f(zt, 2) + ' m, zb = ' + MK.f(zb, 2) + ' m') + ')'); out('ps', MK.f(tot(Ps), 0) + ' kN/m'); out('pw', sand ? MK.f(tot(Pw), 0) + ' kN/m' : '0 (sét: ứng suất tổng, đã gồm nước)'); out('pt', MK.f(Tp, 0) + ' kN/m');
      out('wk', same ? MK.f(SN, 0) + ' kN/m' : 'chỉ so được khi H = ' + MK.f(D.H, 0) + ' m'); out('tl', same ? MK.f(Tp / SN, 2) : '—');
      out('tg', zs.map(function (z, j) { return MK.f(Ps[j] + Pw[j], 0) + (same && NW[j] ? '|' + MK.f(NW[j].N, 0) : ''); }).join('  ·  ')); out('dung', 'γ = ' + MK.f(used.g, 1) + '; H = ' + MK.f(H, 1) + ' m; ' + (sand ? 'φ′ = ' + MK.f(used.phi, 0) + '°; nước ngoài −' + MK.f(used.gwl, 1) + ' m' : 'su = ' + MK.f(used.su, 0) + ' kN/m²'));
    }
    draw(); el.__debug = function () { return { st: st, used: used }; };
  });
})();
