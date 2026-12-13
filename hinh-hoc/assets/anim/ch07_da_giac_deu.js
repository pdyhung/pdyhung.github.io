/* Hoạt hình ch07 bài 6: dựng đa giác đều nội tiếp */
GeoAnim.register('ch07_da_giac_deu', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var R = 3, PI = Math.PI, O = [-4.2, 0], tx = 3.6;
    function on(deg) { var a = deg * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    function dist(p, q) { return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1])); }
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [-0.35, 0.3] });
    var circ = S.circle(O, R, { color: K.blue, width: 3 });
    var names = ['A', 'B', 'C', 'D', 'E', 'F'];
    var dirs = [[0.35, -0.1], [0.2, 0.4], [-0.3, 0.4], [-0.45, -0.1], [-0.3, -0.5], [0.2, -0.5]];
    var P = [], arcs = [];
    for (var k = 0; k < 6; k++) {
      P.push(S.point(on(60 * k), { color: K.yellow, label: names[k], labelDir: dirs[k] }));
      (function (k) { arcs.push(S.arc(on(60 * k), R, 60 * k + 120 - 24, 60 * k + 120 + 24, { color: K.orange, width: 2.5 })); })(k);
    }
    var radR = S.segment(Op, P[0], { color: K.green, width: 3 });
    var t1 = S.tex([tx, 3.4], '\\text{khẩu độ compa} = R = ' + S.fmt(R, 0), { color: K.green, size: 1.05 });
    S.step('Vẽ đường tròn $(O; R)$, lấy điểm $A$ trên đường tròn. Giữ <b>khẩu độ compa bằng $R$</b>: đặt mũi nhọn tại $A$, vạch cung cắt đường tròn tại $B$.',
      [S.create(circ), S.create([Op, P[0]], { delay: 0.6 }), S.create(radR, { delay: 0.9 }), S.write(t1, { delay: 1.2 }), S.create(arcs[0], { delay: 1.8 }), S.create(P[1], { delay: 2.6 })]);

    var tri = S.polygon([Op, P[0], P[1]], { color: K.teal, width: 3, fill: K.teal, fillOpacity: 0.25 });
    var a60 = S.angle(P[0], Op, P[1], { r: 0.7, color: K.purple });
    var t2 = S.tex([tx, 2.0], 'OA = OB = AB = R \\Rightarrow \\triangle OAB \\text{ đều}', { color: K.teal, size: 1.0 });
    var t3 = S.tex([tx, 0.8], '\\widehat{AOB} = 60^\\circ', { color: K.purple, size: 1.2 });
    S.step('Tam giác $OAB$ có ba cạnh cùng bằng $R$ nên là tam giác đều: góc ở tâm $\\widehat{AOB} = 60^\\circ$.',
      [S.create(tri), S.create(a60, { delay: 0.6 }), S.write([t2, t3], { delay: 0.9 })], { wait: 0.5 });

    var hexp = S.polygon(P, { color: K.yellow, width: 3.5, fill: K.yellow, fillOpacity: 0.15 });
    var t4 = S.tex([tx, -0.6], '6 \\cdot 60^\\circ = 360^\\circ', { color: K.purple, size: 1.1 });
    var t5 = S.tex([tx, -1.8], 'AB = BC = \\dots = R', { color: K.yellow, size: 1.1 });
    var seq = [];
    for (var j = 1; j < 6; j++) { seq.push(S.create(arcs[j], { dur: 0.5 })); if (j < 5) seq.push(S.create(P[j + 1], { dur: 0.4 })); }
    var lag = [];
    for (var q = 0; q < seq.length; q++) lag.push(seq[q]);
    S.step('Giữ nguyên khẩu độ, vạch tiếp từ $B$ được $C$, rồi $D$, $E$, $F$. Sau <b>6 lần</b> ta quay về $A$ vì $6 \\cdot 60^\\circ = 360^\\circ$. Nối lại: <b>lục giác đều</b> $ABCDEF$ có cạnh bằng $R$.',
      [S.lag(lag, 0.45), S.create(hexp, { delay: 4.2 }), S.write([t4, t5], { delay: 4.8 })], { wait: 0.5 });

    var trig = S.polygon([P[0], P[2], P[4]], { color: K.red, width: 4, fill: K.red, fillOpacity: 0.2 });
    var ac = dist(on(0), on(120));
    var t6 = S.tex([tx, 3.4], 'AC = ' + S.fmt(ac, 2) + ' = R\\sqrt{3}', { color: K.red, size: 1.2 });
    S.step('Nối cách một đỉnh: $A, C, E$ được <b>tam giác đều</b>. Mỗi cung bằng $120^\\circ$ nên cạnh $AC = R\\sqrt3$.',
      [S.fadeOut([t1, t2, t3, t4, t5, tri, a60]), S.create(trig, { delay: 0.6 }), S.write(t6, { delay: 1.2 }), S.indicate(trig, { delay: 2 })], { wait: 0.5 });

    var sq = S.polygon([on(0), on(90), on(180), on(270)], { color: K.pink, width: 4, fill: K.pink, fillOpacity: 0.2 });
    var d1 = S.segment(on(0), on(180), { color: K.grey, width: 2, dash: 6 }), d2 = S.segment(on(90), on(270), { color: K.grey, width: 2, dash: 6 });
    var ra = S.angle(on(0), Op, on(90), { r: 0.4, right: true, color: K.pink });
    var sd = dist(on(0), on(90));
    var t7 = S.tex([tx, 2.0], 'AB = ' + S.fmt(sd, 2) + ' = R\\sqrt{2}', { color: K.pink, size: 1.2 });
    S.step('Hình vuông: vẽ một đường kính, dựng đường kính vuông góc với nó (đường trung trực). Bốn đầu mút tạo <b>hình vuông</b> nội tiếp, cạnh $R\\sqrt2$.',
      [S.fadeOut([hexp, trig, t6, radR].concat(arcs, P)), S.create([d1, d2], { delay: 0.8 }), S.create(ra, { delay: 1.4 }), S.create(sq, { delay: 1.8 }), S.write(t7, { delay: 2.4 })], { wait: 0.5 });

    /* Tổng quát: n cạnh */
    var tn = S.value(3);
    function nn() { return Math.round(tn.s.v); }
    function vert(k) { return on(360 * k / nn()); }
    var poly = S.polygon(function () { var a = []; for (var k = 0; k < nn(); k++) a.push(vert(k)); return a; }, { color: K.yellow, width: 3.5, fill: K.yellow, fillOpacity: 0.15 });
    var apo = S.segment(Op, function () { var p = vert(0), q = vert(1); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, { color: K.purple, width: 3, dash: 6 });
    var side = S.segment(function () { return vert(0); }, function () { return vert(1); }, { color: K.orange, width: 5 });
    function sn(x) { return Math.sin(x * PI / 180); }
    var g1 = S.tex([tx, 3.5], function () { return 'n = ' + nn(); }, { color: K.white, size: 1.3 });
    var g2 = S.tex([tx, 2.3], function () { return 'a = 2R\\sin\\dfrac{180^\\circ}{n} = ' + S.fmt(2 * R * sn(180 / nn()), 2); }, { color: K.orange, size: 1.05 });
    var g3 = S.tex([tx, 1.0], function () { return 'r_{n} = R\\cos\\dfrac{180^\\circ}{n} = ' + S.fmt(R * Math.cos(PI / nn()), 2); }, { color: K.purple, size: 1.05 });
    var g4 = S.tex([tx, -0.4], function () { return 'S = \\dfrac{n}{2}R^2\\sin\\dfrac{360^\\circ}{n} = ' + S.fmt(nn() / 2 * R * R * sn(360 / nn()), 2); }, { color: K.yellow, size: 1.05 });
    var g5 = S.tex([tx, -1.8], '\\text{hình tròn: } \\pi R^2 = ' + S.fmt(PI * R * R, 2), { color: K.blue, size: 1.0 });
    S.step('Tổng quát, đa giác đều $n$ cạnh nội tiếp $(O; R)$ chia thành $n$ tam giác cân, góc ở tâm $\\dfrac{360^\\circ}{n}$. Cạnh $a = 2R\\sin\\dfrac{180^\\circ}{n}$, trung đoạn $r = R\\cos\\dfrac{180^\\circ}{n}$.',
      [S.fadeOut([sq, d1, d2, ra, t7]), S.create([poly, side, apo], { delay: 0.8 }), S.write([g1, g2, g3, g4, g5], { delay: 1.2 }),
       S.set(tn, { v: 4 }, { dur: 0.3, delay: 3.5 }), S.set(tn, { v: 6 }, { dur: 0.3, delay: 5.2 })], { wait: 0.5 });
    S.step('Tăng dần số cạnh $n$: $8$, $12$, $24$, $60$… đa giác ngày càng <b>áp sát đường tròn</b>, và diện tích tiến dần tới $\\pi R^2$.',
      [S.set(tn, { v: 8 }, { dur: 0.3 }), S.set(tn, { v: 12 }, { dur: 0.3, delay: 1.6 }), S.set(tn, { v: 24 }, { dur: 0.3, delay: 3.2 }), S.set(tn, { v: 60 }, { dur: 0.3, delay: 4.8 }), S.indicate(g4, { delay: 5.4 })], { wait: 0.5 });
    S.step('Tổng kết: lục giác đều dựng bằng $6$ lần vạch compa cạnh $R$; từ đó có tam giác đều (cạnh $R\\sqrt3$) và hình vuông (cạnh $R\\sqrt2$). Tổng quát $a = 2R\\sin\\dfrac{180^\\circ}{n}$.',
      [S.set(tn, { v: 6 }, { dur: 0.3 }), S.indicate([g2, g3], { delay: 0.8 })], { wait: 1.5 });
  }
});
