/* ch14_xuyen_thung.js - Dai coc: cot dam thung dai, coc dam thung dai, cat tren tiet dien nghieng */
(function () {
  'use strict';
  var f = function (x, d) { return (+x).toFixed(d == null ? 1 : d).replace('.', ','); };
  GeoWidget.register('ch14_xuyen_thung', function (ui, el) {
    var st = { bc: 200, lc: 200, D: 250, s: 750, h: 800, a: 120, Rbt: 0.9, P: 700, Pc1: 215, Qout: 426.4, b: 1.25, sq: false };
    var g1 = ui.group('Hình học đài (mm)');
    ui.number({ label: 'Cột bc (mm)', value: st.bc, min: 150, max: 1000, step: 10, onChange: function (v) { st.bc = v; calc(); } }, g1);
    ui.number({ label: 'Cột lc (mm)', value: st.lc, min: 150, max: 1000, step: 10, onChange: function (v) { st.lc = v; calc(); } }, g1);
    ui.number({ label: 'Cọc D (mm)', value: st.D, min: 200, max: 600, step: 10, onChange: function (v) { st.D = v; calc(); } }, g1);
    ui.number({ label: 'Khoảng cách tim cọc s (mm)', value: st.s, min: 600, max: 2000, step: 25, onChange: function (v) { st.s = v; calc(); } }, g1);
    ui.number({ label: 'Chiều cao đài h (mm)', value: st.h, min: 400, max: 2000, step: 50, onChange: function (v) { st.h = v; calc(); } }, g1);
    ui.number({ label: 'a: lớp bảo vệ + nửa đường kính thép (mm)', value: st.a, min: 50, max: 200, step: 5, onChange: function (v) { st.a = v; calc(); } }, g1);
    ui.number({ label: 'Bề rộng đài b (m)', value: st.b, min: 0.8, max: 4, step: 0.05, onChange: function (v) { st.b = v; calc(); } }, g1);
    var g2 = ui.group('Vật liệu và lực');
    ui.number({ label: 'Rbt (MPa)  (B20 = 0,9)', value: st.Rbt, min: 0.5, max: 1.6, step: 0.05, onChange: function (v) { st.Rbt = v; calc(); } }, g2);
    ui.number({ label: 'Lực cột P (kN)', value: st.P, min: 0, max: 20000, step: 10, onChange: function (v) { st.P = v; calc(); } }, g2);
    ui.number({ label: 'Phản lực cọc lớn nhất (kN)', value: st.Pc1, min: 0, max: 5000, step: 5, onChange: function (v) { st.Pc1 = v; calc(); } }, g2);
    ui.number({ label: 'Tổng phản lực cọc ngoài mặt cắt nghiêng (kN)', value: st.Qout, min: 0, max: 10000, step: 5, onChange: function (v) { st.Qout = v; calc(); } }, g2);
    ui.checkbox('Dùng α = 1,5·√(1 + (h0/c)²) (dạng bình phương); bỏ chọn = theo bảng tính của khóa', st.sq, function (v) { st.sq = v; calc(); }, g2);
    var out = ui.readout([['h0', 'h0 = h − a (mm)'], ['c', 'c1 = c2 = s/2 − D/2 − bc/2 (mm)'], ['al', 'α1, α2'], ['pc', 'Pc cột đâm thủng đài (kN)'], ['k1', 'Điều kiện P ≤ Pc'], ['pcc', 'Pc,cọc cọc góc đâm thủng (kN)'], ['k2', 'Điều kiện P_cọc ≤ Pc,cọc'], ['be', 'β (trường hợp)'], ['qc', 'Qc = β·b·h0·Rbt (kN)'], ['k3', 'Điều kiện Q ≤ Qc']]);
    function calc() {
      var h0 = st.h - st.a, c1 = st.s / 2 - st.D / 2 - st.bc / 2, c2 = st.s / 2 - st.D / 2 - st.lc / 2;
      var cc1 = Math.max(c1, 1), cc2 = Math.max(c2, 1);
      var al = function (c) { return 1.5 * Math.sqrt(st.sq ? 1 + Math.pow(h0 / c, 2) : 1 + h0 / c); };
      var a1 = al(cc1), a2 = al(cc2), h0m = h0 / 1000, Rb = st.Rbt * 1000;
      var Pc = (a1 * (st.bc + cc2) + a2 * (st.lc + cc1)) / 1000 * h0m * Rb;
      var b1 = st.D + st.D / 2, Pcc = 0.5 * (a1 * (b1 + 0.5 * cc2) + a2 * (b1 + 0.5 * cc1)) / 1000 * h0m * Rb;
      var c = Math.max(Math.min(c1, c2), 1), beta, cas;
      if (c < 0.5 * h0) { beta = 1.56; cas = 'TH3: c < 0,5·h0'; } else if (c < h0) { beta = 0.7 * Math.sqrt(1 + h0 / c); cas = 'TH1: 0,5·h0 < c < h0'; } else { beta = Math.max(h0 / c, 0.6); cas = 'TH2: c > h0'; }
      var Qc = beta * st.b * h0m * Rb;
      out('h0', f(h0, 0)); out('c', f(c1, 0) + ' / ' + f(c2, 0) + (c1 <= 0 ? ' (cột trùm lên cọc: không còn tháp xuyên)' : ''));
      out('al', f(a1, 3) + ' ; ' + f(a2, 3));
      out('pc', f(Pc, 1)); out('k1', f(st.P, 0) + ' ' + (st.P <= Pc ? '≤ ✔ ĐẠT' : '> ✘ KHÔNG ĐẠT') + ' (dự trữ ' + f(Pc / st.P, 2) + ' lần)');
      out('pcc', f(Pcc, 1)); out('k2', f(st.Pc1, 0) + ' ' + (st.Pc1 <= Pcc ? '≤ ✔ ĐẠT' : '> ✘ KHÔNG ĐẠT'));
      out('be', f(beta, 3) + '  (' + cas + ')'); out('qc', f(Qc, 1)); out('k3', f(st.Qout, 1) + ' ' + (st.Qout <= Qc ? '≤ ✔ ĐẠT' : '> ✘ KHÔNG ĐẠT: tăng h'));
      draw(c1);
      st.res = { h0: h0, c1: c1, a1: a1, a2: a2, Pc: Pc, Pcc: Pcc, beta: beta, Qc: Qc };
    }
    function draw(c1) {
      var Wd = 460, H = 300, sc = 0.17, cx = 230, cy = 140, hs = st.s / 2 * sc, r = st.D / 2 * sc, w = (st.s + st.D + 2 * 250) * sc, i, s;
      s = '<svg viewBox="0 0 ' + Wd + ' ' + H + '" style="width:100%;height:auto;max-height:340px;font:12px sans-serif" role="img" aria-label="Mặt bằng đài 4 cọc, cột và tháp xuyên thủng">';
      s += '<rect x="' + (cx - w / 2) + '" y="' + (cy - w / 2) + '" width="' + w + '" height="' + w + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>';
      var tw = (st.bc + 2 * Math.max(c1, 0)) * sc, th = (st.lc + 2 * Math.max(c1, 0)) * sc;
      s += '<rect x="' + (cx - tw / 2) + '" y="' + (cy - th / 2) + '" width="' + tw + '" height="' + th + '" fill="#e8872b" opacity="0.18" stroke="#e8872b" stroke-dasharray="5 3"/>';
      for (i = 0; i < 4; i++) { var px = cx + (i % 2 ? hs : -hs), py = cy + (i < 2 ? -hs : hs); s += '<rect x="' + (px - r) + '" y="' + (py - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#8f9bb3" opacity="0.8"/>'; }
      s += '<rect x="' + (cx - st.bc * sc / 2) + '" y="' + (cy - st.lc * sc / 2) + '" width="' + (st.bc * sc) + '" height="' + (st.lc * sc) + '" fill="#2f6fdb"/>';
      s += '<text x="' + cx + '" y="' + (cy - st.lc * sc / 2 - 6) + '" text-anchor="middle" fill="#2f6fdb">cột</text>';
      s += '<text x="' + (cx + tw / 2 + 4) + '" y="' + (cy + 4) + '" fill="#e8872b">c = ' + f(c1, 0) + '</text>';
      s += '<text x="10" y="' + (H - 8) + '" fill="var(--muted)">Cam: tháp xuyên từ chân cột tới mép cọc; xám: cọc</text></svg>';
      ui.stage.innerHTML = s;
    }
    calc();
    el.__debug = function () { return st; };
  });
})();
