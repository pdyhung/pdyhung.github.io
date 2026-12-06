/* ch08_thong_ke_thep.js — Bài 2: bảng thống kê cốt thép mô phỏng Schedule (Partition, Shape, Ø, CD/CK, SL, Số CK, TD, TKL). */
(function () {
  'use strict';
  function f(x, d) { return (+x).toFixed(d).replace('.', ','); }
  function el2(tag, css, html) { var e = document.createElement(tag); if (css) e.style.cssText = css; if (html != null) e.innerHTML = html; return e; }
  var TH = 'border:1px solid var(--border);padding:3px 6px;background:var(--surface);color:var(--text);text-align:center;font-weight:600;';
  var TD = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:right;font-variant-numeric:tabular-nums;';
  var TL = 'border:1px solid var(--border);padding:3px 6px;color:var(--text);text-align:left;';

  var LIM = 11700;
  var SH = {
    straight: ['Thẳng (kiểu M_00)', '<line x1="6" y1="15" x2="74" y2="15"/><text x="40" y="9" text-anchor="middle" class="t">A</text>'],
    L: ['Uốn chữ L', '<polyline points="14,4 14,24 72,24"/><text x="8" y="16" class="t">A</text><text x="43" y="21" class="t">B</text>'],
    stirrup: ['Đai kín (móc 135°)', '<rect x="16" y="5" width="48" height="20"/><line x1="16" y1="5" x2="26" y2="15"/><text x="40" y="18" text-anchor="middle" class="t">A × B</text>']
  };
  function svg(k) { return '<svg viewBox="0 0 80 30" width="64" height="24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text);vertical-align:middle"><style>.t{font:9px sans-serif;fill:currentColor;stroke:none}</style>' + SH[k][1] + '</svg>'; }
  /* [Partition, số hiệu, shape, Ø mm, Bar Length mm, Quantity, Số CK] */
  var ROWS = [
    ['D1', 1, 'straight', 20, 12400, 2, 3], ['D1', 2, 'straight', 16, 3900, 4, 3], ['D1', 3, 'L', 12, 1850, 6, 3],
    ['D1', 4, 'stirrup', 6, 1230, 26, 3], ['D2', 5, 'straight', 25, 24000, 1, 1]
  ];
  function calc(r) {
    var d = r[3], L = r[4], k = d >= 10 ? 35 : 30, nj = L > LIM ? Math.floor(L / LIM) : 0;
    var cd = nj > 0 ? L + nj * k * d : L, td = cd * r[5] * r[6];
    return { k: k, nj: nj, cd: cd, td: td, tkl: 7850 * td / 1000 * Math.PI * Math.pow(d / 2000, 2) };
  }
  GeoWidget.register('ch08_thong_ke_thep', function (ui, el) {
    var st = { rows: ROWS.map(function (r) { return r.slice(); }), sel: +(el.getAttribute('data-sel') || 0), ex: true };
    ui.select({ label: 'Chọn thanh để sửa', value: String(st.sel), options: ROWS.map(function (r, i) { return [String(i), r[0] + ' · số hiệu ' + r[1]]; }), onChange: function (v) { st.sel = +v; load(); } });
    var g = ui.group('Thông số của thanh đang chọn');
    var sd = ui.select({ label: 'Đường kính Ø (mm)', value: '20', options: [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32].map(function (d) { return [String(d), 'Ø' + d]; }), onChange: function (v) { st.rows[st.sel][3] = +v; draw(); } });
    g.appendChild(sd.parentNode);
    var inL = ui.number({ label: 'Bar Length (mm)', value: 12400, min: 100, max: 60000, step: 10, onChange: function (v) { st.rows[st.sel][4] = v; draw(); } }, g);
    var inQ = ui.number({ label: 'Quantity (thanh/cấu kiện)', value: 2, min: 1, max: 500, step: 1, onChange: function (v) { st.rows[st.sel][5] = Math.round(v); draw(); } }, g);
    var inK = ui.number({ label: 'Số cấu kiện (So CK)', value: 3, min: 1, max: 500, step: 1, onChange: function (v) { st.rows[st.sel][6] = Math.round(v); draw(); } }, g);
    ui.checkbox('Cộng đoạn nối khi Bar Length > 11 700 mm', true, function (v) { st.ex = v; draw(); });
    var out = ui.readout([['bl', 'Bar Length (mm)'], ['nj', 'Số mối nối / thanh'], ['cd', 'CD/CK (mm)'], ['td', 'TD thanh này (m)'], ['tkl', 'TKL thanh này (kg)'], ['T', 'Tổng TD toàn bảng (m)'], ['M', 'Tổng TKL toàn bảng (kg)']]);
    var box = el2('div', 'padding:6px;overflow:auto;min-height:260px;color:var(--text);font-size:11px');
    ui.stage.appendChild(box);
    function get(r) { if (st.ex) return calc(r); var c = calc([r[0], r[1], r[2], r[3], 0, r[5], r[6]]); var td = r[4] * r[5] * r[6]; return { k: c.k, nj: 0, cd: r[4], td: td, tkl: 7850 * td / 1000 * Math.PI * Math.pow(r[3] / 2000, 2) }; }
    function load() { var r = st.rows[st.sel]; sd.value = String(r[3]); inL.value = r[4]; inQ.value = r[5]; inK.value = r[6]; draw(); }
    function draw() {
      var h = '<style>.t8 th,.t8 td{padding:2px 3px !important}</style><table class="t8" style="border-collapse:collapse;width:100%;font-size:11px"><tr>' + ['Partition', 'Số hiệu', 'Hình dạng', 'Ø', 'Bar Length', 'CD/CK', 'SL', 'Số CK', 'TD (m)', 'TKL (kg)'].map(function (t) { return '<th style="' + TH + '">' + t + '</th>'; }).join('') + '</tr>';
      var T = 0, M = 0;
      st.rows.forEach(function (r, i) {
        var c = get(r); T += c.td; M += c.tkl;
        h += '<tr' + (i === st.sel ? ' style="outline:2px solid var(--accent,#3b82f6)"' : '') + '><td style="' + TL + '">' + r[0] + '</td><td style="' + TD + '">' + r[1] + '</td><td style="' + TL + '">' + svg(r[2]) + '</td><td style="' + TD + '">' + r[3] + '</td><td style="' + TD + '">' + f(r[4], 0) + '</td><td style="' + TD + '">' + f(c.cd, 0) + '</td><td style="' + TD + '">' + r[5] + '</td><td style="' + TD + '">' + r[6] + '</td><td style="' + TD + '">' + f(c.td / 1000, 2) + '</td><td style="' + TD + '">' + f(c.tkl, 1) + '</td></tr>';
      });
      h += '<tr><td colspan="8" style="' + TL + 'font-weight:700">Tổng</td><td style="' + TD + 'font-weight:700">' + f(T / 1000, 2) + '</td><td style="' + TD + 'font-weight:700">' + f(M, 1) + '</td></tr></table>';
      var s = get(st.rows[st.sel]), r0 = st.rows[st.sel];
      h += '<p style="margin:8px 0 0;color:var(--muted)">Thanh đang chọn: ' + SH[r0[2]][0] + '; hệ số nối chồng ' + s.k + '·Ø nếu Bar Length &gt; 11 700 mm.</p>';
      box.innerHTML = h;
      out('bl', f(r0[4], 0)); out('nj', String(s.nj)); out('cd', f(s.cd, 0)); out('td', f(s.td / 1000, 2)); out('tkl', f(s.tkl, 1)); out('T', f(T / 1000, 2)); out('M', f(M, 1));
    }
    load();
    el.__debug = function () { return st; };
  });
})();
