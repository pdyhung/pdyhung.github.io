/* ch16_xuyen_thung.js - Mong be khong suon: cot choc thung ban day, F_b,u = Rbt*u*h0, thep cho cot >= 1% */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 0 : d).replace('.', ','); };
  GeoWidget.register('ch16_xuyen_thung', function (ui, el) {
    var st = { Cx: 0.4, Cy: 0.5, h: 1000, a: 50, Rbt: 1.15, F: 4000, d: 20, n: 10 };
    var g1 = ui.group('Cột và bản bè');
    ui.number({ label: 'Cạnh cột Cx (m)', value: st.Cx, min: 0.2, max: 2, step: 0.05, onChange: function (v) { st.Cx = v; calc(); } }, g1);
    ui.number({ label: 'Cạnh cột Cy (m)', value: st.Cy, min: 0.2, max: 2, step: 0.05, onChange: function (v) { st.Cy = v; calc(); } }, g1);
    ui.number({ label: 'Bề dày bè h (mm)', value: st.h, min: 300, max: 3000, step: 50, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'Lớp bảo vệ + nửa Φ thép a (mm)', value: st.a, min: 30, max: 150, step: 5, onChange: function (v) { st.a = v; calc(); } }, g1);
    var g2 = ui.group('Vật liệu và lực');
    ui.number({ label: 'Rbt (MPa)  (B25 = 1,05; B30 = 1,15)', value: st.Rbt, min: 0.5, max: 1.6, step: 0.05, onChange: function (v) { st.Rbt = v; calc(); } }, g2);
    ui.number({ label: 'Lực tập trung F (kN)', value: st.F, min: 0, max: 40000, step: 50, onChange: function (v) { st.F = v; calc(); } }, g2);
    var g3 = ui.group('Thép chờ cột đâm xuống bè');
    ui.select({ label: 'Đường kính Φ', value: '20', options: [14, 16, 18, 20, 22, 25, 28].map(function (d) { return [String(d), 'Φ' + d]; }), onChange: function (v) { st.d = +v; calc(); } });
    ui.number({ label: 'Số thanh n', value: st.n, min: 4, max: 40, step: 1, onChange: function (v) { st.n = Math.round(v); calc(); } }, g3);
    var out = ui.readout([['h0', 'h0 = h − a (m)'], ['L', 'Lx = Cx + h0 ; Ly = Cy + h0 (m)'], ['u', 'u = 2(Lx + Ly) (m)'], ['Fb', 'Fb,u = Rbt·u·h0 (kN)'], ['r', 'F/Fb,u'], ['k', 'Kết luận'], ['as', 'As chờ tối thiểu 1% Cx·Cy (mm²)'], ['bo', 'Bố trí n·Φ (mm²)']]);
    function calc() {
      var h0 = (st.h - st.a) / 1000, Lx = st.Cx + h0, Ly = st.Cy + h0, u = 2 * (Lx + Ly), Fb = st.Rbt * u * h0 * 1000, r = st.F / Fb;
      var asmin = 0.01 * st.Cx * st.Cy * 1e6, ab = st.n * Math.PI * st.d * st.d / 4;
      out('h0', f(h0, 3)); out('L', f(Lx, 2) + ' ; ' + f(Ly, 2)); out('u', f(u, 2)); out('Fb', f(Fb, 0)); out('r', f(r, 3));
      out('k', r < 1 ? '✔ ĐẠT: chọc thủng được kiểm soát (dự trữ ' + f(1 / r, 2) + ' lần)' + (r < 0.6 ? '; thừa nhiều: có thể giảm bề dày, nhưng nhớ kiểm tra thép uốn' : '') : '✘ KHÔNG ĐẠT: tăng h hoặc tăng cấp bền bê tông hoặc đặt thép ngang');
      out('as', f(asmin, 0)); out('bo', st.n + 'Φ' + st.d + ' = ' + f(ab, 0) + (ab >= asmin ? ' ✔' : ' ✘ thiếu'));
      draw(h0, Lx, Ly);
      st.res = { h0: h0, Lx: Lx, Ly: Ly, u: u, Fb: Fb, r: r, asmin: asmin, ab: ab };
    }
    function draw(h0, Lx, Ly) {
      var Wd = 460, H = 270, cx = 230, cy = 125, sc = Math.min(260 / Math.max(Lx + 0.6, 1), 190 / Math.max(Ly + 0.6, 1)), s;
      var pw = (st.Cx + 2 * h0) * sc, ph = (st.Cy + 2 * h0) * sc, mw = Lx * sc, mh = Ly * sc, cw = st.Cx * sc, ch = st.Cy * sc;
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:310px;font:12px sans-serif" role="img" aria-label="Mặt bằng cột, tháp xuyên 45 độ và chu vi tính toán">';
      s += '<rect x="' + (cx - pw / 2) + '" y="' + (cy - ph / 2) + '" width="' + pw + '" height="' + ph + '" fill="none" stroke="#8f9bb3" stroke-dasharray="4 3"/>';
      s += '<rect x="' + (cx - mw / 2) + '" y="' + (cy - mh / 2) + '" width="' + mw + '" height="' + mh + '" fill="#e8872b" opacity="0.2" stroke="#e8872b" stroke-width="2"/>';
      s += '<rect x="' + (cx - cw / 2) + '" y="' + (cy - ch / 2) + '" width="' + cw + '" height="' + ch + '" fill="#2f6fdb"/>';
      s += '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" fill="#fff" font-size="11">cột</text>';
      s += '<text x="' + cx + '" y="' + (cy - mh / 2 - 6) + '" text-anchor="middle" fill="#e8872b">Lx = ' + f(Lx, 2) + ' m</text>';
      s += '<text x="' + (cx + mw / 2 + 6) + '" y="' + cy + '" fill="#e8872b">Ly = ' + f(Ly, 2) + ' m</text>';
      s += '<text x="8" y="' + (H - 20) + '" fill="var(--muted)">Cam: chu vi tính toán u, cách mép cột h0/2 mỗi phía; đứt: chân tháp xuyên 45° (cách h0)</text>';
      s += '<text x="8" y="' + (H - 6) + '" fill="var(--muted)">F/Fb,u = ' + f(st.F / (st.Rbt * 2 * (Lx + Ly) * h0 * 1000), 3) + '</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
