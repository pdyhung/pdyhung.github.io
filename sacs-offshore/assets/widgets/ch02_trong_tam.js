/* ch02 bài 5: kiểm tra mô hình — tổng khối lượng, trọng tâm (x, y, z) từ danh sách khối, phản lực 4 gối ở góc sàn
   (phân phối song tuyến O.lift.split4, giả thiết sàn cứng, gối đối xứng), kiểm tra tổng phản lực = W·g, mô phỏng lỗi đơn vị.
   Sàn 20 m × 12 m, gốc ở góc gối 1. Khối lượng t, toạ độ m. */
(function () {
  'use strict';
  GeoWidget.register('ch02_trong_tam', function (ui, el) {
    var O = GeoWidget.Off, J = GeoWidget.ch02, fmt = GeoWidget.fmt, Lx = 20, Ly = 12;
    var D0 = [['Kết cấu thép sàn', 180, 10, 6, 3.0], ['Bình tách', 45, 5, 4, 5.5], ['Máy nén', 80, 16, 9, 4.5], ['Máy phát', 35, 16, 3, 4.0], ['Phòng điện', 25, 4, 9.5, 5.0], ['Đường ống', 40, 10, 6, 4.0]];
    var items = [], err = [], sel = 2, ctl = {};
    function reset() { items = D0.map(function (a) { return a.slice(); }); err = D0.map(function () { return false; }); }
    reset();
    var sI = ui.select({ label: 'Khối đang sửa', value: String(sel), options: D0.map(function (a, i) { return [String(i), (i + 1) + '. ' + a[0]]; }), onChange: function (v) { sel = +v; sync(); redraw(); } });
    function sl(k, idx, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: items[sel][idx], decimals: dec, unit: unit, onInput: function (v) { items[sel][idx] = v; redraw(); } }); }
    sl('m', 1, 'Khối lượng m', 0, 300, 1, 0, 't');
    sl('x', 2, 'Toạ độ x (dọc sàn, 0…20)', 0, 20, 0.1, 1, 'm');
    sl('y', 3, 'Toạ độ y (ngang sàn, 0…12)', 0, 12, 0.1, 1, 'm');
    sl('z', 4, 'Cao độ trọng tâm khối z (trên mặt gối)', 0, 12, 0.1, 1, 'm');
    var cE = ui.checkbox('Lỗi đơn vị: khối này nhập nhầm theo kN (giá trị × 9,81)', false, function (v) { err[sel] = v; redraw(); });
    var row = ui.row();
    ui.button(row, '↺ Danh sách mẫu (Ví dụ 1)', function () { reset(); sync(); redraw(); }, 'btn secondary');
    function sync() { ctl.m.set(items[sel][1]); ctl.x.set(items[sel][2]); ctl.y.set(items[sel][3]); ctl.z.set(items[sel][4]); cE.checked = err[sel]; }
    var out = ui.readout([['W', 'Tổng khối lượng W ; trọng lượng W·g'], ['cg', 'Trọng tâm (x ; y ; z) (m)'], ['ex', 'Lệch so với tâm sàn (10 ; 6)'], ['R', 'Phản lực gối 1 ; 2 ; 3 ; 4 (kN)'], ['sum', 'Tổng phản lực so với W·g'], ['rr', 'Gối lớn nhất / trung bình']]);
    var B = GeoWidget.board2d(ui, { bbox: [-3, 15, 23, -4], axis: false, grid: false, ratio: 0.62, maxH: 440,
      hint: 'Mặt bằng sàn 20 × 12 m · Vòng tròn: khối (diện tích tỉ lệ khối lượng) · Chữ thập đỏ: trọng tâm · Chữ thập xám: tâm sàn · Số ở góc: phản lực gối (kN)', aria: 'Mặt bằng sàn với các khối thiết bị và trọng tâm' });
    var cur = null;
    function calc() {
      var W = 0, Sx = 0, Sy = 0, Sz = 0;
      items.forEach(function (a, i) { var m = a[1] * (err[i] ? O.g : 1); W += m; Sx += m * a[2]; Sy += m * a[3]; Sz += m * a[4]; });
      var c = W > 0 ? [Sx / W, Sy / W, Sz / W] : [Lx / 2, Ly / 2, 0];
      var R = O.lift.split4(W * O.g, c[0], c[1], Lx, Ly);
      return { W: W, c: c, R: R, sum: R.reduce(function (s, v) { return s + v; }, 0), mom: [Sx, Sy, Sz] };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C);
      M.poly([[0, 0], [Lx, 0], [Lx, Ly], [0, Ly]], { fill: C.bg, color: C.text, width: 2 });
      for (var gx = 2; gx < Lx; gx += 2) M.line([gx, 0], [gx, Ly], { color: C.border, width: 0.8, dash: 2 });
      for (var gy = 2; gy < Ly; gy += 2) M.line([0, gy], [Lx, gy], { color: C.border, width: 0.8, dash: 2 });
      var mx = 0; items.forEach(function (a, i) { mx = Math.max(mx, a[1] * (err[i] ? O.g : 1)); });
      var ord = items.map(function (a, i) { return i; }).sort(function (p, q) { return items[q][1] * (err[q] ? O.g : 1) - items[p][1] * (err[p] ? O.g : 1); });
      function rad(i) { return Math.max(0.25, 2.2 * Math.sqrt(items[i][1] * (err[i] ? O.g : 1) / (mx || 1))); }
      ord.forEach(function (i) {
        var a = items[i], m = a[1] * (err[i] ? O.g : 1), r = rad(i);
        var cov = items.some(function (b, j) { return j !== i && rad(j) < r && Math.hypot(b[2] - a[2], b[3] - a[3]) < r; });
        board.create('circle', [[a[2], a[3]], r], { fixed: true, highlight: false, strokeColor: err[i] ? C.red : i === sel ? C.orange : C.blue, strokeWidth: i === sel ? 2.5 : 1.5,
          fillColor: err[i] ? C.fillOrange : i === sel ? C.fillOrange : C.fillBlue, fillOpacity: 1 });
        M.text([a[2], a[3] + (cov ? 0.72 * r : 0)], String(i + 1), { size: 13 });
        M.text(cov ? [a[2] + 0.72 * r, a[3] - 0.72 * r] : [a[2], a[3] - r - 0.2], fmt(m, 0) + ' t', { size: 11, color: C.muted, ay: 'top', ax: cov ? 'left' : 'middle' });
      });
      var c = cur.c, s = 0.8;
      M.line([Lx / 2 - s, Ly / 2], [Lx / 2 + s, Ly / 2], { color: C.muted, width: 1.5 }); M.line([Lx / 2, Ly / 2 - s], [Lx / 2, Ly / 2 + s], { color: C.muted, width: 1.5 });
      M.line([c[0] - s, c[1]], [c[0] + s, c[1]], { color: C.red, width: 3 }); M.line([c[0], c[1] - s], [c[0], c[1] + s], { color: C.red, width: 3 });
      M.text([c[0] + 0.9, c[1] + 0.9], 'G', { color: C.red, size: 14, ax: 'left' });
      var P = [[0, 0], [Lx, 0], [Lx, Ly], [0, Ly]], off = [[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [-0.6, 0.6]];
      P.forEach(function (p, i) {
        M.poly([[p[0] - 0.35, p[1] - 0.35], [p[0] + 0.35, p[1] - 0.35], [p[0] + 0.35, p[1] + 0.35], [p[0] - 0.35, p[1] + 0.35]], { fill: C.fillGreen, color: C.green, width: 1.5 });
        M.text([p[0] + off[i][0], p[1] + off[i][1]], (i + 1) + ': ' + fmt(cur.R[i], 0), { color: C.green, size: 12, ax: off[i][0] < 0 ? 'right' : 'left', ay: off[i][1] < 0 ? 'top' : 'bottom' });
      });
      M.text([Lx / 2, -1.6], 'x →', { size: 12, color: C.muted }); M.text([-1.6, Ly / 2], 'y ↑', { size: 12, color: C.muted });
    }
    function redraw() {
      cur = calc();
      var c = cur.c, avg = cur.W * O.g / 4;
      out('W', fmt(cur.W, 1) + ' t ; ' + fmt(cur.W * O.g, 1) + ' kN');
      out('cg', fmt(c[0], 2) + ' ; ' + fmt(c[1], 2) + ' ; ' + fmt(c[2], 2));
      out('ex', 'e_x = ' + fmt(c[0] - Lx / 2, 2) + ' m ; e_y = ' + fmt(c[1] - Ly / 2, 2) + ' m');
      out('R', cur.R.map(function (v) { return fmt(v, 1); }).join(' ; '));
      out('sum', fmt(cur.sum, 1) + ' kN = W·g ' + (Math.abs(cur.sum - cur.W * O.g) < 1e-6 * Math.max(1, cur.W) ? '✓' : '✗'));
      out('rr', fmt(Math.max.apply(null, cur.R) / (avg || 1), 3) + (err.some(function (e) { return e; }) ? '  ⚠ có khối nhập sai đơn vị' : ''));
      J.view(ui, B, [-4.5, Ly + 2.2, Lx + 4.5, -2.6], 0.62, 440, draw);
    }
    sync(); redraw();
    el.__debug = function () { return { W: cur.W, cg: cur.c, R: cur.R, sum: cur.sum }; };
  });
})();
