/* Cân bằng mô men quanh tầng chống (free earth support): áp lực chủ động sau cừ, bị động trước cừ, Fp = Mp / Md (D.press, D.mom của window.DA3W) */
GeoAnim.register('ch14_ngam', {
  bbox: [-10, 3.2, 10, -8.8],
  build: function (S, K) {
    var D = window.DA3W, s = 0.55, y = function (z) { return -z * s; }, o = { H: D.H, zs: D.struts[0].z, mode: 'A' }, L = D.L, sc = 0.028, i, z, f1 = function (v) { return S.fmt(v, 1); };
    var m = D.mom(o, L), dF = D.solve(o, 1.5), P1 = [[0, y(0)]], P2 = [[0, y(D.H)]];
    for (z = 0.05; z < L; z += 0.1) { var p = D.press(o, z, L); P1.push([-sc * p.pa, y(z)]); if (z > D.H) P2.push([sc * p.pp, y(z)]); }
    P1.push([0, y(L)]); P2.push([0, y(L)]);
    var wall = S.segment([0, 0], [0, y(L)], { color: K.white, width: 7 }), pit = S.polygon([[0.3, 0], [9.5, 0], [9.5, y(D.H)], [0.3, y(D.H)]], { color: K.grey, fill: '#000000', fillOpacity: 0.85, width: 2, dash: 6 });
    var pivot = S.point([0, y(o.zs)], { color: K.red, r: 7, label: 'O', labelDir: [0.35, 0.3] }), st = S.segment([0.3, y(o.zs)], [4, y(o.zs)], { color: K.red, width: 6 });
    var pa = S.polygon(P1, { color: K.red, fill: K.red, fillOpacity: 0.28, width: 2 }), pp = S.polygon(P2, { color: K.green, fill: K.green, fillOpacity: 0.28, width: 2 });
    var arm = S.arrow([-6.5, y(o.zs)], [-6.5, y(8)], { color: K.yellow, width: 2 }), tarm = S.tex([-8.2, y(5)], '(z - z_s)', { color: K.yellow, size: 0.95 });
    var tMd = S.tex([-5.2, -7.5], 'M_d = ' + S.fmt(m.Md, 0) + '\\ \\text{kNm/m}', { color: K.red, size: 0.95 }), tMp = S.tex([5.2, -7.5], 'M_p = ' + S.fmt(m.Mp, 0) + '\\ \\text{kNm/m}', { color: K.green, size: 0.95 });
    var tF = S.tex([0, -8.4], 'F_p = M_p / M_d = ' + S.fmt(m.fs, 2), { color: K.yellow, size: 1.15 });
    var tD = S.tex([5.4, y(2.2)], 'd_{yc}\\ (F_p = 1{,}5) = ' + S.fmt(dF, 2) + '\\ \\text{m}', { color: K.orange, size: 0.95 }), tD2 = S.tex([5.4, y(3.4)], 'd_{có} = ' + S.fmt(L - D.H, 1) + '\\ \\text{m}', { color: K.teal, size: 0.95 });
    S.step('Coi cừ là vật rắn quay quanh tầng chống O. Cừ chỉ đứng được nếu mô men giữ lớn hơn mô men gây lật quanh O.', [S.create(wall), S.fadeIn(pit), S.create(st), S.show(pivot)]);
    S.step('Sau cừ là áp lực chủ động, gồm đất, tải $q$ và nước. Nó đẩy cừ vào hố và gây lật quanh O.', [S.create(pa)]);
    S.step('Trước cừ, dưới đáy hố, là áp lực bị động của đất và nước. Nó giữ chân cừ.', [S.create(pp)]);
    S.step('Mỗi áp lực nhân với cánh tay đòn $z - z_s$ tính từ O rồi cộng lại theo độ sâu.', [S.fadeIn(arm), S.write(tarm, { delay: 0.4 })]);
    S.step('Mô men gây lật: $M_d = \\int p_a\\,(z - z_s)\\,dz$, tính bằng PK.pa trên ứng suất hữu hiệu cộng nước.', [S.write(tMd)]);
    S.step('Mô men giữ: $M_p = \\int p_p\\,(z - z_s)\\,dz$, tính bằng PK.pp ở phần dưới đáy hố.', [S.write(tMp)]);
    S.step('Hệ số an toàn bị động $F_p = M_p/M_d$. Với cừ dài 12 m, ngàm 7,5 m, $F_p$ vừa vượt 1,5.', [S.write(tF), S.indicate(tF, { delay: 0.8 })]);
    S.step('Ngàm cần để đạt $F_p = 1{,}5$ chỉ nhỏ hơn ngàm sẵn có chút ít: biên rất mỏng, không nên rút ngắn cừ.', [S.write([tD, tD2]), S.indicate(tD2, { delay: 0.8 })], { wait: 1 });
  }
});
