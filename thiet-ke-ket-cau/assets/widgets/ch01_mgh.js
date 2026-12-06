/* ch01_mgh.js — Khả năng chịu uốn M_gh của tiết diện chữ nhật cốt đơn (dải sàn 1 m hoặc dầm), như bảng trong thuyết minh. */
(function () {
  'use strict';

  var CSS = '.c1mg{padding:12px;color:var(--text);font-size:14px}.c1mg .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c1mg .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c1mg .body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:10px}@media (max-width:640px){.c1mg .body{grid-template-columns:1fr}}' +
    '.c1mg table{width:100%;border-collapse:collapse;font-size:13.5px}.c1mg td{padding:3px 6px;border-bottom:1px solid var(--border)}.c1mg td:first-child{color:var(--muted)}' +
    '.c1mg td.v{font-family:Consolas,monospace;font-weight:700;text-align:right;white-space:nowrap}.c1mg svg{width:100%;height:auto;display:block}.c1mg .cap{font-size:12.5px;color:var(--muted);margin-top:4px}' +
    '.c1mg .ok{color:var(--ok);font-weight:700}.c1mg .bad{color:var(--bad);font-weight:700}';
  function addCss() { if (document.getElementById('c1mg-css')) return; var s = document.createElement('style'); s.id = 'c1mg-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { var s = (+x).toFixed(d == null ? 2 : d); var neg = s.charAt(0) === '-'; if (neg) s = s.slice(1); var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return (neg ? '−' : '') + p.join(','); }
  function rows(r) { return '<table>' + r.map(function (x) { return '<tr><td>' + x[0] + '</td><td class="v">' + x[1] + '</td></tr>'; }).join('') + '</table>'; }
  function mount(ui) { var box = document.createElement('div'); box.className = 'c1mg'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0'; return box; }

  function calc(s) {
    var a1 = Math.PI * s.d * s.d / 4, As = s.mode === 'san' ? a1 * 1000 / s.s : a1 * s.nb, b = s.mode === 'san' ? 1000 : s.b;
    var h0 = s.h - s.a, xi = s.Rs * As / (s.Rb * b * h0), g = 1 - 0.5 * xi, M = s.Rs * As * g * h0 / 1e6;
    return { As: As, b: b, h0: h0, xi: xi, g: g, M: M, mu: As / (b * h0) * 100, k: s.Mu / M };
  }
  window.CH01_MGH = calc;
  function svg(s, c) {
    var scx = 220 / Math.max(c.b, s.h), sc = Math.min(160 / s.h, scx * 3), W = c.b * scx, H = s.h * sc, x0 = 130 - W / 2, y0 = 15, xz = Math.min(c.xi * c.h0, s.h) * sc;
    var o = '<svg viewBox="0 0 260 ' + (H + 45) + '" aria-hidden="true"><rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + H + '" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + W + '" height="' + xz + '" fill="var(--accent-soft)" stroke="var(--accent)"/>';
    var nb = s.mode === 'san' ? Math.max(1, Math.round(1000 / s.s)) : s.nb, yb = y0 + (s.h - s.a) * sc, r = Math.max(2.5, s.d * scx / 2);
    for (var i = 0; i < nb; i++) { var xb = nb === 1 ? 130 : x0 + 6 + r + i * (W - 12 - 2 * r) / (nb - 1); o += '<circle cx="' + xb.toFixed(1) + '" cy="' + yb.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="var(--bad)"/>'; }
    o += '<text x="' + (x0 + 4) + '" y="' + (y0 + xz + 12) + '" font-size="11" fill="var(--accent)">x = ξh₀ = ' + fmt(c.xi * c.h0, 1) + ' mm</text>' +
      '<text x="130" y="' + (y0 + H + 16) + '" font-size="11.5" text-anchor="middle" fill="currentColor">b = ' + fmt(c.b, 0) + ' mm; h = ' + fmt(s.h, 0) + ' mm; h₀ = ' + fmt(c.h0, 0) + ' mm</text>';
    return o + '</svg>';
  }
  GeoWidget.register('ch01_mgh', function (ui, el) {
    addCss();
    var st = { mode: 'san', h: 120, a: 25, d: 8, s: 150, b: 200, nb: 2, Rs: 225, Rb: 11.5, Mu: 6 };
    var ins = {};
    ui.select({ label: 'Cấu kiện', value: 'san', options: [['san', 'Dải sàn rộng 1 m (Ø a s)'], ['dam', 'Dầm (n thanh Ø)']], onChange: function (v) {
      st.mode = v;
      if (v === 'san') { st.h = 120; st.a = 25; st.d = 8; st.Rs = 225; st.Mu = 6; } else { st.h = 400; st.a = 38; st.d = 16; st.b = 200; st.nb = 2; st.Rs = 290; st.Mu = 35; }
      Object.keys(ins).forEach(function (k) { ins[k].value = st[k]; }); render(); } });
    var g1 = ui.group('Tiết diện (mm)');
    ins.h = ui.number({ label: 'Chiều cao h', value: st.h, min: 60, max: 1500, step: 10, onChange: function (v) { st.h = v; render(); } }, g1);
    ins.a = ui.number({ label: 'a: mép kéo → tâm thép', value: st.a, min: 10, max: 100, step: 1, onChange: function (v) { st.a = v; render(); } }, g1);
    ins.b = ui.number({ label: 'Bề rộng dầm b', value: st.b, min: 100, max: 1000, step: 10, onChange: function (v) { st.b = v; render(); } }, g1);
    var g2 = ui.group('Cốt thép chịu kéo');
    ins.d = ui.number({ label: 'Đường kính Ø (mm)', value: st.d, min: 6, max: 32, step: 1, onChange: function (v) { st.d = v; render(); } }, g2);
    ins.s = ui.number({ label: 'Bước a (sàn, mm)', value: st.s, min: 50, max: 400, step: 10, onChange: function (v) { st.s = v; render(); } }, g2);
    ins.nb = ui.number({ label: 'Số thanh n (dầm)', value: st.nb, min: 1, max: 12, step: 1, onChange: function (v) { st.nb = Math.max(1, Math.round(v)); render(); } }, g2);
    var g3 = ui.group('Vật liệu (MPa) và nội lực');
    ins.Rs = ui.number({ label: 'Rs thép', value: st.Rs, min: 100, max: 600, step: 5, onChange: function (v) { st.Rs = v; render(); } }, g3);
    ins.Rb = ui.number({ label: 'Rb bê tông', value: st.Rb, min: 5, max: 30, step: 0.5, onChange: function (v) { st.Rb = v; render(); } }, g3);
    ins.Mu = ui.number({ label: 'M từ ETABS (kN·m)', value: st.Mu, min: 0, max: 2000, step: 0.5, onChange: function (v) { st.Mu = v; render(); } }, g3);
    var out = ui.readout([['As', 'Diện tích thép As'], ['h0', 'h₀ = h − a'], ['xi', 'ξ = RsAs/(Rb b h₀)'], ['M', 'M_gh = RsAs(1 − 0,5ξ)h₀'], ['mu', 'Hàm lượng μ'], ['k', 'M / M_gh']]);
    var box = mount(ui);
    function render() {
      var c = calc(st);
      box.innerHTML = '<div class="card"><div class="hd">' + (st.mode === 'san' ? 'Dải sàn 1 m, Ø' + fmt(st.d, 0) + ' a' + fmt(st.s, 0) : 'Dầm ' + fmt(st.b, 0) + '×' + fmt(st.h, 0) + ', ' + st.nb + 'Ø' + fmt(st.d, 0)) + '</div><div class="body"><div>' +
        rows([['As', fmt(c.As, 1) + ' mm²'], ['h₀', fmt(c.h0, 0) + ' mm'], ['ξ', fmt(c.xi, 3)], ['γ = 1 − 0,5ξ', fmt(c.g, 3)], ['M_gh', fmt(c.M, 2) + ' kN·m'], ['μ', fmt(c.mu, 2) + ' %'], ['M / M_gh', fmt(c.k, 2)]]) +
        '<div class="cap">' + (c.k <= 1 ? '<span class="ok">M ≤ M_gh: tiết diện đủ khả năng chịu uốn.</span>' : '<span class="bad">M > M_gh: tăng thép hoặc tiết diện.</span>') + '</div></div><div>' + svg(st, c) +
        '<div class="cap">Vùng tô màu: vùng bê tông chịu nén cao x = ξh₀ (dải sàn: phương đứng phóng to để dễ nhìn).</div></div></div></div>';
      out('As', fmt(c.As, 1) + ' mm²'); out('h0', fmt(c.h0, 0) + ' mm'); out('xi', fmt(c.xi, 4)); out('M', fmt(c.M, 2) + ' kN·m'); out('mu', fmt(c.mu, 3) + ' %'); out('k', fmt(c.k, 2) + (c.k <= 1 ? ' ✔' : ' ✘'));
      st.c = c;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
