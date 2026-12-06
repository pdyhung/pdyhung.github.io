/* ch12_tinh_nhanh.js - Tinh nhanh mong don (mo phong bang tinh Mathcad cua khoa): ap luc 4 goc, SCT, lat, Hm khoi kiem xuyen thung, thep 2 phuong */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  function asReq(M, b, h0, Rb, Rs) { var am = M * 1e6 / (Rb * b * h0 * h0); if (am > 0.5) return NaN; return Rb * b * h0 * (1 - Math.sqrt(1 - 2 * am)) / Rs; }
  GeoWidget.register('ch12_tinh_nhanh', function (ui, el) {
    var st = { Lx: 1.8, Ly: 1.4, D: 0.5, h: 2.0, gc: 24, gs: 18, R: 200, nu: 1.15, cx: 0.5, cy: 0.4, dx: 0, dy: 0, Fz: 34, Fx: 0, Fy: 11, Mx: 0, My: 0, H: 2.0, Rb: 14.5, Rs: 260, a: 50, dia: 12, sp: 150, mu: 0.1, fz: false };
    var g1 = ui.group('Hình dạng móng và đất');
    ui.number({ label: 'Lx (m)', value: st.Lx, min: 0.6, max: 6, step: 0.1, onChange: function (v) { st.Lx = v; calc(); } }, g1);
    ui.number({ label: 'Ly (m)', value: st.Ly, min: 0.6, max: 6, step: 0.1, onChange: function (v) { st.Ly = v; calc(); } }, g1);
    ui.number({ label: 'Chiều cao đài D (m)', value: st.D, min: 0.3, max: 1.5, step: 0.05, onChange: function (v) { st.D = v; calc(); } }, g1);
    ui.number({ label: 'Độ sâu chôn móng h (m)', value: st.h, min: 0.8, max: 5, step: 0.1, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Rtc (kPa)', value: st.R, min: 50, max: 1000, step: 10, onChange: function (v) { st.R = v; calc(); } }, g1);
    ui.number({ label: 'γ bê tông (kN/m³)', value: st.gc, min: 22, max: 26, step: 1, onChange: function (v) { st.gc = v; calc(); } }, g1);
    ui.number({ label: 'γ đất trên móng (kN/m³)', value: st.gs, min: 14, max: 22, step: 1, onChange: function (v) { st.gs = v; calc(); } }, g1);
    ui.number({ label: 'Hệ số tải chia về tiêu chuẩn n', value: st.nu, min: 1, max: 1.5, step: 0.05, onChange: function (v) { st.nu = v; calc(); } }, g1);
    var g2 = ui.group('Cột / cổ cột');
    ui.number({ label: 'cx theo x (m)', value: st.cx, min: 0.2, max: 1.2, step: 0.05, onChange: function (v) { st.cx = v; calc(); } }, g2);
    ui.number({ label: 'cy theo y (m)', value: st.cy, min: 0.2, max: 1.2, step: 0.05, onChange: function (v) { st.cy = v; calc(); } }, g2);
    ui.number({ label: 'Tâm cột lệch tâm móng theo x (m)', value: st.dx, min: -2, max: 2, step: 0.05, onChange: function (v) { st.dx = v; calc(); } }, g2);
    ui.number({ label: 'Tâm cột lệch tâm móng theo y (m)', value: st.dy, min: -2, max: 2, step: 0.05, onChange: function (v) { st.dy = v; calc(); } }, g2);
    var g3 = ui.group('Nội lực tính toán tại chân cột (nén +, kéo −)');
    ui.number({ label: 'Fz (kN)', value: st.Fz, min: -2000, max: 5000, step: 10, onChange: function (v) { st.Fz = v; calc(); } }, g3);
    ui.number({ label: 'Fx (kN)', value: st.Fx, min: -500, max: 500, step: 1, onChange: function (v) { st.Fx = v; calc(); } }, g3);
    ui.number({ label: 'Fy (kN)', value: st.Fy, min: -500, max: 500, step: 1, onChange: function (v) { st.Fy = v; calc(); } }, g3);
    ui.number({ label: 'Mx (kN·m)', value: st.Mx, min: -1000, max: 1000, step: 5, onChange: function (v) { st.Mx = v; calc(); } }, g3);
    ui.number({ label: 'My (kN·m)', value: st.My, min: -1000, max: 1000, step: 5, onChange: function (v) { st.My = v; calc(); } }, g3);
    ui.number({ label: 'Cánh tay H của lực cắt tới đáy móng (m)', value: st.H, min: 0, max: 5, step: 0.1, onChange: function (v) { st.H = v; calc(); } }, g3);
    ui.checkbox('Tính cả Fz vào mô men chống lật (khóa không tính: thiên về an toàn)', st.fz, function (v) { st.fz = v; calc(); }, g3);
    var g4 = ui.group('Thép móng (mỗi phương)');
    ui.number({ label: 'Rb (MPa)', value: st.Rb, min: 8, max: 30, step: 0.5, onChange: function (v) { st.Rb = v; calc(); } }, g4);
    ui.number({ label: 'Rs (MPa)', value: st.Rs, min: 150, max: 450, step: 10, onChange: function (v) { st.Rs = v; calc(); } }, g4);
    ui.number({ label: 'Φ (mm)', value: st.dia, min: 10, max: 28, step: 2, onChange: function (v) { st.dia = v; calc(); } }, g4);
    ui.number({ label: '@ (mm)', value: st.sp, min: 100, max: 300, step: 50, onChange: function (v) { st.sp = v; calc(); } }, g4);
    ui.number({ label: 'μmin (%)', value: st.mu, min: 0.05, max: 0.5, step: 0.01, onChange: function (v) { st.mu = v; calc(); } }, g4);
    var out = ui.readout([['G', 'Gk (móng + đất) và Fdz (kN)'], ['q', 'q1 … q4 (kPa)'], ['qm', 'q_max / q_min (kPa)'], ['sct', 'q_max / (1,2·Rtc)  và  q_max / Rtc'], ['lat', 'Lật_X / Lật_Y: M_R / M_lật'], ['hm', 'Hm (mm) khi khỏi kiểm xuyên thủng'], ['M', 'M tại mép cột: phương x / y (kN·m)'], ['as', 'As cần / bố trí, phương x (mm²)'], ['as2', 'As cần / bố trí, phương y (mm²)'], ['ok', 'Kết quả (như Mathcad)']]);
    function calc() {
      var A = st.Lx * st.Ly, Fswt = st.D * st.gc, Fsoil = (st.h - st.D) * st.gs, Gk = A * (Fswt + Fsoil), Fdz = 1.1 * Gk + st.Fz;
      var Ix = st.Lx * Math.pow(st.Ly, 3) / 12, Iy = st.Ly * Math.pow(st.Lx, 3) / 12;
      var Mxc = st.Mx + st.Fy * st.H + st.Fz * st.dy, Myc = st.My + st.Fx * st.H + st.Fz * st.dx;
      var q = function (x, y) { return (Fdz / A + Myc * x / Iy + Mxc * y / Ix) / st.nu; };
      var cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (c) { return q(c[0] * st.Lx / 2, c[1] * st.Ly / 2); });
      var qmax = Math.max.apply(null, cs), qmin = Math.min.apply(null, cs);
      var r12 = qmax / (1.2 * st.R), r1 = qmax / st.R;
      var MRx = (Gk + (st.fz ? st.Fz : 0)) * st.Ly / 2, MRy = (Gk + (st.fz ? st.Fz : 0)) * st.Lx / 2, MOx = Math.abs(st.Mx + st.Fy * st.H), MOy = Math.abs(st.My + st.Fx * st.H);
      var kx = MOx > 1e-9 ? MRx / MOx : Infinity, ky = MOy > 1e-9 ? MRy / MOy : Infinity;
      var Hm = 1000 * Math.max(st.Lx / 2 - st.dx - st.cx / 2, st.Lx / 2 + st.dx - st.cx / 2, st.Ly / 2 - st.dy - st.cy / 2, st.Ly / 2 + st.dy - st.cy / 2);
      var Pu = st.Fz, qn = function (x, y) { return Math.max(0, Pu / A + (st.My + st.Fx * st.H + st.Fz * st.dx) * x / Iy + (st.Mx + st.Fy * st.H + st.Fz * st.dy) * y / Ix); };
      var mom = function (dirx) {
        var best = 0, L = dirx ? st.Lx : st.Ly, W = dirx ? st.Ly : st.Lx, c = dirx ? st.cx : st.cy, d = dirx ? st.dx : st.dy;
        [-1, 1].forEach(function (sg) {
          var t0 = d + sg * c / 2, t1 = sg * L / 2, n = 200, dt = (t1 - t0) / n, m = 0, i, k;
          for (i = 0; i < n; i++) { var t = t0 + (i + 0.5) * dt, avg = 0; for (k = 0; k < 20; k++) { var w = -W / 2 + (k + 0.5) * W / 20; avg += dirx ? qn(t, w) : qn(w, t); } m += avg / 20 * Math.abs(t - t0) * Math.abs(dt) * W; }
          best = Math.max(best, m);
        });
        return best;
      };
      var Mxd = mom(true), Myd = mom(false), h0 = st.D * 1000 - st.a, a1 = Math.PI * st.dia * st.dia / 4;
      var Asx = asReq(Mxd, st.Ly * 1000, h0, st.Rb, st.Rs), Asy = asReq(Myd, st.Lx * 1000, h0, st.Rb, st.Rs);
      var nx = Math.floor((st.Ly * 1000 - 100) / st.sp) + 1, ny = Math.floor((st.Lx * 1000 - 100) / st.sp) + 1;
      var Apx = nx * a1, Apy = ny * a1, Amx = st.mu / 100 * st.Ly * 1000 * st.D * 1000, Amy = st.mu / 100 * st.Lx * 1000 * st.D * 1000;
      var needx = Math.max(isNaN(Asx) ? 1e9 : Asx, Amx), needy = Math.max(isNaN(Asy) ? 1e9 : Asy, Amy);
      var oks = { latx: kx >= 1, laty: ky >= 1, sct: r12 <= 1 && qmin >= 0, hm: st.D * 1000 >= Hm, tx: Apx >= needx, ty: Apy >= needy };
      var T = function (b) { return b ? 'OK' : 'FAIL'; };
      out('G', f(Gk, 1) + ' / ' + f(Fdz, 1) + '  (Fswt = ' + f(Fswt, 1) + ', Fsoil = ' + f(Fsoil, 1) + ' kN/m²)');
      out('q', cs.map(function (v) { return f(v, 1); }).join(' ; '));
      out('qm', f(qmax, 1) + ' / ' + f(qmin, 1) + (qmin < 0 ? '  → có ứng suất kéo' : ''));
      out('sct', f(r12, 3) + ' và ' + f(r1, 3) + ' → ' + T(oks.sct));
      out('lat', (isFinite(kx) ? f(kx, 2) : '∞') + ' → ' + T(oks.latx) + ' / ' + (isFinite(ky) ? f(ky, 2) : '∞') + ' → ' + T(oks.laty));
      out('hm', f(Hm, 0) + ' so với D = ' + f(st.D * 1000, 0) + ' → ' + (oks.hm ? 'D ≥ Hm: khỏi kiểm xuyên thủng' : 'D < Hm: phải kiểm xuyên thủng'));
      out('M', f(Mxd, 1) + ' / ' + f(Myd, 1));
      out('as', (isNaN(Asx) ? 'tăng D' : f(Asx, 0)) + ' (min ' + f(Amx, 0) + ') / ' + nx + 'Φ' + st.dia + ' = ' + f(Apx, 0) + ' → ' + T(oks.tx));
      out('as2', (isNaN(Asy) ? 'tăng D' : f(Asy, 0)) + ' (min ' + f(Amy, 0) + ') / ' + ny + 'Φ' + st.dia + ' = ' + f(Apy, 0) + ' → ' + T(oks.ty));
      out('ok', 'Lật_X = ' + T(oks.latx) + '; Lật_Y = ' + T(oks.laty) + '; SCT = ' + T(oks.sct) + '; Hm: ' + (oks.hm ? 'OK' : 'xét xuyên thủng') + '; DT_Thép_X = ' + T(oks.tx) + '; DT_Thép_Y = ' + T(oks.ty));
      st.res = { Gk: Gk, Fdz: Fdz, cs: cs, qmax: qmax, qmin: qmin, r12: r12, r1: r1, kx: kx, ky: ky, Hm: Hm, Mxd: Mxd, Myd: Myd, Asx: Asx, Asy: Asy, Apx: Apx, Apy: Apy, oks: oks };
      draw(cs, qmax, oks);
    }
    function color(v) { var t = Math.max(0, Math.min(1, v / (1.2 * st.R))); return v < 0 ? '#d33' : 'rgb(' + Math.round(60 + 195 * t) + ',' + Math.round(170 - 110 * t) + ',90)'; }
    function draw(cs, qmax, oks) {
      var sc = 190 / Math.max(st.Lx, st.Ly), pw = st.Lx * sc, ph = st.Ly * sc, bx = 70, by = 50;
      var s = '<svg viewBox="0 0 560 ' + (ph + 110) + '" style="width:100%;height:auto;max-height:340px;font:11px sans-serif" role="img" aria-label="Mặt bằng móng đơn và áp lực bốn góc">';
      s += '<rect x="' + bx + '" y="' + by + '" width="' + pw + '" height="' + ph + '" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>';
      var ccx = bx + pw / 2 + st.dx * sc, ccy = by + ph / 2 - st.dy * sc;
      s += '<rect x="' + (ccx - st.cx * sc / 2) + '" y="' + (ccy - st.cy * sc / 2) + '" width="' + (st.cx * sc) + '" height="' + (st.cy * sc) + '" fill="var(--muted)" opacity="0.55" stroke="var(--text)"/>';
      var pos = [[0, 1], [1, 1], [1, 0], [0, 0]];
      cs.forEach(function (v, i) { var cx = bx + pos[i][0] * pw, cy = by + pos[i][1] * ph; s += '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="' + color(v) + '" stroke="var(--text)"/><text x="' + (cx + (pos[i][0] ? 11 : -11)) + '" y="' + (cy + (pos[i][1] ? 16 : -9)) + '" text-anchor="' + (pos[i][0] ? 'start' : 'end') + '" fill="var(--text)">q' + (i + 1) + ' = ' + f(v, 1) + '</text>'; });
      s += '<text x="' + bx + '" y="20" fill="var(--text)" font-weight="bold">Mặt bằng: x sang phải, y lên trên</text>';
      var items = [['Lật_X', oks.latx], ['Lật_Y', oks.laty], ['SCT', oks.sct], ['Hm', oks.hm], ['DT_Thép_X', oks.tx], ['DT_Thép_Y', oks.ty]];
      items.forEach(function (it, i) { var y = 50 + i * 26; s += '<rect x="400" y="' + y + '" width="140" height="20" rx="4" fill="' + (it[1] ? '#2a9d4b' : '#c0392b') + '" opacity="0.85"/><text x="410" y="' + (y + 14) + '" fill="#fff">' + it[0] + ' = ' + (it[1] ? 'OK' : 'FAIL') + '</text>'; });
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
