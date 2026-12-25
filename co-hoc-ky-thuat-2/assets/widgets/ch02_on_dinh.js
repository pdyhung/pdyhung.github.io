/* ch02_on_dinh.js — Lắp/tháo thanh, đổi gối: đếm m, r, j và xét ổn định. */
(function () {
  'use strict';
  var XY = { A: [0, 0], B: [3, 0], C: [6, 0], D: [0, 2], E: [3, 2], F: [6, 2] };
  var TAT = ['AB', 'BC', 'DE', 'EF', 'AD', 'BE', 'CF', 'AE', 'BD', 'BF', 'EC'];
  var GOI = { pr: { A: ['x', 'y'], C: ['y'] }, pp: { A: ['x', 'y'], C: ['x', 'y'] }, rr: { A: ['y'], C: ['y'] }, px: { A: ['x', 'y'], C: ['x'] } };
  GeoWidget.register('ch02_on_dinh', function (ui, el) {
    var dau = ['AB', 'BC', 'DE', 'EF', 'AD', 'BE', 'CF', 'AE', 'EC'];
    var st = { co: dau.slice(), goi: 'pr', Q: 6, P: 0 }, B, P, chip = {};
    var row = ui.row('Bật / tắt thanh');
    function bam(m) { var i = st.co.indexOf(m); if (i < 0) st.co.push(m); else st.co.splice(i, 1); ve(); }
    TAT.forEach(function (m) { chip[m] = ui.button(row, m, function () { bam(m); }, 'chip'); });
    ui.select({ label: 'Gối', value: st.goi, options: [['pr', 'A cố định, C di động'], ['pp', 'A và C đều cố định'], ['rr', 'A và C đều di động đứng'], ['px', 'A cố định, C chỉ cản ngang']], onChange: function (v) { st.goi = v; ve(); } });
    ui.slider({ label: 'Lực ngang tại D', min: 0, max: 20, step: 1, value: st.Q, decimals: 0, unit: 'kN', onInput: function (v) { st.Q = v; ve(); } });
    ui.slider({ label: 'Lực đứng tại E', min: 0, max: 20, step: 1, value: st.P, decimals: 0, unit: 'kN', onInput: function (v) { st.P = v; ve(); } });
    var row2 = ui.row();
    ui.button(row2, 'Thử bẫy “đủ số mà đổ”', function () { st.co = ['AB', 'BC', 'DE', 'EF', 'AD', 'BE', 'CF', 'AE', 'BD']; st.goi = 'pr'; ui.side.querySelector('select').value = 'pr'; ve(); }, 'btn secondary');
    ui.button(row2, '↺ Đặt lại', function () { st.co = dau.slice(); st.goi = 'pr'; ui.side.querySelector('select').value = 'pr'; ve(); }, 'btn secondary');
    var out = ui.readout([['m', 'm, r, j'], ['s', 'm + r so với 2j'], ['k', 'Kết luận'], ['N', 'Lực dọc (kN)']]);
    B = CH02.board(ui, { bbox: [-2.4, 3.9, 8.4, -1.8], aria: 'Khung giàn hai khoang, bấm chip để thêm bớt thanh' }); P = CO.panel(ui);
    function T() { var L = {}; L.D = [st.Q, 0]; L.E = [0, -st.P]; return { nodes: XY, members: TAT.filter(function (m) { return st.co.indexOf(m) >= 0; }), supports: GOI[st.goi], loads: L }; }
    function xet() { var t = T(), p = CH02.phanLoai(t, KC), r = p.trang === 'tinhdinh' ? KC.truss(t) : null; return { T: t, p: p, N: r && r.ok ? r.N : null }; }
    function ve() {
      TAT.forEach(function (m) { var on = st.co.indexOf(m) >= 0; if (chip[m]) { chip[m].setAttribute('aria-pressed', on); chip[m].style.background = on ? '#3b82f6' : ''; chip[m].style.color = on ? '#fff' : ''; } });
      var x = xet(), p = x.p;
      out('m', 'm = ' + p.m + ', r = ' + p.r + ', j = ' + p.j);
      out('s', (p.m + p.r) + (p.m + p.r > 2 * p.j ? ' > ' : p.m + p.r < 2 * p.j ? ' < ' : ' = ') + 2 * p.j);
      var kl = { thieu: 'Biến hình: thiếu liên kết', bienhinh: 'Biến hình: xếp thanh hoặc gối chưa đúng', sieutinh: 'Siêu tĩnh bậc ' + (p.m + p.r - 2 * p.j), tinhdinh: 'Tĩnh định và ổn định' }[p.trang];
      out('k', kl);
      out('N', x.N ? Object.keys(x.N).filter(function (k) { return Math.abs(x.N[k]) > 1e-6; }).map(function (k) { return k + ' ' + CO.s(x.N[k], 1); }).join('; ') || 'tất cả bằng 0' : 'chỉ tính khi tĩnh định');
      P('$$m + r = ' + p.m + ' + ' + p.r + ' = ' + (p.m + p.r) + ',\\quad 2j = ' + (2 * p.j) + '$$');
      B && B.board.update();
    }
    function draw(board, C) {
      CH02.ve(board, C, function () { var x = xet(); return { T: x.T, N: x.N, an: [] }; }, { goi: 0, nhanThanh: false });
      ['A', 'C'].forEach(function (k) {
        CO.draw(board, function () { var u = GOI[st.goi][k]; return CO.shape[u.length > 1 ? 'pin' : 'roller'](XY[k], 0.55, u.length === 1 && u[0] === 'x' ? (k === 'C' ? 90 : -90) : 0); }, { color: C.muted, width: 1.5 });
      });
      CO.force(board, XY.D, function () { return [Math.min(st.Q, 12), 0]; }, C.blue, { scale: 0.14, into: true });
      CO.text(board, [-1.2, 2.45], function () { return st.Q ? st.Q + ' kN' : ''; }, C.blue);
      CO.force(board, XY.E, function () { return [0, -Math.min(st.P, 12)]; }, C.blue, { scale: 0.11, into: true });
      CO.text(board, [3.9, 2.8], function () { return st.P ? st.P + ' kN' : ''; }, C.blue);
      CO.text(board, [3, 3.6], function () { var t = xet().p.trang; return t === 'tinhdinh' ? 'ĐỨNG VỮNG (tĩnh định)' : t === 'sieutinh' ? 'ĐỨNG VỮNG (siêu tĩnh)' : 'BIẾN HÌNH'; }, C.text, { fontSize: 15, cssStyle: 'font-weight:700' });
    }
    B.build(draw); ve();
    el.__debug = function () { return st; };
  });
})();
