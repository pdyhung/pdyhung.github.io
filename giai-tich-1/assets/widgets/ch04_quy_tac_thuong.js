/* ch04_quy_tac_thuong — f = (ax + b)/(cx + d), f′ = (ad − bc)/(cx + d)² */
(function () {
  'use strict';
  var F = function (x, d) { return GeoWidget.fmt(x, d == null ? 3 : d); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };

  GeoWidget.register('ch04_quy_tac_thuong', function (ui, el) {
    var D = { a: 2, b: 1, c: 1, d: -1, x0: 2.5 };
    var st = { a: D.a, b: D.b, c: D.c, d: D.d, x0: D.x0 };
    var S = {};
    ['a', 'b', 'c', 'd'].forEach(function (k) {
      S[k] = ui.slider({ label: 'Hệ số ' + k + (k === 'd' ? ' (hằng số)' : ''), min: -4, max: 4, step: 0.5, value: st[k], decimals: 1, onInput: function (v) { st[k] = v; refresh(); } });
    });
    var sx = ui.slider({ label: 'Hoành độ x₀', min: -5, max: 5, step: 0.05, value: st.x0, decimals: 2, onInput: function (v) { st.x0 = v; place(); refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { Object.keys(D).forEach(function (k) { st[k] = D[k]; if (S[k]) S[k].set(st[k]); }); sx.set(st.x0); place(); refresh(); }, 'btn secondary');
    var out = ui.readout([['u', 'u(x₀) ; u′'], ['v', 'v(x₀) ; v′'], ['num', "Tử: u′v − uv′"], ['den', 'Mẫu: v²'], ['d', 'f′(x₀) = (u′v − uv′)/v²'], ['nm', 'Thương sai phân (h = 0,0001)'], ['sgn', 'Dấu của ad − bc']]);
    var B = GeoWidget.board2d(ui, { bbox: [-6, 6, 6, -6], axis: true, grid: true, keepAspect: false, aria: 'Đồ thị hàm phân thức bậc nhất và tiếp tuyến' });
    var Q;
    function u(x) { return st.a * x + st.b; }
    function v(x) { return st.c * x + st.d; }
    function f(x) { var w = v(x); return Math.abs(w) < 1e-9 ? NaN : u(x) / w; }
    function df(x) { var w = v(x); return Math.abs(w) < 1e-9 ? NaN : (st.a * w - u(x) * st.c) / (w * w); }
    function place() { if (Q) Q.moveTo([st.x0, 0]); }
    function refresh() {
      var x = st.x0, h = 0.0001, w = v(x), ok = Math.abs(w) > 1e-9;
      out('u', F(u(x), 3) + ' ; ' + F(st.a, 2)); out('v', F(w, 3) + ' ; ' + F(st.c, 2));
      if (!ok) { out('num', '—'); out('den', '0'); out('d', 'không xác định (v = 0)'); out('nm', '—'); }
      else {
        out('num', F(st.a, 2) + '·' + F(w, 3) + ' − ' + F(u(x), 3) + '·' + F(st.c, 2) + ' = ' + F(st.a * w - u(x) * st.c, 4));
        out('den', F(w * w, 4)); out('d', F(df(x), 4)); out('nm', F((f(x + h) - f(x - h)) / (2 * h), 4));
      }
      var k = st.a * st.d - st.b * st.c;
      out('sgn', 'ad − bc = ' + F(k, 2) + (k > 0 ? ' > 0: f đồng biến trên từng khoảng' : k < 0 ? ' < 0: f nghịch biến trên từng khoảng' : ' = 0: f là hằng số'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var cl = function (fn) { return function (x) { var y = fn(x); return Math.abs(y) > 40 ? NaN : y; }; };
      board.create('functiongraph', [cl(f), -6, 6], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
      board.create('line', [[function () { return Math.abs(st.c) > 1e-9 ? -st.d / st.c : NaN; }, 0], [function () { return Math.abs(st.c) > 1e-9 ? -st.d / st.c : NaN; }, 1]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.2, highlight: false, visible: true });
      Q = board.create('glider', [st.x0, 0, board.defaultAxes.x], { name: 'x₀', size: 5, color: C.orange, label: { offset: [6, -16] } });
      var P = board.create('point', [function () { return st.x0; }, function () { return f(st.x0); }], { name: '', size: 4, color: C.blue, fixed: true });
      board.create('segment', [Q, P], { strokeColor: C.blue, dash: 2, strokeWidth: 1.2, highlight: false });
      board.create('line', [[function () { return st.x0 - 1; }, function () { return f(st.x0) - df(st.x0); }], [function () { return st.x0 + 1; }, function () { return f(st.x0) + df(st.x0); }]], { strokeColor: C.orange, strokeWidth: 2, highlight: false });
      Q.on('drag', function () { st.x0 = clamp(+Q.X().toFixed(2), -5, 5); sx.set(st.x0); refresh(); });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return st; };
  });
})();
