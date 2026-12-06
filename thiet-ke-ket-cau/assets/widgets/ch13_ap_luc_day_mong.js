/* ch13_ap_luc_day_mong.js - Mong bang cung 3 cot: ap luc day (hinh thang), bieu do M doc dam mong, kiem tra R va 1,2R */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  GeoWidget.register('ch13_ap_luc_day_mong', function (ui, el) {
    var st = { L: 9, B: 1.7, x: [0.5, 4.5, 8.5], N: [550, 850, 650], k: 1.15, R: 150, gh: 30 };
    var g1 = ui.group('Hình học móng băng');
    ui.number({ label: 'Chiều dài móng L (m)', value: st.L, min: 2, max: 40, step: 0.1, onChange: function (v) { st.L = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng móng B (m)', value: st.B, min: 0.4, max: 6, step: 0.05, onChange: function (v) { st.B = v; calc(); } }, g1);
    var g2 = ui.group('Tải cột ULS (kN) và vị trí từ đầu trái (m)');
    [0, 1, 2].forEach(function (i) {
      ui.number({ label: 'Cột ' + (i + 1) + ': N (kN)', value: st.N[i], min: 0, max: 20000, step: 10, onChange: function (v) { st.N[i] = v; calc(); } }, g2);
      ui.number({ label: 'Cột ' + (i + 1) + ': vị trí x (m)', value: st.x[i], min: 0, max: 40, step: 0.1, onChange: function (v) { st.x[i] = v; calc(); } }, g2);
    });
    var g3 = ui.group('Đất nền');
    ui.number({ label: 'Cường độ tiêu chuẩn R (kPa)', value: st.R, min: 50, max: 600, step: 5, onChange: function (v) { st.R = v; calc(); } }, g3);
    ui.number({ label: 'Hệ số chuyển ULS sang tiêu chuẩn', value: st.k, min: 1, max: 1.5, step: 0.01, onChange: function (v) { st.k = v; calc(); } }, g3);
    ui.number({ label: 'Cộng trọng lượng móng + đất γ·h (kPa)', value: st.gh, min: 0, max: 80, step: 1, onChange: function (v) { st.gh = v; calc(); } }, g3);
    var out = ui.readout([['SN', 'Tổng lực ΣN (kN), vị trí hợp lực (m)'], ['e', 'Độ lệch tâm e (m); moment ΣN·e (kN·m)'], ['q', 'Áp lực ULS: q_max / q_min (kPa)'], ['tc', 'Áp lực tiêu chuẩn tại đáy: σ_max / σ_tb / σ_min (kPa)'], ['chk', 'Kiểm tra σ_tb ≤ R và σ_max ≤ 1,2R'], ['Bmin', 'B tối thiểu theo σ_tb ≤ R (m)'], ['M', 'Moment dầm: M_max (căng thớ dưới) và M_min (căng thớ trên) (kN·m)']]);
    function Mx(x, p0, g, L) { var c0 = p0 - g * L / 2, m = c0 * x * x / 2 + g * x * x * x / 6; for (var i = 0; i < 3; i++) if (st.x[i] < x) m -= st.N[i] * (x - st.x[i]); return m; }
    function calc() {
      var L = st.L, B = st.B, SN = 0, SM = 0, i;
      for (i = 0; i < 3; i++) { SN += st.N[i]; SM += st.N[i] * st.x[i]; }
      if (SN <= 0) { out('SN', 'Nhập tải cột > 0'); return; }
      var xc = SM / SN, e = xc - L / 2, M0 = SN * e, qa = SN / (B * L), dq = 6 * M0 / (B * L * L);
      var qmax = qa + dq, qmin = qa - dq, k = st.k;
      var tmax = qmax / k + st.gh, tmin = qmin / k + st.gh, tavg = qa / k + st.gh;
      var ok1 = tavg <= st.R + 1e-9, ok2 = tmax <= 1.2 * st.R + 1e-9, Bmin = (SN / k) / (L * (st.R - st.gh));
      var p0 = B * qa, g = 12 * M0 / (L * L * L), mmax = -1e18, mmin = 1e18, xa = 0, xb = 0, n = 180, pts = [];
      for (i = 0; i <= n; i++) { var x = L * i / n, m = Mx(x, p0, g, L); pts.push([x, m]); if (m > mmax) { mmax = m; xa = x; } if (m < mmin) { mmin = m; xb = x; } }
      out('SN', f(SN, 0) + ' kN;  x = ' + f(xc, 3) + ' m');
      out('e', f(e, 3) + ' m' + (Math.abs(e) > L / 6 ? ' (vượt L/6: đáy tách khỏi đất)' : '') + ';  ' + f(M0, 1) + ' kN·m');
      out('q', f(qmax, 1) + ' / ' + f(qmin, 1) + (qmin < 0 ? ' (âm: không chịu kéo)' : ''));
      out('tc', f(tmax, 1) + ' / ' + f(tavg, 1) + ' / ' + f(tmin, 1));
      out('chk', (ok1 ? 'σ_tb ĐẠT' : 'σ_tb KHÔNG ĐẠT: tăng B') + ';  ' + (ok2 ? 'σ_max ĐẠT' : 'σ_max KHÔNG ĐẠT: tăng B'));
      out('Bmin', f(Bmin, 2) + (st.R - st.gh > 0 ? '' : ' (R nhỏ hơn γ·h)'));
      out('M', f(mmax, 1) + ' tại x = ' + f(xa, 2) + ' m;  ' + f(mmin, 1) + ' tại x = ' + f(xb, 2) + ' m');
      draw(pts, qmax, qmin, mmax, mmin);
      st.res = { SN: SN, xc: xc, e: e, M0: M0, qavg: qa, qmax: qmax, qmin: qmin, tmax: tmax, tavg: tavg, tmin: tmin, Bmin: Bmin, Mmax: mmax, Mmin: mmin, ok1: ok1, ok2: ok2 };
    }
    function draw(pts, qmax, qmin, mmax, mmin) {
      var W = 520, H = 400, x0 = 40, x1 = 490, sx = (x1 - x0) / st.L, X = function (x) { return x0 + x * sx; }, i, s;
      s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;max-height:420px;font:11px sans-serif" role="img" aria-label="Áp lực đáy móng băng và biểu đồ moment">';
      s += '<defs><marker id="ar13" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto"><path d="M0,0 L3.5,7 L7,0z" fill="#c0392b"/></marker></defs>';
      /* dầm móng + cột */
      s += '<rect x="' + x0 + '" y="70" width="' + (x1 - x0) + '" height="16" fill="var(--surface)" stroke="var(--text)" stroke-width="1.5"/>';
      var mxN = Math.max(st.N[0], st.N[1], st.N[2], 1);
      for (i = 0; i < 3; i++) {
        var cx = X(st.x[i]), h = 10 + 26 * st.N[i] / mxN;
        s += '<line x1="' + cx + '" y1="' + (70 - h) + '" x2="' + cx + '" y2="68" stroke="#c0392b" stroke-width="2.5" marker-end="url(#ar13)"/>';
        s += '<text x="' + cx + '" y="' + (66 - h) + '" text-anchor="middle" fill="var(--text)">' + f(st.N[i], 0) + '</text>';
      }
      /* áp lực */
      var qm = Math.max(qmax, 1e-6, qmin), sc = 46 / qm;
      var yTop = 92, yL = yTop + Math.max(qmin, 0) * sc, yR = yTop + Math.max(qmax, 0) * sc;
      s += '<polygon points="' + X(0) + ',' + yTop + ' ' + X(st.L) + ',' + yTop + ' ' + X(st.L) + ',' + yR + ' ' + X(0) + ',' + yL + '" fill="rgba(46,155,87,.28)" stroke="#2e9b57" stroke-width="1.5"/>';
      s += '<text x="' + (X(0) + 3) + '" y="' + (Math.max(yL, yTop) + 12) + '" fill="#2e9b57">q = ' + f(qmin, 1) + '</text>';
      s += '<text x="' + (X(st.L) - 3) + '" y="' + (yR + 12) + '" text-anchor="end" fill="#2e9b57">q = ' + f(qmax, 1) + ' kPa</text>';
      s += '<text x="' + x0 + '" y="11" fill="var(--muted)">Móng băng: tải cột (đỏ, kN) và áp lực đất ULS (xanh)</text>';
      /* biểu đồ M */
      var yz = 290, mA = Math.max(Math.abs(mmax), Math.abs(mmin), 1), sm = 80 / mA;
      s += '<text x="' + x0 + '" y="' + (yz - 96) + '" fill="var(--muted)">Biểu đồ M (kN·m); vẽ phía dưới trục là thớ căng phía trên</text>';
      s += '<line x1="' + x0 + '" y1="' + yz + '" x2="' + x1 + '" y2="' + yz + '" stroke="var(--muted)"/>';
      var d = 'M' + X(pts[0][0]) + ',' + yz; for (i = 0; i < pts.length; i++) d += ' L' + X(pts[i][0]) + ',' + (yz - pts[i][1] * sm);
      d += ' L' + X(st.L) + ',' + yz + 'z';
      s += '<path d="' + d + '" fill="rgba(47,111,219,.22)" stroke="#2f6fdb" stroke-width="1.6"/>';
      for (i = 0; i < 3; i++) s += '<line x1="' + X(st.x[i]) + '" y1="' + (yz - 84) + '" x2="' + X(st.x[i]) + '" y2="' + (yz + 84) + '" stroke="var(--muted)" stroke-dasharray="3 3"/>';
      s += '<text x="' + (x1) + '" y="' + (yz - 86) + '" text-anchor="end" fill="#2f6fdb">M_max = ' + f(mmax, 0) + '</text>';
      s += '<text x="' + (x1) + '" y="' + (yz + 98) + '" text-anchor="end" fill="#2f6fdb">M_min = ' + f(mmin, 0) + '</text>';
      s += '</svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
