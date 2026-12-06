/* ch02_vat_lieu.js - Tra cuong do be tong (TCVN 5574:2018), cot thep; quy doi don vi; khai bao vat lieu ETABS. HTML + SVG thuan. */
(function () {
  'use strict';
  var CSS = '.c2w{padding:10px;color:var(--text);font-size:14px}.c2w .tw{overflow-x:auto}.c2w table{width:100%;border-collapse:collapse;font-size:13px}.c2w th,.c2w td{padding:3px 6px;border-bottom:1px solid var(--border);text-align:right}.c2w th:first-child,.c2w td:first-child{text-align:left}.c2w th{background:var(--surface-2);color:var(--text)}.c2w tr.hl td{background:var(--accent-soft);font-weight:700}.c2w .cap{font-size:12.5px;color:var(--muted);margin-top:6px}.c2w svg{width:100%;height:auto;display:block}.c2w h4{margin:8px 0 4px;font-size:14px}.c2w .ok{color:var(--green,#2e9e5b);font-weight:700}.c2w .bad{color:var(--red,#d64545);font-weight:700}';
  function addCss() { if (document.getElementById('c2w-css')) return; var s = document.createElement('style'); s.id = 'c2w-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function mk(ui) { var b = document.createElement('div'); b.className = 'c2w'; ui.stage.appendChild(b); return b; }
  function tbl(head, rows, hl) { return '<div class="tw"><table><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r, i) { return '<tr' + (hl && hl.indexOf(i) >= 0 ? ' class="hl"' : '') + '>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }

  var G = ['B15', 'B20', 'B22,5', 'B25', 'B30', 'B35', 'B40', 'B45', 'B50', 'B55', 'B60'];
  var M = ['M200', 'M250', 'M300', 'M350', 'M400', 'M450', 'M500', '-', '-', '-', '-'];
  var RB = [8.5, 11.5, 13, 14.5, 17, 19.5, 22, 25, 27.5, 30, 33];
  var RBT = [0.75, 0.9, 1.0, 1.05, 1.15, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8];
  var EB = [24000, 27500, 28500, 30000, 32500, 34500, 36000, 37500, 38000, 39000, 39500];
  var RBN = [11, 15, 16.75, 18.5, 22, 25.5, 29, 32, 36, 39.5, 43];
  var RBTN = [1.1, 1.35, 1.45, 1.55, 1.75, 1.95, 2.1, 2.2, 2.3, 2.4, 2.5];
  var S = [['CB240-T', 240, 210, 210, 170], ['CB300-V', 300, 260, 260, 210], ['CB400-V', 400, 350, 350, 280], ['CB500-V', 500, 435, 400, 300]];
  var ES = 200000;
  GeoWidget.register('ch02_vat_lieu', function (ui, el) {
    addCss();
    var st = { g: 1, s: 1, nu: 0.2, rho: 2500, gr: 9.81 };
    var box = mk(ui);
    ui.select({ label: 'Cấp độ bền bê tông', value: '1', options: G.map(function (g, i) { return [String(i), g + (M[i] !== '-' ? ' (mác cũ ' + M[i] + ')' : '')]; }), onChange: function (v) { st.g = +v; render(); } });
    ui.select({ label: 'Nhóm cốt thép', value: '1', options: S.map(function (s, i) { return [String(i), s[0]]; }), onChange: function (v) { st.s = +v; render(); } });
    ui.select({ label: 'Gia tốc trọng trường g', value: '9.81', options: [['9.81', '9,81 m/s² (ETABS, bài giảng)'], ['9.80665', '9,80665 m/s² (chuẩn)']], onChange: function (v) { st.gr = +v; render(); } });
    var g1 = ui.group('Khai báo trong ETABS');
    ui.number({ label: 'Khối lượng riêng (kg/m³)', value: st.rho, min: 1000, max: 3000, step: 10, onChange: function (v) { st.rho = v; render(); } }, g1);
    ui.number({ label: 'Hệ số Poisson ν', value: st.nu, min: 0, max: 0.49, step: 0.01, onChange: function (v) { st.nu = v; render(); } }, g1);
    var out = ui.readout([['gam', 'Weight per Unit Volume'], ['G', 'Shear modulus G'], ['fc', "fc' nhập cho ETABS (SLS)"], ['gb', 'Rb,ser / Rb']]);
    function calc() {
      var i = st.g, s = S[st.s];
      return { Rb: RB[i], Rbt: RBT[i], Rbn: RBN[i], Rbtn: RBTN[i], E: EB[i], G: EB[i] / (2 * (1 + st.nu)), gam: st.rho * st.gr / 1000, gb: RBN[i] / RB[i], s: s };
    }
    function render() {
      var c = calc(), g = st.gr, kc = 100 / g, km = 1 / g;
      var rows = [['R<sub>b</sub> (ULS, nén)', fmt(c.Rb), fmt(c.Rb * kc, 1), fmt(c.Rb * km, 2)], ['R<sub>bt</sub> (ULS, kéo)', fmt(c.Rbt), fmt(c.Rbt * kc, 1), fmt(c.Rbt * km, 3)], ['R<sub>b,ser</sub> (SLS, nén)', fmt(c.Rbn), fmt(c.Rbn * kc, 1), fmt(c.Rbn * km, 2)], ['R<sub>bt,ser</sub> (SLS, kéo)', fmt(c.Rbtn), fmt(c.Rbtn * kc, 1), fmt(c.Rbtn * km, 3)], ['E<sub>b</sub>', fmt(c.E, 0), fmt(c.E * kc, 0), fmt(c.E * km, 1)], ['G = E/(2(1+ν))', fmt(c.G, 2), fmt(c.G * kc, 0), fmt(c.G * km, 2)]];
      var s = c.s;
      var rs = [['R<sub>sn</sub> = R<sub>s,ser</sub>', fmt(s[1], 0), fmt(s[1] * kc, 0)], ['R<sub>s</sub> (kéo)', fmt(s[2], 0), fmt(s[2] * kc, 0)], ['R<sub>sc</sub> (nén)', fmt(s[3], 0), fmt(s[3] * kc, 0)], ['R<sub>sw</sub> (cốt đai)', fmt(s[4], 0), fmt(s[4] * kc, 0)], ['E<sub>s</sub>', fmt(ES, 0), fmt(ES * kc, 0)]];
      var gs = s[1] / s[2], eps = s[2] / ES * 1000;
      var bars = [['Rb,ser', c.Rbn, 0.55, 1], ['Rb', c.Rb, 0.95, 1], ['Rbt,ser', c.Rbtn, 0.55, 10], ['Rbt', c.Rbt, 0.95, 10]];
      var mx = 50, sv = '<svg viewBox="0 0 320 150" role="img" aria-label="So sánh cường độ bê tông">';
      bars.forEach(function (b, k) { var w = Math.min(b[1] * b[3] / mx, 1) * 220, y = 8 + k * 32; sv += '<rect x="80" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="3" fill="' + (k < 2 ? 'var(--accent)' : 'var(--muted)') + '" opacity="' + b[2] + '"/><text x="76" y="' + (y + 15) + '" font-size="11" text-anchor="end" fill="currentColor">' + b[0] + '</text><text x="' + (84 + w) + '" y="' + (y + 15) + '" font-size="11" fill="currentColor">' + fmt(b[1], 2) + '</text>'; });
      sv += '<text x="80" y="144" font-size="10" fill="var(--muted)">MPa (thanh Rbt vẽ phóng đại 10 lần)</text></svg>';
      box.innerHTML = '<h4>Bê tông ' + G[st.g] + '</h4>' + tbl(['Đại lượng', 'MPa', 'kgf/cm²', 'kgf/mm²'], rows, [2]) + '<h4>Cốt thép ' + s[0] + '</h4>' + tbl(['Đại lượng', 'MPa', 'kgf/cm²'], rs) + '<div class="cap">γ<sub>s</sub> = R<sub>sn</sub>/R<sub>s</sub> = ' + fmt(gs, 3) + '; biến dạng chảy ε<sub>s,el</sub> = R<sub>s</sub>/E<sub>s</sub> = ' + fmt(eps, 3) + ' ‰.</div>' + sv;
      out('gam', fmt(c.gam, 3) + ' kN/m³ (' + fmt(c.gam / g * 1000, 0) + ' kgf/m³)');
      out('G', fmt(c.G, 2) + ' MPa');
      out('fc', fmt(c.Rbn, 2) + ' MPa = ' + fmt(c.Rbn * kc, 1) + ' kgf/cm²');
      out('gb', fmt(c.gb, 3));
    }
    render();
    el.__debug = function () { return { st: st, c: calc() }; };
  });
})();
