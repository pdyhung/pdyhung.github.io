/* ch06 bài 5: kiểm tra chéo kết quả phân tích chuyển động (ví dụ từ MOSES) bằng tính tay.
   Tính tay (GeoWidget.ch06.motion): a_h = g sinθ + ω²θz ; a_v,max = g cosθ + ω²θ|y| + ω_h²a.
   Người dùng nhập trọng lượng và gia tốc tại trọng tâm hàng mà phân tích chuyển động báo (theo trục boong, đã gồm thành phần trọng lực),
   widget so chênh lệch phần trăm với dung sai chọn trước và gợi ý nguyên nhân thường gặp. Số liệu minh họa; không phải định dạng đầu ra của phần mềm nào. */
(function () {
  'use strict';
  GeoWidget.register('ch06_kiem_tra_cheo', function (ui, el) {
    var L6 = GeoWidget.ch06, fmt = GeoWidget.fmt, g = L6.g;
    var D = { W: 500, th: 20, T: 10, z: 12, y: 0, ha: 2.5, hT: 10, WM: 498, ahM: 4.70, avM: 10.05, tol: 10 }, st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('W', 'Tính tay: trọng lượng hàng theo mô hình SACS', 50, 5000, 1, 0, 't');
    sl('th', 'Tính tay: biên độ roll θ', 0, 30, 0.5, 1, '°');
    sl('T', 'Tính tay: chu kỳ roll T', 4, 20, 0.5, 1, 's');
    sl('z', 'Tính tay: trọng tâm cao hơn trục lắc z', 0, 40, 0.5, 1, 'm');
    sl('ha', 'Tính tay: biên độ heave a (chu kỳ 10 s)', 0, 5, 0.1, 1, 'm');
    sl('WM', 'Phân tích chuyển động: trọng lượng hàng', 50, 5000, 1, 0, 't');
    sl('ahM', 'Phân tích chuyển động: a_h tại trọng tâm', 0, 12, 0.01, 2, 'm/s²');
    sl('avM', 'Phân tích chuyển động: a_v lớn nhất tại trọng tâm', 0, 20, 0.01, 2, 'm/s²');
    sl('tol', 'Dung sai chấp nhận (minh họa)', 2, 30, 1, 0, '%');
    var row = ui.row();
    ui.button(row, '↺ Ví dụ 1', function () { st = Object.assign({}, D); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    ui.button(row, 'Ví dụ 2', function () { st = Object.assign({}, D, { ahM: 3.40 }); Object.keys(ctl).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn chip');
    var out = ui.readout([['hand', 'Tính tay: a_h ; a_v,max'], ['dW', 'Chênh trọng lượng'], ['dh', 'Chênh a_h'], ['dv', 'Chênh a_v'], ['z', 'z tương ứng với a_h của phân tích'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-0.6, 1.75, 3.2, -0.3], axis: false, grid: false, keepAspect: false, ratio: 0.55, maxH: 380,
      hint: 'Cột: giá trị của phân tích chuyển động chia cho giá trị tính tay (1,0 = khớp) · Dải xanh: trong dung sai', aria: 'So sánh kết quả phân tích chuyển động với tính tay' });
    var cur = null;
    function calc() {
      var m = L6.motion({ th: st.th, T: st.T, z: st.z, y: 0, ha: st.ha, hT: 10 });
      function rel(a, b) { return b > 1e-9 ? a / b : (a > 1e-9 ? 9.99 : 1); }   // tỉ số an toàn khi giá trị tính tay bằng 0
      var r = { m: m, ah: m.ah, av: m.avMax, kW: rel(st.WM, st.W), kh: rel(st.ahM, m.ah), kv: rel(st.avM, m.avMax) };
      r.dW = (r.kW - 1) * 100; r.dh = (r.kh - 1) * 100; r.dv = (r.kv - 1) * 100;
      r.zM = m.alpha > 0 ? (st.ahM - m.gs) / m.alpha : NaN;
      r.ok = [r.dW, r.dh, r.dv].map(function (d) { return Math.abs(d) <= st.tol; });
      return r;
    }
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), lo = 1 - st.tol / 100, hi = 1 + st.tol / 100;
      M.poly([[-0.1, lo], [3.1, lo], [3.1, hi], [-0.1, hi]], { fill: C.fillGreen, color: C.green, width: 0.5 });
      M.line([-0.1, 1], [3.1, 1], { color: C.green, width: 1.5, dash: 3 });
      M.line([-0.1, 0], [3.1, 0], { color: C.text, width: 1.5 });
      M.text([-0.15, 1], '1,0', { color: C.green, size: 12, ax: 'right' });
      M.text([-0.15, 0], '0', { color: C.muted, size: 12, ax: 'right' });
      [['trọng lượng', r.kW, r.dW, r.ok[0]], ['a_h', r.kh, r.dh, r.ok[1]], ['a_v,max', r.kv, r.dv, r.ok[2]]].forEach(function (q, i) {
        var x = 0.5 + i, v = Math.min(Math.max(q[1], 0), 1.65);
        M.poly([[x - 0.25, 0], [x + 0.25, 0], [x + 0.25, v], [x - 0.25, v]], { fill: q[3] ? C.fillBlue : C.fillOrange, color: q[3] ? C.blue : C.red, width: 2 });
        M.text([x, Math.max(v, hi) + 0.08], (q[2] >= 0 ? '+' : '') + fmt(q[2], 1) + ' %', { color: q[3] ? C.blue : C.red, size: 13 });
        M.text([x, -0.15], q[0], { size: 13 });
      });
    }
    function redraw() {
      cur = calc(); var r = cur;
      out('hand', fmt(r.ah, 3) + ' ; ' + fmt(r.av, 3) + ' m/s² (' + fmt(r.ah / g, 3) + 'g ; ' + fmt(r.av / g, 3) + 'g)');
      out('dW', fmt(r.dW, 2) + ' % ' + (r.ok[0] ? '✓' : '✗'));
      out('dh', fmt(r.dh, 2) + ' % ' + (r.ok[1] ? '✓' : '✗'));
      out('dv', fmt(r.dv, 2) + ' % ' + (r.ok[2] ? '✓' : '✗'));
      out('z', isFinite(r.zM) ? fmt(r.zM, 2) + ' m (tính tay dùng ' + fmt(st.z, 1) + ' m)' : '—');
      var msg;
      if (r.ok.every(Boolean)) msg = '✓ khớp trong dung sai ' + st.tol + ' %: dùng được gia tốc của phân tích chuyển động cho SACS';
      else if (!r.ok[0]) msg = '✗ trọng lượng không khớp: kiểm tra mô hình chuyển sang (thiếu khối lượng, đơn vị, hệ số dung sai)';
      else if (!r.ok[1] && Math.abs(r.zM - st.z) > 0.3 * Math.max(st.z, 1)) msg = '✗ a_h lệch như thể trọng tâm ở cao độ khác (z ≈ ' + fmt(r.zM, 1) + ' m): kiểm tra trọng tâm, tâm quay, hệ trục';
      else msg = '✗ chênh lệch vượt dung sai: kiểm tra đơn vị (g hay m/s²), có gồm thành phần trọng lực không, và cách tổ hợp chuyển động';
      out('k', msg);
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { var r = cur; return { ah: r.ah, av: r.av, dW: r.dW, dh: r.dh, dv: r.dv, zM: r.zM, ok: r.ok }; };
  });
})();
