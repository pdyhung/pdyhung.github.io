/* ch11_cot_thep.js — Từ bao mô men Winkler (PK.wall) tới diện tích thép: As = n·M/(0,9·d·fy) (gần đúng, sơ bộ) so với nghiệm khối chữ nhật; so với thép bố trí φ@s */
(function () {
  'use strict';
  GeoWidget.register('ch11_cot_thep', function (ui, el) {
    var D = CH11.da(el), RES = CH11.run(D), ENV = CH11.env(RES);
    var st = { n: 1.35, a: 100, fy: 350, fc: 17, phi: 32, s: 100 }, used = {};
    var def = [['n', 'Hệ số vượt tải n', 1, 2, 0.05], ['a', 'Khoảng từ mép đến trọng tâm thép a (mm)', 50, 200, 5], ['fy', 'Cường độ tính toán thép fy (N/mm²)', 200, 500, 5], ['fc', 'Cường độ tính toán bê tông chịu nén (N/mm²)', 8, 40, 0.5], ['phi', 'Đường kính thanh φ (mm)', 12, 40, 2], ['s', 'Khoảng cách thanh s (mm)', 50, 300, 5]];
    var g = ui.group('Vật liệu và bố trí thép (tính cho 1 m bề rộng tường)');
    def.forEach(function (a) { ui.number({ label: a[1], value: st[a[0]], min: a[2], max: a[3], step: a[4], onChange: function (v) { st[a[0]] = v; draw(); } }, g); });
    var out = ui.readout([['d', 'Chiều cao hữu ích d'], ['mp', 'Mu phía hố (M dương)'], ['ap', 'As gần đúng, phía hố'], ['ae', 'As chính xác hơn, phía hố'], ['an', 'As gần đúng, phía đất'], ['rho', 'Hàm lượng thép phía hố'], ['pv', 'Thép bố trí φ@s'], ['kl', 'Nhận xét'], ['dung', 'Đang dùng']]);
    var K = MK.svg(ui, 640, 450, draw);
    function asApprox(M, d, fy) { return M / (0.9 * d * fy * 1000); }
    function asExact(M, d, fy, fc) { var k = 1 - 2 * M / (fc * 1000 * d * d); if (k < 0) return NaN; return fc * 1000 * d * (1 - Math.sqrt(k)) / (fy * 1000); }
    function draw() {
      var C = K.C(); K.clear(); var i; def.forEach(function (a) { used[a[0]] = CH11.clamp(isFinite(st[a[0]]) ? st[a[0]] : a[2], a[2], a[3]); });
      var n = used.n, d = D.t - used.a / 1000, fy = used.fy, fc = used.fc, Aprov = Math.PI * used.phi * used.phi / 4 * 1000 / used.s / 100;
      var z = ENV.z, L = D.L, y0 = 74, s = 10, cx = 330, hw = 230, Mp = ENV.Mmax.map(function (v) { return n * Math.max(0, v); }), Mn = ENV.Mmin.map(function (v) { return n * Math.max(0, -v); });
      var ap = Mp.map(function (M) { return asApprox(M, d, fy) * 1e4; }), an = Mn.map(function (M) { return asApprox(M, d, fy) * 1e4; });
      var amax = Math.max(Math.max.apply(null, ap), Math.max.apply(null, an), Aprov), asc = CH11.nice(amax * 1.1, 10);
      function X(v) { return cx + hw * v / asc; }
      K.text(cx - hw, 30, '◄ phía đất (M âm)', { 'font-size': 18, fill: C.green }); K.text(cx + hw, 30, 'phía hố (M dương) ►', { 'text-anchor': 'end', 'font-size': 18, fill: C.red });
      K.text(cx - hw, 58, MK.f(asc, 0), { 'font-size': 18, fill: C.muted }); K.text(cx + hw, 58, MK.f(asc, 0), { 'text-anchor': 'end', 'font-size': 18, fill: C.muted }); K.text(cx, 58, 'As (cm²/m)', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      K.line(cx, y0, cx, y0 + L * s, { 'stroke-width': 2 }); K.line(cx - hw, y0, cx + hw, y0, { 'stroke-width': 2 }); CH11.zAxis(K, C, cx - hw, y0, s, L, 10);
      var P = [[cx, y0]], Q = [[cx, y0]]; for (i = 0; i < z.length; i++) { P.push([X(ap[i]), y0 + z[i] * s]); Q.push([X(-an[i]), y0 + z[i] * s]); } P.push([cx, y0 + L * s]); Q.push([cx, y0 + L * s]);
      K.poly(P, { fill: C.fillRed, stroke: C.red, 'stroke-width': 3 }); K.poly(Q, { fill: C.fillGreen, stroke: C.green, 'stroke-width': 3 });
      [-1, 1].forEach(function (sg) { K.line(X(sg * Aprov), y0, X(sg * Aprov), y0 + L * s, { stroke: C.orange, 'stroke-width': 2, 'stroke-dasharray': '7 5' }); });
      K.text(cx, 410, 'Nét cam đứt: thép bố trí φ' + MK.f(used.phi, 0) + '@' + MK.f(used.s, 0) + ' = ' + MK.f(Aprov, 1) + ' cm²/m', { 'text-anchor': 'middle', 'font-size': 18, fill: C.orange });
      K.text(cx, 436, 'Thép phải ở bên ngoài vùng tô màu thì mới đủ', { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      var iM = ENV.Mmax.indexOf(Math.max.apply(null, ENV.Mmax)), Mu = Mp[iM], Mun = Math.max.apply(null, Mn), Ap = asApprox(Mu, d, fy) * 1e4, Ae = asExact(Mu, d, fy, fc) * 1e4, An = asApprox(Mun, d, fy) * 1e4;
      var bad = isNaN(Ae), kl = bad ? 'Tiết diện không đủ chịu nén: tăng t hoặc cấp bê tông' : (Aprov >= Ap && Aprov >= An ? 'Thép bố trí đủ theo công thức gần đúng' : 'Thép bố trí THIẾU, tăng φ hoặc giảm s');
      out('d', MK.f(d * 1000, 0) + ' mm'); out('mp', MK.f(Mu, 0) + ' kNm/m (z = ' + MK.f(z[iM], 1) + ' m)'); out('ap', MK.f(Ap, 1) + ' cm²/m'); out('ae', bad ? '— (không giải được)' : MK.f(Ae, 1) + ' cm²/m (chênh ' + MK.f((Ap / Ae - 1) * 100, 1) + ' %)');
      out('an', MK.f(An, 1) + ' cm²/m (Mu = ' + MK.f(Mun, 0) + ')'); out('rho', MK.f(Ap / (d * 100) * 100 / 100, 2) + ' %'); out('pv', MK.f(Aprov, 1) + ' cm²/m'); out('kl', kl);
      out('dung', 'n = ' + MK.f(n, 2) + '; a = ' + MK.f(used.a, 0) + ' mm; fy = ' + MK.f(fy, 0) + '; fc = ' + MK.f(fc, 1) + ' N/mm²');
    }
    draw(); el.__debug = function () { return { st: st, used: used }; };
  });
})();
