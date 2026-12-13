/* Hoạt hình ch12 bài 1: cộng, trừ đa thức = cộng, trừ độ cao hai đồ thị */
GeoAnim.register('ch12_da_thuc_cong_tru', {
  bbox: [-3.2, 7.5, 10.8, -3], axes: true,
  build: function (S, K) {
  function pt(c, v) { v = v || 'x'; var s = '', i; for (i = c.length - 1; i >= 0; i--) { var a = c[i]; if (!a) continue; var m = i === 0 ? '' : (i === 1 ? v : v + '^{' + i + '}'); var ab = Math.abs(a); var co = (ab === 1 && i > 0) ? '' : String(ab); s += (s === '' ? (a < 0 ? '-' : '') : (a < 0 ? ' - ' : ' + ')) + co + m; } return s || '0'; }
  var P = [-2, 1, 1], Q = [1, -2, 1];
    var SUM = [P[0] + Q[0], P[1] + Q[1], P[2] + Q[2]], DIF = [P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]];
    function ev(c, x) { return c[0] + c[1] * x + c[2] * x * x; }
    var f = function (x) { return ev(P, x); }, g = function (x) { return ev(Q, x); };
    var h = function (x) { return ev(SUM, x); }, d = function (x) { return ev(DIF, x); };
    var gP = S.graph(f, -1.4, 2.2, { color: K.blue, width: 3 });
    var gQ = S.graph(g, -1.4, 2.2, { color: K.green, width: 3 });
    var gS = S.graph(h, -1.4, 2.2, { color: K.yellow, width: 3.5 });
    var gD = S.graph(d, -1.4, 2.2, { color: K.red, width: 3.5 });
    var tP = S.tex([7.2, 6.4], 'P(x) = ' + pt(P), { color: K.blue, size: 0.95 });
    var tQ = S.tex([7.2, 5.4], 'Q(x) = ' + pt(Q), { color: K.green, size: 0.95 });
    var tS = S.tex([7.2, 4.3], 'P + Q = ' + pt(SUM), { color: K.yellow, size: 1.05 });
    var tD = S.tex([7.2, 4.3], 'P - Q = ' + pt(DIF), { color: K.red, size: 1.05 });
    var t = S.value(-1.2);
    var s1 = S.segment(function () { return [t.s.v, 0]; }, function () { return [t.s.v, f(t.s.v)]; }, { color: K.blue, width: 5 });
    var s2 = S.segment(function () { return [t.s.v, f(t.s.v)]; }, function () { return [t.s.v, f(t.s.v) + g(t.s.v)]; }, { color: K.green, width: 5 });
    var top = S.point(function () { return [t.s.v, h(t.s.v)]; }, { color: K.yellow, r: 6 });
    var lines = [0, 1, 2].map(function (k) {
      var i = 2 - k, nm = i === 2 ? 'x^2' : (i === 1 ? 'x' : '\\text{số hạng tự do}');
      return S.tex([7.2, 2.9 - k * 0.85], (i === 0 ? '\\text{hằng}' : nm) + ':\\; ' + P[i] + ' + (' + Q[i] + ') = ' + SUM[i], { color: K.white, size: 0.85 });
    });
    var cancel = S.tex([7.2, 2.9], 'x^2:\\; 1 - 1 = 0 \\;\\Rightarrow\\; \\text{bậc giảm}', { color: K.red, size: 0.85 });
    S.step('Mỗi đa thức là một đường cong: tại mỗi $x$ nó cho một “độ cao” $P(x)$.',
      [S.create(gP, { dur: 1.6 }), S.write(tP, { delay: 0.8 })]);
    S.step('Thêm đa thức $Q(x)$ (xanh lá) với cùng cách hiểu.',
      [S.create(gQ, { dur: 1.6 }), S.write(tQ, { delay: 0.8 })]);
    S.step('<b>Cộng hai đa thức</b> nghĩa là cộng hai độ cao: tại mỗi $x$, chồng cột $Q(x)$ lên cột $P(x)$.',
      [S.fadeIn([s1, s2, top]), S.set(t, { v: 2, dur: 3, delay: 0.5, ease: 'inOut' })]);
    S.step('Đỉnh cột chồng vạch ra đồ thị của $P + Q$ — một đa thức mới.',
      [S.set(t, { v: -1.2, dur: 2.5, ease: 'inOut' }), S.create(gS, { dur: 2.5 }), S.write(tS, { delay: 1.5 })]);
    S.step('Theo hệ số: bỏ ngoặc rồi <b>gộp các hạng tử đồng dạng</b>, mỗi bậc cộng riêng.',
      [S.lag(lines.map(function (m) { return S.write(m); }), 0.5)]);
    S.step('<b>Trừ đa thức</b>: đổi dấu mọi hạng tử của $Q$ rồi cộng. Ở đây hạng tử $x^2$ triệt tiêu nên $P - Q$ chỉ còn bậc 1.',
      [S.fadeOut([gS, tS, s1, s2, top].concat(lines), { dur: 0.6 }), S.create(gD, { delay: 0.5, dur: 1.5 }), S.write(tD, { delay: 1 }), S.write(cancel, { delay: 1.8 })]);
    S.step('<b>Tóm lại:</b> cộng, trừ đa thức là cộng, trừ hệ số của các hạng tử đồng dạng; nhớ đổi dấu cả ngoặc khi trừ.',
      [S.indicate(tD, { dur: 1.2 }), S.indicate(cancel, { delay: 0.5 })], { wait: 1.5 });
  }
});
