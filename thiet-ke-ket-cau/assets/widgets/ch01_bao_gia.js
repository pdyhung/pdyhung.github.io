/* ch01_bao_gia.js — Ước tính phí thiết kế kết cấu nhà phố theo diện tích sàn (đ/m²). HTML + SVG thuần. */
(function () {
  'use strict';

  var CSS = '.c1bg{padding:12px;color:var(--text);font-size:14px}.c1bg .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c1bg .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c1bg .body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:10px}@media (max-width:640px){.c1bg .body{grid-template-columns:1fr}}' +
    '.c1bg table{width:100%;border-collapse:collapse;font-size:13.5px}.c1bg td{padding:3px 6px;border-bottom:1px solid var(--border)}.c1bg td:first-child{color:var(--muted)}' +
    '.c1bg td.v{font-family:Consolas,monospace;font-weight:700;text-align:right;white-space:nowrap}.c1bg svg{width:100%;height:auto;display:block}.c1bg .cap{font-size:12.5px;color:var(--muted);margin-top:4px}' +
    '.c1bg .ok{color:var(--ok);font-weight:700}.c1bg .bad{color:var(--bad);font-weight:700}';
  function addCss() { if (document.getElementById('c1bg-css')) return; var s = document.createElement('style'); s.id = 'c1bg-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { var s = (+x).toFixed(d == null ? 2 : d); var neg = s.charAt(0) === '-'; if (neg) s = s.slice(1); var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return (neg ? '−' : '') + p.join(','); }
  function rows(r) { return '<table>' + r.map(function (x) { return '<tr><td>' + x[0] + '</td><td class="v">' + x[1] + '</td></tr>'; }).join('') + '</table>'; }
  function mount(ui) { var box = document.createElement('div'); box.className = 'c1bg'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0'; return box; }

  var NAMES = ['Tầng hầm', 'Tầng 1', 'Tầng 2', 'Tầng 3', 'Sân thượng', 'Mái'];
  var DEF = [168, 168, 168, 168, 168, 60];
  function calc(s) {
    var A = s.a.reduce(function (p, q) { return p + q; }, 0);
    var base = A * s.dg, extra = base * s.pp / 100;
    return { A: A, base: base, extra: extra, total: base + extra, t15: A * 15000, t10: A * 10000 };
  }
  window.CH01_BAO_GIA = calc;
  function svg(s) {
    var max = Math.max.apply(null, s.a.concat([1])), H = 26, W = 300, out = '<svg viewBox="0 0 320 ' + (s.a.length * H + 30) + '" aria-hidden="true">';
    for (var i = 0; i < s.a.length; i++) {
      var k = s.a.length - 1 - i, y = 8 + i * H, w = Math.max(2, s.a[k] / max * 200);
      out += '<rect x="' + (110 - w / 2 + 100) + '" y="' + y + '" width="' + w + '" height="' + (H - 4) + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>' +
        '<text x="4" y="' + (y + 15) + '" font-size="12" fill="currentColor">' + NAMES[k] + '</text>' +
        '<text x="210" y="' + (y + 15) + '" font-size="11.5" text-anchor="middle" fill="currentColor">' + fmt(s.a[k], 0) + ' m²</text>';
    }
    out += '<line x1="100" y1="' + (8 + s.a.length * H) + '" x2="' + (W + 15) + '" y2="' + (8 + s.a.length * H) + '" stroke="var(--muted)" stroke-width="2"/>';
    return out + '</svg>';
  }
  GeoWidget.register('ch01_bao_gia', function (ui, el) {
    addCss();
    var st = { a: DEF.slice(), dg: 20000, pp: 0 };
    var inA = [];
    var g1 = ui.group('Diện tích sàn từng tầng (m²)');
    NAMES.forEach(function (n, i) { inA.push(ui.number({ label: n, value: st.a[i], min: 0, max: 2000, step: 1, onChange: function (v) { st.a[i] = Math.max(0, v); render(); } }, g1)); });
    var g2 = ui.group('Đơn giá');
    var inDg = ui.number({ label: 'Đơn giá thiết kế (đ/m² sàn)', value: st.dg, min: 0, max: 200000, step: 1000, onChange: function (v) { st.dg = v; render(); } }, g2);
    var inPp = ui.number({ label: 'Phụ thêm: thuyết minh, thẩm tra, đi lại (%)', value: st.pp, min: 0, max: 200, step: 5, onChange: function (v) { st.pp = v; render(); } }, g2);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.a = DEF.slice(); st.dg = 20000; st.pp = 0; inA.forEach(function (x, i) { x.value = DEF[i]; }); inDg.value = 20000; inPp.value = 0; render(); }, 'btn secondary');
    var out = ui.readout([['A', 'Tổng diện tích sàn'], ['base', 'Phí cơ bản'], ['extra', 'Phần phụ thêm'], ['tot', 'Tổng phí thiết kế'], ['cmp', 'Nếu nhận giá 15.000 / 10.000 đ/m²']]);
    var box = mount(ui);
    function render() {
      var c = calc(st);
      box.innerHTML = '<div class="card"><div class="hd">Ước tính phí thiết kế kết cấu — ' + fmt(c.A, 0) + ' m² sàn × ' + fmt(st.dg, 0) + ' đ/m²</div><div class="body"><div>' +
        rows([['Tổng diện tích sàn ΣA', fmt(c.A, 0) + ' m²'], ['Phí cơ bản = ΣA × đơn giá', fmt(c.base, 0) + ' đ'], ['Phụ thêm ' + fmt(st.pp, 0) + '%', fmt(c.extra, 0) + ' đ'], ['Tổng', fmt(c.total, 0) + ' đ'], ['Giá 15.000 đ/m²', fmt(c.t15, 0) + ' đ'], ['Giá 10.000 đ/m²', fmt(c.t10, 0) + ' đ']]) +
        '<div class="cap">' + (st.dg < 20000 ? '<span class="bad">Đơn giá thấp hơn mức 20.000 đ/m² mà giảng viên khuyên giữ.</span>' : '<span class="ok">Đơn giá không thấp hơn 20.000 đ/m².</span>') + '</div></div><div>' + svg(st) +
        '<div class="cap">Mỗi thanh là một sàn tính phí; độ dài tỷ lệ với diện tích.</div></div></div></div>';
      out('A', fmt(c.A, 0) + ' m²'); out('base', fmt(c.base, 0) + ' đ'); out('extra', fmt(c.extra, 0) + ' đ'); out('tot', fmt(c.total, 0) + ' đ');
      out('cmp', fmt(c.t15, 0) + ' đ / ' + fmt(c.t10, 0) + ' đ');
      st.c = c;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
