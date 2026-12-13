/* Hoạt hình ch07 bài 3: góc nội tiếp, góc ở tâm, tứ giác nội tiếp */
GeoAnim.register('ch07_goc_noi_tiep', {
  bbox: [-7.5, 4.7, 7.5, -4.7],
  build: function (S, K) {
    var R = 3, O = [-3.4, 0], PI = Math.PI, tx = 3.9;
    function on(deg) { var a = deg * PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    var tM = S.value(100), tB = S.value(330);
    var A = S.point(on(210), { color: K.blue, label: 'A', labelDir: [-0.4, -0.3] });
    var B = S.point(function () { return on(tB.s.v); }, { color: K.blue, label: 'B', labelDir: [0.35, -0.3] });
    var M = S.point(function () { return on(tM.s.v); }, { color: K.yellow, label: 'M', labelDir: [0, 0.4] });
    var D = S.point(function () { return on((210 + tB.s.v) / 2); }, { color: K.pink, label: 'D', labelDir: [0, -0.5] });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [0, 0.4] });
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var arcAB = S.arc(O, R, 210, function () { return tB.s.v; }, { color: K.blue, width: 6 });
    var MA = S.segment(M, A, { color: K.yellow }), MB = S.segment(M, B, { color: K.yellow });
    var DA = S.segment(D, A, { color: K.pink }), DB = S.segment(D, B, { color: K.pink });
    var OA = S.segment(Op, A, { color: K.purple }), OB = S.segment(Op, B, { color: K.purple });
    var angM = S.angle(A, M, B, { r: 0.7, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var angD = S.angle(A, D, B, { r: 0.55, color: K.pink, fill: K.pink, fillOpacity: 0.25 });
    var angO = S.angle(A, Op, B, { r: 0.6, color: K.purple, fill: K.purple, fillOpacity: 0.25 });
    var mM = S.tex([tx, 2.5], function () { return '\\widehat{AMB} = ' + S.fmt(angM.measure(), 1) + '^\\circ'; }, { color: K.yellow });
    var mO = S.tex([tx, 1.4], function () { return '\\widehat{AOB} = ' + S.fmt(angO.measure(), 1) + '^\\circ'; }, { color: K.purple });
    var mD = S.tex([tx, 0.3], function () { return '\\widehat{ADB} = ' + S.fmt(angD.measure(), 1) + '^\\circ'; }, { color: K.pink });
    var sum = S.tex([tx, -0.9], function () { return '\\widehat{M} + \\widehat{D} = ' + S.fmt(angM.measure() + angD.measure(), 1) + '^\\circ'; }, { color: K.white, size: 1.1 });
    var rel = S.tex([tx, -1.1], '\\widehat{AMB} = \\tfrac{1}{2}\\,\\widehat{AOB}', { color: K.white, size: 1.15 });
    var quad = S.polygon([A, D, B, M], { color: K.teal, fill: K.teal, fillOpacity: 0.12, width: 2 });

    S.step('Cho đường tròn tâm $O$ và hai điểm $A$, $B$ trên đường tròn. Phần xanh là <b>cung</b> $AB$ (cung nhỏ).',
      [S.create(circ, { dur: 1.4 }), S.create(Op), S.lag([S.create(A), S.create(B)], 0.3), S.create(arcAB, { delay: 1 })]);
    S.step('Lấy $M$ trên đường tròn, ngoài cung $AB$. Góc $\\widehat{AMB}$ có đỉnh <b>nằm trên đường tròn</b>: đó là <b>góc nội tiếp</b> chắn cung $AB$.',
      [S.create(M), S.create([MA, MB], { delay: 0.4 }), S.create(angM, { delay: 1.1 }), S.write(mM, { delay: 1.3 })]);
    S.step('Nối $O$ với $A$, $B$ được <b>góc ở tâm</b> $\\widehat{AOB}$ cùng chắn cung $AB$. Số đo góc nội tiếp luôn bằng <b>một nửa</b> góc ở tâm.',
      [S.create([OA, OB]), S.create(angO, { delay: 0.6 }), S.write(mO, { delay: 0.8 }), S.write(rel, { delay: 1.6 })], { wait: 0.5 });
    S.step('Cho $M$ chạy trên cung lớn: góc nội tiếp <b>không đổi</b>, vì vẫn chắn cung $AB$.',
      [S.set(tM, { v: 170 }, { dur: 2.2 }), S.set(tM, { v: 50 }, { dur: 3, delay: 2.3 }), S.set(tM, { v: 100 }, { dur: 1.5, delay: 5.4 })], { wait: 0.5 });
    S.step('Lấy thêm $D$ trên cung nhỏ $AB$. Tứ giác $AMBD$ nội tiếp, và hai góc đối $\\widehat{M}$, $\\widehat{D}$ có tổng luôn bằng $180^\\circ$.',
      [S.fadeOut([rel, mO, angO, OA, OB]), S.create(D, { delay: 0.5 }), S.create([DA, DB], { delay: 0.9 }), S.create(quad, { delay: 1.2 }), S.create(angD, { delay: 1.6 }), S.write(mD, { delay: 1.8 }), S.write(sum, { delay: 2.4 }),
       S.set(tM, { v: 140 }, { dur: 2, delay: 3 }), S.set(tM, { v: 70 }, { dur: 2, delay: 5.1 })], { wait: 0.5 });
    S.step('Khi $AB$ trở thành <b>đường kính</b>, góc nội tiếp chắn nửa đường tròn bằng $90^\\circ$ (hai góc đối cùng là $90^\\circ$).',
      [S.set(tB, { v: 390 }, { dur: 3 }), S.indicate(mM, { delay: 3.2 }), S.indicate(mD, { delay: 3.2 })], { wait: 0.5 });
    S.step('Tổng kết: góc nội tiếp bằng nửa số đo cung bị chắn; các góc cùng chắn một cung thì bằng nhau; chắn nửa đường tròn là góc vuông; tứ giác nội tiếp có hai góc đối bù nhau.',
      [S.indicate(sum), S.indicate(arcAB, { delay: 0.4 })], { wait: 1.5 });
  }
});
