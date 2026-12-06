/* ch07_khoi_luong.js — Khối lượng thép và diện tích sơn của thép hình H (cột, dầm, thép tổ hợp).
   Nhập h, b, tw, tf, L, số lượng, độ dày màng sơn khô, thể tích chất rắn, hao hụt → A, kg/m, kg, m²/m, m², m²/tấn, lít sơn. HTML + SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c7k{padding:12px;color:var(--text);font-size:14px}.c7k .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c7k .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c7k .body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:10px}@media (max-width:640px){.c7k .body{grid-template-columns:1fr}}' +
    '.c7k table{width:100%;border-collapse:collapse;font-size:13.5px}.c7k td{padding:3px 6px;border-bottom:1px solid var(--border)}.c7k td:first-child{color:var(--muted)}' +
    '.c7k td.v{font-family:Consolas,monospace;font-weight:700;text-align:right;white-space:nowrap}.c7k svg{width:100%;height:auto;display:block}.c7k .cap{font-size:12.5px;color:var(--muted);margin-top:4px}';
  function addCss() { if (document.getElementById('c7k-css')) return; var s = document.createElement('style'); s.id = 'c7k-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  var PRE = { h300: [300, 150, 6.5, 9], h350: [350, 175, 7, 11], h250: [250, 125, 6, 9], fc: [250, 200, 6, 8], h200: [200, 100, 5.5, 8] };
  function calc(s) {
    var A = 2 * s.b * s.tf + (s.h - 2 * s.tf) * s.tw, g = A * 7850e-6, per = (4 * s.b + 2 * s.h - 2 * s.tw) / 1000;
    var kg1 = g * s.L, ar1 = per * s.L, kgT = kg1 * s.n, arT = ar1 * s.n;
    var perTon = arT / (kgT / 1000), lit = arT * s.dft / (10 * s.vs), litBuy = lit * (1 + s.loss / 100);
    return { A: A, g: g, per: per, kg1: kg1, ar1: ar1, kgT: kgT, arT: arT, perTon: perTon, lit: lit, litBuy: litBuy };
  }
  window.CH07_KL = calc;
  function svg(s) {
    var k = 150 / Math.max(s.h, s.b), h = s.h * k, b = s.b * k, tw = Math.max(s.tw * k, 1.5), tf = Math.max(s.tf * k, 1.5), cx = 110, cy = 105;
    var P = [[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, -h / 2 + tf], [tw / 2, -h / 2 + tf], [tw / 2, h / 2 - tf], [b / 2, h / 2 - tf], [b / 2, h / 2], [-b / 2, h / 2], [-b / 2, h / 2 - tf], [-tw / 2, h / 2 - tf], [-tw / 2, -h / 2 + tf], [-b / 2, -h / 2 + tf]];
    return '<svg viewBox="0 0 220 220" aria-hidden="true"><polygon points="' + P.map(function (p) { return (cx + p[0]).toFixed(1) + ',' + (cy + p[1]).toFixed(1); }).join(' ') + '" fill="var(--accent-soft)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<text x="' + (cx + b / 2 + 6) + '" y="' + cy + '" font-size="12" fill="currentColor">h=' + fmt(s.h, 1) + '</text><text x="' + cx + '" y="' + (cy + h / 2 + 17) + '" font-size="12" text-anchor="middle" fill="currentColor">b=' + fmt(s.b, 1) + '</text>' +
      '<text x="' + (cx + 5) + '" y="' + (cy + 4) + '" font-size="11" fill="currentColor">tw=' + fmt(s.tw, 1) + '</text><text x="' + (cx - b / 2) + '" y="' + (cy - h / 2 - 6) + '" font-size="11" fill="currentColor">tf=' + fmt(s.tf, 1) + '</text>' +
      '<text x="110" y="214" font-size="11" text-anchor="middle" fill="var(--muted)">Chu vi cần sơn = 4b + 2h − 2tw</text></svg>';
  }
  GeoWidget.register('ch07_khoi_luong', function (ui, el) {
    addCss();
    var st = { h: 300, b: 150, tw: 6.5, tf: 9, L: 6, n: 4, dft: 60, vs: 50, loss: 30 };
    var inH, inB, inTw, inTf;
    ui.select({ label: 'Tiết diện mẫu (BT-01 / BT-02)', value: 'h300', options: [['h300', 'H-300X150X6.5X9 (cột)'], ['h350', 'H-350X175X7X11 (cột giữa)'], ['h250', 'H-250X125X6X9 (dầm)'], ['fc', 'H-250X200X6X8 (cột tổ hợp)'], ['h200', 'H-200X100X5.5X8 (dầm sàn thao tác)']],
      onChange: function (v) { var p = PRE[v]; st.h = p[0]; st.b = p[1]; st.tw = p[2]; st.tf = p[3]; inH.value = p[0]; inB.value = p[1]; inTw.value = p[2]; inTf.value = p[3]; render(); } });
    var g1 = ui.group('Tiết diện (mm)');
    inH = ui.number({ label: 'h (cao)', value: st.h, min: 50, max: 1000, step: 1, onChange: function (v) { st.h = v; render(); } }, g1);
    inB = ui.number({ label: 'b (rộng cánh)', value: st.b, min: 30, max: 500, step: 1, onChange: function (v) { st.b = v; render(); } }, g1);
    inTw = ui.number({ label: 'tw (dày bụng)', value: st.tw, min: 2, max: 40, step: 0.5, onChange: function (v) { st.tw = v; render(); } }, g1);
    inTf = ui.number({ label: 'tf (dày cánh)', value: st.tf, min: 2, max: 60, step: 0.5, onChange: function (v) { st.tf = v; render(); } }, g1);
    var g2 = ui.group('Cấu kiện và sơn');
    ui.number({ label: 'Chiều dài L (m)', value: st.L, min: 0.1, max: 30, step: 0.1, onChange: function (v) { st.L = v; render(); } }, g2);
    ui.number({ label: 'Số lượng', value: st.n, min: 1, max: 500, step: 1, onChange: function (v) { st.n = Math.round(v); render(); } }, g2);
    ui.number({ label: 'Màng sơn khô DFT (µm)', value: st.dft, min: 20, max: 400, step: 5, onChange: function (v) { st.dft = v; render(); } }, g2);
    ui.number({ label: 'Thể tích chất rắn VS (%)', value: st.vs, min: 20, max: 100, step: 1, onChange: function (v) { st.vs = v; render(); } }, g2);
    ui.number({ label: 'Hao hụt thi công (%)', value: st.loss, min: 0, max: 100, step: 5, onChange: function (v) { st.loss = v; render(); } }, g2);
    var out = ui.readout([['A', 'Diện tích tiết diện A'], ['g', 'Đơn trọng'], ['per', 'Chu vi cần sơn'], ['kg1', 'Khối lượng 1 cấu kiện'], ['ar1', 'Diện tích sơn 1 cấu kiện'], ['kgT', 'Tổng khối lượng'], ['arT', 'Tổng diện tích sơn'], ['pt', 'Diện tích / tấn thép'], ['lit', 'Sơn lý thuyết'], ['buy', 'Sơn cần mua']]);
    var box = document.createElement('div'); box.className = 'c7k'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var c = calc(st);
      box.innerHTML = '<div class="card"><div class="hd">Thép hình H ' + fmt(st.h, 1) + '×' + fmt(st.b, 1) + '×' + fmt(st.tw, 1) + '×' + fmt(st.tf, 1) + ' — ' + st.n + ' cấu kiện dài ' + fmt(st.L, 2) + ' m</div><div class="body"><div><table>' +
        [['A = 2·b·tf + (h − 2tf)·tw', fmt(c.A, 1) + ' mm²'], ['g = A·7850·10⁻⁶', fmt(c.g, 2) + ' kg/m'], ['Chu vi', fmt(c.per, 3) + ' m²/m'], ['KL 1 cái', fmt(c.kg1) + ' kg'], ['Sơn 1 cái', fmt(c.ar1) + ' m²'], ['Tổng KL', fmt(c.kgT) + ' kg'], ['Tổng diện tích', fmt(c.arT) + ' m²'], ['m² trên tấn', fmt(c.perTon, 1)], ['Sơn cần mua', fmt(c.litBuy, 1) + ' lít']].map(function (r) { return '<tr><td>' + r[0] + '</td><td class="v">' + r[1] + '</td></tr>'; }).join('') +
        '</table></div><div>' + svg(st) + '<div class="cap">Tiết diện vẽ theo tỷ lệ. Sơn lý thuyết (lít) = diện tích (m²) × DFT (µm) / (10 × VS%).</div></div></div></div>';
      out('A', fmt(c.A, 1) + ' mm²'); out('g', fmt(c.g, 2) + ' kg/m'); out('per', fmt(c.per, 3) + ' m²/m');
      out('kg1', fmt(c.kg1) + ' kg'); out('ar1', fmt(c.ar1) + ' m²'); out('kgT', fmt(c.kgT) + ' kg ≈ ' + fmt(c.kgT / 1000, 3) + ' tấn'); out('arT', fmt(c.arT) + ' m²');
      out('pt', fmt(c.perTon, 1) + ' m²/tấn'); out('lit', fmt(c.lit, 1) + ' lít'); out('buy', fmt(c.litBuy, 1) + ' lít (hao hụt ' + fmt(st.loss, 0) + '%)');
      st.c = c;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
