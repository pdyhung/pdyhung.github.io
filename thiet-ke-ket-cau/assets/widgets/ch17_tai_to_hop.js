/* ch17_tai_to_hop.js - Gio tinh theo tang (TCVN 2737:1995) va to hop tai trong (ULS/SLS/PLS) cua du an Go! Phu Ly */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var TER = { A: [250, 0.14], B: [300, 0.18], C: [400, 0.28] };
  var FL = [['URF', 14.7, 219.381, 293.903], ['RF', 11.9, 396.741, 552.782], ['2ND', 6.4, 420.640, 586.081], ['1MF', 3.1, 454.101, 632.700]];
  function kz(z, t) { var m = TER[t]; return 1.844 * Math.pow(z / m[0], m[1]); }

  function modeGio(ui, el) {
    var st = { W0: 1.25, ter: 'B', c: 1.4, dir: 'x', H: 14.7 };
    var g = ui.group('Gió tĩnh TCVN 2737:1995');
    ui.number({ label: 'W0 vùng IIIB (kN/m²)', value: st.W0, min: 0.3, max: 2.5, step: 0.01, onChange: function (v) { st.W0 = v; calc(); } }, g);
    ui.number({ label: 'Hệ số khí động c (đón + hút)', value: st.c, min: 0.5, max: 2.5, step: 0.1, onChange: function (v) { st.c = v; calc(); } }, g);
    ui.select({ label: 'Dạng địa hình', value: st.ter, options: [['A', 'A: trống trải'], ['B', 'B: tương đối trống (dự án)'], ['C', 'C: đô thị dày đặc']], onChange: function (v) { st.ter = v; calc(); } });
    ui.select({ label: 'Phương gió', value: st.dir, options: [['x', 'Phương X (diện đón gió nhỏ hơn)'], ['y', 'Phương Y']], onChange: function (v) { st.dir = v; calc(); } });
    var out = ui.readout([['k1', 'k(z) tầng URF (14,7 m)'], ['w1', 'Wj tầng URF'], ['F1', 'Lực URF'], ['F2', 'Lực RF'], ['F3', 'Lực 2ND'], ['F4', 'Lực 1MF'], ['V', 'Lực cắt đáy ΣF'], ['M', 'Moment lật tại ±0,00 ΣF·z']]);
    function calc() {
      var tot = 0, mom = 0, fs = [], i;
      for (i = 0; i < FL.length; i++) {
        var z = FL[i][1], k = kz(z, st.ter), w = st.W0 * k * st.c, S = st.dir === 'x' ? FL[i][2] : FL[i][3], F = w * S;
        fs.push([FL[i][0], z, k, w, F]); tot += F; mom += F * z;
      }
      out('k1', f(fs[0][2], 3)); out('w1', f(fs[0][3], 3) + ' kN/m²');
      for (i = 0; i < 4; i++) out('F' + (i + 1), f(fs[i][4], 2) + ' kN (z = ' + f(fs[i][1], 1) + ' m)');
      out('V', f(tot, 1) + ' kN'); out('M', f(mom, 0) + ' kN·m');
      var mx = 0; fs.forEach(function (r) { if (r[4] > mx) mx = r[4]; });
      var s = '<svg viewBox="0 0 460 300" style="width:100%;height:auto;max-height:380px;font:12px sans-serif" role="img" aria-label="Lực gió tĩnh theo tầng">';
      s += '<line x1="60" y1="270" x2="440" y2="270" stroke="var(--muted)" stroke-width="2"/>';
      fs.forEach(function (r) {
        var y = 270 - r[1] * 16, len = 20 + 190 * r[4] / mx;
        s += '<line x1="60" y1="' + y + '" x2="' + (60 + len) + '" y2="' + y + '" stroke="#2f6fdb" stroke-width="3"/>';
        s += '<polygon points="' + (60 + len) + ',' + y + ' ' + (50 + len) + ',' + (y - 5) + ' ' + (50 + len) + ',' + (y + 5) + '" fill="#2f6fdb"/>';
        s += '<text x="' + (66 + len) + '" y="' + (y + 4) + '" fill="var(--text)">' + f(r[4], 1) + ' kN</text>';
        s += '<text x="4" y="' + (y + 4) + '" fill="var(--text)">' + r[0] + ' +' + f(r[1], 1) + '</text>';
      });
      s += '<line x1="60" y1="35" x2="60" y2="270" stroke="var(--text)" stroke-width="3"/></svg>';
      ui.stage.innerHTML = s; st.res = { V: tot, M: mom, F: fs };
    }
    calc(); el.__debug = function () { return st; };
  }

  function modeToHop(ui, el) {
    var st = { DL: 1000, SDL: 400, BW: 100, LL: 500, LLA: 50, W: 150, E1: 250, E2: 75 };
    var g = ui.group('Hiệu ứng từng tải (kN, lực dọc một cột)');
    [['DL', 'DL tĩnh tải bản thân'], ['SDL', 'SDL hoàn thiện'], ['BW', 'BW tường'], ['LL', 'LL (p ≥ 2 kN/m²)'], ['LLA', 'LLA (p < 2 kN/m²)'], ['W', 'Gió (biên độ ±)'], ['E1', 'Động đất phương chính'], ['E2', 'Động đất phương phụ (0,3)']].forEach(function (p) {
      ui.number({ label: p[1], value: st[p[0]], min: -5000, max: 20000, step: 10, onChange: function (v) { st[p[0]] = v; calc(); } }, g);
    });
    var rows = [['SLS12', 'SLS12 = DL+SDL+BW+LL+LLA'], ['ULS1', 'ULS1 = 1,1DL+1,25SDL+1,1BW'], ['ULS12', 'ULS12 = ULS1+1,2LL+1,3LLA'], ['ULS13', 'ULS13 = ULS1+1,2W'], ['ULS123', 'ULS123 = ULS1+1,08LL+1,17LLA+1,08W'], ['ULS15', 'ULS15 = 1,0(DL+SDL+BW)+EX+0,3EY'], ['ULS125', 'ULS125 = ULS15 + 0,3(LL+LLA)'], ['PLS12', 'PLS12 = ULS12 (tính cọc)'], ['PLS13', 'PLS13 = 0,92DL+1,05SDL+0,92BW+1,0W'], ['PLS123', 'PLS123 = 0,92DL+1,05SDL+0,92BW+0,9LL+0,98LLA+0,9W'], ['GOV', 'Tổ hợp ULS lớn nhất']];
    var out = ui.readout(rows);
    function calc() {
      var s = st, v = {};
      v.SLS12 = s.DL + s.SDL + s.BW + s.LL + s.LLA;
      v.ULS1 = 1.1 * s.DL + 1.25 * s.SDL + 1.1 * s.BW;
      v.ULS12 = v.ULS1 + 1.2 * s.LL + 1.3 * s.LLA;
      v.ULS13 = v.ULS1 + 1.2 * Math.abs(s.W);
      v.ULS123 = v.ULS1 + 1.08 * s.LL + 1.17 * s.LLA + 1.08 * Math.abs(s.W);
      v.ULS15 = s.DL + s.SDL + s.BW + s.E1 + 0.3 * s.E2;
      v.ULS125 = v.ULS15 + 0.3 * (s.LL + s.LLA);
      v.PLS12 = v.ULS12;
      v.PLS13 = 0.92 * s.DL + 1.05 * s.SDL + 0.92 * s.BW + Math.abs(s.W);
      v.PLS123 = 0.92 * s.DL + 1.05 * s.SDL + 0.92 * s.BW + 0.9 * s.LL + 0.98 * s.LLA + 0.9 * Math.abs(s.W);
      var names = ['ULS1', 'ULS12', 'ULS13', 'ULS123', 'ULS15', 'ULS125'], gv = names[0];
      names.forEach(function (n) { if (v[n] > v[gv]) gv = n; });
      Object.keys(v).forEach(function (k) { out(k, f(v[k], 1) + ' kN'); });
      out('GOV', gv + ' = ' + f(v[gv], 1) + ' kN');
      var keys = ['SLS12', 'ULS1', 'ULS12', 'ULS13', 'ULS123', 'ULS15', 'ULS125', 'PLS13', 'PLS123'], mx = 1;
      keys.forEach(function (k) { if (v[k] > mx) mx = v[k]; });
      var h = '<svg viewBox="0 0 460 300" style="width:100%;height:auto;max-height:380px;font:12px sans-serif" role="img" aria-label="So sánh tổ hợp">';
      keys.forEach(function (k, i) {
        var y = 14 + i * 30, w = 300 * v[k] / mx, col = k === gv ? '#e67e22' : (k.indexOf('PLS') === 0 ? '#27ae60' : '#2f6fdb');
        h += '<text x="4" y="' + (y + 14) + '" fill="var(--text)">' + k + '</text><rect x="64" y="' + y + '" width="' + w + '" height="20" fill="' + col + '" opacity="0.55" stroke="' + col + '"/>';
        h += '<text x="' + (68 + w) + '" y="' + (y + 14) + '" fill="var(--text)">' + f(v[k], 0) + '</text>';
      });
      ui.stage.innerHTML = h + '</svg>'; st.res = v; st.gov = gv;
    }
    calc(); el.__debug = function () { return st; };
  }

  GeoWidget.register('ch17_tai_to_hop', function (ui, el) {
    if (el.getAttribute('data-mode') === 'gio') modeGio(ui, el); else modeToHop(ui, el);
  });
})();
