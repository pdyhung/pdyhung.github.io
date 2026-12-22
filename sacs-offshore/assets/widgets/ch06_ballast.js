/* ch06 bài 1: giữ mặt boong sà lan ngang mặt bãi khi load-out bằng nước dằn (ballast) và thủy triều.
   Sà lan hộp, mặt đường nước A = L·B. Phần trọng lượng đã sang sà lan tỉ lệ với chiều dài kết cấu nằm trên sà lan.
   Mặt boong so với mặt bãi: δ = Δtriều − (f·W − Q)/(ρ·A)  (m), Q là nước dằn đã bơm ra (âm: bơm vào).
   Lượng nước dằn cần bơm ra để δ = 0: Q* = f·W − ρ·A·Δtriều. Bỏ qua chúi (trim) và nghiêng; số liệu minh họa. */
(function () {
  'use strict';
  GeoWidget.register('ch06_ballast', function (ui, el) {
    var O = GeoWidget.Off, fmt = GeoWidget.fmt;
    var D = { W: 1000, L: 100, B: 30, f: 60, tide: 0.15, Q: 100, tol: 25 }, st = Object.assign({}, D), ctl = {};
    function sl(k, label, min, max, step, dec, unit) { ctl[k] = ui.slider({ label: label, min: min, max: max, step: step, value: st[k], decimals: dec, unit: unit, onInput: function (v) { st[k] = v; redraw(); } }); }
    sl('W', 'Trọng lượng kết cấu W', 200, 3000, 10, 0, 't');
    sl('L', 'Chiều dài sà lan L', 60, 140, 1, 0, 'm');
    sl('B', 'Bề rộng sà lan B', 20, 40, 0.5, 1, 'm');
    sl('f', 'Phần kết cấu đã sang sà lan', 0, 100, 1, 0, '%');
    sl('tide', 'Mực nước đã thay đổi Δtriều (+ lên)', -1, 1, 0.01, 2, 'm');
    sl('Q', 'Nước dằn đã bơm ra Q (âm: bơm vào)', -1500, 2500, 0.25, 2, 't');
    sl('tol', 'Dung sai mức boong (minh họa)', 10, 100, 5, 0, 'mm');
    var row = ui.row();
    ui.button(row, '💧 Bơm đúng lượng cần', function () { var r = calc(); st.Q = Math.round(r.Qs * 4) / 4; ctl.Q.set(st.Q); redraw(); }, 'btn');
    ui.button(row, '↺ Ví dụ 2', function () { st = Object.assign({}, D); Object.keys(D).forEach(function (k) { ctl[k].set(st[k]); }); redraw(); }, 'btn secondary');
    var out = ui.readout([['a', 'Diện tích đường nước ρ·A (t trên 1 m lún)'], ['l', 'Tải đã sang sà lan f·W'], ['d0', 'Mặt boong lệch nếu chưa bơm (Q = 0)'],
      ['qs', 'Cần bơm ra Q* để boong ngang bãi'], ['d', 'Mặt boong lệch với Q hiện tại δ'], ['k', 'Kết luận']]);
    var B = GeoWidget.board2d(ui, { bbox: [-52, 10, 112, -10], axis: false, grid: false, keepAspect: false, ratio: 0.5, maxH: 380,
      hint: 'Mặt cắt dọc, phương đứng phóng đại · Xám: bãi (quay) · Xanh: sà lan · Cam: kết cấu · Vạch xanh lá: mặt nước', aria: 'Sà lan cạnh bãi khi load-out' });
    var cur = null;
    function calc() {
      var rA = O.rhoW * st.L * st.B, P = st.f / 100 * st.W;
      var d0 = st.tide - P / rA, d = st.tide - (P - st.Q) / rA, Qs = P - rA * st.tide;
      return { rA: rA, P: P, d0: d0 * 1000, d: d * 1000, Qs: Qs, ok: Math.abs(d * 1000) <= st.tol };
    }
    function draw(board, C) {
      var r = cur, M = GeoWidget.mech(board, C), ex = 20;             // phóng đại độ lệch mặt boong (25 mm → 0,5 đơn vị vẽ) để thấy được
      var yd = Math.max(-4, Math.min(4, r.d / 1000 * ex)), yw = -2.5 + st.tide * 2;
      M.poly([[-52, 0], [0, 0], [0, -9], [-52, -9]], { fill: C.bg, color: C.muted });
      M.text([-26, -5], 'bãi (quay)', { color: C.muted, size: 13 });
      M.line([-52, yw], [112, yw], { color: C.green, width: 2, dash: 3 });
      M.text([108, yw + 0.7], 'mặt nước', { color: C.green, size: 12, ax: 'right' });
      var x0 = 1, x1 = 1 + st.L * 0.8, hB = 6;
      M.poly([[x0, yd], [x1, yd], [x1 - 2, yd - hB], [x0 + 2, yd - hB]], { fill: C.fillBlue, color: C.blue, width: 2 });
      M.text([(x0 + x1) / 2, yd - hB / 2 - 0.4], 'sà lan ' + fmt(st.L, 0) + ' × ' + fmt(st.B, 1) + ' m', { color: C.blue, size: 13 });
      var Ls = 40, sF = st.f / 100 * Ls, xa = sF - Ls, xb = sF;
      function yAt(x) { return x <= 0 ? 0 : yd; }
      M.poly([[xa, yAt(xa) + 0.15], [xb, yAt(xb) + 0.15], [xb, yAt(xb) + 5], [xa, yAt(xa) + 5]], { fill: C.fillOrange, color: C.orange, width: 2 });
      M.text([(xa + xb) / 2, (yAt(xa) + yAt(xb)) / 2 + 2.8], 'kết cấu ' + fmt(st.W, 0) + ' t', { color: C.orange, size: 13 });
      M.line([-10, 0], [x1, 0], { color: C.muted, width: 1, dash: 2 });
      if (Math.abs(r.d) > 0.5) M.text([x1 + 1, yd], 'δ = ' + fmt(r.d, 1) + ' mm', { color: r.ok ? C.green : C.red, size: 13, ax: 'left' });
      else M.text([x1 + 1, yd], 'ngang bãi', { color: C.green, size: 13, ax: 'left' });
      if (st.Q !== 0) M.force([x0 + 12, yd - hB + 1.4], [x0 + 12, yd - hB + 1.4 + (st.Q > 0 ? -2.5 : 2.5)], st.Q > 0 ? 'bơm ra' : 'bơm vào', { color: C.purple, width: 2.5, lx: 6 });
    }
    function redraw() {
      cur = calc(); var r = cur;
      out('a', fmt(r.rA, 1) + ' t/m (mỗi 100 t làm sà lan lún ' + fmt(100 / r.rA * 1000, 1) + ' mm)');
      out('l', fmt(r.P, 1) + ' t');
      out('d0', fmt(r.d0, 1) + ' mm' + (r.d0 < 0 ? ' (boong thấp hơn bãi)' : r.d0 > 0 ? ' (boong cao hơn bãi)' : ''));
      out('qs', (r.Qs >= 0 ? 'bơm ra ' : 'bơm vào ') + fmt(Math.abs(r.Qs), 2) + ' t');
      out('d', fmt(r.d, 1) + ' mm');
      out('k', '|δ| = ' + fmt(Math.abs(r.d), 1) + ' mm so với dung sai ' + fmt(st.tol, 0) + ' mm: ' + (r.ok ? '✓ trong dung sai' : '✗ ngoài dung sai, điều chỉnh nước dằn'));
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return cur; };
  });
})();
