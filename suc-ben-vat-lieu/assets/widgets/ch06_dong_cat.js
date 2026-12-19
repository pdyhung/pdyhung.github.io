(function () {
  'use strict';
  /* Dầm gỗ ghép bằng đinh: dòng cắt q = VQ/I tại mối nối, khoảng cách đinh s = nF/q.  Kích thước mm, y tính từ đáy. */
  var SEC = {
    T: { name: 'Chữ T: ván cánh 200×40 trên ván bụng 40×200', r: [[-100, 200, 200, 40], [-20, 0, 40, 200]], top: [0], joint: 200, lines: 1 },
    I: { name: 'Chữ I: hai ván cánh 160×40, ván bụng 40×200', r: [[-80, 240, 160, 40], [-20, 40, 40, 200], [-80, 0, 160, 40]], top: [0], joint: 240, lines: 1 },
    hop: { name: 'Hộp: ván trên, dưới 200×40, hai ván bên 40×200', r: [[-100, 240, 200, 40], [-100, 40, 40, 200], [60, 40, 40, 200], [-100, 0, 200, 40]], top: [0], joint: 240, lines: 2 }
  };
  function props(rs) {
    var A = 0, Sy = 0, I = 0, H = 0;
    rs.forEach(function (q) { var a = q[2] * q[3]; A += a; Sy += a * (q[1] + q[3] / 2); H = Math.max(H, q[1] + q[3]); });
    var yb = Sy / A;
    rs.forEach(function (q) { var d = q[1] + q[3] / 2 - yb; I += q[2] * Math.pow(q[3], 3) / 12 + q[2] * q[3] * d * d; });
    return { A: A, yb: yb, I: I, H: H };
  }
  GeoWidget.register('ch06_dong_cat', function (ui, el) {
    var D = { s: 'T', V: 2, F: 1.2 };
    var st = Object.assign({}, D);
    var sel = ui.select({ label: 'Kiểu dầm ghép', value: st.s, options: Object.keys(SEC).map(function (k) { return [k, SEC[k].name]; }), onChange: function (v) { st.s = v; redraw(); } });
    var sV = ui.slider({ label: 'Lực cắt V', min: 0.5, max: 10, step: 0.1, value: st.V, decimals: 1, unit: 'kN', onInput: function (v) { st.V = v; redraw(); } });
    var sF = ui.slider({ label: 'Lực cắt một đinh chịu được F', min: 0.4, max: 3, step: 0.05, value: st.F, decimals: 2, unit: 'kN', onInput: function (v) { st.F = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sel.value = st.s; sV.set(st.V); sF.set(st.F); redraw(); }, 'btn secondary');
    var out = ui.readout([['y', 'Trọng tâm cách đáy; I'], ['Q', 'Mômen tĩnh Q của phần tách'], ['q', 'Dòng cắt q = VQ/I'], ['s', 'Khoảng cách đinh lớn nhất']]);
    var B = GeoWidget.board2d(ui, { bbox: [-260, 320, 260, -50], axis: false, grid: false, keepAspect: true, ratio: 0.72, maxH: 380,
      hint: 'Phần tô đậm: phần mặt cắt bị tách tại mối nối (đường đỏ)', aria: 'Mặt cắt dầm ghép và mối nối' });
    function calc() {
      var S = SEC[st.s], p = props(S.r), sep = S.r[0], Q = sep[2] * sep[3] * (sep[1] + sep[3] / 2 - p.yb);
      var q = st.V * 1e3 * Q / p.I, qline = q / S.lines;
      return { p: p, Q: Q, q: q, ql: qline, s: st.F * 1e3 / qline };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), S = SEC[st.s], wood = C.dark ? 'rgb(120,95,60)' : 'rgb(222,196,150)';
      S.r.forEach(function (q, i) { M.poly([[q[0], q[1]], [q[0] + q[2], q[1]], [q[0] + q[2], q[1] + q[3]], [q[0], q[1] + q[3]]], { fill: i === 0 ? C.orange : wood, opacity: i === 0 ? 0.55 : 1, color: C.text, width: 1.4 }); });
      M.line([-150, S.joint], [150, S.joint], { color: C.red, width: 2.5 });
      M.text([155, S.joint], 'mối nối', { color: C.red, size: 12, ax: 'left' });
      M.line([-230, r.p.yb], [230, r.p.yb], { color: C.blue, width: 1.2, dash: 2 });
      M.text([-235, r.p.yb + 10], 'TTH', { color: C.blue, size: 11, ax: 'left' });
      var top = S.r[0], yc = top[1] + top[3] / 2;
      M.dot([0, yc], { color: C.text, size: 2.5 });
      M.dim([200, r.p.yb], [200, yc], 'ȳ\u2032 = ' + GeoWidget.fmt(yc - r.p.yb, 1), [0, 0], { size: 11, tx: 30, ty: 0 });
    }
    function redraw() {
      var r = calc(), S = SEC[st.s];
      out('y', GeoWidget.fmt(r.p.yb, 1) + ' mm; ' + GeoWidget.fmt(r.p.I / 1e6, 2) + '·10⁶ mm⁴');
      out('Q', GeoWidget.fmt(r.Q / 1e3, 1) + '·10³ mm³');
      out('q', GeoWidget.fmt(r.q, 2) + ' N/mm' + (S.lines > 1 ? ' (chia cho ' + S.lines + ' hàng đinh: ' + GeoWidget.fmt(r.ql, 2) + ' N/mm mỗi hàng)' : ''));
      out('s', GeoWidget.fmt(r.s, 0) + ' mm');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
