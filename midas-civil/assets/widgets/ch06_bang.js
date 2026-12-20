/* ch06_bang.js — Bảng nội lực phần tử (Result Tables ▸ Beam Force) và xuất sang Excel */
(function () {
  'use strict';
  GeoWidget.register('ch06_bang', function (ui, el) {
    var fr = MK.fr, st = { g1: 1.25, g2: 1.5, q: 2, P: 5, show: 'TH', sort: 'pt' };
    var g = ui.group('Hệ số tổ hợp TH = γ1·BT + γ2·TT');
    ui.number({ label: 'γ1 (bản thân BT)', value: st.g1, min: 0, max: 3, step: 0.05, onChange: function (v) { st.g1 = v; draw(); } }, g);
    ui.number({ label: 'γ2 (tĩnh tải phủ TT)', value: st.g2, min: 0, max: 3, step: 0.05, onChange: function (v) { st.g2 = v; draw(); } }, g);
    var g2 = ui.group('Tải của TT');
    ui.number({ label: 'q trên dầm (kN/m)', value: st.q, min: 0, max: 50, step: 0.5, onChange: function (v) { st.q = v; draw(); } }, g2);
    ui.number({ label: 'P ngang tại nút 2 (kN)', value: st.P, min: -50, max: 50, step: 1, onChange: function (v) { st.P = v; draw(); } }, g2);
    ui.select({ label: 'Lọc theo tải (Load)', value: st.show, options: [['TH', 'Chỉ TH'], ['BT', 'Chỉ BT'], ['TT', 'Chỉ TT'], ['ALL', 'Tất cả']], onChange: function (v) { st.show = v; draw(); } });
    ui.select({ label: 'Sắp xếp', value: st.sort, options: [['pt', 'Theo số phần tử'], ['m', 'Theo |My| giảm dần']], onChange: function (v) { st.sort = v; draw(); } });
    var row = ui.row();
    ui.button(row, 'Sao chép vào Clipboard', function () { var t = ta.value; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t); ta.select(); }, 'btn');
    var out = ui.readout([['n', 'Số dòng'], ['mx', '|My| lớn nhất'], ['at', 'Tại'], ['sv', 'Tổng Fz hai chân (BT)'], ['chk', 'Kiểm tra TH = γ1·BT + γ2·TT']]);
    var box = document.createElement('div'); box.style.cssText = 'overflow:auto;max-height:340px;font-size:14px;padding:4px';
    ui.stage.appendChild(box); ui.stage.style.height = 'auto';
    var ta = document.createElement('textarea'); ta.readOnly = true; ta.rows = 5; ta.style.cssText = 'width:100%;box-sizing:border-box;font:12px ui-monospace,monospace;margin-top:6px;background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:6px';
    ui.stage.appendChild(ta);
    function f(x) { return (Math.round(x * 1000) / 1000).toFixed(3); }
    function draw() {
      var M = fr.kc1({ L: 4, h: 3, cb: 0.2, ch: 0.2, bb: 0.2, bh: 0.3, q: st.q, P: st.P, base: 'fix', g1: st.g1, g2: st.g2 }), rows = [];
      ['BT', 'TT', 'TH'].forEach(function (c) {
        if (st.show !== 'ALL' && st.show !== c) return;
        for (var e = 0; e < 4; e++) [0, 1].forEach(function (j) { var r = M[c].at(e, j ? M[c].L[e] : 0); rows.push({ e: e + 1, c: c, p: j ? 'J' : 'I', N: r.N, V: r.V, M: r.M }); });
      });
      if (st.sort === 'm') rows.sort(function (a, b) { return Math.abs(b.M) - Math.abs(a.M); });
      var h = '<table class="data" style="width:100%;border-collapse:collapse"><thead><tr><th>Elem</th><th>Load</th><th>Part</th><th>Axial (kN)</th><th>Shear-z (kN)</th><th>Moment-y (kN·m)</th></tr></thead><tbody>';
      var tsv = 'Elem\tLoad\tPart\tAxial\tShear-z\tMoment-y\n';
      rows.forEach(function (r) {
        h += '<tr><td>' + r.e + '</td><td>' + r.c + '</td><td>' + r.p + '</td><td style="text-align:right">' + MK.f(r.N, 3) + '</td><td style="text-align:right">' + MK.f(r.V, 3) + '</td><td style="text-align:right">' + MK.f(r.M, 3) + '</td></tr>';
        tsv += [r.e, r.c, r.p, f(r.N), f(r.V), f(r.M)].join('\t') + '\n';
      });
      box.innerHTML = h + '</tbody></table>'; ta.value = tsv;
      var mx = rows.reduce(function (a, r) { return Math.abs(r.M) > Math.abs(a.M) ? r : a; }, { M: 0 });
      var chk = 0; for (var e2 = 0; e2 < 4; e2++) chk = Math.max(chk, Math.abs(M.TH.at(e2, 0).M - st.g1 * M.BT.at(e2, 0).M - st.g2 * M.TT.at(e2, 0).M));
      out('n', String(rows.length)); out('mx', MK.f(mx.M, 3) + ' kN·m'); out('at', rows.length ? 'PT ' + mx.e + ', đầu ' + mx.p + ' (' + mx.c + ')' : '—');
      out('sv', MK.f(M.BT.R[0][1] + M.BT.R[4][1], 3) + ' kN'); out('chk', 'sai lệch ' + MK.f(chk, 6));
      st.rows = rows;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
