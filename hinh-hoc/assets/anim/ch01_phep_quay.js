/* Hoạt hình ch01: phép quay quanh gốc O — OM' = OM, góc quay, đối xứng tâm */
GeoAnim.register('ch01_phep_quay', {
  bbox: [-8, 5, 8, -5],
  grid: true, axes: true,
  build: function (S, K) {
    var A0 = [2, 1], B0 = [3.5, 1], C0 = [2, 2.5];
    var phi = S.value(0);
    function rot(p) { var a = phi.s.v * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
    var rA = Math.hypot(A0[0], A0[1]), a0 = Math.atan2(A0[1], A0[0]) * 180 / Math.PI;
    var O = S.point([0, 0], { color: K.white, r: 4, label: 'O', labelDir: [0.35, -0.4] });
    var A = S.point(A0, { color: K.blue, label: 'A', labelDir: [0.1, -0.5] });
    var Ai = S.point(function () { return rot(A0); }, { color: K.green, label: "A'", labelDir: [-0.5, 0.35] });
    var OA = S.segment(O, A, { color: K.blue, width: 3 });
    var OAi = S.segment(O, Ai, { color: K.green, width: 3 });
    var arc = S.arc([0, 0], 1.3, function () { return Math.min(a0, a0 + phi.s.v); }, function () { return Math.max(a0, a0 + phi.s.v); }, { color: K.yellow, width: 3 });
    var trail = S.arc([0, 0], rA, function () { return Math.min(a0, a0 + phi.s.v); }, function () { return Math.max(a0, a0 + phi.s.v); }, { color: K.muted, width: 2, dash: 6 });
    var base = S.polygon([A0, B0, C0], { color: K.blue, fill: K.blue, fillOpacity: 0.25 });
    var pB = S.point(B0, { color: K.blue, label: 'B', labelDir: [0.1, -0.5] });
    var pC = S.point(C0, { color: K.blue, label: 'C', labelDir: [-0.2, 0.45] });
    var img = S.polygon(function () { return [rot(A0), rot(B0), rot(C0)]; }, { color: K.green, fill: K.green, fillOpacity: 0.25 });
    var qB = S.point(function () { return rot(B0); }, { color: K.green, label: "B'", labelDir: [-0.5, 0.2] });
    var qC = S.point(function () { return rot(C0); }, { color: K.green, label: "C'", labelDir: [-0.2, 0.5] });
    var midLine = S.segment(A, Ai, { color: K.yellow, width: 2, dash: 6 });
    var angTx = S.tex([5.9, 3.6], function () { return '\\alpha = ' + S.fmt(Math.round(phi.s.v), 0) + '^\\circ'; }, { color: K.yellow, size: 1.1 });
    var eq = S.tex([5.9, 2.7], function () { return 'OA\' = OA = ' + S.fmt(rA, 2); }, { color: K.white, size: 0.9 });
    var fm = S.tex([5.9, 1.8], "(x;y) \\to (-y;\\,x)", { color: K.yellow });
    var fm2 = S.tex([5.9, 0.9], 'A(2;1) \\to A\'(-1;\\,2)', { color: K.green });
    var f180 = S.tex([5.9, 1.8], "(x;y) \\to (-x;\\,-y)", { color: K.yellow });
    var f180b = S.tex([6.0, -0.1], 'O: \\text{trung điểm } AA\'', { color: K.green });
    var f270 = S.tex([5.9, 1.8], "(x;y) \\to (y;\\,-x)", { color: K.yellow });
    var f270b = S.tex([5.9, 0.9], 'Q_{(O,-90^\\circ)}', { color: K.green });

    S.step('Chọn tâm $O$ và một điểm $A$. Ta sẽ quay $A$ quanh $O$.',
      [S.create(O), S.create(A, { delay: 0.4 }), S.create(OA, { delay: 0.8 })]);
    S.step('Quay $A$ một góc $\\alpha$ ngược chiều kim đồng hồ: $A$ chạy trên đường tròn tâm $O$ đến $A\'$, nên <b>$OA\' = OA$</b>.',
      [S.create([Ai, OAi, arc, trail]), S.set(phi, { v: 90 }, { dur: 2.4, delay: 0.3 }), S.write(angTx, { delay: 0.5 }), S.write(eq, { delay: 1.2 })], { wait: 0.8 });
    S.step('Với $\\alpha = 90^\\circ$ có quy tắc tọa độ gọn: $(x;y) \\to (-y;\\,x)$. Chẳng hạn $A(2;1)$ cho $A\'(-1;\\,2)$.',
      [S.write(fm), S.write(fm2, { delay: 1 }), S.indicate(Ai, { delay: 1.5 })], { wait: 0.8 });
    S.step('Quay cả tam giác $ABC$: mọi điểm cùng quay một góc quanh $O$, hình ảnh bằng hình cũ và giữ nguyên chiều.',
      [S.fadeOut([fm, fm2, eq, trail, OAi, OA]), S.set(phi, { v: 0 }, { dur: 1 }), S.create([base, pB, pC], { delay: 0.8 }), S.create([img, qB, qC], { delay: 1.4 }), S.set(phi, { v: 90 }, { dur: 2.2, delay: 2.2 })], { wait: 0.8 });
    S.step('Tiếp tục quay đến $180^\\circ$: phép <b>đối xứng tâm</b>. $O$ là trung điểm của $AA\'$.',
      [S.set(phi, { v: 180 }, { dur: 2.2 }), S.create(midLine, { delay: 2.2 }), S.write(f180, { delay: 2.4 }), S.write(f180b, { delay: 3 })], { wait: 0.8 });
    S.step('Quay <b>cùng chiều</b> kim đồng hồ thì góc quay âm. Quay $-90^\\circ$ cũng là quay $270^\\circ$.',
      [S.fadeOut([f180, f180b, midLine]), S.set(phi, { v: -90 }, { dur: 3 }), S.write(f270, { delay: 3 }), S.write(f270b, { delay: 3.4 })], { wait: 0.8 });
    S.step('Tổng kết: phép quay giữ $OM\' = OM$, giữ độ dài, góc và chiều; chỉ tâm $O$ đứng yên.',
      [S.indicate(O), S.indicate(img, { delay: 0.5 }), S.indicate(angTx, { delay: 0.9 })], { wait: 3.5 });
  }
});
