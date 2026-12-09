/* Hoạt hình ch15: góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung */
GeoAnim.register('ch15_goc_noi_tiep', {
  bbox: [-7.2, 4.2, 7.2, -4.4],
  build: function (S, K) {
    var R = 3, O = [-1.6, 0];
    function on(deg) { var a = deg * Math.PI / 180; return [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]; }
    var tM = S.value(95), tB = S.value(320);
    var A = S.point(on(220), { color: K.blue, label: 'A', labelDir: [-0.35, -0.3] });
    var B = S.point(function () { return on(tB.s.v); }, { color: K.blue, label: 'B', labelDir: [0.3, -0.3] });
    var M = S.point(function () { return on(tM.s.v); }, { color: K.yellow, label: 'M', labelDir: [0, 0.4] });
    var Op = S.point(O, { color: K.white, r: 4, label: 'O', labelDir: [0, 0.38] });
    var circ = S.circle(O, R, { color: K.grey, width: 2.5 });
    var arcAB = S.arc(O, R, 220, function () { return tB.s.v; }, { color: K.blue, width: 6 });
    var MA = S.segment(M, A, { color: K.yellow }), MB = S.segment(M, B, { color: K.yellow });
    var OA = S.segment(Op, A, { color: K.purple }), OB = S.segment(Op, B, { color: K.purple });
    var angM = S.angle(A, M, B, { r: 0.7, color: K.yellow, fill: K.yellow, fillOpacity: 0.25 });
    var angO = S.angle(A, Op, B, { r: 0.6, color: K.purple, fill: K.purple, fillOpacity: 0.25 });
    var tx = 4.6;
    var mM = S.tex([tx, 1.6], function () { return '\\widehat{AMB} = ' + S.fmt(angM.measure(), 1) + '^\\circ'; }, { color: K.yellow });
    var mO = S.tex([tx, 0.5], function () { return '\\widehat{AOB} = ' + S.fmt(angO.measure(), 1) + '^\\circ'; }, { color: K.purple });
    var rel = S.tex([tx, -0.9], '\\widehat{AMB} = \\tfrac{1}{2}\\,\\widehat{AOB}', { color: K.white, size: 1.15 });
    var lab = S.text([tx, -2.2], 'cùng chắn cung $AB$', { color: K.blue, size: 0.9 });

    S.step('Cho đường tròn tâm $O$ và hai điểm $A$, $B$ trên đường tròn. Phần tô xanh là <b>cung</b> $AB$.',
      [S.create(circ, { dur: 1.4 }), S.create(Op), S.lag([S.create(A), S.create(B)], 0.3), S.create(arcAB, { delay: 1 })]);
    S.step('Lấy điểm $M$ trên đường tròn (ngoài cung $AB$). Góc $\\widehat{AMB}$ có đỉnh nằm trên đường tròn: đó là <b>góc nội tiếp</b>.',
      [S.create(M), S.create([MA, MB], { delay: 0.4 }), S.create(angM, { delay: 1.1 }), S.write(mM, { delay: 1.3 })]);
    S.step('Nối $O$ với $A$ và $B$: góc $\\widehat{AOB}$ có đỉnh ở tâm là <b>góc ở tâm</b>, cùng chắn cung $AB$.',
      [S.create([OA, OB]), S.create(angO, { delay: 0.6 }), S.write(mO, { delay: 0.8 })]);
    S.step('Để ý: số đo góc nội tiếp đúng bằng <b>một nửa</b> góc ở tâm.',
      [S.indicate(mM), S.indicate(mO, { delay: 0.5 })]);
    S.step('Cho $M$ chạy trên đường tròn… góc nội tiếp <b>không đổi</b>!',
      [S.set(tM, { v: 160 }, { dur: 2.2 }), S.set(tM, { v: 30 }, { dur: 3, delay: 2.3 }), S.set(tM, { v: 110 }, { dur: 2, delay: 5.4 })], { wait: 0.5 });
    S.step('Giờ đổi cung $AB$: cả hai góc cùng thay đổi, nhưng tỉ lệ $1 : 2$ vẫn giữ nguyên.',
      [S.set(tB, { v: 290 }, { dur: 2 }), S.set(tB, { v: 350 }, { dur: 2.4, delay: 2.1 }), S.write(rel, { delay: 1 })], { wait: 0.5 });
    S.step('<b>Định lý:</b> góc nội tiếp bằng nửa số đo góc ở tâm cùng chắn một cung. Mọi góc nội tiếp chắn cùng một cung thì bằng nhau.',
      [S.write(lab), S.indicate(rel, { delay: 0.5, dur: 1.2 }), S.indicate(arcAB, { delay: 0.5, dur: 1.2 })], { wait: 1.5 });
  }
});
