/* Hoạt hình ch02 b3: hợp hai phép biến hình */
GeoAnim.register('ch02_hop', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = [[-6, -3], [-3.5, -3], [-5, 0]];
    // lật từng phần qua đường (điểm Q, góc th): phần vuông góc nhân cos(pi*w)
    function flip(p, Q, th, w) {
      var ux = Math.cos(th), uy = Math.sin(th), vx = p[0] - Q[0], vy = p[1] - Q[1], t = vx * ux + vy * uy;
      var px = vx - t * ux, py = vy - t * uy, c = Math.cos(Math.PI * w);
      return [Q[0] + t * ux + px * c, Q[1] + t * uy + py * c];
    }
    function mapAll(f) { return function () { return P.map(f); }; }
    // phần 1: hai đối xứng trục song song d1: x=-1.5, d2: x=1
    var w1 = S.value(0), w2 = S.value(0), h = 2.5;
    var d1 = S.line([-1.5, -5], [-1.5, 5], { color: K.green, dash: 8, width: 2 }), d2 = S.line([1, -5], [1, 5], { color: K.purple, dash: 8, width: 2 });
    var l1 = S.tex([-1.9, 4.3], 'd_1', { color: K.green }), l2 = S.tex([1.4, 4.3], 'd_2', { color: K.purple });
    var base = S.polygon(P, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    function im1(p) { return flip(p, [-1.5, 0], Math.PI / 2, w1.s.v); }
    function im2(p) { return flip(im1(p), [1, 0], Math.PI / 2, w2.s.v); }
    var r1 = S.polygon(mapAll(im1), { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var r2 = S.polygon(mapAll(im2), { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var vec = S.arrow(P[0], function () { return im2(P[0]); }, { color: K.yellow, width: 3 });
    var vecT = S.tex([-0.2, -4.2], function () { return 'AA\'\' = ' + S.fmt(im2(P[0])[0] - P[0][0], 1) + ' = 2h = 2 \\cdot ' + S.fmt(h, 1); }, { color: K.yellow, size: 1.1 });
    // phần 2: hai đường cắt nhau tại O, góc 30°
    var Q0 = [0, 0], phi = Math.PI / 6;
    var Pb = [[2, -2.2], [4.5, -2.2], [3.2, 0.6]];
    var w3 = S.value(0), w4 = S.value(0);
    function jm1(p) { return flip(p, Q0, 0, w3.s.v); }
    function jm2(p) { return flip(jm1(p), Q0, phi, w4.s.v); }
    var e1 = S.line([-7, 0], [7, 0], { color: K.green, dash: 8, width: 2 }), e2 = S.line([-8 * Math.cos(phi), -8 * Math.sin(phi)], [8 * Math.cos(phi), 8 * Math.sin(phi)], { color: K.purple, dash: 8, width: 2 });
    var base2 = S.polygon(Pb, { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 3 });
    var s1 = S.polygon(function () { return Pb.map(jm1); }, { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var s2 = S.polygon(function () { return Pb.map(jm2); }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var Oq = S.point(Q0, { color: K.white, label: 'O', labelDir: [-0.5, -0.5] });
    var rA = S.segment(Q0, Pb[1], { color: K.blue, width: 2 });
    var rB = S.segment(Q0, function () { return jm2(Pb[1]); }, { color: K.orange, width: 2 });
    var rAng = S.angle(Pb[1], Q0, function () { return jm2(Pb[1]); }, { r: 1.5, color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.2 });
    var rT = S.tex([-3.2, 2.8], function () { return '\\varphi = 30^\\circ \\Rightarrow \\text{góc quay } 2\\varphi = ' + S.fmt(rAng.measure(), 0) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    // phần 3: thứ tự
    var Tp = [[0.5, 0.5], [1.7, 0.5], [0.5, 1.5]];
    var sa = S.polygon(Tp, { color: K.pink, fill: K.pink, fillOpacity: 0.25, width: 3 });
    var sb = S.polygon(Tp, { color: K.teal, fill: K.teal, fillOpacity: 0.25, width: 3 });
    var oa = S.point([0, 0], { color: K.white, label: 'O', labelDir: [-0.5, -0.4] });
    var t1 = S.tex([-4.3, 3.6], 'T \\text{ rồi } Q:\\ \\text{trượt } 2{,}5 \\text{ rồi quay } 90^\\circ', { color: K.pink, size: 0.9 });
    var t2 = S.tex([-4.3, -3.8], 'Q \\text{ rồi } T:\\ \\text{quay } 90^\\circ \\text{ rồi trượt } 2{,}5', { color: K.teal, size: 0.9 });
    var neq = S.tex([5.2, 0.2], 'G \\circ F \\neq F \\circ G', { color: K.yellow, size: 1.3 });
    var sum = [S.tex([0, 2.8], 'G \\circ F\\ :\\ \\text{thực hiện } F \\text{ trước, } G \\text{ sau}', { size: 1.2, color: K.white }),
      S.tex([0, 1.3], 'D_{d_2} \\circ D_{d_1} = T_{\\vec v},\\ |\\vec v| = 2h \\quad (d_1 \\parallel d_2)', { size: 1.1, color: K.green }),
      S.tex([0, -0.2], 'D_{d_2} \\circ D_{d_1} = Q_{(O,\\,2\\varphi)} \\quad (d_1 \\cap d_2 = O)', { size: 1.1, color: K.purple }),
      S.tex([0, -1.7], '\\text{Thứ tự thường làm đổi kết quả}', { size: 1.1, color: K.yellow })];

    S.step('Một hình $\\mathcal{H}$ (tam giác). Ta sẽ thực hiện <b>liên tiếp hai phép biến hình</b>: hợp của chúng là một phép biến hình mới.',
      [S.create(base, { dur: 1.2 })]);
    S.step('Hai trục <b>song song</b> $d_1$, $d_2$ cách nhau $h$. Lật qua $d_1$ trước…',
      [S.create([d1, d2], { dur: 0.8 }), S.write([l1, l2], { delay: 0.6 }), S.fadeIn(r1, { delay: 1 }), S.set(w1, { v: 1, dur: 2.4, delay: 1 })]);
    S.step('…rồi lật qua $d_2$. Hình cuối chỉ <b>trượt</b> đi so với ban đầu: không còn bị lật, theo hướng $d_1 \\to d_2$.',
      [S.fadeIn(r2, { delay: 0.1 }), S.set(w2, { v: 1, dur: 2.4 })], { wait: 0.5 });
    S.step('Mũi tên nối $A$ với ảnh $A\'\'$ dài đúng $2h$: <b>hai đối xứng trục song song cho một phép tịnh tiến</b>.',
      [S.create(vec, { dur: 1 }), S.write(vecT, { delay: 0.8 }), S.fadeOut(r1, { delay: 1.5 })], { wait: 1 });
    S.step('Bây giờ hai trục <b>cắt nhau</b> tại $O$, hợp thành góc $\\varphi = 30^\\circ$. Lật qua trục thứ nhất, rồi trục thứ hai.',
      [S.fadeOut([base, r1, r2, vec, vecT, d1, d2, l1, l2], { dur: 0.6 }), S.create([e1, e2], { delay: 0.6 }), S.fadeIn(Oq, { delay: 0.8 }), S.fadeIn([base2, s1], { delay: 1.2 }), S.set(w3, { v: 1, dur: 2, delay: 1.6 }), S.fadeIn(s2, { delay: 3.7 }), S.set(w4, { v: 1, dur: 2, delay: 3.8 })], { wait: 1 });
    S.step('Kết quả là một <b>phép quay</b> quanh $O$ với góc $2\\varphi = 60^\\circ$, gấp đôi góc giữa hai trục.',
      [S.fadeOut(s1, { dur: 0.4 }), S.create([rA, rB], { dur: 0.6 }), S.create(rAng, { delay: 0.5 }), S.write(rT, { delay: 0.8 })], { wait: 1 });
    S.step('Thứ tự <b>có quan trọng</b>: cùng trượt $2{,}5$ ô và quay $90^\\circ$ quanh $O$, nhưng làm trước hay sau cho hai vị trí khác nhau.',
      [S.fadeOut([base2, s2, e1, e2, rA, rB, rAng, rT, Oq], { dur: 0.6 }), S.fadeIn([sa, sb, oa], { delay: 0.6 }),
        S.shift(sa, [2.5, 0], { delay: 1.4, dur: 1.2 }), S.rotate(sa, 90, [0, 0], { delay: 2.8, dur: 1.5 }),
        S.rotate(sb, 90, [0, 0], { delay: 1.4, dur: 1.5 }), S.shift(sb, [2.5, 0], { delay: 3, dur: 1.2 }),
        S.write([t1, t2], { delay: 1 }), S.write(neq, { delay: 4.6 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> quy tắc $G \\circ F$ — $F$ trước, $G$ sau; hai trục song song cho tịnh tiến $2h$, hai trục cắt nhau cho phép quay $2\\varphi$.',
      [S.fadeOut([sa, sb, oa, t1, t2, neq], { dur: 0.6 }), S.lag(sum.map(function (s) { return S.write(s); }), 0.6, 0.6)], { wait: 1.5 });
  }
});
