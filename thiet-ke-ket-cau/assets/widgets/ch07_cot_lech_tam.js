/* ch07_cot_lech_tam.js — Kiểm tra cột chữ nhật nén lệch tâm xiên theo bảng tính "Thiet ke cot chu nhat 5574-2018" (hai phương độc lập): λ, e0, D, Ncr, η, e, x, [M], D/C */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var BT = { B15: [8.5, 0.75, 24000], B20: [11.5, 0.9, 27500], B25: [14.5, 1.05, 30000], B30: [17, 1.15, 32500], B35: [19.5, 1.3, 34500], B40: [22, 1.4, 36000] };
  var TH = { 'CB240-T': [210, 210, 170], 'CB300-T': [260, 260, 210], 'CB400-V': [350, 350, 280], 'CB500-V': [435, 400, 300] };
  var ES = 200000;
  function ab(d) { return Math.PI * d * d / 4; }

  /* một phương: b = bề rộng, h = chiều sâu theo phương uốn, nf = số thanh trên một mặt chịu uốn (gồm thanh góc) */
  function dir(o) {
    var b = o.b, h = o.h, a = o.a, l0 = o.l0, N = o.N, M = o.M, Rb = o.Rb, Rs = o.Rs, Rsc = o.Rsc, Eb = o.Eb;
    var Af = 2 * ab(o.dc) + (o.nf - 2) * ab(o.dm);           // thép một mặt (As = A's)
    var Atot = o.Atot, Ib = b * Math.pow(h, 3) / 12, Is = (o.k2 ? 2 : 1) * Atot * Math.pow(h / 2 - a, 2);
    var e1 = M / N * 1000, ea = Math.max(l0 / 600, h / 30, 10), e0 = Math.max(e1, ea);
    var lam = l0 / (0.288 * h);
    var de = Math.min(Math.max(0.15, e0 / h), 1.5), kb = 0.15 / (o.phiL * (0.3 + de)), ks = 0.7;
    var D = (kb * Eb * Ib + ks * ES * Is) * 1e-9, Ncr = Math.PI * Math.PI * D / Math.pow(l0 / 1000, 2);
    var eta = lam <= 14 ? 1 : 1 / (1 - N / Ncr), bad = eta < 0;
    var e = e0 * eta + 0.5 * (h - 2 * a), h0 = h - a;
    var xiR = 0.8 / (1 + (Rs / ES) / 0.0035);
    var x1 = (N * 1000 + Rs * Af - Rsc * Af) / (Rb * b);
    var x2 = (N * 1000 + Rs * Af * (1 + xiR) / (1 - xiR) - Rsc * Af) / (Rb * b + 2 * Rs * Af / (h0 * (1 - xiR)));
    var x = x1 / h0 <= xiR ? x1 : x2;
    var Mu = N * e / 1000, Mg = (Rb * b * x * (h - a - 0.5 * x) + Rsc * Af * (h - 2 * a)) / 1e6;
    return { Af: Af, lam: lam, e1: e1, ea: ea, e0: e0, D: D, Ncr: Ncr, eta: eta, bad: bad, e: e, xiR: xiR, x: x, Mu: Mu, Mg: Mg, DC: Mu / Mg };
  }

  GeoWidget.register('ch07_cot_lech_tam', function (ui, el) {
    var st = { g: 'B30', s: 'CB400-V', Cx: 300, Cy: 500, a: 50, l0x: 3.5, l0y: 5, nx: 4, ny: 3, dc: 25, dm: 20, N: 1000, Mx: 300, My: 20, phiL: 1.8, k2: true };
    var inputs = {};
    var g0 = ui.group('Vật liệu');
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(BT).map(function (k) { return [k, k + ' (Rb = ' + BT[k][0] + '; Eb = ' + BT[k][2] + ')']; }), onChange: function (v) { st.g = v; calc(); } });
    ui.select({ label: 'Thép', value: st.s, options: Object.keys(TH).map(function (k) { return [k, k + ' (Rs = ' + TH[k][0] + '; Rsc = ' + TH[k][1] + ')']; }), onChange: function (v) { st.s = v; calc(); } });
    var g1 = ui.group('Tiết diện và chiều dài tính toán');
    [['Cx', 'Cx — cạnh theo x (mm)', 150, 1000, 10], ['Cy', 'Cy — cạnh theo y (mm)', 150, 1500, 10], ['a', 'a — lớp bảo vệ đến tâm thép (mm)', 20, 80, 5], ['l0x', 'l0x (m)', 1, 12, 0.1], ['l0y', 'l0y (m)', 1, 12, 0.1]].forEach(function (p) {
      inputs[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g1);
    });
    var g2 = ui.group('Bố trí thép (số thanh mỗi cạnh gồm cả thanh góc)');
    [['nx', 'nx — số thanh cạnh Cx', 2, 12, 1], ['ny', 'ny — số thanh cạnh Cy', 2, 12, 1]].forEach(function (p) {
      inputs[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = Math.round(v); calc(); } }, g2);
    });
    var dopt = [14, 16, 18, 20, 22, 25, 28, 32].map(function (d) { return [d, 'φ' + d]; });
    var sdc = ui.select({ label: 'Thép góc (4 thanh)', value: st.dc, options: dopt, onChange: function (v) { st.dc = +v; calc(); } });
    var sdm = ui.select({ label: 'Thép giữa cạnh', value: st.dm, options: dopt, onChange: function (v) { st.dm = +v; calc(); } });
    var g3 = ui.group('Nội lực tính toán (tổ hợp nguy hiểm)');
    [['N', 'N (kN, nén dương)', 1, 20000, 10], ['Mx', 'Mx — quay quanh trục x, theo chiều sâu Cy (kN·m)', 0, 3000, 1], ['My', 'My — quay quanh trục y, theo chiều sâu Cx (kN·m)', 0, 3000, 1]].forEach(function (p) {
      inputs[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; calc(); } }, g3);
    });
    inputs.phiL = ui.number({ label: 'φL = 1 + M1L/M1 (giả thiết 1,8)', value: st.phiL, min: 1, max: 2, step: 0.1, onChange: function (v) { st.phiL = v; calc(); } }, g3);
    ui.checkbox('Is = 2·As·(h/2 − a)² như macro DoCung_D của bảng tính khóa (bỏ chọn: Is = As·(h/2 − a)²)', st.k2, function (v) { st.k2 = !!v; calc(); }, g3);
    var row = ui.row();
    function setAll(p) { Object.keys(p).forEach(function (k) { st[k] = p[k]; if (inputs[k] && inputs[k].set) inputs[k].set(p[k]); else if (inputs[k] && inputs[k].input) inputs[k].input.value = p[k]; }); calc(); }
    ui.button(row, 'Ví dụ bảng tính 30×50', function () { setAll({ g: 'B30', s: 'CB400-V', Cx: 300, Cy: 500, a: 50, l0x: 3.5, l0y: 5, nx: 4, ny: 3, dc: 25, dm: 20, N: 1000, Mx: 300, My: 20 }); }, 'chip');
    ui.button(row, 'Cột nhà phố 25×50 (c09)', function () { setAll({ g: 'B20', s: 'CB300-T', Cx: 250, Cy: 500, a: 35, l0x: 2.8, l0y: 2.8, nx: 3, ny: 4, dc: 16, dm: 16, N: 1105, Mx: 18.88, My: 12.24 }); }, 'chip');
    ui.button(row, 'Cột 20×45', function () { setAll({ g: 'B20', s: 'CB300-T', Cx: 200, Cy: 450, a: 35, l0x: 2.8, l0y: 2.8, nx: 3, ny: 4, dc: 16, dm: 16, N: 1105, Mx: 18.88, My: 12.24 }); }, 'chip');
    var out = ui.readout([['as', 'Thép As, μ'], ['x', 'Phương x (Mx, chiều sâu Cy): λ'], ['xe', 'e1 / ea / e0 (mm)'], ['xd', 'D (kN·m²) / Ncr (kN) / η'], ['xm', 'e (mm) / x (mm)'], ['xc', 'Mu = N·e / [Mx] (kN·m)'], ['xr', 'D/C phương x'],
      ['y', 'Phương y (My, chiều sâu Cx): λ'], ['ye', 'e1 / ea / e0 (mm)'], ['yd', 'D / Ncr / η'], ['ym', 'e / x (mm)'], ['yc', 'Mu / [My] (kN·m)'], ['yr', 'D/C phương y'], ['kl', 'Kết luận']]);
    var res = null;
    function build() {
      var Rb = BT[st.g][0], Eb = BT[st.g][2], Rs = TH[st.s][0], Rsc = TH[st.s][1];
      var nb = 2 * (st.nx + st.ny) - 4, Atot = 4 * ab(st.dc) + (2 * (st.nx - 2) + 2 * (st.ny - 2)) * ab(st.dm);
      var base = { a: st.a, N: st.N, Rb: Rb, Rs: Rs, Rsc: Rsc, Eb: Eb, dc: st.dc, dm: st.dm, Atot: Atot, phiL: st.phiL, k2: st.k2 };
      var rx = dir(Object.assign({ b: st.Cx, h: st.Cy, l0: st.l0y * 1000, M: st.Mx, nf: st.nx }, base));
      var ry = dir(Object.assign({ b: st.Cy, h: st.Cx, l0: st.l0x * 1000, M: st.My, nf: st.ny }, base));
      return { nb: nb, Atot: Atot, mu: Atot / (st.Cx * st.Cy) * 100, rx: rx, ry: ry };
    }
    function drawSec(r) {
      var sc = 150 / Math.max(st.Cx, st.Cy), w = st.Cx * sc, h = st.Cy * sc, ox = 40, oy = 20, s = '';
      s += '<rect x="' + ox + '" y="' + oy + '" width="' + w + '" height="' + h + '" fill="none" stroke="var(--text)" stroke-width="2"/>';
      var a = st.a * sc, pts = [];
      function bars(n, y, x0, x1) { for (var i = 0; i < n; i++) pts.push([x0 + (x1 - x0) * i / (n - 1), y, i === 0 || i === n - 1]); }
      bars(st.nx, oy + a, ox + a, ox + w - a); bars(st.nx, oy + h - a, ox + a, ox + w - a);
      for (var j = 1; j < st.ny - 1; j++) { var yy = oy + a + (h - 2 * a) * j / (st.ny - 1); pts.push([ox + a, yy, false]); pts.push([ox + w - a, yy, false]); }
      pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] ? st.dc : st.dm) * sc * 0.5 + '" fill="#d9534f"/>'; });
      s += '<rect x="' + (ox + a * 0.5) + '" y="' + (oy + a * 0.5) + '" width="' + (w - a) + '" height="' + (h - a) + '" fill="none" stroke="var(--muted)" stroke-dasharray="3 2"/>';
      s += '<text x="' + (ox + w / 2) + '" y="' + (oy + h + 16) + '" text-anchor="middle" fill="var(--text)" font-size="12">Cx = ' + st.Cx + '</text>';
      s += '<text x="' + (ox - 8) + '" y="' + (oy + h / 2) + '" text-anchor="end" fill="var(--text)" font-size="12">Cy = ' + st.Cy + '</text>';
      s += '<text x="' + (ox + w + 10) + '" y="' + (oy + 12) + '" fill="var(--text)" font-size="12">' + r.nb + ' thanh</text>';
      s += '<text x="' + (ox + w + 10) + '" y="' + (oy + 28) + '" fill="var(--muted)" font-size="11">As = ' + f(r.Atot / 100) + ' cm²</text>';
      s += '<text x="' + (ox + w + 10) + '" y="' + (oy + 44) + '" fill="var(--muted)" font-size="11">μ = ' + f(r.mu) + ' %</text>';
      var bx = 270;
      [['x', r.rx.DC], ['y', r.ry.DC]].forEach(function (it, i) {
        var yy = 40 + i * 70, v = Math.max(0, Math.min(it[1], 1.5)), col = it[1] < 1 && it[1] >= 0 ? '#4caf50' : '#d9534f';
        s += '<text x="' + bx + '" y="' + (yy - 8) + '" fill="var(--text)" font-size="12">D/C phương ' + it[0] + ' = ' + f(it[1], 3) + '</text>';
        s += '<rect x="' + bx + '" y="' + yy + '" width="150" height="16" fill="none" stroke="var(--border)"/>';
        s += '<rect x="' + bx + '" y="' + yy + '" width="' + (150 * v / 1.5) + '" height="16" fill="' + col + '"/>';
        s += '<line x1="' + (bx + 100) + '" y1="' + (yy - 3) + '" x2="' + (bx + 100) + '" y2="' + (yy + 19) + '" stroke="var(--text)" stroke-width="2"/>';
      });
      s += '<text x="' + bx + '" y="200" fill="var(--muted)" font-size="11">vạch đen: D/C = 1</text>';
      ui.stage.innerHTML = '<svg viewBox="0 0 440 ' + (Math.max(h + 50, 230)) + '" style="width:100%;height:auto;max-height:400px;font-family:sans-serif" role="img" aria-label="Mặt cắt cột và hệ số sử dụng">' + s + '</svg>';
    }
    function calc() {
      res = build(); var rx = res.rx, ry = res.ry;
      out('as', res.nb + ' thanh, As = ' + f(res.Atot / 100) + ' cm², μ = ' + f(res.mu) + ' %' + (res.mu > 4 ? ' (> 4 %: không đạt)' : ''));
      [['x', rx], ['y', ry]].forEach(function (it) {
        var k = it[0], r = it[1];
        out(k, f(r.lam, 1) + (r.lam > 100 ? ' (> 100: tăng tiết diện)' : ' (≤ 100 Ok)'));
        out(k + 'e', f(r.e1, 1) + ' / ' + f(r.ea, 1) + ' / ' + f(r.e0, 1));
        out(k + 'd', f(r.D, 0) + ' / ' + f(r.Ncr, 0) + ' / ' + f(r.eta, 4) + (r.bad ? ' (Check: N ≥ Ncr)' : ''));
        out(k + 'm', f(r.e, 1) + ' / ' + f(r.x, 1));
        out(k + 'c', f(r.Mu, 2) + ' / ' + f(r.Mg, 2));
        out(k + 'r', f(r.DC, 3) + (r.DC < 1 && !r.bad ? ' — Ok' : ' — Failed!'));
      });
      var ok = rx.DC < 1 && ry.DC < 1 && !rx.bad && !ry.bad && res.mu <= 4 && rx.lam <= 100 && ry.lam <= 100;
      out('kl', ok ? 'Đạt cả hai phương' : 'Không đạt: xem dòng đỏ');
      drawSec(res);
    }
    calc();
    el.__debug = function () { return { st: st, res: res }; };
  });
})();
