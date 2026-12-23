/* ch01_thuyen.js — Thuyền qua sông. Trục x dọc bờ (chiều nước chảy), trục y vuông góc với bờ.
   Mũi thuyền chếch góc α ngược dòng so với phương vuông góc bờ:
   v = v_thuyền + v_nước = (c − b·sin α; b·cos α); thời gian w/(b·cos α); độ dạt = (c − b·sin α)·thời gian. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };

  GeoWidget.register('ch01_thuyen', function (ui, el) {
    var st = { b: 4, c: 3, alpha: 0, w: 120, T: 0, play: false }, last = 0;
    function change(k) { return function (v) { st[k] = v; st.T = 0; st.play = false; B.build(draw); }; }
    var sl = {
      b: ui.slider({ label: 'Tốc độ thuyền so với nước', unit: 'm/s', min: 1, max: 10, step: 0.1, value: st.b, decimals: 1, onInput: change('b') }),
      c: ui.slider({ label: 'Tốc độ dòng nước', unit: 'm/s', min: 0, max: 8, step: 0.1, value: st.c, decimals: 1, onInput: change('c') }),
      alpha: ui.slider({ label: 'Góc chếch ngược dòng α', unit: '°', min: -60, max: 75, step: 0.1, value: st.alpha, decimals: 1, onInput: change('alpha') }),
      w: ui.slider({ label: 'Bề rộng sông', unit: 'm', min: 50, max: 300, step: 5, value: st.w, decimals: 0, onInput: change('w') })
    };
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { if (st.T >= sol().time) st.T = 0; st.play = true; last = 0; }, 'btn');
    ui.button(row, '↺ Đặt lại', function () { Object.assign(st, { b: 4, c: 3, alpha: 0, w: 120, T: 0, play: false }); Object.keys(sl).forEach(function (k) { sl[k].set(st[k]); }); B.build(draw); }, 'btn secondary');
    ui.button(row, 'Chọn α để sang thẳng', function () {
      var a = straight(); if (a == null || a > 75) return;
      sl.alpha.set(a); st.alpha = Math.asin(st.c / st.b) * 180 / Math.PI; st.T = 0; st.play = false; B.build(draw);
    }, 'btn secondary');
    var out = ui.readout([['v', 'Vận tốc so với bờ'], ['s', 'Tốc độ so với bờ'], ['t', 'Thời gian qua sông'], ['d', 'Độ dạt theo dòng'], ['a', 'Góc α để sang thẳng'], ['now', 'Vị trí thuyền']]);
    var B = GeoWidget.board2d(ui, { bbox: [-100, 160, 200, -40], axis: false, grid: false, aria: 'Thuyền qua sông: vectơ vận tốc thuyền, dòng nước và tổng', hint: 'Bấm ▶ để thuyền chạy · Đổi các ô số để xem vectơ tổng' });

    function straight() { return st.c < st.b ? Math.asin(st.c / st.b) * 180 / Math.PI : null; }
    function sol() {
      var a = st.alpha * Math.PI / 180, boat = [-st.b * Math.sin(a), st.b * Math.cos(a)], v = [boat[0] + st.c, boat[1]], time = st.w / v[1];
      return { boat: boat, v: v, time: time, drift: v[0] * time };
    }
    function refresh() {
      var s = sol(), a = straight();
      out('v', '(' + f(s.v[0]) + '; ' + f(s.v[1]) + ') m/s'); out('s', f(Math.hypot(s.v[0], s.v[1])) + ' m/s');
      out('t', f(s.time) + ' s'); out('d', f(s.drift) + ' m');
      out('a', a == null ? 'không có (nước chảy quá nhanh)' : f(a) + '°');
      pos();
    }
    function pos() { var s = sol(); out('now', '(' + f(s.v[0] * st.T) + '; ' + f(s.v[1] * st.T) + ') m'); }
    function draw(board, C) {
      var s = sol(), w = st.w, k = 0.42 * w / Math.max(st.b, st.c), far = Math.max(6 * w, 3 * Math.abs(s.drift));
      var x0 = Math.min(-0.65 * w, s.drift - 0.4 * w), x1 = Math.max(0.95 * w, s.drift + 0.5 * w);
      board.setBoundingBox([x0, 1.32 * w, x1, -0.3 * w], true);
      function hid(fx, fy) { return board.create('point', [fx, fy], { visible: false, withLabel: false }); }
      function seg(p, q, color, o) { return board.create('segment', [p, q], Object.assign({ strokeColor: color, highlightStrokeColor: color, strokeWidth: 3, fixed: true }, o || {})); }
      function txt(x, y, t, color, ax) { board.create('text', [x, y, t], { color: color, fixed: true, anchorX: ax || 'middle' }); }
      board.create('polygon', [[-far, 0], [far, 0], [far, w], [-far, w]], { fillColor: C.fillBlue, borders: { visible: false }, vertices: { visible: false }, highlight: false, fixed: true, withLabel: false });
      seg([-far, 0], [far, 0], C.muted); seg([-far, w], [far, w], C.muted);
      seg([0, 0], [0, w], C.muted, { dash: 2, strokeWidth: 1 });
      seg([0, 0], [s.drift, w], C.green, { dash: 2, strokeWidth: 2 });
      if (Math.abs(s.drift) > 0.02 * w) {
        seg([0, 1.05 * w], [s.drift, 1.05 * w], C.red, { strokeWidth: 3 });
        txt(s.drift / 2, 1.14 * w, 'dạt ' + f(Math.abs(s.drift)) + ' m', C.red);
      } else txt(0, 1.14 * w, 'sang thẳng', C.green);
      txt(-0.14 * w, -0.07 * w, 'A', C.text);
      var bx = function () { return s.v[0] * st.T; }, by = function () { return s.v[1] * st.T; };
      var Q = hid(bx, by);
      function tip(u) { return hid(function () { return bx() + k * u[0]; }, function () { return by() + k * u[1]; }); }
      var Tb = tip(s.boat), Tv = tip(s.v), Tc = tip([st.c, 0]);
      LA.arrow(board, Q, Tb, C.blue);
      if (st.c > 0) { LA.arrow(board, Tb, Tv, C.orange); LA.arrow(board, Q, Tc, C.orange, { strokeOpacity: 0.4 }); }
      LA.arrow(board, Q, Tv, C.green, { strokeWidth: 4 });
      // thân thuyền quay theo hướng mũi
      var a = st.alpha * Math.PI / 180, e = [-Math.sin(a), Math.cos(a)], n = [e[1], -e[0]], L = 0.075 * w;
      var hull = [[1.5, 0], [0.5, 0.55], [-1, 0.45], [-1, -0.45], [0.5, -0.55]].map(function (q) {
        return hid(function () { return bx() + L * (q[0] * e[0] + q[1] * n[0]); }, function () { return by() + L * (q[0] * e[1] + q[1] * n[1]); });
      });
      board.create('polygon', hull, { fillColor: C.text, fillOpacity: 0.55, borders: { strokeColor: C.text, strokeWidth: 1.5 }, vertices: { visible: false }, highlight: false, fixed: true, withLabel: false });
      refresh();
    }
    ui.loop(function (t) {
      if (!st.play) { last = 0; return; }
      var end = sol().time;
      if (last) st.T = Math.min(end, st.T + end * (t - last) / 5000);   // cả chuyến chiếu trong 5 giây
      last = t; if (st.T >= end) st.play = false;
      if (B && B.board) B.board.update(); pos();
    });
    var key = document.createElement('div'); key.className = 'ctl'; key.style.fontSize = '14px';
    key.innerHTML = 'Xanh dương: vận tốc thuyền so với nước · Cam: vận tốc dòng nước · Xanh lá: vận tốc so với bờ (tổng)'; ui.side.appendChild(key);
    if (B) B.build(draw); else refresh();
    el.__debug = function () { return st; };
  });
})();
