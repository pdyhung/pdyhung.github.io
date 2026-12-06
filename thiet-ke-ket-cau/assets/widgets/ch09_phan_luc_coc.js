/* ch09_phan_luc_coc.js - Nhom coc: toa do, kich thuoc dai, phan luc dau coc voi N, M, lech tam; lo xo coc */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch09_phan_luc_coc', function (ui, el) {
    var st = { lay: '2', D: 250, ks: 3, ke: 1, N: 408, e: 0, Mx: 0, My: 0, hd: 0.5, Ptk: 350, dl: 10 };
    var g1 = ui.group('Sơ đồ cọc');
    ui.select({ label: 'Số cọc / sơ đồ', value: '2', options: [['1', '1 cọc'], ['2', '2 cọc'], ['3l', '3 cọc thẳng hàng'], ['3t', '3 cọc tam giác'], ['4', '4 cọc (2×2)'], ['6', '6 cọc (2×3)']], onChange: function (v) { st.lay = v; calc(); } });
    ui.number({ label: 'Cạnh cọc D (mm)', value: st.D, min: 150, max: 600, step: 10, onChange: function (v) { st.D = v; calc(); } }, g1);
    ui.number({ label: 'Hệ số khoảng cách tim–tim (×D)', value: st.ks, min: 1.5, max: 6, step: 0.5, onChange: function (v) { st.ks = v; calc(); } }, g1);
    ui.number({ label: 'Tim cọc đến mép đài (×D)', value: st.ke, min: 0.5, max: 3, step: 0.5, onChange: function (v) { st.ke = v; calc(); } }, g1);
    ui.number({ label: 'Chiều dày đài (m)', value: st.hd, min: 0.3, max: 2, step: 0.1, onChange: function (v) { st.hd = v; calc(); } }, g1);
    var g2 = ui.group('Tải và sức chịu tải');
    ui.number({ label: 'Lực dọc N (kN)', value: st.N, min: 0, max: 5000, step: 10, onChange: function (v) { st.N = v; calc(); } }, g2);
    ui.number({ label: 'Độ lệch tâm e của cột theo x (m)', value: st.e, min: -2, max: 2, step: 0.05, onChange: function (v) { st.e = v; calc(); } }, g2);
    ui.number({ label: 'Moment thêm Mx (kN·m)', value: st.Mx, min: -2000, max: 2000, step: 10, onChange: function (v) { st.Mx = v; calc(); } }, g2);
    ui.number({ label: 'Moment thêm My (kN·m)', value: st.My, min: -2000, max: 2000, step: 10, onChange: function (v) { st.My = v; calc(); } }, g2);
    ui.number({ label: 'Sức chịu tải thiết kế P_tk (kN)', value: st.Ptk, min: 50, max: 2000, step: 10, onChange: function (v) { st.Ptk = v; calc(); } }, g2);
    ui.number({ label: 'Độ lún chọn δ cho lò xo (mm)', value: st.dl, min: 1, max: 50, step: 1, onChange: function (v) { st.dl = v; calc(); } }, g2);
    var out = ui.readout([['dai', 'Kích thước đài (dài × rộng)'], ['W', 'Trọng lượng đài W'], ['nmin', 'Số cọc tối thiểu N/P_tk'], ['Pavg', 'Phản lực TB (N+W)/n'], ['Pmax', 'P_max'], ['Pmin', 'P_min'], ['chk', 'Kiểm tra'], ['M', 'Moment tổng My = N·e + My'], ['dist', 'Tim cột → cọc biên xa nhất'], ['k', 'Độ cứng lò xo k = P_tk/δ'], ['xy', 'Toạ độ cọc (so với trọng tâm nhóm)']]);
    function coords() {
      var s = st.D * st.ks / 1000, h = s * Math.sqrt(3) / 2;
      switch (st.lay) {
        case '1': return [[0, 0]];
        case '2': return [[-s / 2, 0], [s / 2, 0]];
        case '3l': return [[-s, 0], [0, 0], [s, 0]];
        case '3t': return [[-s / 2, -h / 3], [s / 2, -h / 3], [0, 2 * h / 3]];
        case '4': return [[-s / 2, -s / 2], [s / 2, -s / 2], [-s / 2, s / 2], [s / 2, s / 2]];
        default: return [[-s, -s / 2], [0, -s / 2], [s, -s / 2], [-s, s / 2], [0, s / 2], [s, s / 2]];
      }
    }
    function calc() {
      var P = coords(), n = P.length, i, xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
      var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
      var ed = st.D * st.ke / 1000;
      var Lx = maxx - minx + 2 * ed, Ly = maxy - miny + 2 * ed;
      var W = Lx * Ly * st.hd * 25;
      var Sx2 = 0, Sy2 = 0; for (i = 0; i < n; i++) { Sx2 += P[i][0] * P[i][0]; Sy2 += P[i][1] * P[i][1]; }
      var Myt = st.N * st.e + st.My, Mxt = st.Mx;
      var base = (st.N + W) / n, R = P.map(function (p) { return base + (Sx2 > 1e-9 ? Myt * p[0] / Sx2 : 0) + (Sy2 > 1e-9 ? Mxt * p[1] / Sy2 : 0); });
      var pmax = Math.max.apply(null, R), pmin = Math.min.apply(null, R);
      var dist = 0; for (i = 0; i < n; i++) dist = Math.max(dist, Math.abs(P[i][0] - st.e));
      var nmin = Math.ceil(st.N / st.Ptk - 1e-9);
      out('dai', f(Lx * 1000, 0) + ' × ' + f(Ly * 1000, 0) + ' mm'); out('W', f(W, 2) + ' kN');
      out('nmin', f(st.N / st.Ptk, 2) + ' → ' + nmin + ' cọc (đang có ' + n + ')');
      out('Pavg', f(base, 2) + ' kN'); out('Pmax', f(pmax, 2) + ' kN'); out('Pmin', f(pmin, 2) + ' kN');
      out('chk', pmin < 0 ? 'Cọc bị nhổ: cần dầm giằng/giảm e' : (pmax > st.Ptk ? 'P_max vượt P_tk: thêm cọc' : 'Đạt: P_max ≤ P_tk'));
      out('M', f(Myt, 1) + ' kN·m');
      out('dist', f(dist * 1000, 0) + ' mm' + (dist > 0.7 ? ' (> 700: khó ép)' : ''));
      out('k', f(st.Ptk / (st.dl / 1000), 0) + ' kN/m');
      out('xy', P.map(function (p) { return '(' + f(p[0], 3) + '; ' + f(p[1], 3) + ')'; }).join(' '));
      st.res = { n: n, Lx: Lx, Ly: Ly, W: W, R: R, pmax: pmax, pmin: pmin, M: Myt, nmin: nmin, k: st.Ptk / (st.dl / 1000) };
      draw(P, R, Lx, Ly, ed);
    }
    function draw(P, R, Lx, Ly, ed) {
      var Wd = 460, H = 300, pad = 40, sc = Math.min((Wd - 2 * pad) / Math.max(Lx, 0.3), (H - 2 * pad) / Math.max(Ly, 0.3), 160);
      var cx = Wd / 2 - (0), cy = H / 2;
      var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
      var mxc = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, myc = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
      var X = function (x) { return cx + (x - mxc) * sc; }, Y = function (y) { return cy - (y - myc) * sc; };
      var s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:360px;font:12px sans-serif" role="img" aria-label="Mặt bằng đài và cọc">';
      s += '<rect x="' + (cx - Lx * sc / 2) + '" y="' + (cy - Ly * sc / 2) + '" width="' + Lx * sc + '" height="' + Ly * sc + '" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/>';
      var cs = Math.max(8, 0.25 * sc / 2);
      s += '<rect x="' + (X(st.e) - cs) + '" y="' + (Y(0) - cs) + '" width="' + 2 * cs + '" height="' + 2 * cs + '" fill="var(--muted)" opacity="0.55"/>';
      s += '<text x="' + (X(st.e) + cs + 3) + '" y="' + (Y(0) - cs - 2) + '" fill="var(--muted)">cột</text>';
      s += '<path d="M' + (X(0) - 7) + ' ' + Y(0) + 'H' + (X(0) + 7) + 'M' + X(0) + ' ' + (Y(0) - 7) + 'V' + (Y(0) + 7) + '" stroke="#2f6fdb" stroke-width="2"/>';
      P.forEach(function (p, i) {
        var bad = R[i] > st.Ptk || R[i] < 0, rr = Math.max(7, st.D / 1000 * sc / 2);
        s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="' + rr + '" fill="' + (bad ? '#c0392b' : '#2e9e5b') + '" fill-opacity="0.35" stroke="' + (bad ? '#c0392b' : '#2e9e5b') + '" stroke-width="2"/>';
        s += '<text x="' + X(p[0]) + '" y="' + (Y(p[1]) + rr + 14) + '" text-anchor="middle" fill="var(--text)">' + f(R[i], 0) + ' kN</text>';
      });
      s += '<text x="8" y="' + (H - 8) + '" fill="var(--muted)">+ trọng tâm nhóm cọc; xanh: đạt, đỏ: vượt P_tk hoặc bị nhổ</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
