/* ch01_dat_ten.js — Bộ tạo tên cấu kiện theo bảng "Đặt tên trong Tekla" của khóa: prefix part/assembly, Name, Profile, Material, Finish, Class;
   nhập kích thước tiết diện → tên profile, A, kg/m, khối lượng; nhập số bắt đầu + số mark → dãy mark. HTML/SVG thuần. */
(function () {
  'use strict';
  var CSS = '.c1d{padding:14px;color:var(--text);font-size:14px}.c1d .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c1d .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}' +
    '.c1d .body{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:10px;padding:10px}' +
    '@media (max-width:640px){.c1d .body{grid-template-columns:1fr}}' +
    '.c1d table{width:100%;border-collapse:collapse;font-size:13.5px}.c1d td{padding:3px 6px;border-bottom:1px solid var(--border)}' +
    '.c1d td:first-child{color:var(--muted);white-space:nowrap}.c1d td.v{font-family:Consolas,monospace;font-weight:700;word-break:break-all}' +
    '.c1d .sw{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--border);vertical-align:-1px;margin-right:4px}' +
    '.c1d .marks{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}.c1d .mk{font:700 12.5px Consolas,monospace;border:1px solid var(--border);border-radius:999px;padding:1px 8px;background:var(--surface-2)}' +
    '.c1d svg{width:100%;height:auto;display:block}.c1d .cap{font-size:12.5px;color:var(--muted);margin-top:4px}';
  function addCss() { if (document.getElementById('c1d-css')) return; var s = document.createElement('style'); s.id = 'c1d-css'; s.textContent = CSS; document.head.appendChild(s); }
  /* class màu mặc định thường gặp trong Tekla */
  var CLS = { 1: ['#9aa0a6', 'xám'], 2: ['#e03131', 'đỏ'], 3: ['#2f9e44', 'xanh lá'], 4: ['#1c7ed6', 'xanh dương'], 5: ['#15aabf', 'xanh ngọc'], 6: ['#f2c200', 'vàng'], 7: ['#be4bdb', 'tím (magenta)'] };
  var T = {
    c300: { t: 'Cột thép H300', dlg: 'Column properties', k: 'H', d: [300, 150, 6.5, 9], pp: 'H300-', ap: 'SC-', fin: 'H-300', cls: 2, L: 6000, file: '@H300.clm' },
    c350: { t: 'Cột thép H350', dlg: 'Column properties', k: 'H', d: [350, 175, 7, 11], pp: 'H350-', ap: 'SC-', fin: 'H-350', cls: 7, L: 6000, file: '@H350.clm' },
    d250: { t: 'Dầm thép H250', dlg: 'Beam properties', k: 'H', d: [250, 125, 6, 9], pp: 'H250-', ap: 'SB-', fin: 'H-250', cls: 3, L: 3000, file: '@H250.prt' },
    p10: { t: 'Bản mã bắt bu lông (end plate)', dlg: 'Contour plate / Beam (tấm)', k: 'PL', d: [10, 140, 260], pp: 'P10-', ap: '', fin: '', cls: 6, L: 260, file: '@P10' },
    s8: { t: 'Sườn tăng cứng (stiffener)', dlg: 'Contour plate / Beam (tấm)', k: 'PL', d: [8, 70, 232], pp: 'S8-', ap: '', fin: '', cls: 6, L: 232, file: '@S8' },
    fc: { t: 'Cột tổ hợp: cánh (FC-), bụng (WC-)', dlg: 'PEB Member (cột tổ hợp)', k: 'H', d: [250, 200, 6, 8], pp: 'FC- / WC-', ap: 'SC-', fin: '', cls: 4, L: 5300, file: '@SBC_DUNG COT' },
    rf: { t: 'Kèo tổ hợp: cánh (FB-), bụng (WB-)', dlg: 'PEB Member (kèo tổ hợp)', k: 'H', d: [400, 150, 6, 8], pp: 'FB- / WB-', ap: 'RF-', fin: '', cls: 5, L: 6000, file: '@SBC_DUNG KEO' },
    z200: { t: 'Xà gồ Z200', dlg: 'Beam properties', k: 'Z', d: [200, 2, 20, 68, 20, 62], pp: 'Z200-', ap: 'Z-', fin: '', cls: 3, L: 6000, file: '@Z200.prt' }
  };
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function area(t, d) {
    if (t.k === 'H') return 2 * d[1] * d[3] + (d[0] - 2 * d[3]) * d[2];
    if (t.k === 'PL') return d[0] * d[1];
    return d[1] * (d[0] + d[3] + d[5] + d[2] + d[4] - 4 * d[1]);
  }
  function profName(t, d) {
    if (t.k === 'H') return { short: 'H' + d.join('*'), cat: 'H-' + d.join('X') };
    if (t.k === 'PL') return { short: 'PL' + d[0] + '*' + d[1], cat: 'PL' + d[0] + '*' + d[1] };
    return { short: 'Z' + d[0] + '*' + d[3] + '*' + d[5] + '*' + d[2] + '*' + d[1], cat: 'ZZ' + d[0] + '-' + d[1] + '-' + d[2] + '-' + d[3] + '-' + d[4] + '-' + d[5] };
  }
  function secSvg(t, d) {
    var s = '<svg viewBox="0 0 220 220" aria-hidden="true">', st = 'stroke="currentColor" stroke-width="1.2"', fill = 'fill="var(--accent-soft)"';
    if (t.k === 'H') {
      var k = 150 / Math.max(d[0], d[1]), h = d[0] * k, b = d[1] * k, tw = Math.max(d[2] * k, 1.5), tf = Math.max(d[3] * k, 1.5), cx = 110, cy = 105;
      var P = [[-b / 2, -h / 2], [b / 2, -h / 2], [b / 2, -h / 2 + tf], [tw / 2, -h / 2 + tf], [tw / 2, h / 2 - tf], [b / 2, h / 2 - tf], [b / 2, h / 2], [-b / 2, h / 2], [-b / 2, h / 2 - tf], [-tw / 2, h / 2 - tf], [-tw / 2, -h / 2 + tf], [-b / 2, -h / 2 + tf]];
      s += '<polygon points="' + P.map(function (p) { return (cx + p[0]).toFixed(1) + ',' + (cy + p[1]).toFixed(1); }).join(' ') + '" ' + fill + ' ' + st + '/>';
      s += '<text x="' + (cx + b / 2 + 8) + '" y="' + cy + '" font-size="12" fill="currentColor">h=' + fmt(d[0], 1) + '</text>';
      s += '<text x="' + cx + '" y="' + (cy + h / 2 + 18) + '" font-size="12" text-anchor="middle" fill="currentColor">b=' + fmt(d[1], 1) + '</text>';
      s += '<text x="' + (cx + 6) + '" y="' + (cy + 4) + '" font-size="11" fill="currentColor">tw=' + fmt(d[2], 1) + '</text>';
      s += '<text x="' + (cx - b / 2) + '" y="' + (cy - h / 2 - 6) + '" font-size="11" fill="currentColor">tf=' + fmt(d[3], 1) + '</text>';
    } else if (t.k === 'PL') {
      var k2 = 150 / Math.max(d[1], d[2]), w = d[1] * k2, l = d[2] * k2;
      s += '<rect x="' + (110 - w / 2) + '" y="' + (105 - l / 2) + '" width="' + w + '" height="' + l + '" ' + fill + ' ' + st + '/>';
      s += '<text x="110" y="' + (105 + l / 2 + 16) + '" font-size="12" text-anchor="middle" fill="currentColor">' + fmt(d[1], 0) + ' × ' + fmt(d[2], 0) + ', dày ' + fmt(d[0], 0) + '</text>';
    } else {
      var k3 = 150 / d[0], H = d[0] * k3, b1 = d[3] * k3, b2 = d[5] * k3, c = d[2] * k3;
      s += '<polyline points="' + [[110 + b1, 30 + c], [110 + b1, 30], [110, 30], [110, 30 + H], [110 - b2, 30 + H], [110 - b2, 30 + H - c]].map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="currentColor" stroke-width="3"/>';
      s += '<text x="118" y="' + (30 + H / 2) + '" font-size="12" fill="currentColor">h=' + d[0] + ', t=' + d[1] + '</text>';
    }
    return s + '</svg>';
  }
  GeoWidget.register('ch01_dat_ten', function (ui, el) {
    addCss();
    var st = { type: el.getAttribute('data-type') || 'c300', sp: 1, sa: 1, n: 4 };
    var cur = JSON.parse(JSON.stringify(T[st.type]));
    var selBox = ui.select({ label: 'Loại cấu kiện', value: st.type, options: Object.keys(T).map(function (k) { return [k, T[k].t]; }), onChange: function (v) { st.type = v; cur = JSON.parse(JSON.stringify(T[v])); buildDims(); render(); } });
    var gNum = ui.group('Numbering series');
    ui.number({ label: 'Số bắt đầu (part)', value: 1, min: 0, max: 999, step: 1, onChange: function (v) { st.sp = Math.round(v); render(); } }, gNum);
    ui.number({ label: 'Số bắt đầu (assembly)', value: 1, min: 0, max: 999, step: 1, onChange: function (v) { st.sa = Math.round(v); render(); } }, gNum);
    ui.number({ label: 'Số mark khác nhau', value: st.n, min: 1, max: 24, step: 1, onChange: function (v) { st.n = Math.round(v); render(); } }, gNum);
    var gDim = ui.group('Tiết diện và chiều dài (mm)');
    function buildDims() {
      while (gDim.children.length > 1) gDim.removeChild(gDim.lastChild);
      var lab = cur.k === 'H' ? ['h (cao)', 'b (rộng cánh)', 'tw (dày bụng)', 'tf (dày cánh)'] : cur.k === 'PL' ? ['t (dày)', 'Rộng', 'Dài'] : ['h', 't', 'c1 (mép)', 'b1', 'c2 (mép)', 'b2'];
      cur.d.forEach(function (v, i) { ui.number({ label: lab[i], value: v, min: 0.5, max: 2000, step: 0.5, onChange: function (x) { cur.d[i] = x; if (cur.k === 'PL' && i === 2) cur.L = x; render(); } }, gDim); });
      if (cur.k !== 'PL') ui.number({ label: 'Chiều dài L', value: cur.L, min: 100, max: 30000, step: 10, onChange: function (x) { cur.L = x; render(); } }, gDim);
    }
    buildDims();
    var out = ui.readout([['prof', 'Profile (catalog)'], ['A', 'Diện tích A'], ['kgm', 'Đơn trọng'], ['kg', 'Khối lượng 1 cấu kiện'], ['pm', 'Part mark mẫu'], ['am', 'Assembly mark mẫu'], ['file', 'Lưu thuộc tính (Save as)']]);
    var box = document.createElement('div'); box.className = 'c1d'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function render() {
      var d = cur.d, pn = profName(cur, d), A = area(cur, d), kgm = A * 7850e-6, kg = cur.k === 'PL' ? d[0] * d[1] * d[2] * 7850e-9 : kgm * cur.L / 1000;
      var pre = cur.ap || cur.pp.split(' ')[0], start = cur.ap ? st.sa : st.sp, marks = [];
      for (var i = 0; i < st.n; i++) marks.push(pre + (start + i));
      var c = CLS[cur.cls] || CLS[1];
      var rows = [['Name', cur.k === 'PL' ? 'PL-' + fmt(d[0], 1) : pn.short], ['Profile', pn.cat], ['Material', 'SS400'], ['Finish', cur.fin || '(để trống)'],
        ['Class', '<span class="sw" style="background:' + c[0] + '"></span>' + cur.cls + ' — ' + c[1]],
        ['Part prefix / start', cur.pp + ' / ' + st.sp], ['Assembly prefix / start', (cur.ap || '(theo cấu kiện chính)') + (cur.ap ? ' / ' + st.sa : '')]];
      box.innerHTML = '<div class="card"><div class="hd">' + cur.dlg + ' — ' + cur.t + '</div><div class="body"><div><table>' +
        rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="v">' + r[1] + '</td></tr>'; }).join('') + '</table>' +
        '<div class="cap">Sau khi đánh số (Numbering), các ' + (cur.ap ? 'assembly' : 'part') + ' khác nhau nhận mark:</div><div class="marks">' +
        marks.map(function (m) { return '<span class="mk">' + m + '</span>'; }).join('') + '</div></div><div>' + secSvg(cur, d) + '<div class="cap">Tiết diện vẽ theo tỷ lệ</div></div></div></div>';
      out('prof', pn.cat);
      out('A', fmt(A, 1) + ' mm²');
      out('kgm', fmt(kgm, 2) + ' kg/m');
      out('kg', fmt(kg, 2) + ' kg' + (cur.k === 'PL' ? '' : ' (L = ' + fmt(cur.L, 0) + ' mm)'));
      out('pm', cur.pp.split(' / ').map(function (p) { return p + st.sp; }).join(', '));
      out('am', cur.ap ? cur.ap + st.sa : 'thuộc assembly của cấu kiện chính');
      out('file', cur.file);
      st.kgm = kgm; st.kg = kg; st.A = A;
    }
    render();
    el.__debug = function () { return { st: st, cur: cur }; };
  });
})();
