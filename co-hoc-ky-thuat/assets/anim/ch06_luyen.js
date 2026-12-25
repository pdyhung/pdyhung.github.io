/* Hoạt hình ch06 bài 3: xét từng "ứng viên" lực cho chiếc thang, chấm đúng sai. */
GeoAnim.register('ch06_luyen', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var A = [0.2, -3.2], B = [-3.4, 3.2], G = [-1.6, 0], wall = -3.55;
    var tuong = CO.anim(S, [[[wall, -3.35], [wall, 4.3]], [[wall, -3.35], [2, -3.35]]], { color: K.grey, width: 4 });
    var thang = S.segment(A, B, { color: K.white, width: 9 });
    var nA = S.tex([0.75, -2.85], 'A', {}), nB = S.tex([-2.85, 3.5], 'B', {});
    var diem = S.value(0), bang = S.tex([4.3, 4], function () { return '\\text{Đúng: ' + Math.round(diem.s.v) + '/4}'; }, { color: K.yellow, size: 1.05 });
    var fl = function (a, b, t, p, col) { return { a: S.arrow(a, b, { color: col, width: 6 }), t: S.tex(p, t, { color: col }) }; };
    var W = fl(G, [-1.6, -2], '\\vec W', [-1.1, -1.8], K.blue), NB = fl([-5.4, 3.2], [-3.45, 3.2], 'N_B', [-5.3, 3.75], K.orange);
    var Ay = fl([0.2, -4.7], [0.2, -3.3], 'A_y', [0.85, -4.45], K.orange), Ax = fl([2.3, -3.2], [0.35, -3.2], 'A_x', [2.3, -2.65], K.orange);
    var s1 = fl([-3.6, 2.5], [-5.4, 2.5], '?', [-5.8, 2.5], K.red), s2 = fl([-1.6, 0], [-0.1, 0.85], '?', [0.3, 1.1], K.red);
    var kq = function (t, col) { return S.tex([4.3, 0], t, { color: col, size: 0.95 }); };
    var c = [kq('\\checkmark\\ \\text{Trái Đất hút}', K.green), kq('\\checkmark\\ \\text{tường nhẵn đẩy ngang}', K.green), kq('\\times\\ \\text{lực tác dụng lên tường}', K.red), kq('\\checkmark\\ \\text{sàn đỡ chân thang}', K.green), kq('\\checkmark\\ \\text{ma sát sàn giữ chân}', K.green), kq('\\times\\ \\text{không ai gây ra}', K.red)];
    var vao = function (f) { return [S.create(f.a), S.write(f.t, { delay: 0.5 })]; };
    var cong = function (v) { return S.set(diem, { v: v }, { delay: 1.2, dur: 0.1 }); };
    S.step('Ta sẽ tách chiếc thang khỏi tường và sàn. Sáu "ứng viên" lực sẽ lần lượt xuất hiện, bạn hãy đoán trước.', [S.create(tuong), S.create(thang, { delay: 0.4 }), S.write(nA, { delay: 0.8 }), S.write(nB, { delay: 0.8 }), S.write(bang, { delay: 1 })]);
    S.step('Trọng lượng $\\vec W$ tại giữa thang: <b>đúng</b>.', [S.fadeOut(tuong)].concat(vao(W), [S.write(c[0], { delay: 0.8 }), cong(1)]));
    S.step('Lực tường đẩy đỉnh thang, nằm ngang: <b>đúng</b>.', [S.fadeOut(c[0])].concat(vao(NB), [S.write(c[1], { delay: 0.8 }), cong(2)]));
    S.step('Lực đỉnh thang ép vào tường: <b>sai</b>. Nó tác dụng lên tường, không lên thang.', [S.fadeOut(c[1])].concat(vao(s1), [S.write(c[2], { delay: 0.8 })]));
    S.step('Sàn đỡ chân thang lên: <b>đúng</b>.', [S.fadeOut(c[2]), S.fadeOut(s1.a), S.fadeOut(s1.t)].concat(vao(Ay), [S.write(c[3], { delay: 0.8 }), cong(3)]));
    S.step('Sàn nhám giữ chân thang không trượt ra: $A_x$ hướng về phía tường, <b>đúng</b>.', [S.fadeOut(c[3])].concat(vao(Ax), [S.write(c[4], { delay: 0.8 }), cong(4)]));
    S.step('"Lực giữ thang nghiêng" đặt ở giữa: <b>sai</b>, không vật nào bên ngoài chạm vào đó.', [S.fadeOut(c[4])].concat(vao(s2), [S.write(c[5], { delay: 0.8 })]));
    S.step('Sơ đồ đúng có bốn lực: $W$, $N_B$, $A_x$, $A_y$. Mỗi lực đều chỉ ra được ai gây ra.', [S.fadeOut(c[5]), S.fadeOut(s2.a), S.fadeOut(s2.t), S.indicate(bang, { delay: 0.6 })], { wait: 1 });
  }
});
