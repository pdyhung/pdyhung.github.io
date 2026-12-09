/* ch08_quan_he_an — đường cong ẩn x² + xy + y² = k: điểm P chạy theo tham số, tiếp tuyến, dy/dx = −(2x + y)/(x + 2y) */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  GeoWidget.register('ch08_quan_he_an', function (ui, el) {
    var D = { k: 12, t: 40 };
    var st = { k: D.k, t: D.t };
    var pt = function (deg) {
      var t = deg * Math.PI / 180, u = Math.sqrt(2 * st.k / 3) * Math.cos(t), v = Math.sqrt(2 * st.k) * Math.sin(t);
      return [(u + v) / Math.SQRT2, (u - v) / Math.SQRT2];
    };
    var sk = ui.slider({ label: 'Hằng số k trong x² + xy + y² = k', min: 3, max: 27, step: 0.5, value: st.k, decimals: 1, onInput: function (v) { st.k = v; rescale(); } });
    var st_ = ui.slider({ label: 'Vị trí điểm P trên đường cong (độ)', min: 0, max: 360, step: 1, value: st.t, decimals: 0, onInput: function (v) { st.t = v; refresh(); } });
    var row = ui.row();
    ui.button(row, 'Tiếp tuyến ngang', function () { st.t = tHor(); st_.set(st.t); refresh(); }, 'btn');
    ui.button(row, 'Tiếp tuyến đứng', function () { st.t = tVer(); st_.set(st.t); refresh(); }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { st.k = D.k; st.t = D.t; sk.set(st.k); st_.set(st.t); rescale(); }, 'btn secondary');
    /* tiếp tuyến ngang khi y = −2x: tìm tham số bằng quét số */
    function scan(cond) { var best = 0, bv = 1e9, d; for (var i = 0; i <= 3600; i++) { d = i / 10; var p = pt(d); var v = Math.abs(cond(p[0], p[1])); if (v < bv) { bv = v; best = d; } } return best; }
    function tHor() { return scan(function (x, y) { return 2 * x + y; }); }
    function tVer() { return scan(function (x, y) { return x + 2 * y; }); }
    var out = ui.readout([['p', 'Điểm P (x ; y)'], ['e', 'Kiểm tra x² + xy + y²'], ['n', 'Tử số 2x + y và mẫu x + 2y'], ['s', 'Hệ số góc y′ = −(2x + y)/(x + 2y)'], ['t', 'Tiếp tuyến tại P'], ['sp', 'Điểm có tiếp tuyến ngang / đứng']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5.5, 7, -5.5], axis: true, grid: true, aria: 'Đường cong x² + xy + y² = k, điểm P và tiếp tuyến tại P' });
    function R() { return Math.sqrt(4 * st.k / 3); }
    function rescale() { var m = Math.max(5, R() * 1.35); if (B && B.board) B.board.setBoundingBox([-m * 1.27, m, m * 1.27, -m], false); if (B) B.build(draw); refresh(); }
    function refresh() {
      var p = pt(st.t), x = p[0], y = p[1], a = 2 * x + y, b = x + 2 * y;
      out('p', '(' + F(x, 3) + ' ; ' + F(y, 3) + ')'); out('e', F(x * x + x * y + y * y, 3) + ' = k = ' + F(st.k, 1));
      out('n', F(a, 3) + ' và ' + F(b, 3));
      out('s', Math.abs(b) < 1e-3 ? 'không xác định (mẫu bằng 0)' : F(-a / b, 3));
      out('t', Math.abs(b) < 0.02 ? 'tiếp tuyến thẳng đứng' : (Math.abs(a) < 0.02 ? 'tiếp tuyến nằm ngang' : 'tiếp tuyến xiên'));
      var q = Math.sqrt(st.k / 3);
      out('sp', 'ngang: (' + F(q, 2) + ' ; ' + F(-2 * q, 2) + '), (' + F(-q, 2) + ' ; ' + F(2 * q, 2) + '); đứng: (' + F(2 * q, 2) + ' ; ' + F(-q, 2) + '), (' + F(-2 * q, 2) + ' ; ' + F(q, 2) + ')');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('curve', [function (d) { return pt(d)[0]; }, function (d) { return pt(d)[1]; }, 0, 360], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      var q = function () { return Math.sqrt(st.k / 3); };
      [[1, -2], [-1, 2]].forEach(function (s) { board.create('point', [function () { return s[0] * q(); }, function () { return s[1] * q(); }], { name: '', size: 4, color: C.green, fixed: true, withLabel: false, showInfobox: false }); });
      [[2, -1], [-2, 1]].forEach(function (s) { board.create('point', [function () { return s[0] * q(); }, function () { return s[1] * q(); }], { name: '', size: 4, color: C.purple, fixed: true, withLabel: false, showInfobox: false }); });
      var P = board.create('point', [function () { return pt(st.t)[0]; }, function () { return pt(st.t)[1]; }], { name: 'P', size: 5, color: C.orange, label: { offset: [8, 10] } });
      P.on('drag', function () { var u = (P.X() + P.Y()) / Math.SQRT2, v = (P.X() - P.Y()) / Math.SQRT2; var d = Math.atan2(v / Math.sqrt(2 * st.k), u / Math.sqrt(2 * st.k / 3)) * 180 / Math.PI; st.t = Math.round(((d % 360) + 360) % 360); st_.set(st.t); P.moveTo(pt(st.t)); refresh(); });
      board.create('line', [P, [function () { var p = pt(st.t); return p[0] + (p[0] + 2 * p[1]); }, function () { var p = pt(st.t); return p[1] - (2 * p[0] + p[1]); }]], { strokeColor: C.orange, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      refresh();
    }
    rescale();
    el.__debug = function () { return st; };
  });
})();
