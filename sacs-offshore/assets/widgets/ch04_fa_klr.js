/* ch04 bài 2: ứng suất nén cho phép Fa theo KL/r (công thức cột dùng trong API RP 2A-WSD), Cc, mất ổn định cục bộ khi D/t > 60,
   và điểm làm việc (KL/r, fa) của một ống chịu nén. Đồ thị: trục ngang KL/r (0–200), trục đứng ứng suất (MPa). */
(function () {
  'use strict';
  GeoWidget.register('ch04_fa_klr', function (ui, el) {
    var O = GeoWidget.Off, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D0 = { D: 610, t: 19, L: 12, K: 0.8, N: 1800, Fy: 345 };
    var st = Object.assign({}, D0), ctl = {};
    ctl.D = ui.slider({ label: 'Đường kính D', min: 200, max: 2500, step: 1, value: st.D, decimals: 0, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày t', min: 6, max: 80, step: 0.1, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Chiều dài không giằng L', min: 2, max: 40, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    var sK = ui.select({ label: 'Hệ số K điển hình (giá trị minh họa)', value: '0.8', options: [['1.0', 'K = 1,0 · chân jacket, chân deck có giằng'], ['0.8', 'K = 0,8 · giằng chéo chính'], ['0.9', 'K = 0,9 · nhánh dài giằng chữ X'], ['0.7', 'K = 0,7 · giằng ngang phụ'], ['custom', 'Tự nhập bằng thanh trượt']],
      onChange: function (v) { if (v !== 'custom') { st.K = +v; ctl.K.set(st.K); } redraw(); } });
    ctl.K = ui.slider({ label: 'Hệ số chiều dài hiệu dụng K', min: 0.5, max: 2.5, step: 0.05, value: st.K, decimals: 2, unit: '', onInput: function (v) { st.K = v; sK.value = 'custom'; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực nén N', min: 0, max: 30000, step: 10, value: st.N, decimals: 0, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    var sFy = ui.select({ label: 'Thép', value: '345', options: [['345', 'Fy = 345 MPa'], ['265', 'Fy = 265 MPa']], onChange: function (v) { st.Fy = +v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Giằng 610×19 (Ví dụ 1)', function () { st = Object.assign({}, D0); ['D', 't', 'L', 'K', 'N'].forEach(function (k) { ctl[k].set(st[k]); }); sK.value = '0.8'; sFy.value = '345'; redraw(); }, 'btn secondary');
    var out = ui.readout([['r', 'r ; D/t'], ['klr', 'KL/r ; Cc'], ['loc', 'Cục bộ: Fxe ; Fxc → Fy dùng tính'], ['fa', 'Fa (FS)'], ['fN', 'fa = N/A ; N cho phép = Fa·A'], ['uc', 'UC = fa/Fa']]);
    var B = GeoWidget.board2d(ui, { bbox: [-28, 260, 215, -40], axis: false, grid: false, keepAspect: false, ratio: 0.66, maxH: 440,
      hint: 'Đường xanh: Fa theo KL/r với Fy. Đường cam đứt: với Fy giảm do mất ổn định cục bộ (D/t > 60). Chấm đỏ: điểm làm việc (KL/r, fa).', aria: 'Đường cong ứng suất nén cho phép' });
    var cur;
    function calc() {
      var t = Math.min(st.t, st.D / 2 - 1), s = O.tube(st.D, t), loc = O.api.local(st.D, t, st.Fy);
      var KLr = st.K * st.L * 1000 / s.r, a = O.api.Fa(KLr, loc.Fyeff), a0 = O.api.Fa(KLr, st.Fy);
      var fa = st.N * 1e3 / s.A;
      return { s: s, t: t, loc: loc, KLr: KLr, Fa: a.Fa, Cc: a.Cc, FS: a.FS, Fa0: a0.Fa, Cc0: a0.Cc, fa: fa, uc: fa / a.Fa };
    }
    function draw(board, C) {
      var c = cur, ymax = 250, Fy = st.Fy;
      var M = L4.axes(board, C, { x0: 0, x1: 205, y0: 0, y1: ymax, xt: [[0, '0'], [40, '40'], [80, '80'], [120, '120'], [160, '160'], [200, '200']],
        yt: [[50, '50'], [100, '100'], [150, '150'], [200, '200']], gridy: true, xl: 'KL/r', yl: 'ứng suất (MPa)' });
      function pts(fy) { var p = []; for (var k = 1; k <= 200; k += 1) p.push([k, Math.min(O.api.Fa(k, fy).Fa, ymax)]); return [[0, 0.6 * fy]].concat(p); }
      L4.curve(board, pts(Fy), { color: C.blue, width: 2.5 });
      if (c.loc.Fyeff < Fy - 1e-6) L4.curve(board, pts(c.loc.Fyeff), { color: C.orange, width: 2, dash: 2 });
      // Cc
      M.line([c.Cc, 0], [c.Cc, O.api.Fa(c.Cc, c.loc.Fyeff).Fa], { color: C.muted, width: 1, dash: 2 });
      M.text([c.Cc + 2, 12], 'Cc = ' + fmt(c.Cc, 0), { size: 12, color: C.muted, ax: 'left' });
      M.text([150, 0.6 * Fy - 12], '0,6Fy = ' + fmt(0.6 * Fy, 0), { size: 12, color: C.muted });
      M.line([0, 0.6 * Fy], [205, 0.6 * Fy], { color: C.border, width: 1, dash: 1 });
      // điểm làm việc
      var x = Math.min(c.KLr, 205), y = Math.min(c.fa, ymax);
      M.line([x, 0], [x, Math.min(c.Fa, ymax)], { color: C.green, width: 1.5, dash: 2 });
      M.dot([x, Math.min(c.Fa, ymax)], { color: C.blue, size: 4 });
      M.dot([x, y], { color: c.uc <= 1 ? C.green : C.red, size: 5 });
      M.text([x + 3, y + (y > c.Fa ? 10 : -10)], 'fa = ' + fmt(c.fa, 1), { size: 12, ax: 'left', color: c.uc <= 1 ? C.green : C.red });
      M.text([x + 3, Math.min(c.Fa, ymax) + 10], 'Fa = ' + fmt(c.Fa, 1), { size: 12, ax: 'left', color: C.blue });
    }
    function redraw() {
      cur = calc(); var c = cur;
      out('r', fmt(c.s.r, 1) + ' mm ; ' + fmt(st.D / c.t, 1));
      out('klr', fmt(c.KLr, 1) + ' ; ' + fmt(c.Cc, 1) + (c.KLr >= c.Cc ? ' (KL/r ≥ Cc: vùng Euler)' : ' (KL/r < Cc: vùng không đàn hồi)'));
      out('loc', st.D / c.t <= 60 ? 'D/t ≤ 60: không giảm, dùng Fy = ' + fmt(st.Fy, 0) : fmt(c.loc.Fxe, 0) + ' ; ' + fmt(c.loc.Fxc, 1) + ' → ' + fmt(c.loc.Fyeff, 1) + ' MPa');
      out('fa', fmt(c.Fa, 1) + ' MPa (FS = ' + fmt(c.FS, 3) + ')');
      out('fN', fmt(c.fa, 1) + ' MPa ; ' + fmt(c.Fa * c.s.A / 1e3, 0) + ' kN');
      out('uc', L4.ucText(c.uc));
      L4.view(ui, B, [-30, 270, 222, -36], 0.66, 440, draw, false);
    }
    redraw();
    el.__debug = function () { return { r: cur.s.r, KLr: cur.KLr, Cc: cur.Cc, FS: cur.FS, Fa: cur.Fa, fa: cur.fa, uc: cur.uc, Fyeff: cur.loc.Fyeff }; };
  });
})();
