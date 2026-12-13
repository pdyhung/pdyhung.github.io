/* Hoạt hình ch03 b4: góc đối đỉnh, kề bù, so le trong, đồng vị, trong cùng phía */
GeoAnim.register('ch03_duong_thang_goc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = Math.PI / 180;
    var phi = S.value(62), h = 1.6;
    function Mp() { return [h / Math.tan(phi.s.v * R), h]; }
    function Np() { var m = Mp(); return [-m[0], -h]; }
    var la = S.line([-7.5, h], [7.5, h], { color: K.white, width: 3 });
    var lb = S.line([-7.5, -h], [7.5, -h], { color: K.white, width: 3 });
    function Lc() { return h / Math.sin(phi.s.v * R) + 1.8; }
    var lc = S.segment(function () { return [-Lc() * Math.cos(phi.s.v * R), -Lc() * Math.sin(phi.s.v * R)]; },
      function () { return [Lc() * Math.cos(phi.s.v * R), Lc() * Math.sin(phi.s.v * R)]; }, { color: K.yellow, width: 3 });
    var M = S.point(Mp, { color: K.white, label: 'M', labelDir: [0.45, 0.4] });
    var N = S.point(Np, { color: K.white, label: 'N', labelDir: [-0.5, -0.4] });
    var la_t = S.tex([-6.9, h + 0.45], 'a', { size: 1 }), lb_t = S.tex([-6.9, -h + 0.45], 'b', { size: 1 });
    var O = S.point([0, 0], { color: K.purple, label: 'O', labelDir: [0.4, -0.4] });
    function sec(V, a0, a1, col, op) {
      return S.polygon(function () {
        var v = V(), p = [v], a = a0(), b = a1(), i;
        for (i = 0; i <= 14; i++) { var t = (a + (b - a) * i / 14) * R; p.push([v[0] + 0.95 * Math.cos(t), v[1] + 0.95 * Math.sin(t)]); }
        return p;
      }, { color: col, fill: col, fillOpacity: op == null ? 0.5 : op, width: 1.5 });
    }
    function lab(V, a0, a1, txt, col) {
      return S.tex(function () { var v = V(), m = (a0() + a1()) / 2 * R; return [v[0] + 1.45 * Math.cos(m), v[1] + 1.45 * Math.sin(m)]; }, txt, { color: col, size: 0.8 });
    }
    var P = function () { return phi.s.v; }, Q = function () { return 180; }, Z = function () { return 0; };
    var P180 = function () { return 180 + phi.s.v; }, T = function () { return 360; };
    var sM = [sec(Mp, Z, P, K.blue), sec(Mp, P, Q, K.orange), sec(Mp, Q, P180, K.blue), sec(Mp, P180, T, K.orange)];
    var sN = [sec(Np, Z, P, K.blue), sec(Np, P, Q, K.orange), sec(Np, Q, P180, K.blue), sec(Np, P180, T, K.orange)];
    var nm = [
      [lab(Mp, Z, P, '1', K.blue), lab(Mp, P, Q, '2', K.orange), lab(Mp, Q, P180, '3', K.blue), lab(Mp, P180, T, '4', K.orange)],
      [lab(Np, Z, P, '5', K.blue), lab(Np, P, Q, '6', K.orange), lab(Np, Q, P180, '7', K.blue), lab(Np, P180, T, '8', K.orange)]];
    function f(x) { return S.fmt(x, 0); }
    var eq1 = S.tex([-4.6, -3.9], function () { return '\\widehat{1} + \\widehat{2} = 180^\\circ'; }, { size: 1, color: K.orange });
    var eq2 = S.tex([4.6, -3.9], function () { return '\\widehat{3} + \\widehat{2} = 180^\\circ'; }, { size: 1, color: K.orange });
    var eq3 = S.tex([0, 4.2], '\\widehat{1} = \\widehat{3}\\ \\text{(đối đỉnh)}', { size: 1.1, color: K.blue });
    var rotA = S.line([-7.5, h], [7.5, h], { color: K.teal, width: 3, dash: 8 });
    var rd = S.tex([5.2, 0.2], 'Q_{O}^{180^\\circ}:\\ M \\mapsto N,\\ a \\mapsto b', { size: 0.9, color: K.purple });
    var eq4 = S.tex([0, 4.2], '\\widehat{3} = \\widehat{5}\\ \\text{(so le trong)}', { size: 1.1, color: K.blue });
    var eq5 = S.tex([0, 4.2], '\\widehat{1} = \\widehat{5}\\ \\text{(đồng vị)}', { size: 1.1, color: K.blue });
    var eq6 = S.tex([0, 4.2], '\\widehat{3} + \\widehat{6} = 180^\\circ\\ \\text{(trong cùng phía)}', { size: 1.1, color: K.orange });
    var live = S.tex([0, -4.2], function () { var v = phi.s.v; return '\\widehat{3} = ' + f(v) + '^\\circ = \\widehat{5},\\quad \\widehat{3} + \\widehat{6} = ' + f(v + 180 - v) + '^\\circ'; }, { size: 1, color: K.yellow });
    function dim(arr, op) { return arr.map(function (m) { return S.set(m, { opacity: op, dur: 0.5 }); }); }

    S.step('Hai đường thẳng cắt nhau tạo ra bốn góc. Hai góc <b>kề bù</b> ($\\widehat{1}$ và $\\widehat{2}$) có tổng $180^\\circ$.',
      [S.create(la), S.create(lc, { delay: 0.5 }), S.create(M, { delay: 1 }), S.create(sM[0], { delay: 1.2 }), S.create(sM[1], { delay: 1.6 }), S.write(nm[0][0], { delay: 1.6 }), S.write(nm[0][1], { delay: 1.8 }), S.write(eq1, { delay: 2.2 })]);
    S.step('Góc $\\widehat{3}$ cũng kề bù với $\\widehat{2}$, nên cũng cộng với $\\widehat{2}$ ra $180^\\circ$. Vậy hai góc <b>đối đỉnh</b> bằng nhau.',
      [S.create(sM[2]), S.write(nm[0][2], { delay: 0.3 }), S.write(eq2, { delay: 0.6 }), S.write(eq3, { delay: 1.6 }), S.indicate([sM[0], sM[2]], { delay: 2, dur: 1 })]);
    S.step('Kẻ thêm đường thẳng $b$ song song với $a$, cắt $c$ tại $N$. Trung điểm $O$ của $MN$ là tâm của một phép quay $180^\\circ$.',
      [S.fadeOut([eq1, eq2, eq3, sM[1], nm[0][1], sM[3]], { dur: 0.5 }), S.create(lb, { delay: 0.4 }), S.create(N, { delay: 1 }), S.fadeIn([la_t, lb_t], { delay: 1 }), S.create(O, { delay: 1.4 })]);
    S.step('Phép quay $180^\\circ$ quanh $O$ biến $M$ thành $N$ và đường thẳng $a$ thành đường thẳng qua $N$ song song với $a$ — chính là $b$ (tiên đề Euclid).',
      [S.write(rd), S.indicate([la, lb], { dur: 1.2, delay: 0.5 })]);
    S.step('Phép quay giữ nguyên góc, nên $\\widehat{3}$ tại $M$ biến thành $\\widehat{5}$ tại $N$: hai góc <b>so le trong</b> bằng nhau.',
      [S.fadeOut(rd, { dur: 0.4 }), S.create(sN[0]), S.write(nm[1][0], { delay: 0.3 }), S.write(eq4, { delay: 0.8 }), S.indicate([sM[2], sN[0]], { delay: 1.2, dur: 1.2 })]);
    S.step('Góc $\\widehat{1}$ đối đỉnh với $\\widehat{3}$ nên cũng bằng $\\widehat{5}$: hai góc <b>đồng vị</b> bằng nhau.',
      [S.fadeOut(eq4, { dur: 0.4 }), S.write(eq5, { delay: 0.4 }), S.fadeIn(sM[0]), S.write(nm[0][0], { delay: 0.2 }), S.indicate([sM[0], sN[0]], { delay: 1, dur: 1.2 })]);
    S.step('Còn góc $\\widehat{6}$ kề bù với $\\widehat{5}$, nên hai góc <b>trong cùng phía</b> $\\widehat{3}$ và $\\widehat{6}$ có tổng $180^\\circ$.',
      [S.fadeOut(eq5, { dur: 0.4 }), S.create(sN[1]), S.write(nm[1][1], { delay: 0.3 }), S.write(eq6, { delay: 0.8 }), S.indicate([sM[2], sN[1]], { delay: 1.2, dur: 1.2 })]);
    S.step('Xoay cát tuyến $c$ thật nhiều lần: $\\widehat{3}$ và $\\widehat{5}$ luôn bằng nhau, còn $\\widehat{3} + \\widehat{6}$ luôn là $180^\\circ$.',
      [S.fadeOut(eq6, { dur: 0.4 }), S.write(live, { delay: 0.3 }), S.set(phi, { v: 115, dur: 2.5, delay: 0.5 }), S.set(phi, { v: 40, dur: 2.5, delay: 3.2 }), S.set(phi, { v: 62, dur: 1.5, delay: 6 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> hai đường thẳng song song bị cắt bởi một cát tuyến thì so le trong bằng nhau, đồng vị bằng nhau, trong cùng phía bù nhau.',
      [S.indicate(live, { dur: 1.2 })], { wait: 1.5 });
  }
});
