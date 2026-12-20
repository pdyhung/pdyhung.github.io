/* ch02 bài 3: liên kết hàn đối đầu thẳng hoặc xiên của hai bản thép b × t, chịu N (và M, V với đường hàn thẳng).
   l_w = chiều dài thực − 2t khi không có bản dẫn; bằng chiều dài thực khi đưa đầu đường hàn ra bản dẫn.
   f_wt = f (kiểm tra bằng phương pháp vật lý) hoặc 0,85f; f_wc = f; f_wv = f_v. Ứng suất tương đương ≤ 1,15 f_wt. */
(function () {
  'use strict';
  GeoWidget.register('ch02_doi_dau', function (ui, el) {
    var L = GeoWidget.ch02, S = GeoWidget.Steel, fmt = GeoWidget.fmt;
    var D = { kind: 'thang', grade: 'CCT38', b: 300, t: 12, a: 63.4, N: 600, M: 0, V: 0, phys: false, tab: false };
    var st = Object.assign({}, D), ctl = {};
    var sK = ui.select({ label: 'Kiểu đường hàn', value: st.kind, options: [['thang', 'Thẳng (vuông góc với lực)'], ['xien', 'Xiên một góc α']], onChange: function (v) { st.kind = v; redraw(); } });
    var sG = ui.select({ label: 'Mác thép', value: st.grade, options: L.GRADES, onChange: function (v) { st.grade = v; redraw(); } });
    ctl.b = ui.slider({ label: 'Bề rộng bản b', min: 100, max: 600, step: 10, value: st.b, unit: 'mm', onInput: function (v) { st.b = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày bản t', min: 6, max: 30, step: 1, value: st.t, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.a = ui.slider({ label: 'Góc α giữa đường hàn và trục lực', min: 30, max: 90, step: 0.1, value: st.a, decimals: 1, unit: '°', onInput: function (v) { st.a = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực dọc N (dương: kéo)', min: -1200, max: 1200, step: 10, value: st.N, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    ctl.M = ui.slider({ label: 'Mômen M trong mặt phẳng bản', min: 0, max: 150, step: 1, value: st.M, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    ctl.V = ui.slider({ label: 'Lực cắt V dọc đường hàn', min: 0, max: 600, step: 10, value: st.V, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    var cP = ui.checkbox(' Kiểm tra chất lượng bằng phương pháp vật lý', st.phys, function (v) { st.phys = v; redraw(); });
    var cT = ui.checkbox(' Có bản dẫn (đưa đầu đường hàn ra ngoài)', st.tab, function (v) { st.tab = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); ['b', 't', 'a', 'N', 'M', 'V'].forEach(function (k) { ctl[k].set(st[k]); }); sK.value = st.kind; sG.value = st.grade; cP.checked = st.phys; cT.checked = st.tab; redraw(); }, 'btn secondary');
    var out = ui.readout([['f', 'f_wt ; f_wc ; f_wv'], ['lw', 'Chiều dài tính toán l_w'], ['s', 'Ứng suất pháp σ_w (kéo / nén lớn nhất)'], ['tau', 'Ứng suất tiếp τ_w'], ['td', 'σ_td = √(σ² + 3τ²) so với 1,15 f_wt'], ['u', 'Tỉ số sử dụng lớn nhất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-400, 260, 400, -260], axis: false, grid: false, ratio: 0.62, maxH: 430,
      hint: 'Mặt bằng hai bản nối đối đầu · cam: đường hàn · tím: biểu đồ σ dọc đường hàn (đường hàn thẳng)', aria: 'Liên kết hàn đối đầu thẳng hoặc xiên' });
    var r = {};
    function calc() {
      var g = S.grade(st.grade, st.t), xien = st.kind === 'xien', al = (xien ? st.a : 90) * Math.PI / 180;
      var fwt = st.phys ? g.f : 0.85 * g.f, fwc = g.f, fwv = g.fv;
      var lfull = st.b / Math.sin(al), lw = lfull - (st.tab ? 0 : 2 * st.t);
      var A = st.t * lw, W = st.t * lw * lw / 6, N = st.N * 1e3, M = xien ? 0 : st.M * 1e6, V = xien ? 0 : st.V * 1e3;
      var sN = N * Math.sin(al) / A, tN = Math.abs(N) * Math.cos(al) / A, sM = M / W;
      var s1 = sN + sM, s2 = sN - sM, sT = Math.max(s1, s2, 0), sC = Math.max(-s1, -s2, 0);
      var tau = tN + V / A, smax = Math.max(Math.abs(s1), Math.abs(s2)), td = Math.sqrt(smax * smax + 3 * tau * tau);
      var u = { t: sT / fwt, c: sC / fwc, v: tau / fwv, td: (xien || tau < 1e-6) ? 0 : td / (1.15 * fwt) };
      r = { g: g, fwt: fwt, fwc: fwc, fwv: fwv, lfull: lfull, lw: lw, sT: sT, sC: sC, tau: tau, td: td, u: u, umax: Math.max(u.t, u.c, u.v, u.td), s1: s1, s2: s2, al: al };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), b = st.b, hb = b / 2, Lp = 330, al = r.al, cot = Math.cos(al) / Math.sin(al);
      // đường hàn: từ (−hb·cot, −hb) tới (hb·cot, hb)  (x dọc trục lực, y ngang)
      var p1 = [-hb * cot, -hb], p2 = [hb * cot, hb];
      M.poly([[-Lp, -hb], p1, p2, [-Lp, hb]], { fill: C.bg, color: C.text });
      M.poly([p1, [Lp, -hb], [Lp, hb], p2], { fill: C.bg, color: C.text });
      if (st.tab) {
        [[p1, -1], [p2, 1]].forEach(function (q) { var p = q[0], s = q[1]; M.poly([[p[0] - 35, p[1]], [p[0] + 35, p[1]], [p[0] + 35, p[1] + s * 45], [p[0] - 35, p[1] + s * 45]], { fill: C.fillPurple, color: C.purple, width: 1 }); });
        M.text([p2[0] + 45, hb + 25], 'bản dẫn', { color: C.purple, size: 12, ax: 'left' });
      }
      M.line(p1, p2, { color: C.orange, width: 5 });
      var cut = st.tab ? 0 : 2 * st.t * Math.sin(al) / 2;   // đoạn bỏ đi ở mỗi đầu (theo phương y)
      if (!st.tab) { [[p1, 1], [p2, -1]].forEach(function (q) { var p = q[0], s = q[1]; M.line(p, [p[0] + s * cut * cot, p[1] + s * cut], { color: C.red, width: 5 }); }); }
      if (st.N !== 0) {
        var s = st.N > 0 ? 1 : -1, lab = fmt(Math.abs(st.N), 0) + ' kN';
        M.force([s > 0 ? -Lp + 5 : -Lp - 90, 0], [s > 0 ? -Lp - 90 : -Lp + 5, 0], lab, { color: C.red, labelAt: [-Lp - 50, 28] });
        M.force([s > 0 ? Lp - 5 : Lp + 90, 0], [s > 0 ? Lp + 90 : Lp - 5, 0], lab, { color: C.red, labelAt: [Lp + 50, 28] });
      }
      if (st.kind === 'thang' && (st.M > 0 || Math.abs(st.N) > 0)) {
        var k = 120 / Math.max(Math.abs(r.s1), Math.abs(r.s2), 1), x0 = 0;
        M.poly([[x0, -hb], [x0 + k * r.s2, -hb], [x0 + k * r.s1, hb], [x0, hb]], { fill: C.fillPurple, color: C.purple, width: 1.5 });
        M.text([x0 + k * r.s1 + (r.s1 >= 0 ? 8 : -8), hb - 12], fmt(r.s1, 1), { color: C.purple, size: 12, ax: r.s1 >= 0 ? 'left' : 'right' });
        M.text([x0 + k * r.s2 + (r.s2 >= 0 ? 8 : -8), -hb + 12], fmt(r.s2, 1), { color: C.purple, size: 12, ax: r.s2 >= 0 ? 'left' : 'right' });
      }
      if (st.kind === 'xien') M.text([hb * cot + 12, hb - 30], 'α = ' + fmt(st.a, 1) + '°', { color: C.orange, size: 13, ax: 'left' });
      M.dim([-Lp + 20, -hb], [-Lp + 20, hb], 'b = ' + st.b, [-40, 0], { ty: st.b * 0.3, tx: -34, size: 12 });
    }
    function redraw() {
      calc();
      L.show(ctl.a, st.kind === 'xien'); L.show(ctl.M, st.kind === 'thang'); L.show(ctl.V, st.kind === 'thang');
      out('f', fmt(r.fwt, 1) + ' ; ' + r.fwc + ' ; ' + r.fwv + ' MPa');
      out('lw', fmt(r.lw, 1) + ' mm' + (st.tab ? ' (= chiều dài thực)' : ' (= ' + fmt(r.lfull, 1) + ' − 2·' + st.t + ')'));
      out('s', fmt(r.sT, 1) + ' / ' + fmt(r.sC, 1) + ' MPa → ' + fmt(r.u.t, 2) + ' ; ' + fmt(r.u.c, 2));
      out('tau', fmt(r.tau, 1) + ' MPa → τ/f_wv = ' + fmt(r.u.v, 2));
      out('td', st.kind === 'xien' || r.tau < 1e-6 ? 'không cần (σ, τ kiểm tra riêng)' : fmt(r.td, 1) + ' / ' + fmt(1.15 * r.fwt, 1) + ' MPa → ' + fmt(r.u.td, 2));
      out('u', L.ok(r.umax));
      L.view(ui, B, [-450, st.b / 2 + 70, 450, -st.b / 2 - 40], 0.62, 430, draw);
    }
    redraw();
    el.__debug = function () { return r; };
  });
})();
