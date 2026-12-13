/* Hoạt hình ch03 bài 1: động năng K = ½ m v² — tỉ lệ v², tỉ lệ m, vô hướng và không âm */
GeoAnim.register('ch03_dong_nang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var CX = -3.5, GY = 1.5, KS = 90;                     // vị trí khối, mặt đường, tỉ lệ trục K
    var M = S.value(2), V = S.value(3), X = S.value(0);   // m (kg), v (m/s), quãng đường (để cuộn vạch đường)
    var xe = 0;
    function Kf(m, v) { return 0.5 * m * v * v; }
    function gx(v) { return v * 0.5; }
    function gy(k) { return -3.9 + k / KS; }
    function hh() { return 0.9 + 0.15 * M.s.v; }
    function ww() { return 0.9 + 0.2 * M.s.v; }
    // lái chuyển động: prof(giây) là vận tốc tại thời điểm đó; X là quãng đường tích phân
    function drive(prof, dur, delay) {
      var x0 = xe, N = 80;
      function pos(t) { var s = 0, i, dt = t / N; for (i = 0; i < N; i++) s += 0.4 * prof((i + 0.5) * dt) * dt; return s; }
      xe = x0 + pos(dur);
      return S.tween(function (t) { V.s.v = prof(t * dur); X.s.v = x0 + pos(t * dur); }, { dur: dur, delay: delay || 0, ease: 'linear' });
    }
    function hold(v) { return function () { return v; }; }
    function ramp(v0, v1, a, b) { return function (t) { return t <= a ? v0 : t >= b ? v1 : v0 + (v1 - v0) * (t - a) / (b - a); }; }

    // đường và vạch cuộn
    var ground = S.segment([-7.6, GY], [7.6, GY], { color: K.grey, width: 2.5 });
    var marks = [], i;
    for (i = 0; i < 12; i++) (function (b) {
      marks.push(S.segment(function () { var x = (((b * 1.2 - X.s.v) % 14.4) + 14.4) % 14.4 - 7.2; return [x, GY]; },
        function () { var x = (((b * 1.2 - X.s.v) % 14.4) + 14.4) % 14.4 - 7.2; return [x - 0.25, GY - 0.3]; }, { color: K.grey, width: 2 }));
    })(i);
    var block = S.polygon(function () { var w = ww(), h = hh(); return [[CX - w / 2, GY], [CX + w / 2, GY], [CX + w / 2, GY + h], [CX - w / 2, GY + h]]; },
      { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 3 });
    var arr = S.arrow(function () { return [CX, GY + hh() / 2]; }, function () { return [CX + V.s.v * 0.2, GY + hh() / 2]; },
      { color: K.orange, width: 4, visible: function () { return Math.abs(V.s.v) > 0.05; } });
    var lm = S.tex(function () { return [CX, GY + hh() + 0.5]; }, function () { return 'm = ' + S.fmt(M.s.v, 0) + '\\text{ kg}'; }, { color: K.blue, size: 0.85 });
    var lv = S.tex(function () { var v = V.s.v; return [CX + v * 0.2 + (v >= 0 ? 1.15 : -1.15), GY + hh() / 2]; },
      function () { return 'v = ' + S.fmt(V.s.v, 0) + '\\text{ m/s}'; }, { color: K.orange, size: 0.8, visible: function () { return Math.abs(V.s.v) > 0.05; } });
    var fK = S.tex([4.7, 4.0], 'K = \\tfrac12\\, m v^2', { color: K.yellow, size: 1.4 });
    var fN = S.tex([4.7, 2.9], function () { return 'K = \\tfrac12 \\cdot ' + S.fmt(M.s.v, 0) + '\\cdot (' + S.fmt(V.s.v, 0) + ')^2 = ' + S.fmt(Kf(M.s.v, V.s.v), 0) + '\\text{ J}'; },
      { color: K.white, size: 0.85 });

    // đồ thị K theo v
    var axH = S.arrow([-6.8, gy(0)], [6.8, gy(0)], { color: K.grey, width: 2 });
    var axV = S.arrow([0, gy(0)], [0, -0.1], { color: K.grey, width: 2 });
    var tH = S.tex([7.3, gy(0)], 'v', { color: K.orange, size: 0.9 });
    var tV = S.tex([0.6, -0.15], 'K', { color: K.yellow, size: 0.9 });
    var ticks = [-12, -6, 0, 6, 12].map(function (v) { return S.tex([gx(v), gy(0) - 0.42], String(v), { color: K.muted, size: 0.6 }); });
    function curve(m) { var p = [], v; for (v = -12; v <= 12.001; v += 0.5) p.push([gx(v), gy(Kf(m, v))]); return p; }
    var c2 = S.path(curve(2), { color: K.yellow, width: 3.5 });
    var c4 = S.path(curve(4), { color: K.teal, width: 3.5 });
    var dot = S.point(function () { return [gx(V.s.v), gy(Kf(M.s.v, V.s.v))]; }, { color: K.yellow, r: 7 });
    var dv = S.point(function () { return [gx(V.s.v), gy(0)]; }, { color: K.orange, r: 5 });
    var drop = S.segment(function () { return [gx(V.s.v), gy(0)]; }, function () { return [gx(V.s.v), gy(Kf(M.s.v, V.s.v))]; }, { color: K.orange, dash: 6, width: 2 });
    var side = S.segment(function () { return [0, gy(Kf(M.s.v, V.s.v))]; }, function () { return [gx(V.s.v), gy(Kf(M.s.v, V.s.v))]; }, { color: K.yellow, dash: 6, width: 2 });
    var rr = S.tex([4.7, 1.9], function () {
      var k = V.s.v / 3; return '\\text{v gấp } ' + S.fmt(Math.abs(k), 1) + '\\ \\Rightarrow\\ \\text{K gấp } ' + S.fmt(k * k, 1);
    }, { color: K.green, size: 0.85 });
    var rm = S.tex([4.7, 1.9], '\\text{m gấp } 2\\ \\Rightarrow\\ \\text{K gấp } 2', { color: K.teal, size: 0.85 });
    var props = S.tex([4.7, 0.5], 'K \\ge 0,\\quad K \\propto v^2,\\quad K \\propto m', { color: K.white, size: 0.85 });

    S.step('Một vật khối lượng $m = 2$ kg chuyển động thẳng với tốc độ $v = 3$ m/s. Vật càng nặng, càng nhanh thì càng khó chặn lại.',
      [S.create(ground), S.fadeIn(marks), S.create(block, { delay: 0.3 }), S.create(arr, { delay: 0.8 }), S.write([lm, lv], { delay: 1 }), drive(hold(3), 4.5)], { wait: 0.3 });
    S.step('Ta gói cả hai yếu tố vào một đại lượng: <b>động năng</b> $K = \\tfrac12 m v^2$. Ở đây $K = \\tfrac12 \\cdot 2 \\cdot 3^2 = 9$ J.',
      [S.write(fK), S.write(fN, { delay: 1 }), drive(hold(3), 4.5)], { wait: 0.3 });
    S.step('Vẽ $K$ theo $v$: ta được một <b>parabol</b>. Điểm vàng cho biết $K$ ứng với tốc độ hiện tại.',
      [S.fadeIn([axH, axV, tH, tV].concat(ticks)), S.create(c2, { delay: 0.5, dur: 1.5 }), S.fadeIn([dot, dv, drop, side], { delay: 1.8 }), drive(hold(3), 4.5)], { wait: 0.3 });
    S.step('Tốc độ gấp đôi ($3 \\to 6$ m/s): động năng tăng từ $9$ J lên $36$ J, tức gấp <b>4</b> lần.',
      [S.fadeIn(rr, { delay: 0.5 }), drive(ramp(3, 6, 0.3, 2.8), 5)], { wait: 0.3 });
    S.step('Tốc độ gấp ba ($9$ m/s): $K = 81$ J, gấp <b>9</b> lần. Vì $K \\propto v^2$, tốc độ tăng một chút, động năng tăng rất nhiều.',
      [drive(ramp(6, 9, 0.3, 2.8), 5)], { wait: 0.3 });
    S.step('Giữ $v = 6$ m/s, tăng khối lượng gấp đôi ($m = 4$ kg): $K$ cũng chỉ gấp đôi, $36 \\to 72$ J. Đường cong mới (xanh lục lam) cao gấp đôi.',
      [S.fadeOut(rr, { dur: 0.4 }), S.create(c4, { delay: 1.5, dur: 1.5 }), S.fadeIn(rm, { delay: 3 }), S.set(M, { v: 4, delay: 1.5, dur: 1.5, ease: 'inOut' }), drive(ramp(9, 6, 0.3, 1.8), 5.5)], { wait: 0.3 });
    S.step('Chạy ngược chiều ($v = -6$ m/s) thì $K$ vẫn $72$ J: động năng là đại lượng <b>vô hướng, không âm</b>, bằng $0$ chỉ khi vật đứng yên.',
      [S.fadeOut(rm, { dur: 0.4 }), drive(function (t) { return t < 0.5 ? 6 : t < 3.5 ? 6 - 12 * (t - 0.5) / 3 : -6; }, 6)], { wait: 0.3 });
    S.step('<b>Tổng kết:</b> $K = \\tfrac12 m v^2$ (đơn vị jun), luôn $\\ge 0$, tỉ lệ với $m$ và với $v^2$.',
      [S.write(props), S.indicate(fK, { dur: 1.2, delay: 0.8 }), drive(ramp(-6, 6, 0.3, 2.5), 4)], { wait: 0.6 });
  }
});
