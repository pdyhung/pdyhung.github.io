/* ch16_he_so_nen.js - Mong be: he so nen k = sigma_tb/S, lo xo diem goc/bien/giua, ap luc nuoc day noi */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch16_he_so_nen', function (ui, el) {
    var st = { sig: 181.3, S: 8.06, k: 2249, ka: 20000, la: 3, lb: 3, hw: 2.7, gw: 10, hb: 1.0, up: 0 };
    var g1 = ui.group('Hệ số nền từ độ lún');
    ui.number({ label: 'Áp lực trung bình σtb (kPa)', value: st.sig, min: 10, max: 1000, step: 0.1, onChange: function (v) { st.sig = v; calc(); } }, g1);
    ui.number({ label: 'Độ lún tính được S (cm)', value: st.S, min: 0.5, max: 50, step: 0.01, onChange: function (v) { st.S = v; calc(); } }, g1);
    var g2 = ui.group('Gán lò xo điểm thay cho Soil Subgrade');
    ui.number({ label: 'Hệ số nền dùng để chia lò xo k (kN/m³)', value: st.ka, min: 500, max: 100000, step: 500, onChange: function (v) { st.ka = v; calc(); } }, g2);
    ui.number({ label: 'Ô lưới a (m)', value: st.la, min: 0.5, max: 10, step: 0.25, onChange: function (v) { st.la = v; calc(); } }, g2);
    ui.number({ label: 'Ô lưới b (m)', value: st.lb, min: 0.5, max: 10, step: 0.25, onChange: function (v) { st.lb = v; calc(); } }, g2);
    var g3 = ui.group('Áp lực nước đẩy nổi (tải SOI)');
    ui.number({ label: 'Cột nước hw trên đáy bè (m)', value: st.hw, min: 0, max: 15, step: 0.1, onChange: function (v) { st.hw = v; calc(); } }, g3);
    ui.number({ label: 'Bề dày bè h (m)', value: st.hb, min: 0.3, max: 3, step: 0.05, onChange: function (v) { st.hb = v; calc(); } }, g3);
    var out = ui.readout([['k', 'k = σtb/S (kN/m³) ; (T/m³)'], ['kp', 'Soil Subgrade nhập vào SAFE (E-notation)'], ['c', 'Lò xo điểm giữa K = k·a·b (kN/m)'], ['e', 'Lò xo điểm biên K = k·a·b/2 (kN/m)'], ['g', 'Lò xo điểm góc K = k·a·b/4 (kN/m)'], ['u', 'Áp lực nước u = γw·hw (kPa)'], ['w', 'Tự trọng bè h·25 (kPa)'], ['n', 'Nước đẩy nổi vượt tự trọng bè']]);
    function calc() {
      var k = st.sig / (st.S / 100), A = st.la * st.lb, u = st.gw * st.hw, wb = 25 * st.hb;
      out('k', f(k, 0) + ' ; ' + f(k / 10, 1));
      out('kp', k.toExponential(1).replace('e+', 'E+').replace('.', ',') + ' kN/m³');
      out('c', f(st.ka * A, 0)); out('e', f(st.ka * A / 2, 0)); out('g', f(st.ka * A / 4, 0));
      out('u', f(u, 1)); out('w', f(wb, 1));
      out('n', u > wb ? 'Có: ' + f(u - wb, 1) + ' kPa cần tải tầng trên cân bằng (kiểm tra tổ hợp SOI)' : 'Không: tự trọng bè đã lớn hơn');
      draw(A, u, wb);
      st.k = k; st.up = u - wb;
      st.res = { k: k, mid: st.ka * A, edge: st.ka * A / 2, corner: st.ka * A / 4, u: u, wb: wb };
    }
    function draw(A, u, wb) {
      var Wd = 460, H = 250, s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:290px;font:12px sans-serif" role="img" aria-label="Lưới lò xo điểm góc, biên, giữa và so sánh áp lực nước">', i, j, nx = 5, ny = 4, x0 = 30, y0 = 20, dx = 60, dy = 36;
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (dx * (nx - 1)) + '" height="' + (dy * (ny - 1)) + '" fill="none" stroke="var(--border)"/>';
      for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
        var edgeX = i === 0 || i === nx - 1, edgeY = j === 0 || j === ny - 1, fr = edgeX && edgeY ? 0.25 : (edgeX || edgeY ? 0.5 : 1), col = fr === 1 ? '#2f6fdb' : fr === 0.5 ? '#e8872b' : '#c0392b';
        s += '<circle cx="' + (x0 + i * dx) + '" cy="' + (y0 + j * dy) + '" r="' + (3 + 5 * fr) + '" fill="' + col + '" opacity="0.8"/>';
      }
      s += '<text x="' + (x0 + dx * 4 + 14) + '" y="30" fill="#c0392b">1/4 (góc)</text><text x="' + (x0 + dx * 4 + 14) + '" y="50" fill="#e8872b">1/2 (biên)</text><text x="' + (x0 + dx * 4 + 14) + '" y="70" fill="#2f6fdb">1 (giữa)</text>';
      var mxv = Math.max(u, wb, 1) * 1.15, B = function (v) { return 30 + v / mxv * 260; };
      s += '<text x="30" y="160" fill="var(--text)">Tự trọng bè</text><rect x="110" y="148" width="' + Math.max(1, B(wb) - 30) + '" height="14" fill="#2e9b57" opacity="0.85"/><text x="' + (B(wb) + 84) + '" y="160" fill="var(--text)">' + f(wb, 1) + ' kPa</text>';
      s += '<text x="30" y="190" fill="var(--text)">Áp lực nước</text><rect x="110" y="178" width="' + Math.max(1, B(u) - 30) + '" height="14" fill="' + (u > wb ? '#c0392b' : '#2f6fdb') + '" opacity="0.85"/><text x="' + (B(u) + 84) + '" y="190" fill="var(--text)">' + f(u, 1) + ' kPa</text>';
      s += '<text x="8" y="' + (H - 6) + '" fill="var(--muted)">Mỗi điểm nhận phần diện tích truyền tải a×b: góc 1/4, biên 1/2, giữa 1</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
