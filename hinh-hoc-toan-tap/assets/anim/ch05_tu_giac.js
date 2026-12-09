/* Hoạt hình ch05 bài 1: tổng bốn góc của tứ giác bằng 360° (gom góc, chia hai tam giác, cả tứ giác lõm) */
GeoAnim.register('ch05_tu_giac', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P0 = [-6.5, -2.2], P1 = [0, -3.4], P2 = [2.2, 1.4], Dc = [-4.3, 3.2], Dl = [-2.4, -1.5];
    var tD = S.value(0);
    function pA() { return P0; }
    function pB() { return P1; }
    function pC() { return P2; }
    function pD() { var t = tD.s.v; return [Dc[0] + (Dl[0] - Dc[0]) * t, Dc[1] + (Dl[1] - Dc[1]) * t]; }
    var fn = [pA, pB, pC, pD];
    function angles() {
      var P = fn.map(function (f) { return f(); });
      return P.map(function (cu, i) {
        var pr = P[(i + 3) % 4], nx = P[(i + 1) % 4];
        var u = [pr[0] - cu[0], pr[1] - cu[1]], v = [nx[0] - cu[0], nx[1] - cu[1]];
        var ang = Math.atan2(Math.abs(u[0] * v[1] - u[1] * v[0]), u[0] * v[0] + u[1] * v[1]) * 180 / Math.PI;
        var turn = (cu[0] - pr[0]) * (nx[1] - cu[1]) - (cu[1] - pr[1]) * (nx[0] - cu[0]);
        return turn > 1e-9 ? ang : 360 - ang;
      });
    }
    function dir(i) { var c = fn[i](), n = fn[(i + 1) % 4](); return Math.atan2(n[1] - c[1], n[0] - c[0]) * 180 / Math.PI; }
    var cols = [K.blue, K.green, K.orange, K.pink], nm = ['A', 'B', 'C', 'D'];
    var A = S.point(pA, { color: K.white, label: 'A', labelDir: [-0.4, -0.35] });
    var B = S.point(pB, { color: K.white, label: 'B', labelDir: [0.35, -0.35] });
    var C = S.point(pC, { color: K.white, label: 'C', labelDir: [0.4, 0.3] });
    var D = S.point(pD, { color: K.white, label: 'D', labelDir: [-0.1, 0.45] });
    var quad = S.polygon([A, B, C, D], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var dAC = S.segment(A, C, { color: K.grey, dash: 8 }), dBD = S.segment(B, D, { color: K.grey, dash: 8 });
    var arcs = [0, 1, 2, 3].map(function (i) {
      var P = [pA, pB, pC, pD][i];
      return S.arc(P, 0.8, function () { return dir(i); }, function () { return dir(i) + angles()[i]; }, { color: cols[i], width: 5 });
    });
    var tx = 3.5;
    var ms = [0, 1, 2, 3].map(function (i) {
      return S.tex([tx, 0.3 - 0.85 * i], function () { return '\\widehat{' + nm[i] + '} = ' + S.fmt(angles()[i], 1) + '^\\circ'; }, { color: cols[i], anchor: 'left', size: 0.95 });
    });
    var sum = S.tex([tx, -3.3], function () { var a = angles(); return 'Tổng = ' + S.fmt(a[0] + a[1] + a[2] + a[3], 0) + '^\\circ'; }, { color: K.yellow, anchor: 'left', size: 1.1 });
    var two = S.tex([tx, -4.2], '= 2 \\cdot 180^\\circ', { color: K.yellow, anchor: 'left', size: 1.1 });
    /* gom bốn góc quanh một điểm */
    var W = [5.6, 2.8], R = 1.5, a0 = angles(), cum = [0, 0, 0, 0, 0], k;
    for (k = 0; k < 4; k++) cum[k + 1] = cum[k] + a0[k];
    function wp(d) { var r = d * Math.PI / 180; return [W[0] + R * Math.cos(r), W[1] + R * Math.sin(r)]; }
    var wedges = [0, 1, 2, 3].map(function (i) { return S.angle(wp(cum[i]), W, wp(cum[i + 1]), { r: R * 0.85, color: cols[i], fill: cols[i], fillOpacity: 0.5 }); });
    var wc = S.circle(W, R, { color: K.grey, width: 2 });
    var tri1 = S.polygon([A, B, C], { color: K.teal, fill: K.teal, fillOpacity: 0.28, width: 2 });
    var tri2 = S.polygon([A, C, D], { color: K.purple, fill: K.purple, fillOpacity: 0.28, width: 2 });
    var fin = S.tex([-0.3, -4.5], '\\widehat{A} + \\widehat{B} + \\widehat{C} + \\widehat{D} = 360^\\circ', { color: K.yellow, size: 1.15 });

    S.step('Đây là một <b>tứ giác</b> $ABCD$: bốn đỉnh, bốn cạnh nối liền thành một vòng kín.',
      [S.create(quad, { dur: 1.6 }), S.lag([S.create(A), S.create(B), S.create(C), S.create(D)], 0.25)]);
    S.step('Nối hai đỉnh không kề nhau ta được hai <b>đường chéo</b> $AC$ và $BD$.',
      [S.create([dAC, dBD], { dur: 1.2 })]);
    S.step('Đánh dấu bốn góc trong $\\widehat{A}$, $\\widehat{B}$, $\\widehat{C}$, $\\widehat{D}$. Số đo mỗi góc hiện bên phải.',
      [S.lag(S.create(arcs, { dur: 0.8 }), 0.25), S.lag(S.write(ms, { dur: 0.8 }), 0.25)]);
    S.step('Thử cắt bốn góc ra rồi xếp các đỉnh sát nhau quanh một điểm…',
      [S.create(wc, { dur: 0.8 })].concat(wedges.map(function (w, i) { return S.fadeIn(w, { scale: 0.3, dur: 0.9, delay: 0.5 + 0.7 * i }); })), { wait: 0.5 });
    S.step('…bốn góc ghép kín <b>một vòng tròn đầy</b>: tổng bốn góc bằng $360^\\circ$.',
      [S.write(sum), S.indicate(wedges, { dur: 1.2, delay: 0.5 })]);
    S.step('Vì sao? Đường chéo $AC$ chia tứ giác thành hai tam giác $ABC$ và $ACD$, mỗi tam giác có tổng góc $180^\\circ$.',
      [S.fadeOut([wedges, wc].reduce(function (a, b) { return a.concat(b); }, []), { dur: 0.6 }), S.create([tri1, tri2], { delay: 0.5, dur: 1.2 }), S.write(two, { delay: 1.4 })]);
    S.step('Kéo đỉnh $D$ vào trong: tứ giác thành <b>lõm</b>, góc $D$ lớn hơn $180^\\circ$ — nhưng tổng bốn góc vẫn là $360^\\circ$!',
      [S.fadeOut([tri1, tri2, dAC, two], { dur: 0.6 }), S.set(tD, { v: 1 }, { dur: 3, delay: 0.7 }), S.indicate(ms[3], { delay: 3.7 })], { wait: 0.5 });
    S.step('<b>Định lý:</b> tổng bốn góc của một tứ giác bằng $360^\\circ$.',
      [S.write(fin), S.indicate(sum, { delay: 0.5 })], { wait: 1.5 });
  }
});
