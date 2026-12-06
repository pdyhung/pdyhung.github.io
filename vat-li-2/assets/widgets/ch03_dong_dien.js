/* ch03_dong_dien.js — Hạt tải trôi trong dây dẫn: I = n·q·v_d·A. */
(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  function sci(x) {
    if (!isFinite(x) || x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (+m.toFixed(2) >= 10) { m /= 10; e++; }
    return f(m, 2) + '·10' + String(e).split('').map(function (c) { return SUP[c] || c; }).join('');
  }
  var E = 1.60e-19;
  GeoWidget.register('ch03_dong_dien', function (ui, el) {
    var D0 = { n: 8.5, A: 2, vd: 0.1 };
    var st = { n: D0.n, A: D0.A, vd: D0.vd, play: true, ph: 0, last: 0 };
    function I() { return st.n * 1e28 * E * st.vd * 1e-3 * st.A * 1e-6; }
    function hh() { return 0.5 * Math.sqrt(st.A); }
    var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    var dots = []; for (var i = 0; i < 70; i++) dots.push([rnd(), rnd()]);
    var s1 = ui.slider({ label: 'Mật độ hạt tải n', min: 1, max: 20, step: 0.1, value: st.n, decimals: 1, unit: '·10²⁸ m⁻³', onInput: function (v) { st.n = v; refresh(); } });
    var s2 = ui.slider({ label: 'Tiết diện dây A', min: 0.5, max: 5, step: 0.1, value: st.A, decimals: 1, unit: 'mm²', onInput: function (v) { st.A = v; refresh(); } });
    var s3 = ui.slider({ label: 'Tốc độ trôi v_d', min: 0.02, max: 0.5, step: 0.01, value: st.vd, decimals: 2, unit: 'mm/s', onInput: function (v) { st.vd = v; refresh(); } });
    var row = ui.row();
    var bp = ui.button(row, '⏸ Dừng', function () { st.play = !st.play; bp.textContent = st.play ? '⏸ Dừng' : '▶ Chạy'; });
    ui.button(row, '↺ Đặt lại', function () { st.n = D0.n; st.A = D0.A; st.vd = D0.vd; s1.set(D0.n); s2.set(D0.A); s3.set(D0.vd); refresh(); }, 'btn secondary');
    var out = ui.readout([['I', 'Cường độ dòng điện I'], ['vd', 'Tốc độ trôi v_d'], ['rate', 'Số electron qua tiết diện mỗi giây'], ['q', 'Điện lượng qua tiết diện trong 10 s'], ['t1', 'Thời gian một electron đi 1 m']]);
    var B = GeoWidget.board2d(ui, { bbox: [-7, 5, 7, -5], axis: false, grid: false, aria: 'Các electron trôi ngược chiều dòng điện trong dây dẫn', hint: 'Đổi n, A, v_d và xem I thay đổi · ⏸ để dừng hoạt ảnh' });
    function fit(cx, cy, w, h) {
      if (!B || !B.board) return;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (w / h > A) h = w / A; else w = h * A;
      B.board.setBoundingBox([cx - w / 2, cy + h / 2, cx + w / 2, cy - h / 2], true);
    }
    function refresh() {
      var i = I(), t = 1 / (st.vd * 1e-3);
      out('I', f(i) + ' A'); out('vd', f(st.vd) + ' mm/s');
      out('rate', sci(i / E) + ' hạt/s'); out('q', f(i * 10) + ' C');
      out('t1', t > 3600 ? f(t / 3600, 1) + ' giờ (' + f(t, 0) + ' s)' : f(t, 0) + ' s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var h = function () { return hh(); }, mh = function () { return -hh(); };
      board.create('polygon', [[-6, h], [6, h], [6, mh], [-6, mh]], { vertices: { visible: false }, borders: { strokeColor: C.muted, strokeWidth: 2 }, fillColor: C.fillBlue, highlight: false, fixed: true });
      board.create('segment', [[0, function () { return hh() + 0.3; }], [0, function () { return -hh() - 0.3; }]], { strokeColor: C.red, dash: 2, strokeWidth: 2, fixed: true, highlight: false });
      board.create('text', [0.25, function () { return hh() + 0.55; }, 'tiết diện A'], { color: C.red, fontSize: 13, fixed: true });
      dots.forEach(function (d, k) {
        board.create('point', [function () { return -6 + (((d[0] - st.ph) % 1) + 1) % 1 * 12; }, function () { return (d[1] * 2 - 1) * (hh() - 0.15); }],
          { size: 2, name: '', fixed: true, color: C.blue, highlight: false, visible: function () { return k < Math.round(st.n * 3); } });
      });
      board.create('arrow', [[-2.5, function () { return hh() + 1.5; }], [2.5, function () { return hh() + 1.5; }]], { strokeColor: C.orange, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [-1.8, function () { return hh() + 2.0; }, 'chiều dòng điện I (quy ước)'], { color: C.orange, fontSize: 13, fixed: true });
      board.create('arrow', [[2.5, function () { return -hh() - 1.5; }], [-2.5, function () { return -hh() - 1.5; }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('text', [-2.2, function () { return -hh() - 2.4; }, 'electron trôi ngược chiều dòng điện'], { color: C.green, fontSize: 13, fixed: true });
      fit(0, 0, 14, 10); refresh();
    }
    if (B) {
      B.build(draw);
      new ResizeObserver(function () { fit(0, 0, 14, 10); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.play) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.1, (now - st.last) / 1000); st.last = now;
        st.ph += dt * st.vd * 10 / 12; B.board.update();
      });
    }
    refresh();
    el.__debug = function () { return { n: st.n, A: st.A, vd: st.vd, I: I(), rate: I() / E }; };
  });
})();
