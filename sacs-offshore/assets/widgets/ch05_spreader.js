/* ch05 bài 6: spreader bar chịu nén (kiểm tra như cột ống bằng O.api.uc) và chọn sling trên (MBL, hệ số an toàn 2,25 minh họa, giảm bền khi uốn qua chốt D/d)
   cùng ma ní (WLL). Mặt đứng 2D, mỗi đầu thanh nhận lực đứng thiết kế V từ sling dưới. Đơn vị: kN, m, mm. */
(function () {
  'use strict';
  GeoWidget.register('ch05_spreader', function (ui, el) {
    var O = GeoWidget.Off, L5 = GeoWidget.ch05, fmt = GeoWidget.fmt;
    var TUBES = { '323.9x12.7': [323.9, 12.7], '406.4x12.7': [406.4, 12.7], '457x12.7': [457, 12.7], '508x16': [508, 16], '610x16': [610, 16] };
    var D = { V: 1200, Ls: 12, ht: 6, tube: '406.4x12.7', gc: '1.15', MBL: 5300, Dd: 7.14, WLL: 200 };
    var st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) {
      ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } });
    }
    sl('V', 'Lực đứng thiết kế mỗi đầu thanh V (đã gồm DAF, CoG, skew)', 100, 4000, 10, 0, 'kN');
    sl('Ls', 'Chiều dài spreader bar (giữa hai điểm treo)', 4, 25, 0.1, 1, 'm');
    sl('ht', 'Chiều cao móc trên thanh', 2, 20, 0.1, 1, 'm');
    ctl.tube = ui.select({ label: 'Ống spreader bar D × t (mm), F_y = 345 MPa', value: st.tube, options: Object.keys(TUBES).map(function (k) { return [k, k.replace('x', ' × ')]; }), onChange: function (v) { st.tube = v; redraw(); } });
    ctl.gc = ui.select({ label: 'Hệ số hậu quả cho thanh (minh họa)', value: st.gc, options: [['1.00', '1,00'], ['1.15', '1,15'], ['1.30', '1,30']], onChange: function (v) { st.gc = v; redraw(); } });
    sl('MBL', 'Sling trên: MBL theo chứng chỉ', 500, 15000, 10, 0, 'kN');
    sl('Dd', 'Sling trên: tỉ số uốn D/d', 1, 20, 0.01, 2, '');
    sl('WLL', 'Ma ní: tải làm việc WLL', 10, 600, 1, 0, 't');
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 2', function () { st = Object.assign({}, D); ['V', 'Ls', 'ht', 'MBL', 'Dd', 'WLL'].forEach(function (k) { ctl[k].set(st[k]); }); ctl.tube.value = st.tube; ctl.gc.value = st.gc; redraw(); }, 'btn secondary');
    ui.button(row, 'Móc cao 8 m', function () { st.ht = 8; ctl.ht.set(8); redraw(); }, 'chip');
    var out = ui.readout([['g', 'Góc sling trên ; chiều dài sling trên'], ['T', 'Lực sling trên T = V / sin θ'], ['N', 'Nén trong thanh N = V / tan θ'], ['M', 'Mômen do trọng lượng thanh'],
      ['uc', 'UC thanh (API, K = 1, C_m = 1, × hệ số hậu quả)'], ['s', 'Sling: E_b = 1 − 0,5/√(D/d) ; MBL cần = 2,25 T / E_b'], ['su', 'UC sling = MBL cần / MBL'], ['sh', 'UC ma ní = T / (WLL·g)']]);
    var Bd = GeoWidget.board2d(ui, { bbox: [-10, 12, 10, -4], axis: false, grid: false, ratio: 0.7, maxH: 460,
      hint: 'Mặt đứng: móc · sling trên (xanh) · spreader bar (cam, chịu nén) · sling dưới thẳng đứng · module', aria: 'Spreader bar và sling' });
    var cur = null;
    function calc() {
      var tb = TUBES[st.tube], s = O.tube(tb[0], tb[1]), a = st.Ls / 2, th = Math.atan2(st.ht, a), gc = +st.gc;
      var T = st.V / Math.sin(th), N = st.V / Math.tan(th), q = s.m * O.g / 1000, M = q * st.Ls * st.Ls / 8;
      var u = O.api.uc({ D: tb[0], t: tb[1], Fy: 345, L: st.Ls, K: 1, N: N * gc, My: M * gc, Cm: 1.0 });
      var Eb = L5.bendEff(st.Dd), req = 2.25 * T / Eb;
      return { th: th * 180 / Math.PI, Lt: Math.hypot(a, st.ht), T: T, N: N, M: M, uc: u.uc, u: u, Eb: Eb, req: req, ucS: req / st.MBL, ucSh: T / (st.WLL * O.g) };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), a = st.Ls / 2, c = cur, yb = 2.5, hk = [0, yb + st.ht];
      M.poly([[-a - 0.8, 0], [a + 0.8, 0], [a + 0.8, -2], [-a - 0.8, -2]], { fill: C.bg, color: C.muted, width: 1.5 });
      M.text([0, -1], 'module', { color: C.muted, size: 13 });
      M.line([-a, 0], [-a, yb], { color: C.blue, width: 2.5 }); M.line([a, 0], [a, yb], { color: C.blue, width: 2.5 });
      M.line([-a - 0.2, yb], [a + 0.2, yb], { color: L5.ucColor(C, c.uc), width: 8 });
      M.line([-a, yb], hk, { color: C.blue, width: 3 }); M.line([a, yb], hk, { color: C.blue, width: 3 });
      M.dot(hk, { size: 6, color: C.text }); M.line(hk, [0, hk[1] + 1.2], { color: C.text, width: 2 });
      M.force([-a - 2.2, yb], [-a - 0.3, yb], '', { color: C.orange, width: 2.5 }); M.force([a + 2.2, yb], [a + 0.3, yb], '', { color: C.orange, width: 2.5 });
      M.text([0, yb - 0.7], 'nén N = ' + fmt(c.N, 0) + ' kN · UC ' + fmt(c.uc, 2), { color: L5.ucColor(C, c.uc), size: 13 });
      M.text([a / 2 + 0.6, yb + st.ht / 2 + 0.3], 'T = ' + fmt(c.T, 0) + ' kN', { color: C.blue, size: 13, ax: 'left' });
      M.text([a + 0.4, yb / 2], 'V', { color: C.blue, size: 13, ax: 'left' });
      M.text([-a / 2 - 0.4, yb + 0.9], fmt(c.th, 1) + '°', { color: C.yellow, size: 13, ax: 'right' });
    }
    function redraw() {
      cur = calc();
      var c = cur;
      out('g', fmt(c.th, 1) + '° ; ' + fmt(c.Lt, 3) + ' m');
      out('T', fmt(c.T, 1) + ' kN');
      out('N', fmt(c.N, 1) + ' kN');
      out('M', fmt(c.M, 1) + ' kN·m');
      out('uc', L5.ucText(c.uc) + ' (KL/r = ' + fmt(c.u.KLr, 1) + ', f_a = ' + fmt(c.u.fa, 1) + ', F_a = ' + fmt(c.u.Fa, 1) + ' MPa)');
      out('s', fmt(c.Eb, 3) + ' ; ' + fmt(c.req, 0) + ' kN');
      out('su', L5.ucText(c.ucS));
      out('sh', L5.ucText(c.ucSh));
      var a = st.Ls / 2;
      L5.view(ui, Bd, [-a - 3.5, 2.5 + st.ht + 2.2, a + 4, -2.6], 0.7, 460, draw);
    }
    redraw();
    el.__debug = function () { return { th: cur.th, T: cur.T, N: cur.N, M: cur.M, uc: cur.uc, Eb: cur.Eb, req: cur.req, ucS: cur.ucS, ucSh: cur.ucSh }; };
  });
})();
