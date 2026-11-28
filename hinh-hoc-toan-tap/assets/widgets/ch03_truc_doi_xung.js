(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  function reg(n, r, a0) { var a = []; for (var i = 0; i < n; i++) { var t = (a0 + 360 * i / n) * Math.PI / 180; a.push([r * Math.cos(t), r * Math.sin(t)]); } return a; }
  var SHAPES = {
    cn: ['Hình chữ nhật', [[-3, -2], [3, -2], [3, 2], [-3, 2]]],
    vuong: ['Hình vuông', [[-2.5, -2.5], [2.5, -2.5], [2.5, 2.5], [-2.5, 2.5]]],
    thoi: ['Hình thoi', [[-3.5, 0], [0, -2.5], [3.5, 0], [0, 2.5]]],
    bh: ['Hình bình hành', [[-3, -1.5], [2, -1.5], [3, 1.5], [-2, 1.5]]],
    thang: ['Hình thang cân', [[-3, -1.5], [3, -1.5], [1.5, 1.5], [-1.5, 1.5]]],
    dieu: ['Hình diều', [[0, 3.5], [2, 1], [0, -2.5], [-2, 1]]],
    tg: ['Tam giác đều', reg(3, 3.8, 90)],
    nguGiac: ['Ngũ giác đều', reg(5, 3.8, 90)],
    lucGiac: ['Lục giác đều', reg(6, 3.8, 90)]
  };
  function center(P) { var x = 0, y = 0; P.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / P.length, y / P.length]; }
  function shift(P) { var c = center(P); return P.map(function (q) { return [q[0] - c[0], q[1] - c[1]]; }); }
  function refl(q, deg) { var t = 2 * deg * Math.PI / 180; return [q[0] * Math.cos(t) + q[1] * Math.sin(t), q[0] * Math.sin(t) - q[1] * Math.cos(t)]; }
  function rot(q, deg) { var t = deg * Math.PI / 180; return [q[0] * Math.cos(t) - q[1] * Math.sin(t), q[0] * Math.sin(t) + q[1] * Math.cos(t)]; }
  function same(P, Q) { return P.every(function (p) { return Q.some(function (q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-6; }); }); }
  function isAxis(P, deg) { return same(P.map(function (q) { return refl(q, deg); }), P); }
  function axes(P) {
    var res = [];
    for (var d = 0; d < 180; d++) if (isAxis(P, d)) res.push(d);
    return res;
  }
  function order(P) { var m = 1; for (var k = 2; k <= 12; k++) if (same(P.map(function (q) { return rot(q, 360 / k); }), P)) m = k; return m; }
  GeoWidget.register('ch03_truc_doi_xung', function (ui, el) {
    var D = { shape: 'cn', theta: 90, fold: 0 };
    var st = { shape: D.shape, theta: D.theta, fold: D.fold };
    var P = shift(SHAPES[st.shape][1]), AX = axes(P);
    var sel = ui.select({ label: 'Hình', value: st.shape, options: Object.keys(SHAPES).map(function (k) { return [k, SHAPES[k][0]]; }), onChange: function (v) { st.shape = v; P = shift(SHAPES[v][1]); AX = axes(P); if (AX.length) { st.theta = AX[0]; th.set(st.theta); kin.value = 1; } B.build(draw); } });
    var th = ui.slider({ label: 'Góc của đường gấp (qua tâm)', min: 0, max: 179, step: 1, value: st.theta, decimals: 0, unit: '°', onInput: function (v) { st.theta = Math.round(v); B.build(draw); } });
    var fo = ui.slider({ label: 'Gấp hình (0 = mở, 100 = gấp hết)', min: 0, max: 100, step: 1, value: st.fold, decimals: 0, unit: '%', onInput: function (v) { st.fold = v; B.build(draw); } });
    var g = ui.group('Chọn đúng trục đối xứng');
    var kin = ui.number({ label: 'Trục số k', value: 1, min: 1, max: 12, step: 1, onChange: function (v) { if (AX.length) { var k = ((Math.round(v) - 1) % AX.length); st.theta = AX[k]; th.set(st.theta); B.build(draw); } } }, g);
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.shape = D.shape; st.theta = D.theta; st.fold = D.fold; sel.value = D.shape; P = shift(SHAPES[D.shape][1]); AX = axes(P); th.set(D.theta); fo.set(0); kin.value = 1; B.build(draw); }, 'btn secondary');
    var out = ui.readout([['so', 'Số trục đối xứng'], ['dg', 'Các góc trục'], ['quay', 'Đối xứng quay (bậc)'], ['tam', 'Đối xứng tâm'], ['cur', 'Đường gấp hiện tại']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7.5, 7.5, 7.5, -7.5], axis: false, grid: false, aria: 'Hình phẳng và đường gấp để thử trục đối xứng' });
    function refresh() {
      out('so', AX.length + '');
      out('dg', AX.length ? AX.join('°, ') + '°' : 'không có');
      var m = order(P);
      out('quay', m > 1 ? m + ' (quay ' + f(360 / m) + '° thì trùng)' : 'không có');
      out('tam', same(P.map(function (q) { return [-q[0], -q[1]]; }), P) ? 'có (tâm là điểm giữa)' : 'không');
      out('cur', isAxis(P, st.theta) ? 'LÀ trục đối xứng: hai nửa trùng khít' : 'KHÔNG là trục đối xứng');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var cur = isAxis(P, st.theta);
      var A = board.create('polygon', P.map(function (q) { return board.create('point', q, { visible: false, fixed: true }); }), { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false } });
      var t = st.theta * Math.PI / 180, u = [Math.cos(t), Math.sin(t)], k = 1 - 2 * st.fold / 100;
      var Q = P.map(function (q) { var s = q[0] * u[0] + q[1] * u[1], h = [s * u[0], s * u[1]]; return [h[0] + k * (q[0] - h[0]), h[1] + k * (q[1] - h[1])]; });
      if (st.fold > 0) board.create('polygon', Q.map(function (q) { return board.create('point', q, { visible: false, fixed: true }); }), { fillColor: C.fillOrange, fillOpacity: 0.6, borders: { strokeColor: C.orange, strokeWidth: 2, dash: 2 }, vertices: { visible: false } });
      board.create('line', [[-7 * u[0], -7 * u[1]], [7 * u[0], 7 * u[1]]], { strokeColor: cur ? C.green : C.red, strokeWidth: 2.5, dash: 3, fixed: true, highlight: false });
      refresh();
    }
    if (B) B.build(draw);
    refresh();
    el.__debug = function () { return { st: st, axes: AX }; };
  });
})();
