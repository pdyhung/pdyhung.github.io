/* ch04 bài 4: áp lực thủy tĩnh theo độ sâu và ứng suất vòng fh = pD/(2t) trong ống kín nước.
   Đồ thị: trục ngang ứng suất (MPa), trục đứng độ sâu (m, hướng xuống). Đường so sánh: ứng suất vòng tới hạn đàn hồi
   của ống dài lý tưởng theo lý thuyết cổ điển σcr = E/(1−ν²)(t/D)² (KHÔNG phải công thức API; API dùng hệ số nhỏ hơn và kể vành cứng). */
(function () {
  'use strict';
  GeoWidget.register('ch04_ap_luc', function (ui, el) {
    var O = GeoWidget.Off, L4 = GeoWidget.ch04, fmt = GeoWidget.fmt, nu = 0.3;
    var D0 = { z: 100, D: 1067, t: 12.7, flooded: false };
    var st = Object.assign({}, D0), ctl = {};
    ctl.z = ui.slider({ label: 'Độ sâu z (dưới mặt nước tĩnh)', min: 0, max: 200, step: 0.5, value: st.z, decimals: 1, unit: 'm', onInput: function (v) { st.z = v; redraw(); } });
    ctl.D = ui.slider({ label: 'Đường kính D', min: 200, max: 3000, step: 1, value: st.D, decimals: 0, unit: 'mm', onInput: function (v) { st.D = v; redraw(); } });
    ctl.t = ui.slider({ label: 'Chiều dày t', min: 6, max: 80, step: 0.1, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; redraw(); } });
    var cb = ui.checkbox(' Ống ngập nước (flooded): áp lực trong bằng áp lực ngoài', st.flooded, function (v) { st.flooded = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Ống 1067×12,7 ở 100 m (Ví dụ 2)', function () { st = Object.assign({}, D0); ['z', 'D', 't'].forEach(function (k) { ctl[k].set(st[k]); }); cb.checked = false; redraw(); }, 'btn secondary');
    ui.button(row, 'Giằng 610×19 ở 60 m (Ví dụ 1)', function () { st = { z: 60, D: 610, t: 19, flooded: false }; ['z', 'D', 't'].forEach(function (k) { ctl[k].set(st[k]); }); cb.checked = false; redraw(); }, 'btn secondary');
    var out = ui.readout([['p', 'Áp lực p = ρ g z'], ['dt', 'D/t'], ['fh', 'Ứng suất vòng fh = pD/(2t)'], ['fa', 'Nén dọc do nắp kín pD/(4t)'], ['cr', 'σcr ống dài lý tưởng E/(1−ν²)(t/D)²'], ['rt', 'fh / σcr ; fh / Fy'], ['kl', 'Nhận xét']]);
    var B = GeoWidget.board2d(ui, { bbox: [-10, 10, 100, -220], axis: false, grid: false, keepAspect: false, ratio: 0.7, maxH: 460,
      hint: 'Đường xanh: ứng suất vòng theo độ sâu. Đường đỏ đứt: ứng suất vòng tới hạn của ống dài lý tưởng (lý thuyết cổ điển, chưa kể khuyết tật và vành cứng). Chấm: độ sâu đang xét.', aria: 'Ứng suất vòng theo độ sâu' });
    var cur;
    function calc() {
      var t = Math.min(st.t, st.D / 2 - 1), p = O.rhoW * O.g * st.z / 1000; // MPa (ρ t/m³ · g · z = kPa; /1000 → MPa)
      var pn = st.flooded ? 0 : p, fh = pn * st.D / (2 * t), fa = pn * st.D / (4 * t);
      var scr = O.E / (1 - nu * nu) * Math.pow(t / st.D, 2);
      return { t: t, p: p, pn: pn, fh: fh, fa: fa, scr: scr, Dt: st.D / t, k: O.rhoW * O.g * st.D / (2 * t) / 1000 };
    }
    function xrange() {
      var c = cur, fhMax = st.flooded ? 0 : c.k * 200;
      return Math.max(20, Math.min(400, Math.max(fhMax, c.scr * 1.2, c.fh * 1.2)));
    }
    function draw(board, C) {
      var c = cur, xmax = xrange();
      var step = xmax > 250 ? 100 : xmax > 120 ? 50 : xmax > 50 ? 20 : 10, xt = [];
      for (var v = 0; v <= xmax * 1.001; v += step) xt.push([v, fmt(v, 0)]);
      var M = GeoWidget.mech(board, C);
      // trục: ngang ở mặt nước (y = 0), đứng hướng xuống
      board.create('arrow', [[0, 0], [xmax * 1.05, 0]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
      board.create('arrow', [[0, 0], [0, -210]], { fixed: true, highlight: false, strokeColor: C.muted, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 } });
      xt.forEach(function (t) { M.line([t[0], 0], [t[0], 3], { color: C.muted, width: 1 }); M.text([t[0], 8], t[1], { size: 12, color: C.muted }); if (t[0] > 0) M.line([t[0], 0], [t[0], -200], { color: C.border, width: 0.8, dash: 2 }); });
      [50, 100, 150, 200].forEach(function (z) { M.text([-0.012 * xmax, -z], fmt(z, 0), { size: 12, color: C.muted, ax: 'right' }); M.line([0, -z], [xmax, -z], { color: C.border, width: 0.8, dash: 2 }); });
      M.text([xmax * 1.05, 16], 'MPa', { size: 13, color: C.muted, ax: 'right' });
      M.text([0.015 * xmax, -214], 'độ sâu z (m)', { size: 13, color: C.muted, ax: 'left' });
      M.line([-0.03 * xmax, 0], [0, 0], { color: C.blue, width: 3 });
      // đường fh(z)
      var zEnd = st.flooded ? 200 : Math.min(200, xmax / c.k);
      M.line([0, 0], [st.flooded ? 0 : c.k * zEnd, -zEnd], { color: C.blue, width: 2.5 });
      if (c.scr <= xmax) { M.line([c.scr, 0], [c.scr, -200], { color: C.red, width: 2, dash: 2 }); M.text([c.scr, -205], 'σcr = ' + fmt(c.scr, 1), { size: 12, color: C.red }); }
      else M.text([xmax * 0.98, -190], 'σcr = ' + fmt(c.scr, 0) + ' MPa (ngoài khung)', { size: 12, color: C.red, ax: 'right' });
      var col = c.fh > c.scr ? C.red : C.green;
      M.line([0, -st.z], [c.fh, -st.z], { color: col, width: 1.2, dash: 2 });
      M.dot([Math.min(c.fh, xmax), -st.z], { color: col, size: 5 });
      M.text([Math.min(c.fh, xmax) + 0.02 * xmax, -st.z + 7], 'fh = ' + fmt(c.fh, 1) + ' MPa', { size: 13, color: col, ax: 'left' });
    }
    function redraw() {
      cur = calc(); var c = cur;
      out('p', fmt(c.p * 1000, 0) + ' kPa = ' + fmt(c.p, 3) + ' MPa' + (st.flooded ? ' (chênh áp 0)' : ''));
      out('dt', fmt(c.Dt, 1));
      out('fh', fmt(c.fh, 1) + ' MPa');
      out('fa', fmt(c.fa, 1) + ' MPa');
      out('cr', fmt(c.scr, 1) + ' MPa' + (c.k > 0 ? ' (đạt tới ở z ≈ ' + fmt(c.scr / c.k, 0) + ' m)' : ''));
      out('rt', fmt(c.fh / c.scr, 2) + ' ; ' + fmt(c.fh / 345, 2));
      out('kl', st.flooded ? 'ống ngập nước: không có chênh áp, không mất ổn định vòng' : c.fh > c.scr ? '✗ vượt σcr lý thuyết: chắc chắn cần vành cứng hoặc tăng t' : c.fh > 0.5 * c.scr ? 'cần kiểm tra kỹ theo tiêu chuẩn (fh > 0,5σcr)' : 'dự trữ lớn so với σcr lý thuyết');
      var xm = xrange();
      L4.view(ui, B, [-0.16 * xm, 22, 1.12 * xm, -225], 0.7, 460, draw, false);
    }
    redraw();
    el.__debug = function () { return { p: cur.p, fh: cur.fh, fa: cur.fa, scr: cur.scr, Dt: cur.Dt }; };
  });
})();
