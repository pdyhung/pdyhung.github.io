/* Hoạt hình ch04 b1: tổng ba góc của tam giác = 180° và định lý góc ngoài */
GeoAnim.register('ch04_tong_ba_goc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var yb = -2.2, ya = 2.2;
    var tA = S.value(-1);
    var Bp = [-4, yb], Cp = [3.5, yb], Dp = [7, yb];
    var pA = S.point(function () { return [tA.s.v, ya]; }, { color: K.blue, label: 'A', labelDir: [0, 0.4] });
    var pB = S.point(Bp, { color: K.green, label: 'B', labelDir: [-0.4, -0.35] });
    var pC = S.point(Cp, { color: K.red, label: 'C', labelDir: [0.4, -0.35] });
    var tri = S.polygon([pA, pB, pC], { color: K.white, width: 3, fill: K.white, fillOpacity: 0.06 });
    var aA = S.angle(pB, pA, pC, { r: 0.8, color: K.blue, fill: K.blue, fillOpacity: 0.3, label: '\\alpha' });
    var aB = S.angle(pC, pB, pA, { r: 0.8, color: K.green, fill: K.green, fillOpacity: 0.3, label: '\\beta' });
    var aC = S.angle(pA, pC, pB, { r: 0.8, color: K.red, fill: K.red, fillOpacity: 0.3, label: '\\gamma' });
    var mA = S.tex([-5, -3.5], function () { return '\\alpha = ' + S.fmt(aA.measure(), 1) + '^\\circ'; }, { color: K.blue });
    var mB = S.tex([0, -3.5], function () { return '\\beta = ' + S.fmt(aB.measure(), 1) + '^\\circ'; }, { color: K.green });
    var mC = S.tex([5, -3.5], function () { return '\\gamma = ' + S.fmt(aC.measure(), 1) + '^\\circ'; }, { color: K.red });
    var sum = S.tex([0, -4.4], function () { return '\\alpha+\\beta+\\gamma = ' + S.fmt(aA.measure() + aB.measure() + aC.measure(), 1) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var ln = S.line([-8, ya], [8, ya], { color: K.grey, dash: 8, width: 2 });
    var px = S.point([-6.5, ya], { color: K.grey, label: 'x', labelDir: [0, 0.4] });
    var py = S.point([6.5, ya], { color: K.grey, label: 'y', labelDir: [0, 0.4] });
    var bA = S.angle(px, pA, pB, { r: 1.15, color: K.green, fill: K.green, fillOpacity: 0.3, label: '\\beta' });
    var cA = S.angle(pC, pA, py, { r: 1.15, color: K.red, fill: K.red, fillOpacity: 0.3, label: '\\gamma' });
    var par = S.tex([5.6, 3.6], 'xy \\parallel BC', { color: K.grey });
    var flat = S.tex([-5.6, 3.6], '\\beta + \\alpha + \\gamma = 180^\\circ', { color: K.yellow, size: 1.1 });
    var seg = S.segment(pC, Dp, { color: K.white, width: 3 });
    var pD = S.point(Dp, { color: K.white, label: 'D', labelDir: [0.1, -0.4] });
    var ext = S.angle(Dp, pC, pA, { r: 0.95, color: K.yellow, fill: K.yellow, fillOpacity: 0.3, label: '\\delta' });
    var extT = S.tex([5.2, 3.6], function () { return '\\delta = ' + S.fmt(ext.measure(), 1) + '^\\circ'; }, { color: K.yellow });
    var extR = S.tex([5.2, 2.7], '\\delta = \\alpha + \\beta', { color: K.yellow, size: 1.1 });

    S.step('Một tam giác $ABC$ bất kì. Ba góc của nó là $\\alpha$, $\\beta$, $\\gamma$.',
      [S.create(tri, { dur: 1.6 }), S.lag([S.create(pA), S.create(pB), S.create(pC)], 0.3), S.create([aA, aB, aC], { delay: 1.4 })]);
    S.step('Đo thử: ba số đo cộng lại bằng bao nhiêu? Kéo đỉnh $A$ đi chỗ khác, các góc đổi nhưng tổng <b>không đổi</b>.',
      [S.write([mA, mB, mC]), S.write(sum, { delay: 0.8 }),
       S.set(tA, { v: -3 }, { dur: 1.8, delay: 1.5 }), S.set(tA, { v: 2 }, { dur: 2.4, delay: 3.4 }), S.set(tA, { v: -1 }, { dur: 1.6, delay: 5.9 })], { wait: 0.5 });
    S.step('Vì sao luôn $180^\\circ$? Qua $A$ kẻ đường thẳng $xy$ <b>song song</b> với $BC$.',
      [S.create(ln, { dur: 1.2 }), S.create([px, py], { delay: 0.8 }), S.write(par, { delay: 1 }), S.fadeOut([mA, mB, mC, sum], { delay: 0.3 })]);
    S.step('Hai góc <b>so le trong</b>: $\\widehat{xAB} = \\widehat{B} = \\beta$ (xanh lá), $\\widehat{yAC} = \\widehat{C} = \\gamma$ (đỏ).',
      [S.create(bA), S.create(cA, { delay: 1.2 }), S.indicate(aB, { delay: 0.4 }), S.indicate(aC, { delay: 1.6 })]);
    S.step('Ba góc $\\beta$, $\\alpha$, $\\gamma$ đứng cạnh nhau tại $A$ ghép thành <b>góc bẹt</b> $xAy$.',
      [S.write(flat), S.indicate(bA), S.indicate(aA, { delay: 0.4 }), S.indicate(cA, { delay: 0.8 })], { wait: 1 });
    S.step('Vậy $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$ với mọi tam giác.',
      [S.indicate(flat, { dur: 1.2 })], { wait: 1 });
    S.step('Góc ngoài: kéo dài $BC$ về phía $C$ tới $D$. Góc $\\widehat{ACD} = \\delta$ kề bù với $\\gamma$.',
      [S.fadeOut([ln, px, py, par, flat, bA, cA]), S.create(seg, { delay: 0.6 }), S.create(pD, { delay: 1 }), S.create(ext, { delay: 1.4 }), S.write(extT, { delay: 1.6 })]);
    S.step('Vì $\\delta = 180^\\circ - \\gamma$ mà $\\alpha + \\beta = 180^\\circ - \\gamma$ nên <b>góc ngoài bằng tổng hai góc trong không kề</b>.',
      [S.write(extR), S.indicate(aA), S.indicate(aB, { delay: 0.5 }), S.indicate(ext, { delay: 1 }),
       S.set(tA, { v: 2 }, { dur: 2, delay: 1.5 }), S.set(tA, { v: -2 }, { dur: 2.4, delay: 3.6 })], { wait: 1 });
  }
});
