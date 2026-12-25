/* ch02_b2 — Mối hàn xiên: xoay đường hàn trên bình, điểm trên vòng tròn Mohr. */
(function () {
  'use strict';
  var D = Math.PI / 180;
  GeoWidget.register('ch02_b2', function (ui, el) {
    var dau = { b: 60, p: 1.5, D: 600, t: 6, cp: 100 }, st = Object.assign({}, dau), B, s = {};
    function so(x, d) { return CO.s(x, d == null ? 2 : d); }
    s.b = ui.slider({ label: 'Góc đường hàn β (so với trục)', min: 0, max: 90, step: 1, value: st.b, unit: '°', onInput: function (v) { st.b = v; ve(); } });
    s.p = ui.slider({ label: 'Áp suất dư p', min: 0, max: 5, step: 0.05, value: st.p, decimals: 2, unit: 'MPa', onInput: function (v) { st.p = v; ve(); } });
    s.D = ui.slider({ label: 'Đường kính D', min: 100, max: 2000, step: 10, value: st.D, unit: 'mm', onInput: function (v) { st.D = v; ve(); } });
    s.t = ui.slider({ label: 'Chiều dày t', min: 2, max: 40, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; ve(); } });
    s.cp = ui.slider({ label: 'σn cho phép của mối hàn', min: 10, max: 200, step: 1, value: st.cp, unit: 'MPa', onInput: function (v) { st.cp = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); Object.keys(s).forEach(function (k) { s[k].set(st[k]); }); ve(); }, 'btn secondary');
    var out = ui.readout([['dt', 'D/t'], ['a', 'σd ; σv (MPa)'], ['sn', 'σn trên mối hàn (MPa)'], ['tau', '|τnt| trên mối hàn (MPa)'], ['bm', 'β nhỏ nhất để đạt'], ['kl', 'Kết luận']]);
    B = GeoWidget.board2d(ui, { bbox: [-7, 6.6, 7, -5.4], ratio: 0.95, maxH: 620, aria: 'Mối hàn trên bình và vòng tròn Mohr', hint: 'Đổi β để xoay đường hàn' });
    function tinh() {
      var a = XO.binhTru(st.p, st.D, st.t), r = VL.rot(XO.phanToBinh(st.p, st.D, st.t), st.b - 90);
      return { a: a, sn: r.x, tau: Math.abs(r.xy) };
    }
    function bmin() {
      var a = tinh().a.sd; if (a * 2 <= st.cp + 1e-9) return 'mọi góc đều đạt';
      if (a > st.cp + 1e-9) return 'không góc nào đạt';
      return so(Math.acos(Math.sqrt(st.cp / a - 1)) / D, 1) + '°';
    }
    function ve() {
      var r = tinh();
      out('dt', so(r.a.tiso, 1) + (r.a.tiso >= 20 ? '' : ' (< 20: thành dày)'));
      out('a', so(r.a.sd, 1) + ' ; ' + so(r.a.sv, 1));
      out('sn', so(r.sn)); out('tau', so(r.tau)); out('bm', bmin());
      out('kl', r.sn <= st.cp + 1e-9 ? 'Đạt' : 'Vượt cho phép');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var L = 6, R = 1.6, cy = 3.9;
      CO.draw(board, XO.shape.capsule([0, cy], L, R), { color: C.text, fill: C.blue, opacity: 0.1, width: 2 });
      /* đường hàn: đoạn thẳng qua tâm, cắt trong dải |y| <= R */
      CO.draw(board, function () {
        var a = st.b * D, h = Math.min(R / Math.max(Math.sin(a), 1e-6), 2.9), c = Math.cos(a), k = Math.sin(a);
        return [[[-h * c, cy - h * k], [h * c, cy + h * k]]];
      }, { color: C.red, width: 5 });
      CO.draw(board, [[[0, cy], [2.6, cy]]], { color: C.muted, width: 1.2, dash: 2 });
      CO.draw(board, function () { return st.b > 2 ? CO.shape.arc([0, cy], 0.9, 0, st.b) : []; }, { color: C.red, width: 1.6 });
      CO.text(board, function () { return [1.35 * Math.cos(st.b * D / 2), cy + 1.35 * Math.sin(st.b * D / 2)]; }, function () { return 'β = ' + so(st.b, 0) + '°'; }, C.red, { anchorX: 'left', fontSize: 14 });
      CO.text(board, [-3.6, cy + 2.2], 'trục x: dọc bình', C.muted, { fontSize: 13, anchorX: 'left' });
      /* Mohr: trục sigma ngang; tau dương hướng xuống */
      var k = function () { return 11 / Math.max(tinh().a.sv, 1e-6); }, x0 = -5.6, y0 = -2.2;
      var X = function (v) { return x0 + k() * v; };
      CO.draw(board, [[[x0 - 0.4, y0], [6.4, y0]]], { color: C.muted, width: 1.3 });
      CO.draw(board, [[[x0, 1.0], [x0, -4.5]]], { color: C.muted, width: 1.3 });
      CO.text(board, [6.6, y0 + 0.35], 'σ', C.muted); CO.text(board, [x0 - 0.35, -4.5], 'τ', C.muted);
      var c = function () { var a = tinh().a; return [X((a.sd + a.sv) / 2), y0]; };
      var rr = function () { var a = tinh().a; return k() * (a.sv - a.sd) / 2; };
      CO.draw(board, function () { return CO.shape.circle(c(), rr()); }, { color: C.purple, width: 2 });
      var P = function () { var q = VL.rot(XO.phanToBinh(st.p, st.D, st.t), st.b - 90); return [X(q.x), y0 - k() * q.xy]; };
      CO.draw(board, function () { return [[c(), P()]]; }, { color: C.red, width: 2.4 });
      board.create('point', [function () { return P()[0]; }, function () { return P()[1]; }], { name: '', size: 4, fixed: true, color: C.red, fillColor: C.red, strokeColor: C.red });
      [['sd', 'σd', C.blue], ['sv', 'σv', C.green]].forEach(function (q) {
        board.create('point', [function () { return X(tinh().a[q[0]]); }, y0], { name: '', size: 3, fixed: true, fillColor: q[2], strokeColor: q[2] });
        CO.text(board, function () { return [X(tinh().a[q[0]]), y0 + 0.45]; }, function () { return q[1] + ' = ' + so(tinh().a[q[0]], 1); }, q[2], { fontSize: 13 });
      });
      CO.text(board, function () { var q = P(); return [q[0] + 0.15, q[1] + (q[1] > y0 + 0.3 ? 0.5 : -0.45)]; }, 'N', C.red, { fontSize: 15, anchorX: 'left' });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return Object.assign({}, st, tinh()); };
  });
})();
