/* ch07_bieu_do_tuong_tac.js — Biểu đồ tương tác N–M của cột chữ nhật theo một phương; điểm nội lực (N, N·η·e0); hệ số PMM = OA/OB và D/C kiểu bảng tính */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  var BT = { B15: [8.5, 24000], B20: [11.5, 27500], B25: [14.5, 30000], B30: [17, 32500], B35: [19.5, 34500], B40: [22, 36000] };
  var TH = { 'CB240-T': [210, 210], 'CB300-T': [260, 260], 'CB400-V': [350, 350], 'CB500-V': [435, 400] };
  var ES = 200000;
  function ab(d) { return Math.PI * d * d / 4; }

  GeoWidget.register('ch07_bieu_do_tuong_tac', function (ui, el) {
    var st = { g: 'B20', s: 'CB300-T', b: 250, h: 500, a: 35, l0: 2.8, nf: 3, d: 16, ntot: 10, N: 1105, M: 18.88 };
    var inputs = {};
    ui.select({ label: 'Bê tông', value: st.g, options: Object.keys(BT).map(function (k) { return [k, k + ' (Rb = ' + BT[k][0] + ')']; }), onChange: function (v) { st.g = v; draw(); } });
    ui.select({ label: 'Thép', value: st.s, options: Object.keys(TH).map(function (k) { return [k, k + ' (Rs = ' + TH[k][0] + ')']; }), onChange: function (v) { st.s = v; draw(); } });
    var g1 = ui.group('Tiết diện theo phương uốn');
    [['b', 'b — bề rộng (mm)', 100, 1000, 10], ['h', 'h — chiều sâu theo phương uốn (mm)', 150, 1500, 10], ['a', 'a (mm)', 20, 80, 5], ['l0', 'l0 (m)', 1, 12, 0.1]].forEach(function (p) {
      inputs[p[0]] = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g1);
    });
    var g2 = ui.group('Thép: mỗi mặt chịu uốn');
    inputs.nf = ui.number({ label: 'Số thanh mỗi mặt (As = A′s)', value: st.nf, min: 2, max: 10, step: 1, onChange: function (v) { st.nf = Math.round(v); draw(); } }, g2);
    ui.select({ label: 'Đường kính', value: st.d, options: [12, 14, 16, 18, 20, 22, 25, 28, 32].map(function (d) { return [d, 'φ' + d]; }), onChange: function (v) { st.d = +v; draw(); } });
    var g3 = ui.group('Nội lực');
    inputs.N = ui.number({ label: 'N (kN)', value: st.N, min: 0, max: 20000, step: 10, onChange: function (v) { st.N = v; draw(); } }, g3);
    inputs.M = ui.number({ label: 'M bậc nhất (kN·m)', value: st.M, min: 0, max: 3000, step: 1, onChange: function (v) { st.M = v; draw(); } }, g3);
    var out = ui.readout([['eta', 'η, e0 (mm)'], ['pt', 'Điểm A: M = N·η·e0 (kN·m)'], ['cap', 'Khả năng tại cùng N: M giới hạn (kN·m)'], ['dc', 'D/C kiểu bảng tính (cùng N)'], ['pmm', 'PMM = OA/OB (cùng tỉ số M/N)'], ['n0', 'N nén tối đa (x = h) / N tại cân bằng']]);
    function par() {
      var Rb = BT[st.g][0], Eb = BT[st.g][1], Rs = TH[st.s][0], Rsc = TH[st.s][1], Af = st.nf * ab(st.d);
      return { Rb: Rb, Eb: Eb, Rs: Rs, Rsc: Rsc, Af: Af, h0: st.h - st.a, xiR: 0.8 / (1 + (Rs / ES) / 0.0035) };
    }
    /* khả năng chịu moment đối với tâm tiết diện tại lực dọc N (kN), x theo công thức của bảng tính; null nếu x > h */
    function capM(N, P) {
      var x1 = (N * 1000 + (P.Rs - P.Rsc) * P.Af) / (P.Rb * st.b);
      var x2 = (N * 1000 + P.Rs * P.Af * (1 + P.xiR) / (1 - P.xiR) - P.Rsc * P.Af) / (P.Rb * st.b + 2 * P.Rs * P.Af / (P.h0 * (1 - P.xiR)));
      var x = x1 / P.h0 <= P.xiR ? x1 : x2;
      if (x > st.h) return null;
      var Mt = (P.Rb * st.b * x * (st.h - st.a - 0.5 * x) + P.Rsc * P.Af * (st.h - 2 * st.a)) / 1e6; // đối với thép chịu kéo
      return { Mt: Mt, Mc: Mt - N * (st.h / 2 - st.a) / 1000, x: x };
    }
    function eta(P) {
      var lam = st.l0 * 1000 / (0.288 * st.h), e1 = st.M / st.N * 1000, e0 = Math.max(e1, st.l0 * 1000 / 600, st.h / 30, 10);
      var Atot = 2 * P.Af, Ib = st.b * Math.pow(st.h, 3) / 12, Is = 2 * Atot * Math.pow(st.h / 2 - st.a, 2);
      var de = Math.min(Math.max(0.15, e0 / st.h), 1.5), kb = 0.15 / (1.8 * (0.3 + de));
      var D = (kb * P.Eb * Ib + 0.7 * ES * Is) * 1e-9, Ncr = Math.PI * Math.PI * D / (st.l0 * st.l0);
      return { e0: e0, eta: lam <= 14 ? 1 : 1 / (1 - st.N / Ncr), lam: lam };
    }
    function compute() {
      var P = par(), E = eta(P), A = { N: st.N, M: st.N * E.eta * E.e0 / 1000 };
      var NmaxX = (P.Rb * st.b * st.h + 2 * P.Rsc * P.Af) / 1000, pts = [], i;
      for (i = 0; i <= 80; i++) { var Nn = NmaxX * 0.98 * i / 80, c = capM(Nn, P); if (c) pts.push({ N: Nn, M: Math.max(c.Mc, 0) }); }
      pts.push({ N: NmaxX, M: 0 });
      var cA = capM(st.N, P), dc = cA ? (A.M + st.N * (st.h / 2 - st.a) / 1000) / cA.Mt : NaN;
      /* tia OA: tìm s sao cho (s·M, s·N) nằm trên đường cong */
      var lo = 0, hi = 50;
      for (i = 0; i < 60; i++) { var mid = (lo + hi) / 2, cc = capM(mid * A.N, P); if (cc && mid * A.M <= cc.Mc) lo = mid; else hi = mid; }
      return { P: P, E: E, A: A, pts: pts, NmaxX: NmaxX, cA: cA, dc: dc, pmm: lo > 0 ? 1 / lo : NaN };
    }
    function draw() {
      var r = compute(), W = 460, H = 330, ox = 50, oy = 300, mxM = 1, mxN = r.NmaxX * 1.05, i;
      r.pts.forEach(function (p) { mxM = Math.max(mxM, p.M); }); mxM = Math.max(mxM, r.A.M) * 1.15;
      var X = function (m) { return ox + (W - ox - 20) * m / mxM; }, Y = function (n) { return oy - (oy - 20) * n / mxN; };
      var s = '<line x1="' + ox + '" y1="' + oy + '" x2="' + (W - 10) + '" y2="' + oy + '" stroke="var(--text)"/><line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="10" stroke="var(--text)"/>';
      s += '<polygon points="' + r.pts.map(function (p) { return X(p.M) + ',' + Y(p.N); }).join(' ') + ' ' + ox + ',' + Y(r.NmaxX) + '" fill="rgba(76,175,80,0.18)" stroke="#4caf50" stroke-width="2"/>';
      var sx = Math.min(mxM / Math.max(r.A.M, 1e-9), mxN / Math.max(r.A.N, 1e-9));
      s += '<line x1="' + ox + '" y1="' + oy + '" x2="' + X(r.A.M * Math.min(sx, 1 / (r.pmm || 1) * 1.0)) + '" y2="' + Y(r.A.N * Math.min(sx, 1 / (r.pmm || 1) * 1.0)) + '" stroke="var(--muted)" stroke-dasharray="4 3"/>';
      s += '<circle cx="' + X(r.A.M) + '" cy="' + Y(r.A.N) + '" r="6" fill="' + (r.pmm < 1 ? '#5b9bd5' : '#d9534f') + '"/><text x="' + (X(r.A.M) + 9) + '" y="' + (Y(r.A.N) - 6) + '" fill="var(--text)" font-size="12">A</text>';
      if (isFinite(r.pmm)) { var xb = X(r.A.M / r.pmm), yb = Y(r.A.N / r.pmm); s += '<circle cx="' + xb + '" cy="' + yb + '" r="4" fill="#f0ad4e"/><text x="' + (xb + 7) + '" y="' + (yb + 14) + '" fill="var(--text)" font-size="12">B</text>'; }
      s += '<text x="' + (W - 10) + '" y="' + (oy + 20) + '" text-anchor="end" fill="var(--text)" font-size="12">M (kN·m)</text><text x="' + (ox + 4) + '" y="14" fill="var(--text)" font-size="12">N (kN)</text>';
      for (i = 0; i <= 4; i++) { s += '<text x="' + (ox - 4) + '" y="' + (Y(mxN * i / 4) + 4) + '" text-anchor="end" fill="var(--muted)" font-size="10">' + f(mxN * i / 4, 0) + '</text><text x="' + X(mxM * i / 4) + '" y="' + (oy + 12) + '" text-anchor="middle" fill="var(--muted)" font-size="10">' + f(mxM * i / 4, 0) + '</text>'; }
      ui.stage.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + (H + 10) + '" style="width:100%;height:auto;max-height:400px;font-family:sans-serif" role="img" aria-label="Biểu đồ tương tác N-M">' + s + '</svg>';
      out('eta', f(r.E.eta, 4) + '; e0 = ' + f(r.E.e0, 1) + ' (λ = ' + f(r.E.lam, 1) + ')');
      out('pt', f(r.A.M, 2));
      out('cap', r.cA ? f(Math.max(r.cA.Mc, 0), 2) + ' (x = ' + f(r.cA.x, 1) + ' mm)' : 'N vượt khả năng nén');
      out('dc', r.cA ? f(r.dc, 3) + (r.dc < 1 ? ' — Ok' : ' — Failed!') : '—');
      out('pmm', isFinite(r.pmm) ? f(r.pmm, 3) + (r.pmm < 1 ? ' — an toàn' : ' — không đạt') : '—');
      out('n0', f(r.NmaxX, 0) + ' kN / ' + f(r.P.Rb * st.b * r.P.xiR * r.P.h0 / 1000, 0) + ' kN');
      el.__res = r;
    }
    draw();
    el.__debug = function () { return { st: st, res: el.__res }; };
  });
})();
