/* ch09_suc_chiu_tai_coc.js - Suc chiu tai coc theo vat lieu: P_VL, P_tk, luc ep thu, so coc */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch09_suc_chiu_tai_coc', function (ui, el) {
    var st = { shape: 'sq', D: 200, Rb: 11.5, Rs: 260, phi: 0.8, n: 4, d: 16, N: 408 };
    var g1 = ui.group('Tiết diện cọc');
    ui.select({ label: 'Hình dạng', value: 'sq', options: [['sq', 'Vuông D×D (cọc ép)'], ['ci', 'Tròn đường kính D']], onChange: function (v) { st.shape = v; calc(); } });
    ui.number({ label: 'Cạnh/đường kính D (mm)', value: st.D, min: 150, max: 600, step: 10, onChange: function (v) { st.D = v; calc(); } }, g1);
    var g2 = ui.group('Vật liệu');
    ui.select({ label: 'Bê tông Rb (MPa)', value: '11.5', options: [['11.5', 'B20: 11,5'], ['14.5', 'B25: 14,5'], ['17', 'B30: 17']], onChange: function (v) { st.Rb = +v; calc(); } });
    ui.select({ label: 'Thép dọc Rs (MPa)', value: '260', options: [['210', '210'], ['260', '260'], ['280', '280']], onChange: function (v) { st.Rs = +v; calc(); } });
    ui.number({ label: 'Hệ số uốn dọc φ', value: st.phi, min: 0.5, max: 1, step: 0.05, onChange: function (v) { st.phi = v; calc(); } }, g2);
    var g3 = ui.group('Thép dọc và tải');
    ui.number({ label: 'Số thanh n', value: st.n, min: 4, max: 12, step: 1, onChange: function (v) { st.n = Math.round(v); calc(); } }, g3);
    ui.select({ label: 'Đường kính thanh d', value: '16', options: [12, 14, 16, 18, 20, 22, 25].map(function (d) { return [String(d), 'Ø' + d]; }), onChange: function (v) { st.d = +v; calc(); } });
    ui.number({ label: 'Lực dọc cột N (kN)', value: st.N, min: 0, max: 5000, step: 10, onChange: function (v) { st.N = v; calc(); } }, g3);
    var out = ui.readout([['AD', 'Diện tích cọc A_D'], ['As', 'Diện tích thép A_s'], ['mu', 'Hàm lượng μ'], ['PVL', 'P_VL = φ(Rb·A_D + Rs·A_s)'], ['Ptk', 'P_tk = P_VL/2'], ['ep', 'Lực ép thử 2·P_tk'], ['n', 'Số cọc tối thiểu N/P_tk']]);
    function calc() {
      var AD = st.shape === 'sq' ? st.D * st.D : Math.PI * st.D * st.D / 4;
      var As = st.n * Math.PI * st.d * st.d / 4;
      var P = st.phi * (st.Rb * AD + st.Rs * As) / 1000, Pt = P / 2;
      var nmin = Pt > 0 ? Math.ceil(st.N / Pt - 1e-9) : 0;
      out('AD', f(AD, 0) + ' mm²'); out('As', f(As, 1) + ' mm²'); out('mu', f(As / AD * 100, 2) + ' %');
      out('PVL', f(P, 2) + ' kN'); out('Ptk', f(Pt, 2) + ' kN'); out('ep', f(P, 2) + ' kN (bằng P_VL)');
      out('n', f(st.N / Pt, 2) + ' → ' + nmin + ' cọc');
      st.res = { AD: AD, As: As, P: P, Ptk: Pt, nmin: nmin };
      draw(P, Pt);
    }
    function draw(P, Pt) {
      var W = 460, H = 250, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:300px;font:12px sans-serif" role="img" aria-label="Mặt cắt cọc và biểu đồ sức chịu tải">';
      var c = 90, R = 70, k = R * 2 / Math.max(st.D, 1) * Math.min(st.D, 600) / 600 * 600 / Math.max(st.D, 200);
      var half = 70 * st.D / 400 + 30, cx = 100, cy = 110;
      if (st.shape === 'sq') s += '<rect x="' + (cx - half) + '" y="' + (cy - half) + '" width="' + 2 * half + '" height="' + 2 * half + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>';
      else s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + half + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>';
      var n = st.n, rr = half - 12, i, a, x, y, bar = Math.max(3, st.d / 4);
      for (i = 0; i < n; i++) {
        if (st.shape === 'sq' && n === 4) { x = cx + (i % 2 ? rr : -rr); y = cy + (i < 2 ? -rr : rr); }
        else { a = 2 * Math.PI * i / n + Math.PI / 4; x = cx + rr * Math.cos(a); y = cy + rr * Math.sin(a); }
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + bar + '" fill="#e8872b"/>';
      }
      s += '<text x="' + cx + '" y="' + (cy + half + 22) + '" text-anchor="middle" fill="var(--text)">D = ' + f(st.D, 0) + ' mm, ' + n + 'Ø' + st.d + '</text>';
      var mx = Math.max(P, st.N, 1) * 1.1, bx = 230, bw = 200, bars = [['P_VL', P, '#c0392b'], ['P_tk', Pt, '#2f6fdb'], ['N cột', st.N, '#2e9e5b']];
      bars.forEach(function (b, j) {
        var y0 = 40 + j * 60, w = bw * b[1] / mx;
        s += '<text x="' + bx + '" y="' + (y0 - 6) + '" fill="var(--text)">' + b[0] + ' = ' + f(b[1], 1) + ' kN</text><rect x="' + bx + '" y="' + y0 + '" width="' + Math.max(w, 1) + '" height="22" fill="' + b[2] + '"/>';
      });
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
