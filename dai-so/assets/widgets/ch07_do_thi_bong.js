(function () {
  'use strict';
  var f = function (x, d) { return GeoWidget.fmt(x, d == null ? 2 : d); };
  var fin = function (v) { return isFinite(v) ? v : NaN; };
  function mk(name, cfg) {
    GeoWidget.register('ch07_do_thi_bong', function (ui, el) {
      var st = { t: cfg.t0, y: cfg.y0 };
      var s1 = ui.slider({ label: cfg.lt, min: cfg.tmin, max: cfg.tmax, step: cfg.dt, value: st.t, decimals: cfg.dec, onInput: function (v) { st.t = v; B.build(draw); } });
      var s2 = ui.slider({ label: cfg.ly, min: cfg.ymin, max: cfg.ymax, step: cfg.dy, value: st.y, decimals: 1, onInput: function (v) { st.y = v; B.build(draw); } });
      var row = ui.row();
      ui.button(row, '↺ Đặt lại', function () { st.t = cfg.t0; st.y = cfg.y0; s1.set(cfg.t0); s2.set(cfg.y0); B.build(draw); }, 'btn secondary');
      var out = ui.readout([['v', cfg.nameV], ['tr', 'Xu hướng tại thời điểm này'], ['mx', 'Cao nhất'], ['mn', 'Thấp nhất'], ['at', 'Các thời điểm đạt mức đã chọn'], ['ys', 'Ý nghĩa']]);
      var B = GeoWidget.board2d(ui, { bbox: cfg.bbox, axis: true, grid: true, keepAspect: false, aria: cfg.aria });
      function roots(y0) {
        var res = [], N = 2000, h = (cfg.tmax - cfg.tmin) / N, prev = cfg.f(cfg.tmin) - y0;
        for (var i = 1; i <= N; i++) {
          var x1 = cfg.tmin + i * h, cur = cfg.f(x1) - y0;
          if (prev === 0) res.push(x1 - h); else if (prev * cur < 0) { var lo = x1 - h, hi = x1; for (var k = 0; k < 50; k++) { var m = (lo + hi) / 2; if ((cfg.f(m) - y0) * prev > 0) lo = m; else hi = m; } res.push((lo + hi) / 2); }
          prev = cur;
        }
        if (prev === 0) res.push(cfg.tmax);
        return res;
      }
      function refresh() {
        var v = cfg.f(st.t), d = cfg.f(Math.min(cfg.tmax, st.t + 0.01)) - cfg.f(Math.max(cfg.tmin, st.t - 0.01));
        var xs = [];
        for (var i = 0; i <= 2000; i++) xs.push(cfg.f(cfg.tmin + (cfg.tmax - cfg.tmin) * i / 2000));
        out('v', f(v) + ' ' + cfg.uy);
        out('tr', Math.abs(d) < 1e-4 ? 'gần như đứng yên (đỉnh hoặc đáy)' : d > 0 ? 'đang tăng' : 'đang giảm');
        out('mx', f(Math.max.apply(null, xs)) + ' ' + cfg.uy); out('mn', f(Math.min.apply(null, xs)) + ' ' + cfg.uy);
        var r = roots(st.y);
        out('at', r.length ? r.map(function (x) { return f(x) + ' ' + cfg.ut; }).join('; ') : 'không có thời điểm nào');
        out('ys', cfg.meaning);
      }
      function draw(board, C) {
        board.create('functiongraph', [cfg.f, cfg.tmin, cfg.tmax], { strokeColor: C.blue, strokeWidth: 3, highlight: false });
        board.create('line', [[0, st.y], [1, st.y]], { strokeColor: C.purple, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        roots(st.y).forEach(function (x) { board.create('point', [x, st.y], { name: '', size: 4, color: C.purple, fixed: true, highlight: false }); });
        var v = cfg.f(st.t);
        board.create('segment', [[st.t, 0], [st.t, v]], { strokeColor: C.orange, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('point', [st.t, v], { name: '', size: 6, color: C.orange, fixed: true });
        board.create('text', [st.t + cfg.dx, v + cfg.dyy, '(' + f(st.t) + '; ' + f(v) + ')'], { color: C.text, fixed: true });
        refresh();
      }
      if (B) B.build(draw);
      refresh();
      el.__debug = function () { return st; };
    });
  }
  mk('ch07_do_thi_bong', {
    f: function (t) { return 2 + 8 * t - 5 * t * t; }, tmin: 0, tmax: (8 + Math.sqrt(104)) / 10, dt: 0.05, t0: 0.5, y0: 4, ymin: 0, ymax: 6, dy: 0.25, dec: 2,
    lt: 'Thời gian kể từ lúc ném t (giây)', ly: 'Độ cao cần tìm (mét)', nameV: 'Độ cao h(t)', uy: 'm', ut: 's', dx: 0.1, dyy: 0.5,
    bbox: [-0.2, 7, 2.2, -1], aria: 'Đồ thị độ cao quả bóng theo thời gian',
    meaning: 'Hoành độ: giây; tung độ: mét. Điểm đầu (0; 2): độ cao lúc ném; đỉnh: độ cao lớn nhất; giao với trục hoành: chạm đất.'
  });
})();
