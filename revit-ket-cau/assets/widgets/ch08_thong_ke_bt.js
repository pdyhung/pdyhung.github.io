/* ch08_thong_ke_bt.js — Bài 1: bảng thống kê bê tông mô phỏng Schedule (Count, Volume, Grand totals). HTML thuần. */
(function () {
  'use strict';
  function f(x, d) { return (+x).toFixed(d).replace('.', ','); }
  function el2(tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; }
  var TH = 'border:1px solid var(--border);padding:3px 6px;background:var(--surface);color:var(--text);text-align:center;font-weight:600;';
  var TD = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:right;font-variant-numeric:tabular-nums;';
  var TL = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:left;';

  /* [tên Type, nhóm Category, b mm, h mm, L m, n] ; thể tích = b·h·L·n */
  var ROWS = [
    ['C1 220×220 (cột)', 0, 220, 220, 3.6, 8], ['C2 220×300 (cột)', 0, 220, 300, 3.6, 4],
    ['D1 220×400, nhịp 3,6', 1, 220, 400, 3.38, 6], ['D1 220×400, nhịp 4,2', 1, 220, 400, 3.98, 3],
    ['D1 220×400, nhịp 4,5', 1, 220, 400, 4.28, 4], ['D1 220×400, nhịp 3,0', 1, 220, 400, 2.78, 4],
    ['S1 sàn dày 120 (11,4 × 7,5 m)', 2, 7500, 120, 11.4, 1]
  ];
  var CAT = ['Structural Columns', 'Structural Framing', 'Floors'];
  GeoWidget.register('ch08_thong_ke_bt', function (ui, el) {
    var st = { rows: ROWS.map(function (r) { return r.slice(); }), sel: 0, mode: el.getAttribute('data-mode') || 'type', grand: true, mu: 120 };
    var sel = ui.select({ label: 'Chọn dòng (Type) để sửa', value: '0', options: ROWS.map(function (r, i) { return [String(i), r[0]]; }), onChange: function (v) { st.sel = +v; load(); } });
    var g = ui.group('Thông số của dòng đang chọn');
    var inB = ui.number({ label: 'b (mm)', value: 220, min: 50, max: 20000, step: 10, onChange: function (v) { st.rows[st.sel][2] = v; draw(); } }, g);
    var inH = ui.number({ label: 'h (mm)', value: 220, min: 50, max: 2000, step: 10, onChange: function (v) { st.rows[st.sel][3] = v; draw(); } }, g);
    var inL = ui.number({ label: 'L (m)', value: 3.6, min: 0.1, max: 30, step: 0.01, onChange: function (v) { st.rows[st.sel][4] = v; draw(); } }, g);
    var inN = ui.number({ label: 'Số lượng n', value: 8, min: 0, max: 500, step: 1, onChange: function (v) { st.rows[st.sel][5] = Math.round(v); draw(); } }, g);
    ui.select({ label: 'Sorting/Grouping', value: st.mode, options: [['type', 'Nhóm theo Type'], ['cat', 'Nhóm theo Category (có tổng phụ)']], onChange: function (v) { st.mode = v; draw(); } });
    ui.checkbox('Grand totals (hàng tổng cộng)', true, function (v) { st.grand = v; draw(); });
    var gm = ui.group('Ước tính thép');
    ui.number({ label: 'Hàm lượng thép (kg/m³)', value: st.mu, min: 0, max: 400, step: 5, onChange: function (v) { st.mu = v; draw(); } }, gm);
    var out = ui.readout([['cnt', 'Tổng số cấu kiện'], ['vc', 'Bê tông cột (m³)'], ['vb', 'Bê tông dầm (m³)'], ['vs', 'Bê tông sàn (m³)'], ['vt', 'Tổng bê tông (m³)'], ['st', 'Thép ước tính (kg)']]);
    var box = el2('div', 'padding:10px;overflow:auto;min-height:260px;color:var(--text);font-size:12.5px');
    ui.stage.appendChild(box);
    function vol(r) { return r[2] / 1000 * r[3] / 1000 * r[4] * r[5]; }
    function load() { var r = st.rows[st.sel]; inB.value = r[2]; inH.value = r[3]; inL.value = r[4]; inN.value = r[5]; draw(); }
    function draw() {
      var tot = [0, 0, 0], cnt = 0, h = '<table style="border-collapse:collapse;width:100%;min-width:300px"><tr><th style="' + TH + '">Type</th><th style="' + TH + '">Count</th><th style="' + TH + '">Volume (m³)</th></tr>';
      st.rows.forEach(function (r) { tot[r[1]] += vol(r); cnt += r[5]; });
      if (st.mode === 'type') {
        st.rows.forEach(function (r, i) { h += '<tr' + (i === st.sel ? ' style="outline:2px solid var(--accent,#3b82f6)"' : '') + '><td style="' + TL + '">' + r[0] + '</td><td style="' + TD + '">' + r[5] + '</td><td style="' + TD + '">' + f(vol(r), 2) + '</td></tr>'; });
      } else {
        for (var c = 0; c < 3; c++) {
          h += '<tr><td colspan="3" style="' + TL + 'font-weight:700;background:var(--surface)">' + CAT[c] + '</td></tr>';
          var cc = 0;
          st.rows.forEach(function (r) { if (r[1] === c) { cc += r[5]; h += '<tr><td style="' + TL + '">&nbsp;&nbsp;' + r[0] + '</td><td style="' + TD + '">' + r[5] + '</td><td style="' + TD + '">' + f(vol(r), 2) + '</td></tr>'; } });
          h += '<tr><td style="' + TL + 'font-style:italic">Tổng phụ ' + CAT[c] + '</td><td style="' + TD + '">' + cc + '</td><td style="' + TD + '">' + f(tot[c], 2) + '</td></tr>';
        }
      }
      var T = tot[0] + tot[1] + tot[2];
      if (st.grand) h += '<tr><td style="' + TL + 'font-weight:700">Grand total</td><td style="' + TD + 'font-weight:700">' + cnt + '</td><td style="' + TD + 'font-weight:700">' + f(T, 2) + '</td></tr>';
      box.innerHTML = h + '</table>';
      out('cnt', String(cnt)); out('vc', f(tot[0], 2)); out('vb', f(tot[1], 2)); out('vs', f(tot[2], 2)); out('vt', f(T, 2)); out('st', f(T * st.mu, 0));
    }
    load();
    el.__debug = function () { return st; };
  });
})();
