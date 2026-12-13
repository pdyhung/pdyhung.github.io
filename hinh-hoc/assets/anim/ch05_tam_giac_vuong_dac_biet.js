/* Hoạt hình ch05: tam giác vuông đặc biệt 45-45-90 và 30-60-90 */
GeoAnim.register('ch05_tam_giac_vuong_dac_biet', {
  bbox: [-9.2, 5.4, 9.2, -4.8],
  build: function (S, K) {
    var s = S.value(2.2), r3 = Math.sqrt(3);
    function X() { return s.s.v; }
    var O = [-6.5, -2.2], Q = [2, -2.2];
    function d() { return X(); }
    var pO = S.point(O), pR = S.point(function () { return [O[0] + d(), O[1]]; }), pT = S.point(function () { return [O[0], O[1] + d()]; }),
        pC = S.point(function () { return [O[0] + d(), O[1] + d()]; });
    var sq = S.polygon(function () { return [O, pR.s.pos, pC.s.pos, pT.s.pos]; }, { color: K.white, width: 2.5 });
    var diag = S.segment(pR, pT, { color: K.yellow, width: 4 });
    var tri = S.polygon(function () { return [O, pR.s.pos, pT.s.pos]; }, { color: K.yellow, fill: K.blue, fillOpacity: 0.28, width: 3 });
    var r1 = S.angle(pR, pO, pT, { right: true, r: 0.4, color: K.white, width: 2 });
    var a1 = S.angle(pO, pR, pT, { r: 0.9, color: K.orange, label: '45^\\circ', fill: K.orange, fillOpacity: 0.25 });
    var a2 = S.angle(pR, pT, pO, { r: 0.9, color: K.orange, label: '45^\\circ', fill: K.orange, fillOpacity: 0.25 });
    var l1 = S.tex(function () { return [O[0] + X() / 2, O[1] - 0.5]; }, 'x', { color: K.blue });
    var l2 = S.tex(function () { return [O[0] - 0.5, O[1] + X() / 2]; }, 'x', { color: K.blue });
    var l3 = S.tex(function () { return [O[0] + X() / 2 + 1.2, O[1] + X() / 2 + 0.9]; }, 'x\\sqrt2', { color: K.yellow, size: 0.95 });
    var f1 = S.tex([-5.4, -3.9], 'c = \\sqrt{x^2 + x^2} = x\\sqrt2', { color: K.yellow, size: 0.95 });
    var p1 = S.point(function () { return [Q[0] - d(), Q[1]]; }), p2 = S.point(function () { return [Q[0] + d(), Q[1]]; }),
        p3 = S.point(function () { return [Q[0], Q[1] + d() * r3]; }), pH = S.point(Q);
    var eq = S.polygon(function () { return [p1.s.pos, p2.s.pos, p3.s.pos]; }, { color: K.white, width: 2.5 });
    var hgt = S.segment(p3, pH, { color: K.white, dash: 8, width: 2 });
    var half = S.polygon(function () { return [Q, p2.s.pos, p3.s.pos]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.28, width: 3.5 });
    var r2 = S.angle(p2, pH, p3, { right: true, r: 0.4, color: K.white, width: 2 });
    var b60 = S.angle(pH, p2, p3, { r: 0.9, color: K.pink, label: '60^\\circ', fill: K.pink, fillOpacity: 0.25 });
    var b30 = S.angle(pH, p3, p2, { r: 1.4, color: K.teal, label: '30^\\circ', fill: K.teal, fillOpacity: 0.25 });
    var m1 = S.tex(function () { return [Q[0] + X() / 2, Q[1] - 0.5]; }, 'x', { color: K.blue });
    var m2 = S.tex(function () { return [Q[0] + 0.8, Q[1] + X() * r3 * 0.35]; }, 'x\\sqrt3', { color: K.green, size: 0.95 });
    var m3 = S.tex(function () { return [Q[0] + X() / 2 + 0.8, Q[1] + X() * r3 / 2 + 0.3]; }, '2x', { color: K.yellow });
    var eqt = S.tex([Q[0] - 0.4, 4.2], '\\text{tam giác đều cạnh } 2x', { color: K.white, size: 0.85 });
    var f2 = S.tex([2, -3.9], 'h = \\sqrt{(2x)^2 - x^2} = x\\sqrt3', { color: K.green, size: 0.95 });
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var v1 = S.tex([-5.6, 4.0], function () { return '\\dfrac{c}{x} = ' + S.fmt(dist(pR.s.pos, pT.s.pos) / d(), 3) + '\\;(=\\sqrt2)'; }, { color: K.yellow, size: 0.9 });
    var v2 = S.tex([6.0, 4.0], function () { return '\\dfrac{2x}{x} = ' + S.fmt(dist(p2.s.pos, p3.s.pos) / dist(Q, p2.s.pos), 3) + ',\\; \\dfrac{x\\sqrt3}{x} = ' + S.fmt(dist(Q, p3.s.pos) / dist(Q, p2.s.pos), 3); }, { color: K.purple, size: 0.8 });
    var vx = S.tex([0, -4.45], function () { return 'x = ' + S.fmt(X(), 2); }, { color: K.white, size: 0.9 });
    var sm1 = S.tex([-5.4, -3.9], '1 : 1 : \\sqrt2', { color: K.yellow, size: 1.2 });
    var sm2 = S.tex([2, -3.9], '1 : \\sqrt3 : 2', { color: K.purple, size: 1.2 });

    S.step('Một <b>hình vuông</b> cạnh $x$. Ta cắt nó theo đường chéo.', [S.create(sq, { dur: 1.3 })]);
    S.step('Đường chéo chia hình vuông thành hai tam giác vuông cân: hai góc nhọn đều bằng $45^\\circ$.',
      [S.create(diag), S.create(tri, { delay: 0.6 }), S.create(r1, { delay: 1 }), S.create(a1, { delay: 1.2 }), S.create(a2, { delay: 1.4 })]);
    S.step('Hai cạnh góc vuông cùng bằng $x$; theo Pythagore, cạnh huyền là $x\\sqrt2$.',
      [S.lag([S.write(l1), S.write(l2), S.write(l3)], 0.3), S.write(f1, { delay: 1.2 })]);
    S.step('Giờ lấy một <b>tam giác đều</b> cạnh $2x$ và kẻ đường cao: nó chia đáy làm hai đoạn $x$.',
      [S.create(eq, { dur: 1.4 }), S.create(hgt, { delay: 1.2 }), S.write(eqt, { delay: 1.2 })]);
    S.step('Nửa tam giác đều là tam giác vuông với các góc $30^\\circ$, $60^\\circ$, $90^\\circ$. Cạnh đối góc $30^\\circ$ là $x$, bằng nửa cạnh huyền $2x$.',
      [S.fadeOut(eqt, { dur: 0.3 }), S.create(half), S.create(r2, { delay: 0.5 }), S.create(b60, { delay: 0.7 }), S.create(b30, { delay: 0.9 }),
       S.lag([S.write(m1), S.write(m2), S.write(m3)], 0.3, 0.8)]);
    S.step('Đường cao tính bằng Pythagore: $h = \\sqrt{4x^2 - x^2} = x\\sqrt3$.', [S.write(f2), S.indicate(m2, { delay: 0.8 })]);
    S.step('Thay đổi $x$: hai tam giác phóng to, thu nhỏ nhưng các tỉ số không đổi.',
      [S.fadeOut([f1, f2], { dur: 0.4 }), S.write(v1, { delay: 0.3 }), S.write(v2, { delay: 0.5 }), S.write(vx, { delay: 0.5 }),
       S.set(s, { v: 1.5 }, { dur: 2, delay: 1.2 }), S.set(s, { v: 2.5 }, { dur: 2.4, delay: 3.4 })], { wait: 0.5 });
    S.step('<b>Ghi nhớ:</b> tam giác $45^\\circ$–$45^\\circ$–$90^\\circ$ có cạnh tỉ lệ $1 : 1 : \\sqrt2$; tam giác $30^\\circ$–$60^\\circ$–$90^\\circ$ có cạnh tỉ lệ $1 : \\sqrt3 : 2$.',
      [S.fadeOut([v1, v2, vx], { dur: 0.4 }), S.write(sm1, { delay: 0.5 }), S.write(sm2, { delay: 0.8 }), S.indicate([sm1, sm2], { delay: 1.8 })], { wait: 1.5 });
  }
});
