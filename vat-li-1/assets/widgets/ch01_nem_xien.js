/* ch01_nem_xien.js — Ném xiên từ độ cao h0, bỏ qua sức cản, g = 9,8 m/s².
   x = v0 cosα · t ; y = h0 + v0 sinα · t − g t²/2. */
(function () {
  'use strict';
  var f = function (x) { return GeoWidget.fmt(x, 2); };
  var G = 9.8, RAD = Math.PI / 180;
  GeoWidget.register('ch01_nem_xien', function (ui, el) {
    var D0 = { v0: 20, al: 45, h0: 0, t: 1 };
    var st = { v0: D0.v0, al: D0.al, h0: D0.h0, t: D0.t, playing: false, last: 0, trace: true };
    function vx() { return st.v0 * Math.cos(st.al * RAD); }
    function vy0() { return st.v0 * Math.sin(st.al * RAD); }
    function T() { var u = vy0(); return (u + Math.sqrt(u * u + 2 * G * st.h0)) / G; }
    function tt() { return Math.min(st.t, T()); }
    function Px(t) { return vx() * t; }
    function Py(t) { return st.h0 + vy0() * t - G * t * t / 2; }
    function Hmax() { var u = vy0(); return st.h0 + (u > 0 ? u * u / (2 * G) : 0); }
    var s1 = ui.slider({ label: 'Tốc độ ném v₀', min: 1, max: 30, step: 0.5, value: st.v0, decimals: 1, unit: 'm/s', onInput: function (v) { st.v0 = v; fit(); refresh(); } });
    var s2 = ui.slider({ label: 'Góc ném α', min: 0, max: 90, step: 1, value: st.al, decimals: 0, unit: '°', onInput: function (v) { st.al = v; fit(); refresh(); } });
    var s3 = ui.slider({ label: 'Độ cao ban đầu h₀', min: 0, max: 30, step: 0.5, value: st.h0, decimals: 1, unit: 'm', onInput: function (v) { st.h0 = v; fit(); refresh(); } });
    var s4 = ui.slider({ label: 'Thời điểm t', min: 0, max: 7.2, step: 0.01, value: st.t, decimals: 2, unit: 's', onInput: function (v) { st.t = v; st.playing = false; refresh(); } });
    var row = ui.row();
    ui.button(row, '▶ Ném', function () { st.t = 0; st.playing = true; st.last = 0; });
    ui.button(row, '↺ Đặt lại', function () { st.playing = false; st.v0 = D0.v0; st.al = D0.al; st.h0 = D0.h0; st.t = D0.t; s1.set(D0.v0); s2.set(D0.al); s3.set(D0.h0); s4.set(D0.t); fit(); refresh(); }, 'btn secondary');
    var out = ui.readout([['T', 'Thời gian bay'], ['R', 'Tầm xa'], ['H', 'Độ cao cực đại (so với mặt đất)'], ['t', 'Tại thời điểm t'], ['xy', 'Vị trí (x; y)'], ['v', 'Vận tốc (ngang; đứng)'], ['sp', 'Tốc độ |v|']]);
    var B = GeoWidget.board2d(ui, { bbox: [-4, 16, 46, -4], axis: true, grid: false, aria: 'Quỹ đạo vật ném xiên với các thành phần vận tốc', hint: 'Đổi v₀, α, h₀ rồi bấm ▶ Ném · Cuộn để phóng to' });
    function fit() {
      if (!B || !B.board) return;
      var R = Px(T()), H = Hmax();
      var w = Math.max(R, 8) * 1.12 + 4, hgt = (Math.max(H, 4) * 1.15 + 2) / 0.88;
      var A = B.board.canvasWidth / B.board.canvasHeight;   // khớp tỉ lệ khung để không bị cắt
      if (w / hgt > A) hgt = w / A; else w = hgt * A;
      B.board.setBoundingBox([-0.08 * w, 0.88 * hgt, 0.92 * w, -0.12 * hgt], true);
    }
    function refresh() {
      var t = tt(), y = Py(t), v = [vx(), vy0() - G * t];
      out('T', f(T()) + ' s'); out('R', f(Px(T())) + ' m'); out('H', f(Hmax()) + ' m');
      out('t', f(t) + ' s' + (st.t > T() ? ' (đã chạm đất)' : ''));
      out('xy', '(' + f(Px(t)) + '; ' + f(y) + ') m');
      out('v', '(' + f(v[0]) + '; ' + f(v[1]) + ') m/s'); out('sp', f(Math.hypot(v[0], v[1])) + ' m/s');
      if (B && B.board) B.board.update();
    }
    function draw(board, C) {
      board.create('curve', [Px, Py, 0, T], { strokeColor: C.blue, strokeWidth: 2, dash: 2, highlight: false });
      board.create('segment', [[0, 0], [0, function () { return st.h0; }]], { strokeColor: C.muted, strokeWidth: 4, fixed: true, highlight: false, visible: function () { return st.h0 > 0; } });
      board.create('point', [function () { var u = vy0(); return u > 0 ? Px(u / G) : 0; }, Hmax], { name: 'đỉnh', size: 2, color: C.purple, fixed: true, label: { offset: [4, 10], fontSize: 12 } });
      board.create('point', [function () { return Px(T()); }, 0], { name: 'chạm đất', size: 2, color: C.red, fixed: true, label: { offset: [-30, -14], fontSize: 12 } });
      var bx = function () { return Px(tt()); }, by = function () { return Py(tt()); };
      var k = function () { var b = board.getBoundingBox(); return (b[2] - b[0]) * 0.012; };
      board.create('arrow', [[bx, by], [function () { return bx() + vx() * k(); }, by]], { strokeColor: C.blue, strokeWidth: 3, fixed: true, highlight: false });
      board.create('arrow', [[bx, by], [bx, function () { return by() + (vy0() - G * tt()) * k(); }]], { strokeColor: C.orange, strokeWidth: 3, fixed: true, highlight: false });
      board.create('arrow', [[bx, by], [function () { return bx() + vx() * k(); }, function () { return by() + (vy0() - G * tt()) * k(); }]], { strokeColor: C.green, strokeWidth: 4, fixed: true, highlight: false });
      board.create('point', [bx, by], { name: '', size: 6, color: C.text, fixed: true });
      var lx = function () { var b = board.getBoundingBox(); return b[2] - (b[2] - b[0]) * 0.3; };
      var lg = function (n) { return function () { var b = board.getBoundingBox(); return b[1] - (b[1] - b[3]) * (0.06 + 0.07 * n); }; };
      board.create('text', [lx, lg(0), '→ v<sub>x</sub> (không đổi)'], { color: C.blue, fontSize: 12, fixed: true });
      board.create('text', [lx, lg(1), '→ v<sub>y</sub> (giảm 9,8 m/s mỗi giây)'], { color: C.orange, fontSize: 12, fixed: true });
      board.create('text', [lx, lg(2), '→ v (tiếp tuyến quỹ đạo)'], { color: C.green, fontSize: 12, fixed: true });
      fit(); refresh();
    }
    if (B) {
      B.build(draw);
      ui.loop(function (now) {
        if (!st.playing) { st.last = 0; return; }
        if (!st.last) st.last = now;
        st.t = Math.min(T(), st.t + (now - st.last) / 1000); st.last = now;
        s4.set(st.t);
        if (st.t >= T()) st.playing = false;
        refresh();
      });
    }
    refresh();
    el.__debug = function () { return { v0: st.v0, al: st.al, h0: st.h0, t: tt(), T: T(), R: Px(T()), H: Hmax(), x: Px(tt()), y: Py(tt()) }; };
  });
})();
