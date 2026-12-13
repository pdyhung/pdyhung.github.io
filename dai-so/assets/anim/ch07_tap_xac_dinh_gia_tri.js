/* Hoạt hình ch07 bài 3: tập xác định và tập giá trị là hình chiếu của đồ thị lên hai trục */
GeoAnim.register('ch07_tap_xac_dinh_gia_tri', {
  bbox: [-3, 5, 6.5, -2], axes: 'numbers',
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var f = function (x) { return x * x - 2 * x; };
    var rng = function (t) {
      var lo = 1e9, hi = -1e9;
      for (var i = 0; i <= 80; i++) { var y = f(-1 + (t + 1) * i / 80); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      return [lo, hi];
    };
    var g = S.graph(f, -1, 3, { color: K.blue, width: 3 });
    var e1 = S.point([-1, 3], { color: K.blue, r: 5 });
    var e2 = S.point([3, 3], { color: K.blue, r: 5 });
    var ftex = S.tex([4.6, 4.3], 'f(x) = x^2 - 2x', { color: K.blue, size: 1 });
    var ctex = S.tex([4.6, 3.4], 'x \\in [-1;\\ 3]', { color: K.white, size: 0.95 });
    var tx = S.value(-1), ty = S.value(-1);
    var P = S.point(function () { return [tx.s.v, f(tx.s.v)]; }, { color: K.yellow, r: 6 });
    var gv = S.segment(function () { return [tx.s.v, 0]; }, function () { return [tx.s.v, f(tx.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var dseg = S.segment([-1, 0], function () { return [tx.s.v, 0]; }, { color: K.orange, width: 7 });
    var Q = S.point(function () { return [ty.s.v, f(ty.s.v)]; }, { color: K.yellow, r: 6 });
    var gh = S.segment(function () { return [0, f(ty.s.v)]; }, function () { return [ty.s.v, f(ty.s.v)]; }, { color: K.green, dash: 6, width: 2 });
    var tseg = S.segment(function () { return [0, rng(ty.s.v)[0]]; }, function () { return [0, rng(ty.s.v)[1]]; }, { color: K.green, width: 7 });
    var dtex = S.tex([4.6, 2.2], 'D = [-1;\\ 3]', { color: K.orange, size: 1.15 });
    var ttex = S.tex([4.6, 1.2], 'T = [-1;\\ 3]', { color: K.green, size: 1.15 });
    var mn = S.point([1, -1], { color: K.green, r: 6, label: '(1;\\ -1)', labelDir: [0.3, -0.5] });
    var hollow = S.circle([3, 3], 0.1, { color: K.blue, fill: bg, fillOpacity: 1, width: 3 });
    var dtex2 = S.tex([4.6, 2.2], 'D = [-1;\\ 3)', { color: K.orange, size: 1.15 });

    S.step('Hàm $f(x) = x^2 - 2x$ chỉ xét với $x$ trong đoạn $[-1;\\ 3]$. Hai đầu mút là hai chấm đặc.',
      [S.write(ftex), S.write(ctex, { delay: 0.5 }), S.create(g, { delay: 0.8, dur: 1.6 }), S.fadeIn([e1, e2], { delay: 2.2 })]);
    S.step('Chiếu đồ thị xuống trục hoành: các hoành độ $x$ có điểm của đồ thị tạo thành <b>tập xác định</b>.',
      [S.fadeIn([P, gv]), S.create(dseg, { delay: 0.01 }), S.set(tx, { v: 3, dur: 3.5, delay: 0.4, ease: 'inOut' })]);
    S.step('Chiếu sang trục tung: các tung độ $y$ mà đồ thị đạt tới tạo thành <b>tập giá trị</b>.',
      [S.fadeIn([Q, gh]), S.create(tseg, { delay: 0.01 }), S.set(ty, { v: 3, dur: 4, delay: 0.4, ease: 'inOut' })]);
    S.step('Thấp nhất là $f(1) = -1$, cao nhất là $f(-1) = f(3) = 3$. Vậy $D = [-1;\\ 3]$ và $T = [-1;\\ 3]$.',
      [S.write(dtex), S.write(ttex, { delay: 0.8 }), S.fadeIn(mn, { delay: 1.4 }), S.indicate(tseg, { delay: 1.8 })]);
    S.step('Nếu bỏ đầu mút $x = 3$, chấm trở thành <b>rỗng</b>, ngoặc vuông đổi thành ngoặc tròn: $D = [-1;\\ 3)$. Tập giá trị vẫn là $[-1;\\ 3]$ vì $f(-1) = 3$.',
      [S.fadeIn(hollow), S.fadeOut(dtex, { dur: 0.3 }), S.write(dtex2, { delay: 0.5 })]);
    S.step('Nhớ: ngoặc vuông lấy đầu mút (chấm đặc), ngoặc tròn bỏ đầu mút (chấm rỗng). $D$ nằm trên trục hoành, $T$ nằm trên trục tung.',
      [S.indicate(dtex2), S.indicate(ttex, { delay: 0.6 })], { wait: 1.5 });
  }
});
