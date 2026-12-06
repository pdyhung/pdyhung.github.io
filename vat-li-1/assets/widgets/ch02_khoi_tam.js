/* ch02_khoi_tam.js — Hệ ba chất điểm: khối tâm x_cm = Σm·x/Σm, y_cm = Σm·y/Σm; nội lực / ngoại lực. */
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

  GeoWidget.register('ch02_khoi_tam', function (ui, el) {
    var D0 = { m: [2, 3, 5], x: [1, 5, 3], y: [1, 2, 6] };
    var st = { m: D0.m.slice(), x: D0.x.slice(), y: D0.y.slice(), mode: 'none', F: 10, t: 0, playing: false, last: 0 };
    var TMAX = 2.5, nums = [];
    function M() { return st.m[0] + st.m[1] + st.m[2]; }
    function cmx() { return (st.m[0] * st.x[0] + st.m[1] * st.x[1] + st.m[2] * st.x[2]) / M(); }
    function cmy() { return (st.m[0] * st.y[0] + st.m[1] * st.y[1] + st.m[2] * st.y[2]) / M(); }
    function acm() { return st.mode === 'ngoai' ? st.F / M() : 0; }
    function dxcm() { return 0.5 * acm() * st.t * st.t; }
    function px(i) { return st.mode === 'noi' ? cmx() + (st.x[i] - cmx()) * (1 - 0.2 * st.t) : st.x[i] + dxcm(); }
    function py(i) { return st.mode === 'noi' ? cmy() + (st.y[i] - cmy()) * (1 - 0.2 * st.t) : st.y[i]; }
    var names = ['m₁', 'm₂', 'm₃'], sm = [];
    for (var i = 0; i < 3; i++) (function (i) {
      sm[i] = ui.slider({ label: 'Khối lượng ' + names[i], min: 1, max: 10, step: 0.5, value: st.m[i], decimals: 1, unit: 'kg', onInput: function (v) { st.m[i] = v; stop(); setSizes(); refresh(); } });
    })(i);
    var grp = ui.group('Tọa độ các chất điểm (m) — cũng kéo được trên hình');
    for (var j = 0; j < 3; j++) (function (j) {
      nums[j] = [
        ui.number({ label: 'x' + (j + 1), value: st.x[j], min: 0, max: 14, step: 0.1, onChange: function (v) { st.x[j] = v; stop(); P[j].moveTo([v, st.y[j]]); refresh(); } }, grp),
        ui.number({ label: 'y' + (j + 1), value: st.y[j], min: 0, max: 9, step: 0.1, onChange: function (v) { st.y[j] = v; stop(); P[j].moveTo([st.x[j], v]); refresh(); } }, grp)];
    })(j);
    ui.select({ label: 'Tác động lên hệ', value: 'none', options: [['none', 'Không tác động'], ['noi', 'Chỉ nội lực (các vật hút nhau)'], ['ngoai', 'Có ngoại lực F ngang']], onChange: function (v) { st.mode = v; stop(); refresh(); } });
    var sF = ui.slider({ label: 'Ngoại lực F', min: 0, max: 10, step: 0.5, value: st.F, decimals: 1, unit: 'N', onInput: function (v) { st.F = v; stop(); refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Chạy', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () {
      st.m = D0.m.slice(); st.x = D0.x.slice(); st.y = D0.y.slice(); st.t = 0; st.playing = false;
      for (var k = 0; k < 3; k++) { sm[k].set(D0.m[k]); nums[k][0].value = D0.x[k]; nums[k][1].value = D0.y[k]; P[k].moveTo([D0.x[k], D0.y[k]]); }
      setSizes(); refresh();
    }, 'btn secondary');
    var out = ui.readout([['M', 'Khối lượng cả hệ M'], ['sx', 'Σ m·x'], ['sy', 'Σ m·y'], ['cm', 'Khối tâm (x_cm ; y_cm)'], ['t', 'Thời gian t'], ['cmt', 'Khối tâm lúc t'], ['a', 'Gia tốc khối tâm a = F/M']]);
    var B = GeoWidget.board2d(ui, { bbox: [-1, 10, 15, -1.5], axis: true, grid: true, aria: 'Ba chất điểm có khối lượng khác nhau và khối tâm của hệ', hint: 'Kéo các chấm để đổi vị trí · Chọn nội lực / ngoại lực rồi bấm ▶' });
    var P = [];
    function stop() { st.t = 0; st.playing = false; }
    function setSizes() { for (var k = 0; k < 3; k++) if (P[k]) P[k].setAttribute({ size: 4 + 2 * Math.sqrt(st.m[k]) }); }
    function refresh() {
      var sx = 0, sy = 0; for (var k = 0; k < 3; k++) { sx += st.m[k] * st.x[k]; sy += st.m[k] * st.y[k]; }
      out('M', f(M()) + ' kg'); out('sx', f(sx) + ' kg·m'); out('sy', f(sy) + ' kg·m');
      out('cm', '(' + f(cmx()) + ' ; ' + f(cmy()) + ') m');
      out('t', f(st.t) + ' s'); out('cmt', '(' + f(cmx() + dxcm()) + ' ; ' + f(cmy()) + ') m'); out('a', f(acm()) + ' m/s²');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      var cols = [C.blue, C.orange, C.green];
      P = [];
      for (var k = 0; k < 3; k++) (function (k) {
        var p = board.create('point', [st.x[k], st.y[k]], { name: 'm' + (k + 1), size: 4 + 2 * Math.sqrt(st.m[k]), color: cols[k], label: { offset: [10, 10], fontSize: 13 } });
        p.on('drag', function () {
          st.x[k] = Math.max(0, Math.min(14, Math.round(p.X() * 10) / 10)); st.y[k] = Math.max(0, Math.min(9, Math.round(p.Y() * 10) / 10));
          p.moveTo([st.x[k], st.y[k]]); nums[k][0].value = st.x[k]; nums[k][1].value = st.y[k]; stop(); refresh();
        });
        P.push(p);
      })(k);
      for (var q = 0; q < 3; q++) (function (q) {
        board.create('point', [function () { return px(q); }, function () { return py(q); }], { name: '', size: function () { return 4 + 2 * Math.sqrt(st.m[q]); }, color: cols[q], fillOpacity: 0.55, fixed: true, highlight: false, visible: function () { return st.t > 0 && st.mode !== 'none'; } });
      })(q);
      board.create('segment', [[function () { return cmx(); }, function () { return cmy(); }], [function () { return cmx() + dxcm(); }, function () { return cmy(); }]], { strokeColor: C.red, strokeWidth: 2, dash: 2, fixed: true, highlight: false, visible: function () { return st.mode === 'ngoai' && st.t > 0; } });
      board.create('point', [function () { return cmx() + dxcm(); }, cmy], { name: 'khối tâm', face: 'cross', size: 8, color: C.red, strokeWidth: 3, fixed: true, label: { offset: [10, -16], fontSize: 13, strokeColor: C.red } });
      arr(board, [function () { return cmx() + dxcm(); }, function () { return cmy() + 0.001; }], [function () { return cmx() + dxcm() + (st.mode === 'ngoai' ? st.F * 0.25 : 0); }, cmy], C.purple, 4);
      fitBox(B, -1, 15, 4.2); refresh();
    }
    if (B) { B.build(draw); new ResizeObserver(function () { fitBox(B, -1, 15, 4.2); }).observe(ui.stage);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(TMAX, st.t + (now - st.last) / 1000); st.last = now;
        if (st.t >= TMAX) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { M: M(), xcm: cmx(), ycm: cmy(), t: st.t, mode: st.mode }; };
  });
})();
