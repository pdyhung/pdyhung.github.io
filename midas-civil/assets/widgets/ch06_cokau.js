/* ch06_cokau.js — Chẩn đoán kết cấu: bậc siêu tĩnh, cơ cấu biến hình và thông báo lỗi khi chạy phân tích */
(function () {
  'use strict';
  GeoWidget.register('ch06_cokau', function (ui, el) {
    var fr = MK.fr, st = { left: 'fix', right: 'pin', hl: false, hm: false, hr: false, P: 5, q: 2 };
    var SUP = { fix: { ux: 1, uz: 1, ry: 1 }, pin: { ux: 1, uz: 1 }, roller: { uz: 1 }, free: null }, RN = { fix: 3, pin: 2, roller: 1, free: 0 };
    var OPT = [['fix', 'Ngàm (3 liên kết)'], ['pin', 'Gối cố định (2)'], ['roller', 'Gối con lăn (1)'], ['free', 'Không có gối (0)']];
    ui.select({ label: 'Chân cột trái', value: st.left, options: OPT, onChange: function (v) { st.left = v; draw(); } });
    ui.select({ label: 'Chân cột phải', value: st.right, options: OPT, onChange: function (v) { st.right = v; draw(); } });
    var g = ui.group('Khớp trong dầm (Beam End Release)');
    ui.checkbox('Khớp tại đầu trái của dầm', st.hl, function (v) { st.hl = v; draw(); }, g);
    ui.checkbox('Khớp giữa dầm', st.hm, function (v) { st.hm = v; draw(); }, g);
    ui.checkbox('Khớp tại đầu phải của dầm', st.hr, function (v) { st.hr = v; draw(); }, g);
    var g2 = ui.group('Tải trọng');
    ui.number({ label: 'q trên dầm (kN/m)', value: st.q, min: 0, max: 50, step: 0.5, onChange: function (v) { st.q = v; draw(); } }, g2);
    ui.number({ label: 'P ngang tại nút 2 (kN)', value: st.P, min: -50, max: 50, step: 1, onChange: function (v) { st.P = v; draw(); } }, g2);
    var out = ui.readout([['r', 'Số liên kết gối r'], ['h', 'Số khớp h'], ['n', 'n = r − 3 − h'], ['kl', 'Kết luận'], ['ux', 'Chuyển vị ngang nút 2'], ['ms', 'MIDAS báo']]);
    var W = 600, H = 400, K = MK.svg(ui, W, H, draw);
    function draw() {
      var C = K.C(); K.clear();
      var F = fr.portal({ L: 6, h: 4, col: { b: 0.3, h: 0.3 }, beam: { b: 0.3, h: 0.5 }, E: 2.944e7, g: 24, base: 'fix', hinge: [st.hl, st.hm, st.hr] });
      F.sup = []; if (SUP[st.left]) F.sup.push(Object.assign({ node: 0 }, SUP[st.left])); if (SUP[st.right]) F.sup.push(Object.assign({ node: 4 }, SUP[st.right]));
      var r = RN[st.left] + RN[st.right], h = (st.hl ? 1 : 0) + (st.hm ? 1 : 0) + (st.hr ? 1 : 0), n = r - 3 - h, sol = null, maxd = 0;
      if (n >= 0) {
        try { sol = fr.solve(F, { dist: [{ el: [1, 2], w: -st.q }], nodal: [{ node: 1, Fx: st.P }] });
          sol.d.forEach(function (d) { maxd = Math.max(maxd, Math.abs(d[0]), Math.abs(d[1])); });
          if (!isFinite(maxd) || maxd > 1) sol = null; } catch (e) { sol = null; }
      }
      var ok = !!sol, V = fr.view(F, W, H, 60, 70, 40), sc = ok ? Math.min(300, 40 / (V.s * Math.max(maxd, 1e-9))) : 0;
      fr.draw(K, F, sol, { W: W, H: H, pad: 60, top: 70, bot: 40, mode: ok ? 'def' : 'none', sc: sc });
      fr.drawLoads(K, F, V, { els: [1, 2], P: st.P, node: 1 });
      var msg = ok ? (n === 0 ? 'Kết cấu tĩnh định, phân tích được' : 'Siêu tĩnh bậc ' + n + ', phân tích được') : (n < 0 ? 'Cơ cấu biến hình: thiếu liên kết' : 'Biến hình hình học: gối đặt sai');
      K.text(W / 2, 34, msg, { 'text-anchor': 'middle', 'font-size': 24, fill: ok ? C.green : C.red, 'font-weight': 700 });
      if (ok) K.text(W / 2, H - 10, 'Hình biến dạng phóng đại ×' + MK.f(sc, 0), { 'text-anchor': 'middle', 'font-size': 18, fill: C.muted });
      out('r', String(r)); out('h', String(h)); out('n', String(n));
      out('kl', ok ? (n === 0 ? 'Tĩnh định' : 'Siêu tĩnh bậc ' + n) : 'Không giải được');
      out('ux', ok ? MK.f(sol.d[1][0] * 1000, 2) + ' mm' : '—');
      out('ms', ok ? 'Phân tích thành công' : 'Singular / unstable');
      st.n = n; st.ok = ok;
    }
    draw();
    el.__debug = function () { return st; };
  });
})();
