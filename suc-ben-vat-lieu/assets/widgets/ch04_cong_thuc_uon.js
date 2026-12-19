(function () {
  'use strict';
  /* Ứng suất pháp σ = −My/I trên các mặt cắt ghép từ hình chữ nhật (mm, y tính từ đáy) */
  var SEC = {
    T: { name: 'Chữ T, cánh trên (Ví dụ 2)', r: [[-60, 100, 120, 20], [-10, 0, 20, 100]] },
    Tn: { name: 'Chữ T ngược, cánh dưới', r: [[-60, 0, 120, 20], [-10, 20, 20, 100]] },
    rd: { name: 'Chữ nhật 50 × 150 dựng đứng', r: [[-25, 0, 50, 150]] },
    rn: { name: 'Chữ nhật 150 × 50 đặt nằm', r: [[-75, 0, 150, 50]] },
    I: { name: 'Chữ I cao 300, cánh 200 × 15, bụng 10', r: [[-100, 285, 200, 15], [-5, 15, 10, 270], [-100, 0, 200, 15]] }
  };
  function props(rs) {
    var A = 0, Sy = 0, H = 0, W = 0, I = 0;
    rs.forEach(function (q) { var a = q[2] * q[3]; A += a; Sy += a * (q[1] + q[3] / 2); H = Math.max(H, q[1] + q[3]); W = Math.max(W, Math.abs(q[0]), Math.abs(q[0] + q[2])); });
    var yb = Sy / A;
    rs.forEach(function (q) { var d = q[1] + q[3] / 2 - yb; I += q[2] * Math.pow(q[3], 3) / 12 + q[2] * q[3] * d * d; });
    return { A: A, yb: yb, I: I, H: H, W: W };
  }
  GeoWidget.register('ch04_cong_thuc_uon', function (ui, el) {
    var D = { s: 'T', M: 3 };
    var st = Object.assign({}, D);
    var sel = ui.select({ label: 'Mặt cắt', value: st.s, options: Object.keys(SEC).map(function (k) { return [k, SEC[k].name]; }), onChange: function (v) { st.s = v; redraw(); } });
    var sm = ui.slider({ label: 'Mômen uốn M (căng thớ dưới)', min: 0, max: 20, step: 0.1, value: st.M, decimals: 1, unit: 'kN·m', onInput: function (v) { st.M = v; redraw(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st = Object.assign({}, D); sel.value = st.s; sm.set(st.M); redraw(); }, 'btn secondary');
    var out = ui.readout([['y', 'Trọng tâm cách đáy ȳ'], ['I', 'Mômen quán tính I'], ['t', 'σ thớ trên'], ['b', 'σ thớ dưới'], ['S', 'Môđun chống uốn S = I/c_max']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 3.2, 6, -3.2], axis: false, grid: false, keepAspect: false, ratio: 0.6, maxH: 380,
      hint: 'Trái: mặt cắt và trục trung hòa. Phải: σ theo chiều cao (thang cố định 100 MPa)', aria: 'Mặt cắt dầm và biểu đồ ứng suất pháp' });
    function calc() {
      var p = props(SEC[st.s].r), Mm = st.M * 1e6;
      return { p: p, top: -Mm * (p.H - p.yb) / p.I, bot: Mm * p.yb / p.I };
    }
    function draw(board, C) {
      var M = GeoWidget.mech(board, C), r = calc(), p = r.p, s = Math.min(4.6 / p.H, 4.4 / (2 * p.W));
      var Y = function (y) { return (y - p.H / 2) * s; }, X = function (x) { return -3.2 + x * s; };
      SEC[st.s].r.forEach(function (q) { M.poly([[X(q[0]), Y(q[1])], [X(q[0] + q[2]), Y(q[1])], [X(q[0] + q[2]), Y(q[1] + q[3])], [X(q[0]), Y(q[1] + q[3])]], { fill: C.fillBlue, color: C.text, width: 1.3 }); });
      M.line([X(-p.W) - 0.3, Y(p.yb)], [1.2, Y(p.yb)], { color: C.orange, width: 1.5, dash: 2 });
      M.dot([X(0), Y(p.yb)], { color: C.orange, size: 3 });
      M.text([X(-p.W) - 0.35, Y(p.yb) + 0.25], 'TTH', { color: C.orange, size: 11, ax: 'left' });
      var x0 = 3.2, k = 2.4 / 100, cl = function (v) { return Math.max(-2.7, Math.min(2.7, v)); };
      M.line([x0, Y(0) - 0.2], [x0, Y(p.H) + 0.2], { color: C.muted, width: 1 });
      M.poly([[x0, Y(p.yb)], [x0 + cl(r.top * k), Y(p.H)], [x0, Y(p.H)]], { fill: M.heat(-0.7), color: C.blue, width: 1.5 });
      M.poly([[x0, Y(p.yb)], [x0 + cl(r.bot * k), Y(0)], [x0, Y(0)]], { fill: M.heat(0.7), color: C.orange, width: 1.5 });
      M.text([x0 + cl(r.top * k) - 0.1, Y(p.H) + 0.25], GeoWidget.fmt(r.top, 1) + ' MPa', { color: C.blue, size: 12, ax: 'right' });
      M.text([x0 + cl(r.bot * k) + 0.1, Y(0) - 0.25], '+' + GeoWidget.fmt(r.bot, 1) + ' MPa', { color: C.orange, size: 12, ax: 'left' });
      if (Math.abs(r.top * k) > 2.7 || Math.abs(r.bot * k) > 2.7) M.text([x0, -3], 'biểu đồ bị cắt bớt (vượt thang)', { color: C.muted, size: 11 });
    }
    function redraw() {
      var r = calc(), p = r.p;
      out('y', GeoWidget.fmt(p.yb, 1) + ' mm');
      out('I', GeoWidget.fmt(p.I / 1e6, 3) + '·10⁶ mm⁴');
      out('t', GeoWidget.fmt(r.top, 1) + ' MPa' + (r.top < 0 ? ' (nén)' : ''));
      out('b', (r.bot > 0 ? '+' : '') + GeoWidget.fmt(r.bot, 1) + ' MPa' + (r.bot > 0 ? ' (kéo)' : ''));
      out('S', GeoWidget.fmt(p.I / Math.max(p.yb, p.H - p.yb) / 1e3, 1) + '·10³ mm³');
      if (B) B.build(draw);
    }
    redraw();
    el.__debug = function () { return { st: st, r: calc() }; };
  });
})();
