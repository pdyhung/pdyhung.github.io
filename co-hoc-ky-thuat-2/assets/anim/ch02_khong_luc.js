/* Hoạt hình ch02 bài 5: hai quy tắc và phản ứng dây chuyền trên vì kèo tải tại đỉnh. */
GeoAnim.register('ch02_khong_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    /* hai nút mẫu */
    var N1 = [-4.5, 0.5], a1 = S.segment(N1, [N1[0] + 3, N1[1]], { color: K.white, width: 7 }), a2 = S.segment(N1, [N1[0] + 1.6, N1[1] + 2.4], { color: K.white, width: 7 }), p1 = S.point(N1, { color: K.yellow, r: 9 });
    var r1 = S.tex([-3.5, -1], '\\text{2 thanh: } N_1 = N_2 = 0', { color: K.yellow });
    var N2 = [4, 0.5], b1 = S.segment([N2[0] - 3, N2[1]], [N2[0] + 3, N2[1]], { color: K.white, width: 7 }), b2 = S.segment(N2, [N2[0] + 1.4, N2[1] + 2.6], { color: K.white, width: 7 }), p2 = S.point(N2, { color: K.yellow, r: 9 });
    var r2 = S.tex([4, -1], 'N_3 = 0,\\ N_1 = N_2', { color: K.yellow });
    var mau = [a1, a2, p1, r1, b1, b2, p2, r2];
    /* vì kèo */
    var s = 1.5, Q = function (x, y) { return [-6 + x * s, -2.4 + y * s]; };
    var XY = { A: [0, 0], C: [2, 0], E: [4, 0], G: [6, 0], B: [8, 0], D: [2, 1.5], F: [4, 3], H: [6, 1.5] };
    var seg = {}; ['AC', 'CE', 'EG', 'GB', 'AD', 'DF', 'FH', 'HB', 'CD', 'DE', 'EF', 'EH', 'GH'].forEach(function (m) { seg[m] = S.segment(Q.apply(null, XY[m[0]]), Q.apply(null, XY[m[1]]), { color: K.white, width: 6 }); });
    var all = Object.keys(seg).map(function (k) { return seg[k]; });
    var pts = Object.keys(XY).map(function (k) { return S.point(Q.apply(null, XY[k]), { color: K.white, r: 5 }); });
    var lab = Object.keys(XY).map(function (k) { var p = Q.apply(null, XY[k]); return S.tex([p[0] + (XY[k][1] ? (XY[k][0] > 4 ? 0.35 : -0.35) : 0), p[1] + (XY[k][1] ? 0.35 : -0.5)], k, { size: 0.85 }); });
    var F = Q(4, 3), tai = S.arrow([F[0], F[1] + 1.8], F, { color: K.blue, width: 6 }), tt = S.tex([F[0] + 1.1, F[1] + 1.4], '12\\text{ kN}', { color: K.blue });
    var note = S.tex([0, -4.3], 'N_{CD}=N_{GH}=0', { color: K.yellow });
    var dash = function (ks) { return ks.map(function (k) { return S.set(seg[k], { color: K.grey, opacity: 0.35 }); }); };
    S.step('Quy tắc 1: nút chỉ có hai thanh không thẳng hàng, không tải.', [S.create([a1, a2]), S.show(p1, { delay: 0.6 })]);
    S.step('Thanh nghiêng có thành phần đứng mà không lực nào cân lại, nên cả hai bằng 0.', [S.write(r1), S.set([a1, a2], { color: K.grey }, { delay: 0.8 })]);
    S.step('Quy tắc 2: ba thanh, hai thẳng hàng, không tải. Thanh thứ ba bằng 0.', [S.create([b1, b2]), S.show(p2, { delay: 0.6 }), S.write(r2, { delay: 1 }), S.set(b2, { color: K.grey }, { delay: 1.6 })]);
    S.step('Áp dụng cho vì kèo chịu một tải ở đỉnh.', [S.fadeOut(mau), S.create(all, { delay: 0.5 }), S.show(pts, { delay: 1 }), S.write(lab, { delay: 1.2 }), S.create(tai, { delay: 1.4 }), S.write(tt, { delay: 1.8 })]);
    S.step('Nút $C$ và nút $G$: quy tắc 2.', [S.write(note)].concat(dash(['CD', 'GH'])));
    S.step('Bỏ các thanh đó đi, nút $D$ và $H$ lại đúng mẫu: $DE$ và $EH$ bằng 0.', [S.retex(note, 'N_{DE}=N_{EH}=0')].concat(dash(['DE', 'EH'])));
    S.step('Đến lượt nút $E$: thanh $EF$ cũng bằng 0. Một chuỗi dây chuyền.', [S.retex(note, 'N_{EF}=0')].concat(dash(['EF'])));
    S.step('Còn lại một tam giác lớn chịu lực. Dời tải đi chỗ khác thì danh sách đổi.', [S.indicate([seg.AD, seg.DF, seg.FH, seg.HB, seg.AC, seg.CE, seg.EG, seg.GB])], { wait: 1.5 });
  }
});
