/* Hoạt hình ch03 bài 4: đọc hệ số góc tiếp tuyến của f = sin x, vết hệ số góc vẽ ra f' = cos x */
GeoAnim.register('ch03_uoc_luong', {
  bbox: [-7.6, 5.0, 7.6, -5.0], axes: false,
  build: function (S, K) {
    var PI = Math.PI, yt = 2.5, yb = -2.5;
    var X = function (x) { return x - PI; };
    var base1 = S.segment([-PI - 0.4, yt], [PI + 0.4, yt], { color: K.muted, width: 1.5 });
    var base2 = S.segment([-PI - 0.4, yb], [PI + 0.4, yb], { color: K.muted, width: 1.5 });
    var g1 = S.path(function () { var p = []; for (var i = 0; i <= 120; i++) { var x = 2 * PI * i / 120; p.push([X(x), yt + Math.sin(x)]); } return p; }, { color: K.blue, width: 3.5 });
    var l1 = S.tex([-7.3, 4.4], 'f(x) = \\sin x', { color: K.blue, size: 1, anchor: 'left' });
    var l2 = S.tex([-7.3, -1.3], "f'(x) = ?", { color: K.green, size: 1, anchor: 'left' });
    var ta = S.value(0);
    var P = S.point(function () { return [X(ta.s.v), yt + Math.sin(ta.s.v)]; }, { color: K.yellow, r: 6 });
    var dir = function () { var m = Math.cos(ta.s.v), n = Math.sqrt(1 + m * m); return [1.5 / n, 1.5 * m / n]; };
    var tang = S.segment(function () { var d = dir(); return [X(ta.s.v) - d[0], yt + Math.sin(ta.s.v) - d[1]]; }, function () { var d = dir(); return [X(ta.s.v) + d[0], yt + Math.sin(ta.s.v) + d[1]]; }, { color: K.yellow, width: 3 });
    var R = S.point(function () { return [X(ta.s.v), yb + Math.cos(ta.s.v)]; }, { color: K.green, r: 6 });
    var link = S.segment(function () { return [X(ta.s.v), yt + Math.sin(ta.s.v)]; }, function () { return [X(ta.s.v), yb + Math.cos(ta.s.v)]; }, { color: K.purple, dash: 6, width: 1.5 });
    var trace = S.path(function () { var p = [], n = 90, a = Math.max(ta.s.v, 0.001); for (var i = 0; i <= n; i++) { var x = a * i / n; p.push([X(x), yb + Math.cos(x)]); } return p; }, { color: K.green, width: 3.5 });
    var full = S.path(function () { var p = []; for (var i = 0; i <= 120; i++) { var x = 2 * PI * i / 120; p.push([X(x), yb + Math.cos(x)]); } return p; }, { color: K.green, width: 3.5 });
    var sl = S.tex([4.3, 3.9], function () { return 'm = f\'(a) = ' + S.fmt(Math.cos(ta.s.v), 2); }, { color: K.yellow, size: 0.95, anchor: 'center' });
    var res = S.tex([-7.3, -4.1], "f'(x) = \\cos x", { color: K.green, size: 1.2, anchor: 'left' });
    var step = function (v, d, dl) { return S.set(ta, { v: v, dur: d, delay: dl || 0, ease: 'inOut' }); };

    S.step('Đồ thị trên là $f(x) = \\sin x$ với $0 \\le x \\le 2\\pi$. Ở đồ thị dưới, ta sẽ vẽ &lt;b&gt;độ dốc&lt;/b&gt; của $f$ tại từng điểm, tức $f\'(x)$.',
      [S.create([base1, base2], { dur: 0.6 }), S.create(g1, { dur: 1.6, delay: 0.4 }), S.write(l1, { delay: 1 }), S.write(l2, { delay: 1.6 })]);
    S.step('Tại $a = 0$, tiếp tuyến dốc lên với hệ số góc $1$. Ta đánh dấu độ dốc $1$ ở đồ thị dưới, cùng hoành độ.',
      [S.create([P, tang], { dur: 0.8 }), S.create([R, link], { delay: 0.5 }), S.write(sl, { delay: 0.6 })]);
    S.step('Di chuyển tới $a = \\dfrac{\\pi}{2}$ (đỉnh sóng): tiếp tuyến nằm ngang, hệ số góc $0$. Vết độ dốc đi xuống tới trục.',
      [S.create(trace, { dur: 0.1 }), step(PI / 2, 3)]);
    S.step('Tới $a = \\pi$: đồ thị đi xuống dốc nhất, hệ số góc $-1$. Vết độ dốc chạm đáy.',
      [step(PI, 3)]);
    S.step('Tiếp tục qua $a = \\dfrac{3\\pi}{2}$ (đáy sóng, độ dốc $0$) rồi tới $2\\pi$ (lại dốc lên, độ dốc $1$).',
      [step(2 * PI, 5)]);
    S.step('Vết độ dốc vẽ nên một đường hình sin lệch pha: đó là đồ thị của hàm &lt;b&gt;đạo hàm&lt;/b&gt; $f\'$. Ta nhận ra nó là $\\cos x$.',
      [S.fadeOut([tang, link, sl, l2], { dur: 0.4 }), S.write(res, { delay: 0.6 })]);
    S.step('Đọc đồ thị: $f$ đi lên thì $f\'$ dương; $f$ đi xuống thì $f\'$ âm; $f$ có tiếp tuyến nằm ngang thì $f\'$ bằng $0$.',
      [S.indicate([res, trace], { dur: 1.3 })], { wait: 1.5 });
  }
});
