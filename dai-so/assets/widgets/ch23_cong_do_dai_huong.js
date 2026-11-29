(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var D2R = Math.PI / 180;
  function deg(x, y) { var a = Math.atan2(y, x) / D2R; if (a < 0) a += 360; return Math.abs(a - 360) < 1e-9 ? 0 : a; }
  function vtxt(x, y) { return '(' + f(x) + '; ' + f(y) + ')'; }
  function pt(board, fx, fy) { return board.create('point', [fx, fy], { visible: false, fixed: true, name: '' }); }
  function arrow(board, p, q, col, w, dash) { return board.create('segment', [p, q], { strokeColor: col, strokeWidth: w || 3, lastArrow: { type: 2, size: 6 }, highlight: false, fixed: true, dash: dash || 0 }); }
  function label(board, fx, fy, ft, col) { return board.create('text', [fx, fy, ft], { color: col, fixed: true, fontSize: 14 }); }

  GeoWidget.register('ch23_cong_do_dai_huong', function (ui, el) {
    var D = { r1: 6, t1: 20, r2: 4, t2: 100 };
    var st = { r1: D.r1, t1: D.t1, r2: D.r2, t2: D.t2 };
    var s1 = ui.slider({ label: 'Độ dài |u|', min: 0, max: 8, step: 0.5, value: st.r1, decimals: 1, onInput: function (v) { st.r1 = v; refresh(); } });
    var s2 = ui.slider({ label: 'Góc hướng của u', min: 0, max: 360, step: 5, value: st.t1, decimals: 0, unit: '°', onInput: function (v) { st.t1 = v; refresh(); } });
    var s3 = ui.slider({ label: 'Độ dài |v|', min: 0, max: 8, step: 0.5, value: st.r2, decimals: 1, onInput: function (v) { st.r2 = v; refresh(); } });
    var s4 = ui.slider({ label: 'Góc hướng của v', min: 0, max: 360, step: 5, value: st.t2, decimals: 0, unit: '°', onInput: function (v) { st.t2 = v; refresh(); } });
    var row = ui.row();
    ui.button(row, '↺ Đặt lại', function () { st.r1 = D.r1; st.t1 = D.t1; st.r2 = D.r2; st.t2 = D.t2; s1.set(st.r1); s2.set(st.t1); s3.set(st.r2); s4.set(st.t2); refresh(); }, 'btn secondary');
    var out = ui.readout([['u', 'Tọa độ u'], ['v', 'Tọa độ v'], ['s', 'u + v = tổng hai tọa độ'], ['len', '|u + v|'], ['ang', 'Góc hướng của u + v']]);
    var B = GeoWidget.board2d(ui, { bbox: [-17, 17, 17, -17], axis: true, grid: true, aria: 'Cộng hai vectơ cho bằng độ dài và hướng' });
    function refresh() {
      var ux = st.r1 * Math.cos(st.t1 * D2R), uy = st.r1 * Math.sin(st.t1 * D2R), vx = st.r2 * Math.cos(st.t2 * D2R), vy = st.r2 * Math.sin(st.t2 * D2R);
      var sx = ux + vx, sy = uy + vy;
      if (Math.abs(sx) < 1e-9) sx = 0; if (Math.abs(sy) < 1e-9) sy = 0;
      out('u', vtxt(ux, uy)); out('v', vtxt(vx, vy)); out('s', vtxt(sx, sy));
      out('len', f(Math.hypot(sx, sy)));
      out('ang', sx === 0 && sy === 0 ? 'không xác định (tổng bằng vectơ-không)' : f(deg(sx, sy)) + '°');
      if (B) B.build(draw);
    }
    function draw(board, C) {
      var ux = st.r1 * Math.cos(st.t1 * D2R), uy = st.r1 * Math.sin(st.t1 * D2R), vx = st.r2 * Math.cos(st.t2 * D2R), vy = st.r2 * Math.sin(st.t2 * D2R);
      var O = pt(board, 0, 0), P = pt(board, ux, uy), S = pt(board, ux + vx, uy + vy);
      arrow(board, O, P, C.blue, 3);
      arrow(board, P, S, C.orange, 3);
      arrow(board, O, S, C.green, 4);
      label(board, ux / 2, uy / 2 - 0.9, 'u', C.blue);
      label(board, ux + vx / 2 + 0.3, uy + vy / 2 + 0.3, 'v', C.orange);
      label(board, (ux + vx) / 2 + 0.3, (uy + vy) / 2 - 0.9, 'u + v', C.green);
    }
    refresh();
    el.__debug = function () { return st; };
  });
})();
