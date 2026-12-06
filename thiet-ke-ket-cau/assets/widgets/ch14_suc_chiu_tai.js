/* ch14_suc_chiu_tai.js - Suc chiu tai coc theo do sau mui (SPT), he so gamma0/gamma_n/gamma_k, vat lieu, Pep, Lmin/Lmax */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  /* Rc,u (kN) theo do sau mui coc: [do sau m, Meyerhof, Nhat Ban] - so lieu minh hoa tu vi du cua khoa (22 m: 870 / 770 kN) */
  var TAB = [[10, 0, 0], [15, 0, 0], [16, 292, 9], [20, 500, 260], [22, 870, 770], [30, 1004, 950]];
  function interp(z, k) {
    if (z <= TAB[0][0]) return TAB[0][k];
    for (var i = 1; i < TAB.length; i++) if (z <= TAB[i][0]) { var a = TAB[i - 1], b = TAB[i]; return a[k] + (b[k] - a[k]) * (z - a[0]) / (b[0] - a[0]); }
    return TAB[TAB.length - 1][k];
  }
  function gk(n) { return n <= 5 ? 1.75 : n <= 10 ? 1.65 : n <= 20 ? 1.55 : 1.4; }
  GeoWidget.register('ch14_suc_chiu_tai', function (ui, el) {
    var st = { z: 22, n: 4, gn: 1.2, wind: false, zd: 1.5, D: 0.25, shape: 'sq', nb: 4, db: 14, Rb: 11.5, Rs: 210, phi: 0.8, h1: 45, h2: 50, h3: 55 };
    var g1 = ui.group('Cọc và nền đất');
    ui.slider({ label: 'Độ sâu mũi cọc từ cốt 0,00 (m)', min: 10, max: 30, step: 0.5, value: st.z, decimals: 1, onInput: function (v) { st.z = v; calc(); } });
    ui.number({ label: 'Chiều sâu đáy đài (m)', value: st.zd, min: 0.5, max: 3, step: 0.1, onChange: function (v) { st.zd = v; calc(); } }, g1);
    ui.number({ label: 'Số cọc trong móng n', value: st.n, min: 1, max: 40, step: 1, onChange: function (v) { st.n = Math.round(v); calc(); } }, g1);
    ui.number({ label: 'γn (1,2 / 1,15 / 1,1 cấp I / II / III)', value: st.gn, min: 1, max: 1.3, step: 0.05, onChange: function (v) { st.gn = v; calc(); } }, g1);
    ui.checkbox('Tổ hợp có gió (tăng 20%; động đất KHÔNG tăng)', st.wind, function (v) { st.wind = v; calc(); }, g1);
    var g2 = ui.group('Sức chịu tải theo vật liệu cọc');
    ui.select({ label: 'Tiết diện', value: 'sq', options: [['sq', 'Vuông D × D'], ['ci', 'Tròn đường kính D']], onChange: function (v) { st.shape = v; calc(); } });
    ui.number({ label: 'D (m)', value: st.D, min: 0.15, max: 1, step: 0.05, onChange: function (v) { st.D = v; calc(); } }, g2);
    ui.number({ label: 'Số thanh thép dọc', value: st.nb, min: 4, max: 16, step: 1, onChange: function (v) { st.nb = Math.round(v); calc(); } }, g2);
    ui.number({ label: 'Đường kính thép dọc Φ (mm)', value: st.db, min: 10, max: 28, step: 2, onChange: function (v) { st.db = v; calc(); } }, g2);
    var g3 = ui.group('Chiều dài cọc theo ba hố khoan (m)');
    ui.number({ label: 'HK1', value: st.h1, min: 5, max: 90, step: 1, onChange: function (v) { st.h1 = v; calc(); } }, g3);
    ui.number({ label: 'HK2', value: st.h2, min: 5, max: 90, step: 1, onChange: function (v) { st.h2 = v; calc(); } }, g3);
    ui.number({ label: 'HK3', value: st.h3, min: 5, max: 90, step: 1, onChange: function (v) { st.h3 = v; calc(); } }, g3);
    var out = ui.readout([['rc', 'Rc,u Meyerhof / Nhật (kN)'], ['hs', 'γ0 · γn · γk'], ['qa', 'Qa Meyerhof / Nhật (kN)'], ['vl', 'Sức chịu tải vật liệu P_VL (kN)'], ['qd', 'SCT thiết kế = min (kN)'], ['len', 'Chiều dài cọc L (m)'], ['pep', 'Pép,min (150–200%) (kN)'], ['pmax', 'Pép,max (200–300%) (kN)'], ['lh', 'Lmin / Ltb / Lmax (m)'], ['ok', 'Nhận xét']]);
    function calc() {
      var rM = interp(st.z, 1), rA = interp(st.z, 2), g0 = st.n === 1 ? 1 : 1.15, k = gk(st.n), fac = g0 / st.gn / k;
      var qM = fac * rM, qA = fac * rA;
      var AD = st.shape === 'sq' ? st.D * st.D * 1e6 : Math.PI * st.D * st.D / 4 * 1e6, As = st.nb * Math.PI * st.db * st.db / 4;
      var vl = st.phi * (st.Rb * AD + st.Rs * As) / 1000;
      var base = Math.min(qM, qA), qd = Math.min(base, vl), wk = st.wind ? 1.2 : 1;
      var L = st.z - (st.zd - 0.1), lmin = Math.min(st.h1, st.h2, st.h3), lmax = Math.max(st.h1, st.h2, st.h3), ltb = (st.h1 + st.h2 + st.h3) / 3;
      out('rc', f(rM) + ' / ' + f(rA));
      out('hs', f(g0, 2) + ' / ' + f(st.gn, 2) + ' / ' + f(k, 2) + ' → hệ số ' + f(fac, 4));
      out('qa', f(qM) + ' / ' + f(qA));
      out('vl', f(vl, 1) + ' (A = ' + f(AD) + ' mm², As = ' + f(As, 1) + ' mm²)');
      out('qd', f(qd * wk) + (st.wind ? ' (đã ×1,2 do gió)' : ''));
      out('len', f(L, 1) + ' (độ sâu mũi trừ đáy đài, cộng 0,1 m đầu cọc đâm vào đài)');
      out('pep', f(1.5 * qd) + ' – ' + f(2 * qd));
      out('pmax', f(2 * qd) + ' – ' + f(3 * qd) + (3 * qd > vl ? ' (phải ≤ ' + f(vl) + ')' : ''));
      out('lh', f(lmin, 1) + ' / ' + f(ltb, 1) + ' / ' + f(lmax, 1));
      out('ok', base > vl ? 'SCT đất nền vượt SCT vật liệu: phải lấy theo vật liệu (nếu không đầu cọc bị vỡ khi ép).' : qd < 50 ? 'Mũi cọc còn trong lớp bùn/yếu: SCT gần bằng 0, không đặt cọc ở độ sâu này.' : 'SCT quyết định bởi nền (trị nhỏ hơn của hai phương pháp).');
      draw(qM, qA, vl);
      st.res = { rM: rM, rA: rA, qM: qM, qA: qA, vl: vl, qd: qd, L: L, lmin: lmin, lmax: lmax, ltb: ltb };
    }
    function draw(qM, qA, vl) {
      var Wd = 460, H = 300, x0 = 60, y0 = 20, pw = 380, ph = 250, xmax = 1000, i, z, s;
      var X = function (v) { return x0 + Math.min(v, xmax) / xmax * pw; }, Y = function (zz) { return y0 + (zz - 10) / 20 * ph; };
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:340px;font:11px sans-serif" role="img" aria-label="Sức chịu tải theo độ sâu mũi cọc">';
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--border)"/>';
      for (i = 10; i <= 30; i += 5) s += '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + Y(i) + '" y2="' + Y(i) + '" stroke="var(--border)" stroke-dasharray="2 3"/><text x="' + (x0 - 6) + '" y="' + (Y(i) + 4) + '" text-anchor="end" fill="var(--muted)">' + i + ' m</text>';
      for (i = 0; i <= 1000; i += 250) s += '<text x="' + X(i) + '" y="' + (y0 + ph + 14) + '" text-anchor="middle" fill="var(--muted)">' + i + '</text>';
      var pm = '', pa = '', fac = (st.n === 1 ? 1 : 1.15) / st.gn / gk(st.n);
      for (z = 10; z <= 30; z += 0.5) { pm += X(fac * interp(z, 1)) + ',' + Y(z) + ' '; pa += X(fac * interp(z, 2)) + ',' + Y(z) + ' '; }
      s += '<polyline points="' + pm + '" fill="none" stroke="#2f6fdb" stroke-width="2.5"/><polyline points="' + pa + '" fill="none" stroke="#e8872b" stroke-width="2.5"/>';
      s += '<line x1="' + X(vl) + '" x2="' + X(vl) + '" y1="' + y0 + '" y2="' + (y0 + ph) + '" stroke="#c0392b" stroke-dasharray="5 3"/><text x="' + (X(vl) - 4) + '" y="' + (y0 + 12) + '" text-anchor="end" fill="#c0392b">P_VL</text>';
      s += '<line x1="' + x0 + '" x2="' + (x0 + pw) + '" y1="' + Y(st.z) + '" y2="' + Y(st.z) + '" stroke="var(--text)" stroke-width="1.5"/>';
      s += '<circle cx="' + X(qM) + '" cy="' + Y(st.z) + '" r="5" fill="#2f6fdb"/><circle cx="' + X(qA) + '" cy="' + Y(st.z) + '" r="5" fill="#e8872b"/>';
      s += '<text x="' + (x0 + 6) + '" y="' + (y0 + ph - 22) + '" fill="#2f6fdb">— Meyerhof</text><text x="' + (x0 + 6) + '" y="' + (y0 + ph - 8) + '" fill="#e8872b">— Viện KT Nhật Bản</text>';
      s += '<text x="' + (x0 + pw) + '" y="' + (H - 2) + '" text-anchor="end" fill="var(--muted)">Qa (kN) theo số cọc đã chọn</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
