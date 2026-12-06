/* ch08_in_pdf.js — Bộ bản vẽ (GA, multi-drawing, assembly, single part) và thiết lập in PDF: tỷ lệ in, khổ giấy ra, độ dày nét theo mã màu. SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c8d{padding:12px;color:var(--text);font-size:14px}.c8d svg{width:100%;height:auto;display:block;max-height:300px}.c8d .cap{font-size:12.5px;color:var(--muted);margin-top:4px}';
  function addCss() { if (document.getElementById('c8d-css')) return; var s = document.createElement('style'); s.id = 'c8d-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 1 : d)).replace('-', '−').replace('.', ','); }
  var SHEETS = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594], A0: [1189, 841] };
  GeoWidget.register('ch08_in_pdf', function (ui, el) {
    addCss();
    var st = { ga: 1, multi: 4, ass: 43, sp: 0, paper: 'A3', ps: 1, main: 3, other: 1 };
    var g = ui.group('Bộ bản vẽ của mô hình');
    [['ga', 'Bản vẽ GA tạo bằng Create drawing', 0], ['multi', 'GA tạo bằng Create multi-drawing', 0], ['ass', 'Bản vẽ assembly', 0], ['sp', 'Bản vẽ single part', 0]].forEach(function (a) {
      ui.number({ label: a[1], value: st[a[0]], min: 0, max: 500, step: 1, onChange: function (v) { st[a[0]] = Math.round(v); render(); } }, g);
    });
    var g2 = ui.group('Print drawings (@IN)');
    ui.select({ label: 'Khổ giấy của bản vẽ', value: st.paper, options: Object.keys(SHEETS).map(function (k) { return [k, k + ' — ' + SHEETS[k][0] + ' × ' + SHEETS[k][1]]; }), onChange: function (v) { st.paper = v; render(); } });
    ui.number({ label: 'Scale khi in', value: st.ps, min: 0.1, max: 2, step: 0.05, onChange: function (v) { st.ps = v; render(); } }, g2);
    ui.number({ label: 'Mã độ dày nét chính (xanh, vàng)', value: st.main, min: 1, max: 20, step: 1, onChange: function (v) { st.main = v; render(); } }, g2);
    ui.number({ label: 'Mã độ dày các màu còn lại', value: st.other, min: 1, max: 20, step: 1, onChange: function (v) { st.other = v; render(); } }, g2);
    var out = ui.readout([['tot', 'Tổng số bản vẽ'], ['ga', 'Trong đó GA'], ['out', 'Khổ giấy ra khi in'], ['near', 'Gần nhất với khổ'], ['lm', 'Nét chính / nét phụ'], ['ratio', 'Tỉ số nét chính : nét phụ']]);
    var box = document.createElement('div'); box.className = 'c8d'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var tot = st.ga + st.multi + st.ass + st.sp, S = SHEETS[st.paper], ow = S[0] * st.ps, oh = S[1] * st.ps, near = '', bd = 1e9;
      Object.keys(SHEETS).forEach(function (k) { var d = Math.abs(SHEETS[k][0] - ow) + Math.abs(SHEETS[k][1] - oh); if (d < bd) { bd = d; near = k + ' (' + SHEETS[k][0] + ' × ' + SHEETS[k][1] + ')'; } });
      var mm = st.main / 10, om = st.other / 10, px = 3.2;
      var s = '<svg viewBox="0 0 640 150" aria-hidden="true">';
      s += '<text x="10" y="22" font-size="13" fill="currentColor">Nét chính: ' + fmt(mm, 2) + ' mm</text><line x1="190" y1="18" x2="620" y2="18" stroke="#f2a900" stroke-width="' + (mm * px) + '"/>';
      s += '<text x="10" y="52" font-size="13" fill="currentColor">Nét phụ: ' + fmt(om, 2) + ' mm</text><line x1="190" y1="48" x2="620" y2="48" stroke="var(--muted)" stroke-width="' + (om * px) + '"/>';
      var parts = [['GA', st.ga + st.multi, '#1c7ed6'], ['Assembly', st.ass, '#2f9e44'], ['Single part', st.sp, '#be4bdb']], x = 10, wtot = 610;
      parts.forEach(function (p) { var w = tot ? wtot * p[1] / tot : 0; if (w > 0) { s += '<rect x="' + x + '" y="85" width="' + w + '" height="26" fill="' + p[2] + '" opacity=".75"/><text x="' + (x + 4) + '" y="102" font-size="12" fill="#fff">' + p[0] + ' ' + p[1] + '</text>'; x += w; } });
      s += '<text x="10" y="135" font-size="12" fill="currentColor">Cơ cấu bộ bản vẽ (' + tot + ' bản)</text></svg>';
      s += '<div class="cap">Mã 1 = 0,1 mm, mã 3 = 0,3 mm: nét chính đậm gấp 3 lần nét phụ.</div>';
      box.innerHTML = s;
      out('tot', tot + ' bản');
      out('ga', (st.ga + st.multi) + ' (gồm ' + st.multi + ' từ multi-drawing)');
      out('out', fmt(ow, 1) + ' × ' + fmt(oh, 1) + ' mm');
      out('near', near);
      out('lm', fmt(mm, 2) + ' mm / ' + fmt(om, 2) + ' mm');
      out('ratio', fmt(st.main / st.other, 2) + ' : 1');
      st.tot = tot;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
