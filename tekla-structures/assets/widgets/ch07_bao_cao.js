/* ch07_bao_cao.js — Bảng báo cáo (Report) cho mô hình BT-01 rút gọn: Assembly list, Part list, Material list, Pack list.
   Nhập số lượng từng assembly và chiều dài dầm SB-1 → bảng, tổng khối lượng, tổng diện tích sơn, kiểm chéo giữa các bảng. HTML thuần. */
(function () {
  'use strict';
  var CSS = '.c7b{padding:12px;color:var(--text);font-size:14px}.c7b .card{border:1px solid var(--border);border-radius:10px;background:var(--surface);overflow:hidden}' +
    '.c7b .hd{padding:6px 10px;background:var(--surface-2);border-bottom:1px solid var(--border);font-weight:700}.c7b .sc{overflow-x:auto}' +
    '.c7b table{width:100%;border-collapse:collapse;font-size:13px}.c7b th,.c7b td{padding:3px 7px;border-bottom:1px solid var(--border);text-align:right;white-space:nowrap}' +
    '.c7b th{color:var(--muted);font-weight:600;background:var(--surface-2)}.c7b td:first-child,.c7b th:first-child,.c7b td.t,.c7b th.t{text-align:left}' +
    '.c7b tr.tot td{font-weight:700;background:var(--accent-soft)}.c7b .cap{padding:6px 10px;font-size:12.5px;color:var(--muted)}';
  function addCss() { if (document.getElementById('c7b-css')) return; var s = document.createElement('style'); s.id = 'c7b-css'; s.textContent = CSS; document.head.appendChild(s); }
  function fmt(x, d) { return String(+(+x).toFixed(d == null ? 2 : d)).replace('-', '−').replace('.', ','); }
  function H(h, b, tw, tf) { var A = 2 * b * tf + (h - 2 * tf) * tw; return { A: A, kgm: A * 7850e-6, per: (4 * b + 2 * h - 2 * tw) / 1000, name: 'H-' + h + 'X' + b + 'X' + tw + 'X' + tf }; }
  var P = { h300: H(300, 150, 6.5, 9), h350: H(350, 175, 7, 11), h250: H(250, 125, 6, 9) };
  /* tấm: t, rộng, dài (mm) */
  var PL = { bp1: { t: 16, w: 180, l: 360, pm: 'P16-1' }, bp2: { t: 16, w: 255, l: 410, pm: 'P16-2' }, ep: { t: 10, w: 140, l: 260, pm: 'P10-1' } };
  function plKg(p) { return p.t * p.w * p.l * 7850e-9; }
  function plArea(p) { return (2 * p.w * p.l + 2 * (p.w + p.l) * p.t) / 1e6; }
  /* định nghĩa assembly: mark, hình, chiều dài, số lượng mặc định, part mark thân, các tấm đi kèm */
  var DEF = [
    { key: 'c1', mark: 'SC-1', prof: P.h300, L: 6000, q: 4, body: 'H300-1', pl: [['bp1', 1]] },
    { key: 'c2', mark: 'SC-2', prof: P.h350, L: 6000, q: 2, body: 'H350-1', pl: [['bp2', 1]] },
    { key: 'c3', mark: 'SC-3', prof: P.h300, L: 3000, q: 2, body: 'H300-2', pl: [['bp1', 1]] },
    { key: 'c4', mark: 'SC-4', prof: P.h350, L: 3000, q: 1, body: 'H350-2', pl: [['bp2', 1]] },
    { key: 'b1', mark: 'SB-1', prof: P.h250, L: 2800, q: 12, body: 'H250-1', pl: [['ep', 2]] },
    { key: 'b2', mark: 'SB-2', prof: P.h250, L: 1300, q: 6, body: 'H250-2', pl: [['ep', 2]] }
  ];
  function build(qs, Lb) {
    var asm = DEF.map(function (d, i) {
      var L = d.key === 'b1' ? Lb : d.L, q = qs[i];
      var kBody = d.prof.kgm * L / 1000, aBody = d.prof.per * L / 1000;
      var parts = [{ pm: d.body, name: d.prof.name, L: L, n: 1, kg: kBody, ar: aBody }];
      d.pl.forEach(function (x) { var p = PL[x[0]]; parts.push({ pm: p.pm, name: 'PL' + p.t + '*' + p.w + '*' + p.l, L: p.l, n: x[1], kg: plKg(p), ar: plArea(p) }); });
      var kg = 0, ar = 0, np = 0; parts.forEach(function (p) { kg += p.kg * p.n; ar += p.ar * p.n; np += p.n; });
      return { mark: d.mark, prof: d.prof, L: L, q: q, parts: parts, kg: kg, ar: ar, np: np, body: d.body };
    });
    var pm = {}, mat = {};
    asm.forEach(function (a) {
      a.parts.forEach(function (p) {
        var r = pm[p.pm] || (pm[p.pm] = { pm: p.pm, name: p.name, L: p.L, n: 0, kg: p.kg, ar: p.ar, asm: {} });
        r.n += p.n * a.q; r.asm[a.mark] = 1;
        var m = mat[p.name] || (mat[p.name] = { name: p.name, n: 0, len: 0, kg: 0 });
        m.n += p.n * a.q; m.len += p.L * p.n * a.q / 1000; m.kg += p.kg * p.n * a.q;
      });
    });
    var parts = Object.keys(pm).map(function (k) { return pm[k]; }), mats = Object.keys(mat).map(function (k) { return mat[k]; });
    var T = { asmN: 0, partN: 0, kgAsm: 0, kgPart: 0, kgMat: 0, ar: 0 };
    asm.forEach(function (a) { T.asmN += a.q; T.partN += a.q * a.np; T.kgAsm += a.q * a.kg; T.ar += a.q * a.ar; });
    parts.forEach(function (p) { T.kgPart += p.n * p.kg; });
    mats.forEach(function (m) { T.kgMat += m.kg; });
    return { asm: asm, parts: parts, mats: mats, T: T };
  }
  window.CH07_REPORT = build;
  GeoWidget.register('ch07_bao_cao', function (ui, el) {
    addCss();
    var st = { type: 'asm', q: DEF.map(function (d) { return d.q; }), Lb: 2800 };
    ui.select({ label: 'Mẫu báo cáo (Template)', value: st.type, options: [['asm', 'Assembly list'], ['part', 'Part list'], ['mat', 'Material list'], ['pack', 'Pack list']], onChange: function (v) { st.type = v; render(); } });
    var g1 = ui.group('Số lượng assembly');
    DEF.forEach(function (d, i) { ui.number({ label: d.mark + ' (' + d.prof.name + ', L ' + (d.key === 'b1' ? 'nhập bên dưới' : d.L) + ')', value: st.q[i], min: 0, max: 60, step: 1, onChange: function (v) { st.q[i] = Math.max(0, Math.round(v)); render(); } }, g1); });
    ui.number({ label: 'Chiều dài SB-1 (mm)', value: st.Lb, min: 500, max: 6000, step: 50, onChange: function (v) { st.Lb = v; render(); } }, g1);
    var out = ui.readout([['asm', 'Tổng số assembly'], ['part', 'Tổng số part'], ['kg', 'Tổng khối lượng'], ['ar', 'Tổng diện tích sơn'], ['chk', 'Kiểm chéo 3 bảng'], ['cur', 'Bảng đang xem']]);
    var box = document.createElement('div'); box.className = 'c7b'; ui.stage.appendChild(box); ui.stage.style.minHeight = '0'; ui.stage.style.minWidth = '0';
    function table(head, rows, tot, tcols) {
      return '<div class="sc"><table><tr>' + head.map(function (h, i) { return '<th' + (tcols && tcols.indexOf(i) >= 0 ? ' class="t"' : '') + '>' + h + '</th>'; }).join('') + '</tr>' +
        rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (tcols && tcols.indexOf(i) >= 0 ? ' class="t"' : '') + '>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
        '<tr class="tot">' + tot.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr></table></div>';
    }
    function render() {
      var R = build(st.q, st.Lb), T = R.T, title, html;
      if (st.type === 'asm') {
        title = 'Assembly list';
        html = table(['Mark', 'Profile', 'L (mm)', 'SL', 'Part/cấu kiện', 'KL 1 cái (kg)', 'Diện tích 1 cái (m²)', 'Tổng KL (kg)'],
          R.asm.map(function (a) { return [a.mark, a.prof.name, fmt(a.L, 0), a.q, a.np, fmt(a.kg), fmt(a.ar, 3), fmt(a.q * a.kg)]; }),
          ['Cộng', '', '', T.asmN, '', '', fmt(T.ar, 2) + ' m²', fmt(T.kgAsm)], [1]);
      } else if (st.type === 'part') {
        title = 'Part list';
        html = table(['Part mark', 'Tên / profile', 'L (mm)', 'SL', 'KL 1 cái (kg)', 'Tổng KL (kg)', 'Thuộc assembly'],
          R.parts.map(function (p) { return [p.pm, p.name, fmt(p.L, 0), p.n, fmt(p.kg), fmt(p.n * p.kg), Object.keys(p.asm).join(', ')]; }),
          ['Cộng', '', '', T.partN, '', fmt(T.kgPart), ''], [1, 6]);
      } else if (st.type === 'mat') {
        title = 'Material list';
        html = table(['Profile / tấm', 'Vật liệu', 'Số part', 'Tổng chiều dài (m)', 'Khối lượng (kg)'],
          R.mats.map(function (m) { return [m.name, 'SS400', m.n, fmt(m.len), fmt(m.kg)]; }),
          ['Cộng', '', T.partN, '', fmt(T.kgMat)], [1]);
      } else {
        title = 'Pack list (từng part rời)';
        var rows = [];
        R.asm.forEach(function (a) { a.parts.forEach(function (p) { rows.push([p.pm, a.mark, p.name, fmt(p.L, 0), p.n * a.q, fmt(p.ar, 3), fmt(p.kg), fmt(p.n * a.q * p.kg)]); }); });
        html = table(['Part mark', 'Trong assembly', 'Tên', 'L (mm)', 'SL', 'Diện tích 1 cái (m²)', 'KL 1 cái (kg)', 'Tổng KL (kg)'], rows,
          ['Cộng', '', '', '', T.partN, '', '', fmt(T.kgAsm)], [1, 2]);
      }
      box.innerHTML = '<div class="card"><div class="hd">' + title + ' — BT-01 rút gọn (SS400)</div>' + html +
        '<div class="cap">Diện tích = bề mặt các part, chưa trừ mặt tiếp xúc hàn. Part list gom các part giống nhau (cùng part mark) thành một dòng.</div></div>';
      var d1 = Math.abs(T.kgAsm - T.kgPart), d2 = Math.abs(T.kgAsm - T.kgMat);
      out('asm', T.asmN + ' assembly (' + R.asm.length + ' mark)');
      out('part', T.partN + ' part (' + R.parts.length + ' part mark)');
      out('kg', fmt(T.kgAsm) + ' kg ≈ ' + fmt(T.kgAsm / 1000, 3) + ' tấn');
      out('ar', fmt(T.ar, 2) + ' m²');
      out('chk', (d1 < 0.01 && d2 < 0.01) ? 'khớp: ' + fmt(T.kgAsm) + ' kg ở cả Assembly, Part, Material list' : 'LỆCH ' + fmt(Math.max(d1, d2)) + ' kg');
      out('cur', title);
      st.T = T; st.R = R;
    }
    render();
    el.__debug = function () { return st; };
  });
})();
