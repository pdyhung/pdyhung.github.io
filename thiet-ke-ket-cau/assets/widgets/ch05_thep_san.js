/* ch05_thep_san.js - Tinh thep ban san b = 1 m theo TCVN 5574:2018 (alpha_m, zeta, As, mu) va chon phi/a */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var RB = { B15: 8.5, B20: 11.5, 'B22,5': 13, B25: 14.5, B30: 17 };
  var RS = { 'CB240-T': 210, 'CB300-T': 260, 'CB400-V': 350 };
  var CAND = [[6, 200], [6, 150], [8, 200], [8, 150], [8, 100], [10, 200], [10, 150], [10, 100], [12, 200], [12, 150], [12, 100], [14, 150], [14, 100]];
  function bar(d, s) { return Math.PI * d * d / 4 * 1000 / s / 100; }
  GeoWidget.register('ch05_thep_san', function (ui, el) {
    var st = { M: 8.7, b: 1, h: 100, a: 25, bt: 'B20', th: 'CB300-T', d: 10, s: 150 };
    var ins = {};
    var g1 = ui.group('Nội lực và tiết diện dải');
    ins.M = ui.number({ label: 'M (kN·m/m, trị tuyệt đối)', value: st.M, min: 0, max: 200, step: 0.1, onChange: function (v) { st.M = v; calc(); } }, g1);
    ins.b = ui.number({ label: 'Bề rộng b (m)', value: st.b, min: 0.5, max: 3, step: 0.5, onChange: function (v) { st.b = v; calc(); } }, g1);
    ins.h = ui.number({ label: 'Dày sàn h (mm)', value: st.h, min: 60, max: 600, step: 10, onChange: function (v) { st.h = v; calc(); } }, g1);
    ins.a = ui.number({ label: 'a tới trọng tâm thép (mm)', value: st.a, min: 10, max: 100, step: 1, onChange: function (v) { st.a = v; calc(); } }, g1);
    ui.select({ label: 'Bê tông', value: st.bt, options: Object.keys(RB).map(function (k) { return [k, k + ' (Rb = ' + f(RB[k], 1) + ' MPa)']; }), onChange: function (v) { st.bt = v; calc(); } });
    ui.select({ label: 'Thép', value: st.th, options: Object.keys(RS).map(function (k) { return [k, k + ' (Rs = ' + RS[k] + ' MPa)']; }), onChange: function (v) { st.th = v; calc(); } });
    var g2 = ui.group('Bố trí thép (mỗi mét)');
    ins.d = ui.number({ label: 'Đường kính φ (mm)', value: st.d, min: 6, max: 25, step: 1, onChange: function (v) { st.d = v; calc(); } }, g2);
    ins.s = ui.number({ label: 'Bước a (mm)', value: st.s, min: 50, max: 400, step: 10, onChange: function (v) { st.s = v; calc(); } }, g2);
    var row = ui.row('Ví dụ của bài');
    function preset(M, d, s, hh, aa) { st.M = M; st.d = d; st.s = s; st.h = hh; st.a = aa; ins.M.value = M; ins.d.value = d; ins.s.value = s; ins.h.value = hh; ins.a.value = aa; calc(); }
    ui.button(row, 'Gối 8,7', function () { preset(8.7, 10, 150, 100, 25); }, 'chip');
    ui.button(row, 'Nhịp 6,1', function () { preset(6.1, 8, 150, 100, 25); }, 'chip');
    ui.button(row, 'Gối 10,2', function () { preset(10.2, 10, 150, 100, 25); }, 'chip');
    var out = ui.readout([['h0', 'h0 = h − a'], ['am', 'αm = M/(Rb·b·h0²)'], ['aR', 'αR (giới hạn)'], ['xi', 'ξ = 1 − √(1−2αm)'], ['xiR', 'ξR'], ['z', 'ζ = 0,5(1+√(1−2αm))'], ['As', 'As cần thiết'], ['mu', 'μ = As/(b·h0)'], ['bt', 'As bố trí'], ['ok', 'Kết luận'], ['gy', 'Gợi ý tối thiểu']]);
    function calc() {
      var Rb = RB[st.bt], Rs = RS[st.th], h0 = (st.h - st.a) / 1000, M = st.M, b = st.b;
      var am = M / (Rb * 1000 * b * h0 * h0), xiR = 0.8 / (1 + Rs / 200000 / 0.0035), aR = xiR * (1 - 0.5 * xiR);
      var As = NaN, z = NaN, xi = NaN, mu = NaN;
      if (am <= aR) { z = 0.5 * (1 + Math.sqrt(1 - 2 * am)); xi = 1 - Math.sqrt(1 - 2 * am); As = M / (Rs * 1000 * z * h0) * 1e4 / b; mu = As / (100 * h0 * 100) * 100; }
      var Ab = bar(st.d, st.s);
      out('h0', f(h0 * 1000, 0) + ' mm'); out('am', f(am, 4)); out('aR', f(aR, 4)); out('xiR', f(xiR, 4));
      out('xi', isNaN(xi) ? '-' : f(xi, 4)); out('z', isNaN(z) ? '-' : f(z, 4));
      out('As', isNaN(As) ? 'vượt αR: tăng h hoặc cấp bền' : f(As, 2) + ' cm²/m'); out('mu', isNaN(mu) ? '-' : f(mu, 3) + ' %');
      out('bt', 'φ' + st.d + 'a' + st.s + ' = ' + f(Ab, 3) + ' cm²/m');
      var ok = !isNaN(As) && Ab >= As, mm = !isNaN(As) && As / (100 * h0 * 100) * 100 >= 0.1;
      out('ok', isNaN(As) ? 'Không đạt (αm > αR)' : (ok ? 'ĐẠT: ' + f(Ab / As, 2) + ' lần' : 'THIẾU: cần tăng thép') + (mm ? '' : '; μ < 0,1 %: lấy As,min'));
      var best = null;
      if (!isNaN(As)) CAND.forEach(function (c) { var A = bar(c[0], c[1]); if (A >= As && (!best || A < best[2])) best = [c[0], c[1], A]; });
      out('gy', best ? 'φ' + best[0] + 'a' + best[1] + ' (' + f(best[2], 2) + ' cm²/m)' : '-');
      draw(Ab, As, ok);
      st.res = { am: am, As: As, Ab: Ab, ok: ok, z: z, xiR: xiR, aR: aR };
    }
    function draw(Ab, As, ok) {
      var W = 440, H = 230, x0 = 30, w = 380, y0 = 40, hh = Math.min(120, Math.max(40, st.h * 0.35)), n = Math.max(1, Math.round(1000 * st.b / st.s));
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:320px;font:12px sans-serif" role="img" aria-label="Mặt cắt dải sàn">';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + hh + '" fill="var(--surface)" stroke="var(--border)"/>';
      var ya = y0 + hh - hh * st.a / st.h, sp = w / (1000 * st.b / st.s), r = Math.max(2, Math.min(7, st.d * hh / st.h * 0.5 + 1));
      for (var i = 0; i < 1000 * st.b / st.s && i < 60; i++) s += '<circle cx="' + (x0 + sp * (i + 0.5)) + '" cy="' + ya + '" r="' + r + '" fill="' + (ok ? '#2e9e5b' : '#c0392b') + '"/>';
      s += '<line x1="' + (x0 - 8) + '" y1="' + y0 + '" x2="' + (x0 - 8) + '" y2="' + (y0 + hh) + '" stroke="var(--muted)"/><text x="' + (x0 + 2) + '" y="' + (y0 - 8) + '" fill="var(--text)">h = ' + st.h + ' mm; a = ' + st.a + ' mm; ' + f(n, 0) + ' thanh φ' + st.d + ' trên ' + f(st.b, 1) + ' m</text>';
      var mx = Math.max(Ab, isNaN(As) ? 0 : As, 1), bw1 = 300 * (isNaN(As) ? 0 : As) / mx, bw2 = 300 * Ab / mx;
      s += '<text x="' + x0 + '" y="' + (y0 + hh + 28) + '" fill="var(--text)">As cần</text><rect x="90" y="' + (y0 + hh + 16) + '" width="' + bw1 + '" height="14" fill="#e8872b"/>';
      s += '<text x="' + x0 + '" y="' + (y0 + hh + 52) + '" fill="var(--text)">As bố trí</text><rect x="90" y="' + (y0 + hh + 40) + '" width="' + bw2 + '" height="14" fill="' + (ok ? '#2e9e5b' : '#c0392b') + '"/>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
