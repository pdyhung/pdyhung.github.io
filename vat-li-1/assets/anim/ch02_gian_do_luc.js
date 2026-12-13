/* Hoạt hình ch02 bài 2: giản đồ lực của vật trên mặt phẳng nghiêng, phân tích trọng lực */
GeoAnim.register('ch02_gian_do_luc', {
  bbox: [-8, 6, 8, -4],
  build: function (S, K) {
    var th = S.value(0), m = 2, g = 9.8, W = m * g, k = 0.14, A = [-6, -3], Lh = 12;
    var rad = function () { return th.s.v * Math.PI / 180; };
    var u = function () { return [Math.cos(rad()), Math.sin(rad())]; };
    var n = function () { return [-Math.sin(rad()), Math.cos(rad())]; };
    var C = function () { var a = u(), b = n(); return [A[0] + 6 * a[0] + 0.7 * b[0], A[1] + 6 * a[1] + 0.7 * b[1]]; };
    function add(p, v, f) { return [p[0] + v[0] * f, p[1] + v[1] * f]; }
    var ground = S.segment([-8, -3], [8, -3], { color: K.grey, width: 3 });
    var ramp = S.polygon(function () { var a = u(); var Bp = [A[0] + Lh * a[0], A[1] + Lh * a[1]]; return [A, Bp, [Bp[0], -3]]; },
      { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 3 });
    var block = S.polygon(function () {
      var c = C(), a = u(), b = n();
      return [add(add(c, a, -0.7), b, -0.7), add(add(c, a, 0.7), b, -0.7), add(add(c, a, 0.7), b, 0.7), add(add(c, a, -0.7), b, 0.7)];
    }, { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var Pn = function () { return W; };
    var cosT = function () { return Math.cos(rad()); }, sinT = function () { return Math.sin(rad()); };
    var aP = S.arrow(C, function () { return add(C(), [0, -1], W * k); }, { color: K.red, width: 4 });
    var aN = S.arrow(C, function () { return add(C(), n(), W * cosT() * k); }, { color: K.green, width: 4 });
    var aPx = S.arrow(C, function () { return add(C(), u(), -W * sinT() * k); }, { color: K.orange, width: 4 });
    var aPy = S.arrow(C, function () { return add(C(), n(), -W * cosT() * k); }, { color: K.purple, width: 4 });
    var proj1 = S.segment(function () { return add(C(), [0, -1], W * k); }, function () { return add(C(), u(), -W * sinT() * k); }, { color: K.grey, dash: 5, width: 2 });
    var proj2 = S.segment(function () { return add(C(), [0, -1], W * k); }, function () { return add(C(), n(), -W * cosT() * k); }, { color: K.grey, dash: 5, width: 2 });
    var lP = S.tex(function () { return add(C(), [0.6, -1], W * k * 0.9); }, '\\vec P', { color: K.red, size: 1 });
    var lN = S.tex(function () { return add(add(C(), n(), W * cosT() * k + 0.5), [0.5, 0], 1); }, '\\vec N', { color: K.green, size: 1 });
    var lPx = S.tex(function () { return add(add(C(), u(), -W * sinT() * k - 0.5), n(), 0.35); }, 'P_x', { color: K.orange, size: 0.9 });
    var lPy = S.tex(function () { return add(add(C(), n(), -W * cosT() * k - 0.5), u(), 0.7); }, 'P_y', { color: K.purple, size: 0.9 });
    var angArc = S.angle([A[0] + 3, A[1]], A, function () { return add(A, u(), 3); }, { r: 1.3, color: K.yellow, label: '\\theta' });
    var e1 = S.tex([-7.5, 5, ], 'N = P = mg = ' + S.fmt(W, 1) + '\\ \\text{N}', { color: K.green, size: 0.85, anchor: 'left' });
    var e2 = S.tex([-7.5, 4, ], 'P_x = mg\\sin\\theta = ' + S.fmt(W * Math.sin(Math.PI / 6), 1) + '\\ \\text{N}', { color: K.orange, size: 0.85, anchor: 'left' });
    var e3 = S.tex([-7.5, 3, ], 'N = P_y = mg\\cos\\theta = ' + S.fmt(W * Math.cos(Math.PI / 6), 1) + '\\ \\text{N}', { color: K.purple, size: 0.85, anchor: 'left' });
    var e4 = S.tex([-7.5, 2, ], 'F_{hl} = mg\\sin\\theta \\ (\\text{xuống dốc})', { color: K.yellow, size: 0.85, anchor: 'left' });

    S.step('Một khối $m = 2$ kg đặt trên mặt phẳng ngang. Lực nào tác dụng? Trọng lực $\\vec P$ hướng xuống và phản lực $\\vec N$ hướng lên.',
      [S.create([ground, ramp]), S.create(block, { delay: 0.6 }), S.create(aP, { delay: 1.2 }), S.create(aN, { delay: 1.6 }), S.write([lP, lN], { delay: 2 })]);
    S.step('Hai lực bằng nhau và ngược chiều nên hợp lực bằng $0$: vật cân bằng.',
      [S.write(e1), S.indicate([aP, aN], { delay: 0.8 })]);
    S.step('Nâng dần mặt phẳng lên góc $\\theta = 30^\\circ$. Phản lực $\\vec N$ luôn vuông góc mặt tiếp xúc, còn $\\vec P$ vẫn thẳng đứng.',
      [S.set(th, { v: 30, dur: 3, ease: 'inOut' }), S.create(angArc, { delay: 2.2 })]);
    S.step('Để tính toán, phân tích $\\vec P$ theo hai trục: $P_x$ dọc mặt dốc và $P_y$ vuông góc mặt dốc.',
      [S.create([proj1, proj2]), S.create(aPx, { delay: 0.5 }), S.create(aPy, { delay: 0.9 }), S.write([lPx, lPy], { delay: 1.3 })]);
    S.step('Theo phương vuông góc không có chuyển động: $N$ cân bằng $P_y$, nên $N = mg\\cos\\theta$ — nhỏ hơn $mg$.',
      [S.write(e3), S.indicate([aN, aPy], { delay: 0.6 })]);
    S.step('Dọc mặt dốc chỉ còn $P_x$: hợp lực $F_{hl} = mg\\sin\\theta$ kéo vật xuống dốc.',
      [S.write(e2), S.set([aPx, lPx], { color: K.yellow, delay: 0.5 }), S.indicate(aPx, { delay: 0.6 })]);
    S.step('<b>Giản đồ lực:</b> vẽ riêng vật, vẽ từng lực từ vật, phân tích theo hai trục, rồi cộng các thành phần để được hợp lực.',
      [S.write(e4), S.indicate(e4, { delay: 1 })], { wait: 1 });
  }
});
