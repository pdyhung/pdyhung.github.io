/* ch06_nha.js — Khung phẳng nhà dân dụng (BTCT 2 tầng, 2 nhịp) và nhà công nghiệp (khung thép cột–kèo): tải từ sàn/mái, phản lực, biểu đồ */
(function () {
  'use strict';
  GeoWidget.register('ch06_nha', function (ui, el) {
    var fr = MK.fr, st = { type: 'dd', L: 4, H: 3, f: 1.5, B: 3.6, qo: 2, Hw: 0, base: 'fix', wall: true, mode: 'M', cs: 'TH' };
    ui.select({ label: 'Loại nhà', value: st.type, options: [['dd', 'Dân dụng: khung BTCT 2 tầng, 2 nhịp'], ['cn', 'Công nghiệp: khung thép cột–kèo 1 nhịp']], onChange: function (v) {
      st.type = v; if (v === 'cn') { st.L = 12; st.H = 6; st.B = 6; st.qo = 0.3; st.base = 'pin'; } else { st.L = 4; st.H = 3; st.B = 3.6; st.qo = 2; st.base = 'fix'; }
      inputs.forEach(function (p) { p[0].value = st[p[1]]; }); sb.value = st.base; draw(); } });
    var g = ui.group('Kích thước và tải'), inputs = [];
    [['L', 'Nhịp L (m)', 2, 30, 0.5], ['H', 'Cao tầng / cao cột H (m)', 2, 12, 0.5], ['f', 'Độ cao mái f (m, nhà CN)', 0.3, 5, 0.1], ['B', 'Bước khung B (m)', 1, 10, 0.1], ['qo', 'Tải sàn / hoạt tải mái (kN/m²)', 0, 20, 0.1], ['Hw', 'Lực ngang mỗi sàn / mép mái (kN)', 0, 100, 1]].forEach(function (p) {
      var inp = ui.number({ label: p[1], value: st[p[0]], min: p[2], max: p[3], step: p[4], onChange: function (v) { st[p[0]] = v; draw(); } }, g);
      inputs.push([inp, p[0]]);
    });
    var sb = ui.select({ label: 'Chân cột', value: st.base, options: [['fix', 'Ngàm'], ['pin', 'Gối cố định']], onChange: function (v) { st.base = v; draw(); } });
    ui.checkbox('Có tường gạch 20 cm trên dầm tầng 1 (nhà dân dụng)', st.wall, function (v) { st.wall = v; draw(); }, g);
    ui.select({ label: 'Hiển thị', value: st.mode, options: [['M', 'Mô men My'], ['V', 'Lực cắt Fz'], ['N', 'Lực dọc Fx'], ['def', 'Biến dạng']], onChange: function (v) { st.mode = v; draw(); } });
    ui.select({ label: 'Trường hợp / tổ hợp', value: st.cs, options: [['TH', 'TH = 1,25·BT + 1,5·(tải + ngang)'], ['BT', 'BT: bản thân (+ tường, mái)'], ['Q', 'Q: tải sàn / hoạt tải mái'], ['W', 'W: lực ngang']], onChange: function (v) { st.cs = v; draw(); } });
    var out = ui.readout([['q', 'q lên dầm / mái'], ['wz', 'Tổng tải đứng (tổ hợp)'], ['sz', 'ΣRz các chân cột'], ['sx', 'ΣRx các chân cột'], ['rx', 'Rx chân trái'], ['mc', '|M| lớn nhất ở cột'], ['mb', '|M| lớn nhất ở dầm / kèo'], ['dx', 'Chuyển vị ngang đỉnh']]);
    var W = 600, H = 460, K = MK.svg(ui, W, H, draw);
    function draw() {
      var C = K.C(); K.clear();
      var M = st.type === 'dd' ? fr.nhaDD({ L: st.L, H: st.H, B: st.B, qo: st.qo, Hw: st.Hw, wall: st.wall, base: st.base, cb: 0.3, ch: 0.3, bb: 0.2, bh: 0.4 }) : fr.nhaCN({ L: st.L, H: st.H, f: st.f, B: st.B, qo: st.qo, Hw: st.Hw, base: st.base });
      var S = fr.runNha(M), sol = S[st.cs], F = M.F, bot = 70;
      var V = fr.draw(K, F, sol, { W: W, H: H, pad: 56, top: 60, bot: bot, mode: st.mode, amp: st.type === 'dd' ? 46 : 60, sc: 150, dec: 1 });
      K.text(W / 2, 30, (st.type === 'dd' ? 'Khung 2 tầng, 2 nhịp' : 'Khung thép cột–kèo') + ' — ' + st.cs, { 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700 });
      var sz = 0, sx = 0; F.sup.forEach(function (s) { sz += sol.R[s.node][1]; sx += sol.R[s.node][0]; });
      var cm = 0, bm = 0; M.cols.forEach(function (e) { cm = Math.max(cm, Math.abs(fr.maxM(sol, e, 30).M)); }); M.beams.forEach(function (e) { bm = Math.max(bm, Math.abs(fr.maxM(sol, e, 30).M)); });
      out('q', MK.f(M.q, 2) + ' kN/m' + (st.type === 'dd' && st.wall ? ' + tường ' + MK.f(M.tw, 2) : ''));
      out('wz', MK.f(-sol.Wz, 2) + ' kN'); out('sz', MK.f(sz, 2) + ' kN'); out('sx', MK.f(sx, 2) + ' (tải ' + MK.f(-sol.Wx, 2) + ')');
      out('rx', MK.f(sol.R[0][0], 2) + ' kN'); out('mc', MK.f(cm, 2) + ' kN·m'); out('mb', MK.f(bm, 2) + ' kN·m'); out('dx', MK.f(sol.d[M.top][0] * 1000, 2) + ' mm');
      st.res = { sz: sz, wz: -sol.Wz, sx: sx, rx: sol.R[0][0], cm: cm, bm: bm };
      K.text(W / 2, H - 12, 'm: ' + (st.mode === 'def' ? 'biến dạng phóng đại ×150' : 'biểu đồ vẽ về phía thớ căng (M); kN, kN·m'), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
