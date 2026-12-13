/* Hoạt hình ch08 bài 1: tổng, tích, thương của hai hàm số — cộng, nhân, chia tung độ tại cùng một x */
GeoAnim.register('ch08_tong_hieu_tich_thuong', {
  bbox: [-7, 6.4, 7, -3.4], axes: 'numbers',
  build: function (S, K) {
    var f = function (x) { return 0.5 * x + 1.5; }, g = function (x) { return 0.25 * x * x - 1; };
    var X0 = -3.4, X1 = 3.4;
    function curve(h, a, b, lo, hi) {
      var pts = [], n = 300;
      for (var i = 0; i <= n; i++) { var x = a + (b - a) * i / n, y = h(x); if (isFinite(y) && y >= lo && y <= hi) pts.push([x, y]); }
      return pts;
    }
    function runs(h, a, b, lo, hi) {
      var out = [], cur = [], n = 800;
      for (var i = 0; i <= n; i++) {
        var x = a + (b - a) * i / n, y = h(x);
        if (isFinite(y) && y >= lo && y <= hi && Math.abs(x * x / 4 - 1) > 0.01) cur.push([x, y]);
        else if (cur.length) { out.push(cur); cur = []; }
      }
      if (cur.length) out.push(cur);
      return out;
    }
    function upto(h, v) { return function () { var b = Math.max(v.s.v, X0 + 0.02); return curve(h, X0, b, -3.4, 6.4); }; }
    var sumF = function (x) { return f(x) + g(x); }, prodF = function (x) { return f(x) * g(x); }, quoF = function (x) { return f(x) / g(x); };

    var gf = S.graph(f, X0, X1, { color: K.blue, width: 3 });
    var gg = S.graph(g, X0, X1, { color: K.green, width: 3 });
    var tf = S.tex([-4.6, 5.9], 'f(x) = \\tfrac{1}{2}x + \\tfrac{3}{2}', { color: K.blue, size: 0.9 });
    var tg = S.tex([-4.6, 5.0], 'g(x) = \\tfrac{1}{4}x^2 - 1', { color: K.green, size: 0.9 });

    var t = S.value(X0), t2 = S.value(X0);
    var F = S.point(function () { return [t.s.v, f(t.s.v)]; }, { color: K.blue, r: 6 });
    var G = S.point(function () { return [t.s.v, g(t.s.v)]; }, { color: K.green, r: 6 });
    var drop = S.segment(function () { return [t.s.v, 0]; }, function () { return [t.s.v, f(t.s.v)]; }, { color: K.blue, dash: 6, width: 2 });
    var rd = S.tex([-6.8, 3.9], function () { return 'x = ' + S.fmt(t.s.v, 2) + '\\\\ f = ' + S.fmt(f(t.s.v), 2) + ',\\; g = ' + S.fmt(g(t.s.v), 2); }, { size: 0.8, anchor: 'left' });

    var stack = S.segment(function () { return [t.s.v, f(t.s.v)]; }, function () { return [t.s.v, f(t.s.v) + g(t.s.v)]; }, { color: K.green, width: 4 });
    var PS = S.point(function () { return [t.s.v, sumF(t.s.v)]; }, { color: K.purple, r: 7 });
    var trS = S.path(upto(sumF, t), { color: K.purple, width: 3.5 });
    var rS = S.tex([-6.8, 3.0], function () { return 'f + g = ' + S.fmt(f(t.s.v), 2) + (g(t.s.v) < 0 ? ' - ' : ' + ') + S.fmt(Math.abs(g(t.s.v)), 2) + ' = ' + S.fmt(sumF(t.s.v), 2); }, { color: K.purple, size: 0.85, anchor: 'left' });

    var PP = S.point(function () { return [t2.s.v, prodF(t2.s.v)]; }, { color: K.orange, r: 7 });
    var trP = S.path(upto(prodF, t2), { color: K.orange, width: 3.5 });
    var vP = S.segment(function () { return [t2.s.v, 0]; }, function () { return [t2.s.v, prodF(t2.s.v)]; }, { color: K.orange, dash: 6, width: 2 });
    var rP = S.tex([-6.8, 3.0], function () { return 'f \\cdot g = ' + S.fmt(f(t2.s.v), 2) + '\\cdot(' + S.fmt(g(t2.s.v), 2) + ') = ' + S.fmt(prodF(t2.s.v), 2); }, { color: K.orange, size: 0.85, anchor: 'left' });

    var wall1 = S.line([-2, -3.4], [-2, 6.4], { color: K.red, dash: 8, width: 2 });
    var wall2 = S.line([2, -3.4], [2, 6.4], { color: K.red, dash: 8, width: 2 });
    var wl = S.tex([-1.2, -2.9], 'g = 0', { color: K.red, size: 0.75 });
    var wr = S.tex([2.8, -2.9], 'g = 0', { color: K.red, size: 0.75 });
    var pieces = runs(quoF, X0, X1, -3.4, 12).map(function (pp) { return S.path(pp, { color: K.yellow, width: 3.5 }); });
    var dom = S.tex([-4.3, 3.6], 'x \\ne -2,\\; x \\ne 2', { color: K.red, size: 0.9 });
    var fin = S.tex([0, 2.0], '(f\\cdot g)(x) = f(x)\\cdot g(x),\\quad \\left(\\dfrac{f}{g}\\right)(x) = \\dfrac{f(x)}{g(x)}', { color: K.yellow, size: 1 });

    S.step('Cho hai hàm số $f$ (xanh dương) và $g$ (xanh lá). Ta sẽ ghép chúng lại bằng các phép toán trên <b>giá trị</b> tại cùng một $x$.',
      [S.create(gf, { dur: 1.3 }), S.create(gg, { dur: 1.3, delay: 0.5 }), S.write(tf, { delay: 0.3 }), S.write(tg, { delay: 1 })]);
    S.step('Chọn một giá trị $x$ và đọc hai tung độ $f(x)$, $g(x)$. Kéo $x$ chạy từ trái sang phải để thấy chúng thay đổi.',
      [S.fadeIn([F, G, drop, rd]), S.set(t, { v: -0.8, dur: 3, delay: 0.5, ease: 'inOut' })]);
    S.step('<b>Tổng:</b> chồng đoạn $g(x)$ lên đỉnh đoạn $f(x)$. Độ cao mới là $(f+g)(x)$. Điểm tím vạch ra đồ thị của $f+g$.',
      [S.fadeOut(rd, { dur: 0.3 }), S.fadeIn([stack, PS, rS, trS]), S.set(t, { v: X1, dur: 5, delay: 0.5, ease: 'inOut' })]);
    S.step('<b>Tích:</b> nhân hai tung độ. Khi $g(x) < 0$ thì tích đổi dấu so với $f(x)$; khi $f(x) = 0$ thì tích bằng $0$.',
      [S.fadeOut([stack, PS, rS], { dur: 0.4 }), S.fadeIn([PP, vP, rP], { delay: 0.4 }), S.create(trP, { dur: 0.1, delay: 0.4 }),
       S.set(t2, { v: X1, dur: 5, delay: 1.2, ease: 'inOut' })]);
    S.step('<b>Thương:</b> chia $f(x)$ cho $g(x)$. Hai đường đỏ là nơi $g(x) = 0$, tại đó phép chia vô nghĩa nên đồ thị bị đứt.',
      [S.fadeOut([PP, vP, rP, trS, trP, F, G, drop], { dur: 0.5 }), S.create(wall1, { delay: 0.5 }), S.create(wall2, { delay: 0.8 }),
       S.write(wl, { delay: 1 }), S.write(wr, { delay: 1.2 }), S.lag(pieces.map(function (m) { return S.create(m, { dur: 1.6 }); }), 1.4, 1.5)]);
    S.step('Giải $g(x) = \\tfrac14 x^2 - 1 = 0$ ta được $x = \\pm 2$. Vậy $\\dfrac{f}{g}$ xác định với mọi $x$ trừ hai giá trị này.',
      [S.write(dom), S.indicate([wall1, wall2], { color: K.yellow, delay: 0.5, dur: 1 })]);
    S.step('Tổng kết: tổng, hiệu, tích có tập xác định là phần chung của $f$ và $g$; thương còn phải <b>loại các $x$ làm $g(x) = 0$</b>.',
      [S.fadeOut([wl, wr, gf, gg, wall1, wall2, pieces], { dur: 0.6 }), S.write(fin, { delay: 0.8 }), S.move(dom, [0, -1.2], { delay: 0.8 }), S.indicate(dom, { delay: 2 })], { wait: 1.5 });
  }
});
