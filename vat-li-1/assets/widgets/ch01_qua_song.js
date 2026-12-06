/* ch01_qua_song.js — Vận tốc tương đối: thuyền qua sông.
   Hệ quy chiếu bờ: v(thuyền/bờ) = v(thuyền/nước) + v(nước/bờ). Trục x dọc theo dòng chảy, y vuông góc bờ. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var RAD = Math.PI / 180;
  GeoWidget.register('ch01_qua_song', function (ui, el) {
    var D0 = { d: 60, vb: 4, vw: 3, th: 0 };
    var st = { d: D0.d, vb: D0.vb, vw: D0.vw, th: D0.th, s: 0, playing: false, last: 0 };
    function vel() { return [st.vw - st.vb * Math.sin(st.th * RAD), st.vb * Math.cos(st.th * RAD)]; }
    function T() { var v = vel(); return st.d / v[1]; }
    var sd = ui.slider({ label: 'Bề rộng sông d', min: 20, max: 100, step: 1, value: st.d, decimals: 0, unit: 'm', onInput: function (v) { st.d = v; reset(); } });
    var sb = ui.slider({ label: 'Tốc độ thuyền so với nước', min: 1, max: 8, step: 0.1, value: st.vb, decimals: 1, unit: 'm/s', onInput: function (v) { st.vb = v; reset(); } });
    var sw = ui.slider({ label: 'Tốc độ dòng nước so với bờ', min: 0, max: 6, step: 0.1, value: st.vw, decimals: 1, unit: 'm/s', onInput: function (v) { st.vw = v; reset(); } });
    var sth = ui.slider({ label: 'Góc lái θ (dương: chếch ngược dòng)', min: -80, max: 80, step: 0.1, value: st.th, decimals: 1, unit: '°', onInput: function (v) { st.th = v; reset(); } });
    var row = ui.row();
    ui.button(row, '▶ Cho thuyền chạy', function () { st.s = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.d = D0.d; st.vb = D0.vb; st.vw = D0.vw; st.th = D0.th; sd.set(D0.d); sb.set(D0.vb); sw.set(D0.vw); sth.set(D0.th); reset(); }, 'btn secondary');
    var out = ui.readout([['v', 'Vận tốc thuyền so với bờ (độ lớn)'], ['comp', 'Thành phần (dọc dòng; ngang sông)'], ['ang', 'Hướng so với phương vuông góc bờ'], ['T', 'Thời gian qua sông'], ['drift', 'Độ trôi dọc bờ khi cập bến'], ['best', 'Góc lái để đi thẳng sang bờ bên kia']]);
    var B = GeoWidget.board2d(ui, { bbox: [-40, 80, 100, -20], aria: 'Thuyền qua sông với dòng nước chảy', hint: 'Đổi góc lái θ rồi bấm ▶ · Cuộn để phóng to' });
    function reset() { st.s = 0; st.playing = false; fit(); refresh(); }
    function fit() {
      if (!B || !B.board) return;
      var v = vel(), dr = v[0] * T();
      var lo = Math.min(-15, dr - 15), hi = Math.max(25, dr + 15);
      if (!(v[1] > 0) || !isFinite(dr)) { lo = -60; hi = 60; }
      lo = Math.max(lo, -400); hi = Math.min(hi, 400);
      var w = hi - lo, hgt = st.d + 40, A = B.board.canvasWidth / B.board.canvasHeight, c = (lo + hi) / 2, cy = (st.d + 10) / 2 - 15 + 10;
      if (w / hgt > A) hgt = w / A; else w = hgt * A;
      B.board.setBoundingBox([c - w / 2, cy + hgt / 2, c + w / 2, cy - hgt / 2], true);
    }
    function refresh() {
      var v = vel(), sp = Math.hypot(v[0], v[1]), t = T();
      out('v', f(sp) + ' m/s');
      out('comp', '(' + f(v[0]) + '; ' + f(v[1]) + ') m/s');
      out('ang', f(Math.atan2(v[0], v[1]) / RAD) + '° ' + (v[0] > 1e-9 ? '(lệch xuôi dòng)' : v[0] < -1e-9 ? '(lệch ngược dòng)' : '(vuông góc bờ)'));
      out('T', f(t) + ' s');
      out('drift', f(v[0] * t) + ' m ' + (v[0] > 1e-9 ? 'xuôi dòng' : v[0] < -1e-9 ? 'ngược dòng' : ''));
      out('best', st.vb > st.vw ? 'θ = ' + f(Math.asin(st.vw / st.vb) / RAD) + '°' : 'không được (thuyền chậm hơn dòng nước)');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var big = 2000;
      board.create('polygon', [[-big, 0], [big, 0], [big, function () { return st.d; }], [-big, function () { return st.d; }]], { fillColor: C.fillBlue, fillOpacity: 1, borders: { strokeColor: C.blue, strokeWidth: 2 }, vertices: { visible: false }, fixed: true, highlight: false, hasInnerPoints: false });
      for (var i = -6; i <= 12; i++) (function (i) {
        board.create('arrow', [[i * 25, function () { return st.d * 0.5; }], [function () { return i * 25 + Math.max(st.vw * 2.5, 0.01); }, function () { return st.d * 0.5; }]], { strokeColor: C.blue, strokeOpacity: 0.5, strokeWidth: 2, fixed: true, highlight: false, visible: function () { return st.vw > 0; } });
      })(i);
      board.create('text', [function () { return board.getBoundingBox()[0] + 2; }, function () { return st.d + 4; }, 'Bờ bên kia'], { color: C.muted, fontSize: 12, fixed: true });
      board.create('text', [function () { return board.getBoundingBox()[0] + 2; }, -5, 'Bờ xuất phát'], { color: C.muted, fontSize: 12, fixed: true });
      var bx = function () { return vel()[0] * T() * st.s; }, by = function () { return st.d * st.s; };
      board.create('segment', [[0, 0], [function () { return vel()[0] * T(); }, function () { return st.d; }]], { strokeColor: C.muted, dash: 2, strokeWidth: 1.5, fixed: true, highlight: false });
      var k = 6;  // 1 m/s ↔ 6 m trên hình
      board.create('arrow', [[bx, by], [function () { return bx() - st.vb * Math.sin(st.th * RAD) * k; }, function () { return by() + st.vb * Math.cos(st.th * RAD) * k; }]], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      board.create('arrow', [[function () { return bx() - st.vb * Math.sin(st.th * RAD) * k; }, function () { return by() + st.vb * Math.cos(st.th * RAD) * k; }], [function () { return bx() + vel()[0] * k; }, function () { return by() + vel()[1] * k; }]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false, visible: function () { return st.vw > 0; } });
      board.create('arrow', [[bx, by], [function () { return bx() + vel()[0] * k; }, function () { return by() + vel()[1] * k; }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('point', [bx, by], { name: 'Thuyền', size: 5, color: C.text, fixed: true, label: { offset: [-50, -12] } });
      var lg = function (n) { return function () { return -4 - 5.5 * n * (board.getBoundingBox()[1] - board.getBoundingBox()[3]) / 100; }; };
      var lx = function () { var b = board.getBoundingBox(); return b[2] - (b[2] - b[0]) * 0.36; };
      board.create('text', [lx, lg(0), '→ thuyền so với nước'], { color: C.orange, fontSize: 12, fixed: true });
      board.create('text', [lx, lg(1), '→ nước so với bờ'], { color: C.blue, fontSize: 12, fixed: true });
      board.create('text', [lx, lg(2), '→ thuyền so với bờ'], { color: C.green, fontSize: 12, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.s = Math.min(1, st.s + (now - st.last) / 4000); st.last = now;   // cả chuyến diễn ra trong 4 giây
        if (st.s >= 1) st.playing = false;
        B.board.update();
      });
    }
    refresh();
    el.__debug = function () { var v = vel(); return { d: st.d, vb: st.vb, vw: st.vw, th: st.th, vx: v[0], vy: v[1], T: T(), drift: v[0] * T() }; };
  });
})();
