/* ch05_ham_an — tiếp tuyến của ellipse x²/a² + y²/b² = 1 bằng đạo hàm hàm ẩn */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var nd = function (fn, x) { var h = 1e-6; return (fn(x + h) - fn(x - h)) / (2 * h); };

  GeoWidget.register('ch05_ham_an', function (ui, el) {
    var st = { a: 4, b: 3, t: 53.13 };
    var grp = ui.group('Ellipse x²/a² + y²/b² = 1 (a = b là đường tròn)');
    var na = ui.number({ label: 'a', value: st.a, min: 0.5, max: 6, step: 0.5, onChange: function (v) { st.a = v; view(); } }, grp);
    var nb = ui.number({ label: 'b', value: st.b, min: 0.5, max: 4.5, step: 0.5, onChange: function (v) { st.b = v; view(); } }, grp);
    var st_ = ui.slider({ label: 'Tham số góc t', min: 0, max: 360, step: 0.5, value: st.t, decimals: 1, unit: '°', onInput: function (v) { st.t = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, 'Đường tròn a = b = 4', function () { st.a = 4; st.b = 4; na.value = 4; nb.value = 4; view(); }, 'btn secondary');
    ui.button(row, '↺ Đặt lại', function () { st.a = 4; st.b = 3; st.t = 53.13; na.value = 4; nb.value = 3; st_.set(st.t); view(); }, 'btn secondary');
    var out = ui.readout([['p', 'Điểm P(x₀; y₀)'], ['chk', 'Kiểm tra x₀²/a² + y₀²/b²'], ['f', 'dy/dx = −b²x / (a²y)'], ['par', 'dy/dx tính theo tham số (kiểm tra)'], ['tt', 'Tiếp tuyến: x·x₀/a² + y·y₀/b² = 1'], ['nm', 'Pháp tuyến có hệ số góc']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5, 7, -5], axis: true, grid: true, aria: 'Ellipse với tiếp tuyến tại điểm kéo được' });
    var Q;
    function rad() { return st.t * Math.PI / 180; }
    function pt() { return [st.a * Math.cos(rad()), st.b * Math.sin(rad())]; }
    function place() { if (Q) Q.moveTo(pt()); }
    function refresh() {
      var p = pt(), x = p[0], y = p[1], a = st.a, b = st.b;
      out('p', '(' + F(x, 3) + '; ' + F(y, 3) + ')');
      out('chk', F(x * x / (a * a) + y * y / (b * b), 4));
      if (Math.abs(y) < 1e-6) { out('f', 'không xác định (tiếp tuyến thẳng đứng)'); out('par', 'tiếp tuyến thẳng đứng'); out('nm', '0 (pháp tuyến nằm ngang)'); }
      else { var m = -(b * b * x) / (a * a * y); out('f', F(m, 4)); out('par', F(-b * Math.cos(rad()) / (a * Math.sin(rad())), 4)); out('nm', Math.abs(m) < 1e-9 ? 'không xác định (thẳng đứng)' : F(-1 / m, 4)); }
      out('tt', F(x / (a * a), 3) + '·x + ' + F(y / (b * b), 3) + '·y = 1');
      if (B && B.board) B.board.update();
    }
    function view() { if (B) B.build(draw); refresh(); place(); }
    function draw(board, C) {
      var cv = board.create('curve', [function (t) { return st.a * Math.cos(t); }, function (t) { return st.b * Math.sin(t); }, 0, 2 * Math.PI], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      Q = board.create('glider', [pt()[0], pt()[1], cv], { name: 'P', size: 5, color: C.orange, label: { offset: [8, 8] } });
      board.create('line', [Q, [function () { return Q.X() - st.a * Math.sin(rad()); }, function () { return Q.Y() + st.b * Math.cos(rad()); }]], { strokeColor: C.yellow, strokeWidth: 2, highlight: false });
      board.create('segment', [[0, 0], Q], { strokeColor: C.muted, dash: 2, strokeWidth: 1.2, highlight: false });
      Q.on('drag', function () { var t = Math.atan2(Q.Y() / st.b, Q.X() / st.a) * 180 / Math.PI; if (t < 0) t += 360; st.t = Math.round(t * 2) / 2; st_.set(st.t); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
