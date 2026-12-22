/* ch04 bài 3: kiểm tra đầy đủ ống chịu nén (hoặc kéo) và uốn hai phương theo API RP 2A-WSD bằng O.api.uc.
   Đồ thị tương tác: trục ngang fb/Fb, trục đứng fa/Fa; đường biên UC = 1; điểm làm việc; hai thanh uc1, uc2 bên phải. */
(function () {
  'use strict';
  GeoWidget.register('ch04_uc', function (ui, el) {
    var O = GeoWidget.Off, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt;
    var D0 = { D: 610, t: 19, L: 12, K: 0.8, N: 1800, My: 400, Mz: 0, Cm: 0.85, Fy: 345, storm: false };
    var st = Object.assign({}, D0), ctl = {};
    ctl.D = ui.slider({ label: 'Đường kính D', min: 200, max: 2500, step: 1, value: st.D, decimals: 0, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày t', min: 6, max: 80, step: 0.1, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    ctl.L = ui.slider({ label: 'Chiều dài không giằng L', min: 2, max: 40, step: 0.1, value: st.L, decimals: 1, unit: 'm', onInput: function (v) { st.L = v; redraw(); } });
    ctl.K = ui.slider({ label: 'Hệ số K', min: 0.5, max: 2.1, step: 0.05, value: st.K, decimals: 2, unit: '', onInput: function (v) { st.K = v; redraw(); } });
    ctl.N = ui.slider({ label: 'Lực dọc N (nén +, kéo −)', min: -8000, max: 12000, step: 10, value: st.N, decimals: 0, unit: 'kN', onInput: function (v) { st.N = v; redraw(); } });
    ctl.My = ui.slider({ label: 'Mômen My', min: 0, max: 3000, step: 5, value: st.My, decimals: 0, unit: 'kN·m', onInput: function (v) { st.My = v; redraw(); } });
    ctl.Mz = ui.slider({ label: 'Mômen Mz', min: 0, max: 3000, step: 5, value: st.Mz, decimals: 0, unit: 'kN·m', onInput: function (v) { st.Mz = v; redraw(); } });
    ctl.Cm = ui.slider({ label: 'Hệ số Cm', min: 0.4, max: 1, step: 0.01, value: st.Cm, decimals: 2, unit: '', onInput: function (v) { st.Cm = v; redraw(); } });
    var cb = ui.checkbox(' Tổ hợp có tải môi trường cực hạn (tăng 1/3)', st.storm, function (v) { st.storm = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 1 (610×19)', function () { st = Object.assign({}, D0); ['D', 't', 'L', 'K', 'N', 'My', 'Mz', 'Cm'].forEach(function (k) { ctl[k].set(st[k]); }); cb.checked = false; redraw(); }, 'btn secondary');
    var out = ui.readout([['f', 'fa ; fb = √(My²+Mz²)/S'], ['F', 'Fa ; Fb ; F′e'], ['r', 'KL/r ; D/t ; fa/Fa'], ['m', 'Trường hợp'], ['u1', 'uc1 (ổn định)'], ['u2', 'uc2 (bền tại đầu thanh)'], ['uc', 'UC = max']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.22, 1.42, 1.95, -0.2], axis: false, grid: false, keepAspect: false, ratio: 0.66, maxH: 440,
      hint: 'Vùng dưới đường xanh là vùng đạt (uc1 ≤ 1), đường cam là uc2 = 1. Chấm: điểm làm việc (fb/Fb, fa/Fa). Phải: hai thanh uc1, uc2.', aria: 'Đồ thị tương tác nén – uốn' });
    var cur;
    function calc() {
      var t = Math.min(st.t, st.D / 2 - 1);
      var r = O.api.uc({ D: st.D, t: t, Fy: st.Fy, L: st.L, K: st.K, N: st.N, My: st.My, Mz: st.Mz, Cm: st.Cm, inc: st.storm ? 1.333 : 1 });
      r.t = t; return r;
    }
    function draw(board, C) {
      var c = cur, inc = st.storm ? 1.333 : 1, X1 = 1.3;
      var M = L4.axes(board, C, { x0: 0, x1: X1, y0: 0, y1: X1, xt: [[0, '0'], [0.5, '0,5'], [1, '1']], yt: [[0.15, '0,15'], [0.5, '0,5'], [1, '1']], gridy: true, gridx: true,
        xl: 'fb/Fb', yl: c.mode === 'tension' ? 'fa/Ft' : 'fa/Fa' });
      if (c.mode === 'tension') {
        L4.curve(board, [[0, 1], [1, 0]], { color: C.blue, width: 2.5 });
      } else {
        var p1 = [[1, 0], [0.85, 0.15]], p2 = [], ka = c.Fa / c.Fe, kb = c.Fa / (0.6 * st.Fy * inc);
        for (var y = 0.15; y <= 1.0001; y += 0.01) {
          var x1 = (1 - y) * (1 - y * ka) / st.Cm; if (y * ka >= 1) x1 = 0;
          p1.push([Math.max(0, Math.min(x1, 1 - y * kb)), y]);
          p2.push([Math.max(0, 1 - y * kb), y]);
        }
        L4.curve(board, p2, { color: C.orange, width: 1.6, dash: 2 });
        L4.curve(board, p1, { color: C.blue, width: 2.5 });
        M.line([0, 0.15], [X1, 0.15], { color: C.muted, width: 1, dash: 1 });
      }
      var yv = c.mode === 'tension' ? c.fa / c.Fa : c.fa / c.Fa, xv = c.fb / c.Fb;
      var col = L4.ucColor(C, c.uc);
      M.dot([Math.min(xv, X1), Math.min(yv, X1)], { color: col, size: 5 });
      M.text([Math.min(xv, X1) + 0.03, Math.min(yv, X1) + 0.05], 'UC = ' + (isFinite(c.uc) ? fmt(c.uc, 2) : '∞'), { size: 13, color: col, ax: 'left' });
      // hai thanh uc1, uc2
      var bx = [1.5, 1.72], w = 0.13, H = 1.0;
      M.line([1.45, 0], [1.9, 0], { color: C.muted, width: 1.2 });
      M.line([1.45, H], [1.9, H], { color: C.red, width: 1.2, dash: 2 });
      M.text([1.675, H + 0.05], 'UC = 1', { size: 12, color: C.red });
      [['uc1', c.uc1], ['uc2', c.uc2]].forEach(function (b, i) {
        var v = isFinite(b[1]) ? Math.min(b[1], 1.3) : 1.3, x = bx[i];
        if (v > 0.002) M.poly([[x, 0], [x + w, 0], [x + w, v * H], [x, v * H]], { fill: L4.ucColor(C, b[1]), color: L4.ucColor(C, b[1]), width: 1, opacity: 0.8 });
        M.text([x + w / 2, -0.06], b[0], { size: 12 });
        M.text([x + w / 2, v * H + 0.05], isFinite(b[1]) ? fmt(b[1], 2) : '∞', { size: 12 });
      });
    }
    function redraw() {
      cur = calc(); var c = cur;
      out('f', fmt(c.fa, 1) + ' ; ' + fmt(c.fb, 1) + ' MPa');
      out('F', fmt(c.Fa, 1) + ' ; ' + fmt(c.Fb, 1) + ' ; ' + fmt(c.Fe, 0) + ' MPa' + (st.storm ? ' (đã × 1,333)' : ''));
      out('r', fmt(c.KLr, 1) + ' ; ' + fmt(st.D / c.t, 1) + ' ; ' + fmt(c.fa / c.Fa, 3));
      out('m', c.mode === 'tension' ? 'kéo + uốn: ft/Ft + fb/Fb' : c.mode === 'axial-small' ? 'fa/Fa ≤ 0,15: fa/Fa + fb/Fb' : 'fa/Fa > 0,15: hai công thức tương tác');
      out('u1', isFinite(c.uc1) ? fmt(c.uc1, 3) : '∞');
      out('u2', fmt(c.uc2, 3));
      out('uc', L4.ucText(c.uc));
      L4.view(ui, B, [-0.2, 1.45, 1.98, -0.17], 0.66, 440, draw, false);
    }
    redraw();
    el.__debug = function () { return { fa: cur.fa, fb: cur.fb, Fa: cur.Fa, Fb: cur.Fb, Fe: cur.Fe, uc1: cur.uc1, uc2: cur.uc2, uc: cur.uc, mode: cur.mode }; };
  });
})();
