/* ch17_san_dul.js - San phang cang cap (DUL cang sau): mat mat ung suat, tai can bang, ung suat nen, vong (EC2 / EN 1990) */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 2 : d).replace('.', ','); };
  GeoWidget.register('ch17_san_dul', function (ui, el) {
    var st = { L: 10, e: 0.12, h: 0.26, b: 1, n: 3, Pu: 259, jack: 0.75, mu: 0.2, k: 0.0017, slip: 6, Ap: 139, Eps: 195000, sdl: 3.0, ll: 4.0, lt: 0.7 };
    var g = ui.group('Nhịp, tiết diện, cáp');
    function N(lab, key, mn, mx, stp) { ui.number({ label: lab, value: st[key], min: mn, max: mx, step: stp, onChange: function (v) { st[key] = v; calc(); } }, g); }
    N('Nhịp L (m)', 'L', 4, 20, 0.5); N('Độ võng bố trí cáp e (m, từ trục trung hòa)', 'e', 0.02, 0.4, 0.01); N('Dày sàn h (m)', 'h', 0.15, 0.6, 0.01);
    N('Bề rộng dải b (m)', 'b', 0.5, 10, 0.5); N('Số sợi trong dải', 'n', 1, 40, 1); N('Lực kéo / Pu (0,75)', 'jack', 0.5, 0.8, 0.01);
    N('Hệ số ma sát μ (1/rad)', 'mu', 0.05, 0.4, 0.01); N('Wobble k (1/m)', 'k', 0, 0.01, 0.0001); N('Tụt nêm (mm)', 'slip', 0, 12, 1);
    N('SDL (kN/m²)', 'sdl', 0, 12, 0.5); N('LL (kN/m²)', 'll', 0, 20, 0.5);
    var out = ui.readout([['P0', 'Lực kéo mỗi sợi P0 = 0,75 Pu'], ['th', 'Tổng góc lệch θ = 8e/L'], ['Pf', 'P cuối nhịp sau ma sát'], ['lf', 'Mất mát ma sát'], ['xs', 'Chiều dài ảnh hưởng tụt nêm'], ['Pav', 'P trung bình = (P0+Pf)/2 − Δ·EA/L'], ['sig', 'Ứng suất nén trước σ = nP/(b·h)'], ['wb', 'Tải cân bằng wbal = 8·nP·e/(L²·b)'], ['sw', 'Tải bản thân SW = 25h'], ['rat', 'wbal / (SW + SDL)'], ['dl', 'Giới hạn võng dài hạn L/250'], ['dg', 'Giới hạn võng gia tăng L/500'], ['fci', 'Ép lúc kéo: nén ≤ 0,6 fci = 12 MPa']]);
    function calc() {
      var P0 = st.jack * st.Pu, th = 8 * st.e / st.L, Pf = P0 * Math.exp(-(st.mu * th + st.k * st.L));
      var rate = P0 * (st.mu * th + st.k * st.L) / st.L, EA = st.Ap * 1e-6 * st.Eps * 1e3, xs = rate > 0 ? Math.sqrt(st.slip / 1000 * EA / rate) : st.L;
            var Pav = (P0 + Pf) / 2 - st.slip / 1000 * EA / st.L;
      var tot = st.n * Pav, sig = tot / (st.b * st.h) / 1000, wb = 8 * tot * st.e / (st.L * st.L) / st.b, sw = 25 * st.h;
      out('P0', f(P0, 1) + ' kN'); out('th', f(th, 4) + ' rad'); out('Pf', f(Pf, 1) + ' kN'); out('lf', f(100 * (1 - Pf / P0), 1) + ' %');
      out('xs', f(xs, 1) + ' m' + (xs >= st.L ? ' (≥ L: tụt nêm ảnh hưởng cả chiều dài cáp)' : '')); out('Pav', f(Pav, 1) + ' kN/sợi'); out('sig', f(sig, 2) + ' MPa'); out('wb', f(wb, 2) + ' kN/m²');
      out('sw', f(sw, 2) + ' kN/m²'); out('rat', f(100 * wb / (sw + st.sdl), 0) + ' %'); out('dl', f(1000 * st.L / 250, 0) + ' mm'); out('dg', f(1000 * st.L / 500, 0) + ' mm');
      out('fci', sig <= 12 ? 'σ = ' + f(sig, 2) + ' MPa: đạt' : 'σ = ' + f(sig, 2) + ' MPa: vượt');
      var s = '<svg viewBox="0 0 460 300" style="width:100%;height:auto;max-height:380px;font:12px sans-serif" role="img" aria-label="Cáp parabol và lực cáp dọc nhịp">';
      s += '<rect x="30" y="40" width="400" height="60" fill="var(--surface)" stroke="var(--muted)"/><path d="M30 ' + (40 + 20) + ' Q230 ' + (40 + 20 + 2 * Math.min(st.e / st.h, 0.45) * 60) + ' 430 ' + (40 + 20) + '" fill="none" stroke="#e67e22" stroke-width="3"/>';
      s += '<text x="34" y="34" fill="var(--text)">Sàn h = ' + f(st.h, 2) + ' m, nhịp ' + f(st.L, 1) + ' m</text>';
      var pts = '', i; for (i = 0; i <= 40; i++) { var x = st.L * i / 40, P = P0 * Math.exp(-(st.mu * th * x / st.L + st.k * x)); pts += (30 + 400 * i / 40) + ',' + (260 - 100 * (P / P0 - 0.8) / 0.2 * 0.9) + ' '; }
      s += '<polyline points="' + pts + '" fill="none" stroke="#2f6fdb" stroke-width="3"/><text x="34" y="150" fill="var(--text)">Lực cáp sau ma sát (đầu kéo bên trái): ' + f(P0, 0) + ' → ' + f(Pf, 0) + ' kN</text>';
      s += '<line x1="30" y1="260" x2="430" y2="260" stroke="var(--muted)"/></svg>';
      ui.stage.innerHTML = s; st.res = { P0: P0, th: th, Pf: Pf, xs: xs, Pav: Pav, sig: sig, wb: wb, sw: sw };
    }
    calc(); el.__debug = function () { return st; };
  });
})();
