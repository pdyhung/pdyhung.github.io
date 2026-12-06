/* ch02_chuyen_dong_tron.js — Chuyển động tròn đều: T = 2πr/v, a = v²/r (hướng vào tâm), F_ht = m v²/r. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  function fitBox(B, x0, x1, ym) {
    if (!B || !B.board) return;
    var A = B.board.canvasWidth / B.board.canvasHeight, w = x1 - x0, h = w / A;
    B.board.setBoundingBox([x0, ym + h / 2, x1, ym - h / 2], true);
  }
  function arr(board, p, q, col, w, dash, vis) {
    return board.create('arrow', [p, q], { strokeColor: col, strokeWidth: w || 3, fixed: true, highlight: false, dash: dash || 0, visible: vis === undefined ? true : vis });
  }
  function txt(board, x, y, s, col, fs) {
    return board.create('text', [x, y, s], { color: col, fontSize: fs || 13, fixed: true, highlight: false });
  }

  GeoWidget.register('ch02_chuyen_dong_tron', function (ui, el) {
    var D0 = { r: 2, v: 4, m: 1, sp: '1' };
    var st = { r: D0.r, v: D0.v, m: D0.m, sp: 1, th: 0, playing: false, last: 0, cut: false, cutT: 0, cutTh: 0, t: 0 };
    function T() { return 2 * Math.PI * st.r / st.v; }
    function a() { return st.v * st.v / st.r; }
    function w() { return st.v / st.r; }
    function pos() {
      if (!st.cut) return [st.r * Math.cos(st.th), st.r * Math.sin(st.th)];
      var d = st.cutT * st.v;   // đi thẳng theo tiếp tuyến
      return [st.r * Math.cos(st.cutTh) - Math.sin(st.cutTh) * d, st.r * Math.sin(st.cutTh) + Math.cos(st.cutTh) * d];
    }
    function vdir() { var q = st.cut ? st.cutTh : st.th; return [-Math.sin(q), Math.cos(q)]; }
    var sr = ui.slider({ label: 'Bán kính quỹ đạo r', min: 0.5, max: 5, step: 0.1, value: st.r, decimals: 1, unit: 'm', onInput: function (v) { st.r = v; reset(); } });
    var sv = ui.slider({ label: 'Tốc độ v', min: 0.5, max: 10, step: 0.1, value: st.v, decimals: 1, unit: 'm/s', onInput: function (v) { st.v = v; reset(); } });
    var sm = ui.slider({ label: 'Khối lượng m', min: 0.1, max: 5, step: 0.1, value: st.m, decimals: 1, unit: 'kg', onInput: function (v) { st.m = v; refresh(); } });
    var ssp = ui.select({ label: 'Tốc độ phát', value: '1', options: [['0.25', 'Chậm ×0,25'], ['1', 'Thật ×1'], ['3', 'Nhanh ×3']], onChange: function (v) { st.sp = +v; } });
    var row = ui.row();
    var pb = ui.button(row, '▶ Quay', function () { st.playing = !st.playing; st.last = 0; pb.textContent = st.playing ? '⏸ Tạm dừng' : '▶ Quay'; });
    ui.button(row, '✂ Đứt dây', function () { if (!st.cut) { st.cut = true; st.cutTh = st.th; st.cutT = 0; st.playing = true; pb.textContent = '⏸ Tạm dừng'; } });
    ui.button(row, '↺ Đặt lại', function () { st.r = D0.r; st.v = D0.v; st.m = D0.m; st.sp = 1; sr.set(D0.r); sv.set(D0.v); sm.set(D0.m); ssp.value = '1'; reset(); }, 'btn secondary');
    var out = ui.readout([['T', 'Chu kì T = 2πr/v'], ['f', 'Tần số f = 1/T'], ['w', 'Tốc độ góc ω = v/r'], ['a', 'Gia tốc hướng tâm a = v²/r'], ['F', 'Lực hướng tâm F = ma'], ['ang', 'Góc đã quay'], ['note', 'Mũi tên']]);
    var B = GeoWidget.board2d(ui, { bbox: [-8, 7, 8, -7], axis: false, grid: false, aria: 'Vật chuyển động tròn đều với vectơ vận tốc và gia tốc hướng tâm', hint: 'Đổi r, v rồi bấm ▶ · ✂ để xem vật bay theo tiếp tuyến khi dây đứt' });
    function reset() { st.th = 0; st.cut = false; st.cutT = 0; st.playing = false; pb.textContent = '▶ Quay'; fit(); refresh(); }
    function fit() { var h = Math.max(4.2, st.r * 1.45 + 1.2); fitBox(B, -h, h, 0); }
    function Lv() { return Math.min(3, 0.3 * st.v); }
    function La() { return Math.min(4.5, 0.12 * a()); }
    function refresh() {
      out('T', f(T()) + ' s'); out('f', f(1 / T()) + ' Hz'); out('w', f(w()) + ' rad/s'); out('a', f(a()) + ' m/s²'); out('F', f(st.m * a()) + ' N');
      out('ang', f(st.th / RAD % 360) + '°'); out('note', 'v xanh dương (độ dài ∝ v), a cam' + (0.12 * a() > 4.5 ? ' (rút gọn)' : ' (độ dài ∝ a)'));
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('circle', [[0, 0], function () { return st.r; }], { strokeColor: C.muted, strokeWidth: 2, dash: 2, fixed: true, highlight: false });
      board.create('point', [0, 0], { name: 'O', size: 3, color: C.muted, fixed: true, label: { offset: [6, -14], fontSize: 12 } });
      var px = function () { return pos()[0]; }, py = function () { return pos()[1]; };
      board.create('segment', [[0, 0], [px, py]], { strokeColor: C.muted, strokeWidth: 1.5, fixed: true, highlight: false, visible: function () { return !st.cut; } });
      arr(board, [px, py], [function () { return px() + vdir()[0] * Lv(); }, function () { return py() + vdir()[1] * Lv(); }], C.blue, 4);
      arr(board, [px, py], [function () { return px() - px() / Math.hypot(px(), py()) * La(); }, function () { return py() - py() / Math.hypot(px(), py()) * La(); }], C.orange, 4, 0, function () { return !st.cut; });
      board.create('point', [px, py], { name: '', size: 8, color: C.red, fixed: true, highlight: false });
      txt(board, function () { return px() + vdir()[0] * Lv() + 0.15; }, function () { return py() + vdir()[1] * Lv() + 0.15; }, 'v', C.blue, 15);
      txt(board, function () { return px() * 0.5 + 0.2; }, function () { return py() * 0.5 + 0.25; }, function () { return st.cut ? '' : 'a, F_ht'; }, C.orange, 13);
      fit(); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(fit).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        var dt = Math.min(0.1, (now - st.last) / 1000) * st.sp; st.last = now;
        if (st.cut) { st.cutT += dt; if (Math.hypot(pos()[0], pos()[1]) > 30) st.playing = false; }
        else { st.th += w() * dt; st.th %= 2 * Math.PI * 1000; }
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { r: st.r, v: st.v, m: st.m, T: T(), a: a(), F: st.m * a(), th: st.th, cut: st.cut }; };
  });
})();
