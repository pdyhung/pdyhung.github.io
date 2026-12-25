/* ch06_tach_he.js — Giá chữ A trên sàn nhẵn: tách làm hai, xem các cặp lực tác dụng – phản tác dụng. */
(function () {
  'use strict';
  GeoWidget.register('ch06_tach_he', function (ui, el) {
    var dau = { d: 0, P: 600, b: 30, t: 1.8 }, st = Object.assign({}, dau), B, sl = {}, H = 3.6;
    [['d', 'Khoảng tách', 0, 3.4, 0.1, 1, ''], ['P', 'Tải P ở đỉnh', 100, 1000, 10, 0, 'N'], ['b', 'Góc mỗi thanh với phương đứng', 15, 40, 1, 0, '°'], ['t', 'Độ cao dây giằng', 0.6, 2.4, 0.1, 1, 'm']].forEach(function (q) {
      sl[q[0]] = ui.slider({ label: q[1], min: q[2], max: q[3], step: q[4], value: st[q[0]], decimals: q[5], unit: q[6], onInput: function (v) { st[q[0]] = v; lai(); } });
    });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); lai(); }, 'btn secondary');
    var out = ui.readout([['n', 'Sàn đỡ mỗi chân'], ['T', 'Lực căng dây T'], ['c', 'Lực tại chốt C'], ['a', 'Đang xét']]);
    B = GeoWidget.board2d(ui, { bbox: [-6.4, 5.6, 6.4, -1.4], grid: false, axis: false, aria: 'Giá chữ A tách thành hai thanh' });
    var P = CO.panel(ui);
    function so() { var bx = H * Math.tan(st.b * Math.PI / 180), N = st.P / 2, T = bx * st.P / 2 / (H - st.t); return { bx: bx, N: N, T: T, C: Math.hypot(T, N) }; }
    function draw(board, C) {
      var q = so(), d = st.d / 2, k = 1.5 / Math.max(st.P, q.T), tach = st.d > 0.45;
      var A = [-q.bx - d, 0], Bp = [q.bx + d, 0], C1 = [-d, H], C2 = [d, H], x = q.bx * (H - st.t) / H, D = [-x - d, st.t], E = [x + d, st.t];
      CO.draw(board, CO.shape.ground(-5.6, 5.6, -0.12, 0.22), { color: C.muted });
      CO.draw(board, CO.shape.bar(A, C1, 0.16), { color: C.text, fill: C.muted, opacity: 0.3 });
      CO.draw(board, CO.shape.bar(Bp, C2, 0.16), { color: C.text, fill: C.muted, opacity: 0.3 });
      if (!tach) CO.draw(board, [[D, E]], { color: C.text, width: 2.5 });
      CO.text(board, [A[0] - 0.35, 0.3], 'A', C.text); CO.text(board, [Bp[0] + 0.35, 0.3], 'B', C.text);
      CO.force(board, C1, [0, -st.P * k], C.blue, { into: true }); CO.text(board, [C1[0] - 0.4, H + st.P * k], 'P', C.blue);
      if (!tach) { CO.text(board, [0.4, H + 0.15], 'C', C.text); return; }
      CO.force(board, A, [0, q.N * k], C.orange, { into: true }); CO.text(board, [A[0] - 0.55, -q.N * k + 0.2], 'N_A', C.orange);
      CO.force(board, Bp, [0, q.N * k], C.orange, { into: true }); CO.text(board, [Bp[0] + 0.55, -q.N * k + 0.2], 'N_B', C.orange);
      CO.force(board, D, [q.T * k, 0], C.orange, {}); CO.text(board, [D[0] + q.T * k / 2 + 0.1, D[1] + 0.28], 'T', C.orange);
      CO.force(board, E, [-q.T * k, 0], C.orange, {}); CO.text(board, [E[0] - q.T * k / 2 - 0.1, E[1] + 0.28], 'T', C.orange);
      /* lực tại C: thanh trái nhận (−T, +N), thanh phải nhận (+T, −N) */
      CO.force(board, C1, [-q.T * k, 0], C.purple, {}); CO.text(board, [C1[0] - q.T * k - 0.45, H], 'C_x', C.purple);
      CO.force(board, C2, [q.T * k, 0], C.purple, {}); CO.text(board, [C2[0] + q.T * k + 0.45, H], 'C_x', C.purple);
      CO.force(board, [C1[0] + 0.3, H], [0, q.N * k], C.purple, {}); CO.text(board, [C1[0] + 0.75, H + q.N * k], 'C_y', C.purple);
      CO.force(board, [C2[0] - 0.3, H], [0, -q.N * k], C.purple, {}); CO.text(board, [C2[0] - 0.75, H - q.N * k], 'C_y', C.purple);
    }
    function lai() {
      var q = so();
      out('n', CO.s(q.N, 0) + ' N'); out('T', CO.s(q.T, 0) + ' N'); out('c', CO.s(q.C, 0) + ' N'); out('a', st.d > 0.45 ? 'từng thanh: 5 ẩn' : 'cả giá (nội lực bị giấu)');
      P(st.d > 0.45 ? 'Mỗi cặp cùng tên có độ lớn bằng nhau và ngược chiều. $P$ được gán cho thanh trái. Cách giải ra các số này học ở Chương 7.' : 'Xét cả giá: chỉ thấy $P$ và lực sàn. Tăng “Khoảng tách” để tách hai thanh.');
      if (B) B.build(draw);
    }
    lai();
    el.__debug = function () { return st; };
  });
})();
