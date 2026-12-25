/* ch02_b1 — Hệ số an toàn bình trụ: cột ứng suất so với giới hạn chảy. */
(function () {
  'use strict';
  var VAT = { thep: ['Thép kết cấu (250 MPa)', 250], cb300: ['Thép 300 MPa', 300], cb400: ['Thép 400 MPa', 400], nhom: ['Nhôm 6061-T6 (276 MPa)', 276] };
  GeoWidget.register('ch02_b1', function (ui, el) {
    var dau = { p: 1.2, D: 500, t: 5, vl: 'thep', n: 3.5 }, st = Object.assign({}, dau), B, s = {};
    function so(x, d) { return CO.s(x, d == null ? 2 : d); }
    s.p = ui.slider({ label: 'Áp suất dư p', min: 0, max: 10, step: 0.05, value: st.p, decimals: 2, unit: 'MPa', onInput: function (v) { st.p = v; ve(); } });
    s.D = ui.slider({ label: 'Đường kính D', min: 100, max: 2000, step: 10, value: st.D, unit: 'mm', onInput: function (v) { st.D = v; ve(); } });
    s.t = ui.slider({ label: 'Chiều dày t', min: 1, max: 50, step: 0.5, value: st.t, decimals: 1, unit: 'mm', onInput: function (v) { st.t = v; ve(); } });
    s.n = ui.slider({ label: 'Hệ số an toàn yêu cầu', min: 1, max: 6, step: 0.1, value: st.n, decimals: 1, onInput: function (v) { st.n = v; ve(); } });
    var sel = ui.select({ label: 'Vật liệu', value: st.vl, options: Object.keys(VAT).map(function (k) { return [k, VAT[k][0]]; }), onChange: function (v) { st.vl = v; ve(); } });
    ui.button(ui.row(), '↺ Đặt lại', function () { st = Object.assign({}, dau); s.p.set(st.p); s.D.set(st.D); s.t.set(st.t); s.n.set(st.n); sel.value = st.vl; ve(); }, 'btn secondary');
    var out = ui.readout([['dt', 'D/t'], ['sv', 'σ vòng (MPa)'], ['sd', 'σ dọc (MPa)'], ['n', 'n = σch/σv'], ['pm', 'p tối đa với n yêu cầu (MPa)'], ['tm', 't cần với n yêu cầu (mm)'], ['kl', 'Kết luận']]);
    B = GeoWidget.board2d(ui, { bbox: [-1, 11.6, 13, -2.8], keepAspect: false, ratio: 0.8, aria: 'Cột ứng suất so với giới hạn chảy', hint: 'Đổi số ở bảng bên để xem các cột' });
    function tinh() {
      var b = XO.binhTru(st.p, st.D, st.t), sy = VAT[st.vl][1];
      return { b: b, sy: sy, cp: sy / st.n, n: b.sv > 0 ? sy / b.sv : Infinity, pm: 2 * st.t * sy / (st.n * st.D), tm: st.n * st.p * st.D / (2 * sy) };
    }
    function ve() {
      var r = tinh();
      out('dt', so(r.b.tiso, 1) + (r.b.tiso >= 20 ? ' (thành mỏng)' : ' < 20: công thức không còn tin cậy'));
      out('sv', so(r.b.sv, 1)); out('sd', so(r.b.sd, 1));
      out('n', isFinite(r.n) ? so(r.n) : 'rất lớn (p = 0)');
      out('pm', so(r.pm)); out('tm', so(r.tm));
      out('kl', r.b.sv >= r.sy ? 'CHẢY DẺO' : r.n >= st.n - 1e-9 ? 'Đạt yêu cầu' : 'Không đạt');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var top = function () { var r = tinh(); return Math.max(r.sy, r.b.sv) * 1.12; };
      var Y = function (v) { return 9.6 * v / top(); };
      CO.draw(board, [[[0.4, 0], [11, 0]]], { color: C.text, width: 2 });
      [[1.2, 'sv', C.green, 'σ vòng'], [4.6, 'sd', C.blue, 'σ dọc']].forEach(function (q) {
        var h = function () { return Y(tinh().b[q[1]]); };
        CO.draw(board, function () { return [[[q[0], 0], [q[0], h()], [q[0] + 2.2, h()], [q[0] + 2.2, 0], [q[0], 0]]]; }, { color: q[2], fill: q[2], opacity: 0.3 });
        CO.text(board, function () { return [q[0] + 1.1, h() > 1.1 ? h() - 0.55 : h() + 0.55]; }, function () { return so(tinh().b[q[1]], 1); }, q[2], { fontSize: 15 });
        CO.text(board, [q[0] + 1.1, -0.8], q[3], q[2], { fontSize: 15 });
      });
      CO.draw(board, function () { var y = Y(tinh().sy); return [[[0.4, y], [9.2, y]]]; }, { color: C.red, width: 3 });
      CO.text(board, function () { return [9.4, Y(tinh().sy)]; }, function () { return 'σch = ' + tinh().sy; }, C.red, { anchorX: 'left' });
      CO.draw(board, function () { var y = Y(tinh().cp); return [[[0.4, y], [9.2, y]]]; }, { color: C.muted, width: 2, dash: 2 });
      CO.text(board, function () { return [9.4, Math.min(Y(tinh().cp), Y(tinh().sy) - 0.8)]; }, function () { return 'σch/n = ' + so(tinh().cp, 1); }, C.muted, { anchorX: 'left', fontSize: 13 });
      CO.text(board, [6, 11], function () { var r = tinh(); return isFinite(r.n) ? 'n = ' + so(r.n) : 'p = 0'; }, C.purple, { fontSize: 18 });
    }
    if (B) B.build(draw);
    ve();
    el.__debug = function () { return Object.assign({}, st, tinh()); };
  });
})();
