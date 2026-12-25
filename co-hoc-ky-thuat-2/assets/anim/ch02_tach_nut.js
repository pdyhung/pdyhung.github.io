/* Hoạt hình ch02 bài 2: tách nút giàn tam giác nhịp 6 m, cao 2,25 m, tải 24 kN. */
GeoAnim.register('ch02_tach_nut', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 1.25, O = [-7, -3], Q = function (x, y) { return [O[0] + x * s, O[1] + y * s]; }, A = Q(0, 0), B = Q(6, 0), C = Q(3, 2.25);
    var AB = S.segment(A, B, { color: K.white, width: 7 }), AC = S.segment(A, C, { color: K.white, width: 7 }), BC = S.segment(B, C, { color: K.white, width: 7 });
    var pts = [A, B, C].map(function (p) { return S.point(p, { color: K.yellow, r: 7 }); });
    var lab = [S.tex([A[0] - 0.6, A[1]], 'A'), S.tex([B[0] + 0.6, B[1]], 'B'), S.tex([C[0] - 0.5, C[1] + 0.2], 'C')];
    var P = S.arrow([C[0], C[1] + 1.7], C, { color: K.blue, width: 6 }), tP = S.tex([C[0] + 1, C[1] + 1.4], '24\\text{ kN}', { color: K.blue });
    var Ay = S.arrow([A[0], A[1] - 1.6], A, { color: K.orange, width: 6 }), By = S.arrow([B[0], B[1] - 1.6], B, { color: K.orange, width: 6 });
    var tA = S.tex([A[0] + 0.7, A[1] - 1.3], '12', { color: K.orange }), tB = S.tex([B[0] - 0.7, B[1] - 1.3], '12', { color: K.orange });
    var N = [4, 1.3], vc = S.circle(A, 0.55, { color: K.yellow, width: 4 });
    var dot = S.point(N, { color: K.yellow, r: 9 });
    var f1 = S.arrow(N, [N[0] + 2.2, N[1]], { color: K.green, width: 6 }), f2 = S.arrow(N, [N[0] + 1.76, N[1] + 1.32], { color: K.green, width: 6 }), f3 = S.arrow([N[0], N[1] - 1.7], N, { color: K.orange, width: 6 });
    var n1 = S.tex([N[0] + 2.8, N[1] - 0.45], 'N_{AB}', { color: K.green }), n2 = S.tex([N[0] + 1.7, N[1] + 1.9], 'N_{AC}', { color: K.green }), n3 = S.tex([N[0] - 0.6, N[1] - 1.2], '12', { color: K.orange });
    var e1 = S.tex([4.45, -1.5], '\\sum F_y:\\ 12 + 0{,}6\\,N_{AC} = 0', { color: K.white, size: 0.9 }), e2 = S.tex([4.45, -2.5], 'N_{AC} = -20\\text{ kN (nén)}', { color: K.red, size: 0.9 }), e3 = S.tex([4.45, -3.5], 'N_{AB} = -0{,}8N_{AC} = 16\\text{ kN (kéo)}', { color: K.green, size: 0.9 });
    S.step('Giàn tam giác chịu tải 24 kN ở đỉnh. Phản lực mỗi gối là 12 kN.', [S.create([AB, AC, BC]), S.show(pts, { delay: 0.8 }), S.write(lab, { delay: 1 }), S.create([P, Ay, By], { delay: 1.2 }), S.write([tP, tA, tB], { delay: 1.8 })]);
    S.step('<b>Tách nút A</b>: khoanh một vòng quanh nút.', [S.create(vc)]);
    S.step('Vẽ riêng nút A. Mỗi thanh bị cắt cho một lực dọc, <b>giả thiết kéo</b>: hướng ra khỏi nút.', [S.show(dot), S.create([f3, f1, f2], { delay: 0.3 }), S.write([n1, n2, n3], { delay: 1 })]);
    S.step('Chiếu lên phương đứng: chỉ có một ẩn.', [S.write(e1)]);
    S.step('Ra số âm: thanh AC thực ra bị <b>nén</b>.', [S.write(e2), S.set(AC, { color: K.red }, { delay: 1 })]);
    S.step('Phương ngang cho thanh đáy: bị kéo.', [S.write(e3), S.set(AB, { color: K.green }, { delay: 1 })]);
    S.step('Sang nút B: đối xứng nên BC cũng bị nén 20 kN.', [S.shift(vc, [B[0] - A[0], 0]), S.set(BC, { color: K.red }, { delay: 1 })]);
    S.step('Kiểm tra tại nút C: $2\\cdot 20\\cdot 0{,}6 = 24$. Khớp với tải.', [S.indicate(P), S.indicate([AC, BC])], { wait: 1.5 });
  }
});
