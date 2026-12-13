/* Hoạt hình ch08 bài 4: phương trình liên tục A1 v1 = A2 v2 và Bernoulli (ống nằm ngang thắt lại) */
GeoAnim.register('ch08_bernoulli', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rho = 1000, A1 = 20e-4, A2 = 5e-4, v1 = 1.5, Q = A1 * v1, v2 = Q / A2, P1 = 150000;
    var dP = 0.5 * rho * (v2 * v2 - v1 * v1), P2 = P1 - dP;
    var yc = -2.0, r1 = 1.6, r2 = r1 * A2 / A1, xa = -1.5, xb = 0.5, x0 = -8, x1 = 7.5;
    function rad(x) {
      if (x <= xa) return r1; if (x >= xb) return r2;
      var t = (x - xa) / (xb - xa); return r2 + (r1 - r2) * 0.5 * (1 + Math.cos(Math.PI * t));
    }
    var xs = [], Wc = [], dx = 0.05, acc = 0, x;
    for (x = x0; x <= x1 + 1e-9; x += dx) { xs.push(x); Wc.push(acc); acc += rad(x) * dx; }
    var Wtot = acc;
    function xOfW(W) { var lo = 0, hi = Wc.length - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (Wc[m] <= W) lo = m; else hi = m; } return xs[lo]; }
    var pu = [], pl = [];
    for (x = x0; x <= x1 + 1e-9; x += 0.25) { pu.push([x, yc + rad(x)]); pl.push([x, yc - rad(x)]); }
    var wallU = S.polyline(pu, { color: K.text, width: 4 }), wallL = S.polyline(pl, { color: K.text, width: 4 });
    var body = S.polygon(pu.concat(pl.slice().reverse()), { color: K.blue, fill: K.blue, fillOpacity: 0.15, width: 0 });
    var tt = S.value(0), c = 1.6, dots = [], fr = [-0.75, -0.25, 0.25, 0.75], nPer = 10, sp = Wtot / nPer;
    fr.forEach(function (f, j) {
      for (var i = 0; i < nPer; i++) (function (f, W0) {
        dots.push(S.point(function () { var xx = xOfW((W0 + c * tt.s.v) % Wtot); return [xx, yc + f * rad(xx)]; }, { color: K.white, r: 4 }));
      })(f, (i + 0.5 * (j % 2)) * sp);
    });
    var a1l = S.tex([-6, -4.55], 'A_1 = 20\\ \\text{cm}^2', { color: K.green, size: 0.85 });
    var a2l = S.tex([4.5, -4.55], 'A_2 = 5\\ \\text{cm}^2', { color: K.green, size: 0.85 });
    var va1 = S.arrow([-7.2, -4.0], [-7.2 + v1 * 0.5, -4.0], { color: K.blue, width: 4 });
    var va2 = S.arrow([3.5, -4.0], [3.5 + v2 * 0.5, -4.0], { color: K.blue, width: 4 });
    var v1l = S.tex([-3.7, -4.0], 'v_1 = ' + S.fmt(v1, 1) + '\\ \\text{m/s}', { color: K.blue, size: 0.9, anchor: 'left' });
    var v2l = S.tex([-0.4, -4.0], 'v_2 = ' + S.fmt(v2, 1) + '\\ \\text{m/s}', { color: K.blue, size: 0.9, anchor: 'left' });
    var cont = S.tex([0, 4.3], 'Q = A_1 v_1 = A_2 v_2 = ' + S.fmt(Q * 1000, 1) + '\\ \\text{L/s}', { color: K.teal, size: 1.15 });
    /* áp kế: cột nước */
    var tx1 = -4.5, tx2 = 3.5, hc = function (P) { return 1.0 + (P - 100000) / 15000; };
    var yw1 = yc + r1, yw2 = yc + r2;
    var tube1 = S.polyline([[tx1 - 0.25, yw1], [tx1 - 0.25, yw1 + 3.9], [tx1 + 0.25, yw1 + 3.9], [tx1 + 0.25, yw1]], { color: K.text, width: 2 });
    var tube2 = S.polyline([[tx2 - 0.25, yw2], [tx2 - 0.25, yw2 + 3.9], [tx2 + 0.25, yw2 + 3.9], [tx2 + 0.25, yw2]], { color: K.text, width: 2 });
    var col1 = S.polygon([[tx1 - 0.25, yw1], [tx1 + 0.25, yw1], [tx1 + 0.25, yw1 + hc(P1)], [tx1 - 0.25, yw1 + hc(P1)]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var col2 = S.polygon([[tx2 - 0.25, yw2], [tx2 + 0.25, yw2], [tx2 + 0.25, yw2 + hc(P2)], [tx2 - 0.25, yw2 + hc(P2)]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var p1l = S.tex([tx1 + 0.5, yw1 + hc(P1) - 0.2], 'P_1 = ' + S.fmt(P1 / 1000, 1).replace('{,}0', '') + '\\ \\text{kPa}', { color: K.orange, size: 0.85, anchor: 'left' });
    var p2l = S.tex([tx2 + 0.5, yw2 + hc(P2) - 0.2], 'P_2 = ' + S.fmt(P2 / 1000, 1) + '\\ \\text{kPa}', { color: K.orange, size: 0.85, anchor: 'left' });
    var ber = S.tex([0, 4.3], 'P + \\tfrac12 \\rho v^2 + \\rho g h = \\text{hằng số}', { color: K.yellow, size: 1.15 });
    var ber2 = S.tex([0, 3.45], 'P_1 - P_2 = \\tfrac12 \\rho (v_2^2 - v_1^2) = ' + S.fmt(dP / 1000, 2) + '\\ \\text{kPa}', { color: K.yellow, size: 0.95 });
    var fin = S.tex([0, 2.55], '\\text{chảy nhanh} \\Rightarrow \\text{áp suất nhỏ}', { color: K.yellow, size: 1.0 });
    var run = function (sec) { return S.set(tt, { v: (tt.s.v || 0) + sec, dur: sec, ease: 'linear' }); };
    var cum = 0; function adv(sec) { cum += sec; return S.set(tt, { v: cum, dur: sec, ease: 'linear' }); }

    S.step('Nước chảy trong một ống nằm ngang, giữa ống thắt hẹp lại: tiết diện giảm từ $A_1 = 20$ cm² xuống $A_2 = 5$ cm².',
      [S.create(wallU, { dur: 1.5 }), S.create(wallL, { dur: 1.5 }), S.fadeIn(body, { delay: 1 }), S.write(a1l, { delay: 1.5 }), S.write(a2l, { delay: 1.8 })]);
    S.step('Các phần tử nước chuyển động: ở chỗ rộng chúng trôi chậm, vào chỗ hẹp chúng chạy nhanh hẳn lên.',
      [S.fadeIn(dots, { scale: 0.3 }), adv(6)]);
    S.step('Lượng nước đi qua mỗi tiết diện trong cùng thời gian phải bằng nhau: <b>lưu lượng</b> $Q = Av$ không đổi, nên $v_2 = ' + S.fmt(v2, 1) + '$ m/s, gấp ' + (A1 / A2) + ' lần $v_1$.',
      [S.create(va1), S.create(va2, { delay: 0.4 }), S.write(v1l, { delay: 0.8 }), S.write(v2l, { delay: 1.2 }), S.write(cont, { delay: 1.6 }), adv(4)]);
    S.step('Gắn hai ống đo áp: ở chỗ ống hẹp, nước chạy nhanh hơn nhưng cột nước trong ống đo lại <b>thấp hơn</b>.',
      [S.fadeOut(cont, { dur: 0.4 }), S.fadeIn([tube1, tube2], { delay: 0.5 }), S.create(col1, { delay: 0.8, dur: 1.2 }), S.create(col2, { delay: 1.4, dur: 1.2 }), S.write(p1l, { delay: 2 }), S.write(p2l, { delay: 2.4 }), adv(4)]);
    S.step('Đó là <b>phương trình Bernoulli</b>: dọc một đường dòng, $P + \\tfrac12\\rho v^2 + \\rho g h$ không đổi — chính là bảo toàn năng lượng của chất lưu.',
      [S.write(ber), adv(3)]);
    S.step('Ống nằm ngang ($h$ không đổi): $P_1 - P_2 = \\tfrac12\\rho(v_2^2 - v_1^2) = ' + S.fmt(dP / 1000, 2) + '$ kPa, nên $P_2 = ' + S.fmt(P2 / 1000, 2) + '$ kPa.',
      [S.write(ber2), S.indicate(col2, { delay: 0.6 }), adv(3)]);
    S.step('<b>Tổng kết:</b> $A_1 v_1 = A_2 v_2$ (liên tục) và $P + \\tfrac12\\rho v^2 + \\rho g h = $ hằng số (Bernoulli). Chỗ chảy nhanh thì áp suất nhỏ.',
      [S.write(fin), S.indicate(ber, { delay: 0.5 }), S.indicate(ber2, { delay: 1 }), adv(3)], { wait: 1.5 });
  }
});
