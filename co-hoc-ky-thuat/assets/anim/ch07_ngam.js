
/* Hoạt hình ch07 bài 2: công xôn, tải trượt ra đầu; M_A = P·x tăng tỉ lệ với cánh tay đòn. */
GeoAnim.register('ch07_ngam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = 4, L = 2.5, x = S.value(2.5), X = function (m) { return -5 + 4 * m; };
    var tuong = CO.anim(S, CO.shape.fixed([-5, 0], 1.3, 0), { color: K.grey });
    var dam = S.polygon([[-5, 0.22], [5, 0.22], [5, -0.22], [-5, -0.22]], { color: K.white, fill: K.grey, fillOpacity: 0.3 });
    var nA = S.tex([-5.5, 1.5], 'A', { color: K.white });
    var tl = S.arrow(function () { return [X(x.s.v), 2.2]; }, function () { return [X(x.s.v), 0.25]; }, { color: K.blue, width: 6 });
    var ntl = S.tex(function () { return [X(x.s.v), 2.65]; }, '4\\text{ kN}', { color: K.blue });
    var fy = S.arrow([-4.7, -2.2], [-4.7, -0.25], { color: K.orange, width: 6 }), nfy = S.tex([-4.0, -1.8], 'A_y', { color: K.orange });
    var cung = CO.anim(S, CO.shape.moment([-5, 0], 1.0, 1, 100, 260), { color: K.purple, width: 5 }), nM = S.tex([-6.9, -0.9], 'M_A', { color: K.purple });
    var doan = S.segment([-5, 1.3], function () { return [X(x.s.v), 1.3]; }, { color: K.yellow, width: 3, dash: 8 });
    var nx = S.tex(function () { return [(-5 + X(x.s.v)) / 2, 1.75]; }, function () { return 'x = ' + S.fmt(x.s.v, 1) + '\\text{ m}'; }, { color: K.yellow, visible: function () { return x.s.v > 0.5; } });
    var ct = S.tex([0.8, -2.2], function () { return 'M_A = 4 \\cdot ' + S.fmt(x.s.v, 1) + ' = ' + S.fmt(P * x.s.v, 1) + '\\text{ kN}\\cdot\\text{m}'; }, { color: K.purple, size: 1.1 });
    var pt = S.tex([0.8, -3.5], '\\sum M_A = 0:\\quad M_A - P\\,x = 0', { color: K.white });
    var vat = S.tex([0.8, -4.4], 'A_y = P = 4\\text{ kN}', { color: K.orange });
    S.step('Dầm công xôn dài $2{,}5$ m, ngàm vào tường ở $A$, đầu kia treo tải $4$ kN.', [S.create(tuong), S.create(dam, { delay: 0.3 }), S.write(nA, { delay: 0.8 }), S.create(tl, { delay: 1 }), S.write(ntl, { delay: 1.3 })]);
    S.step('Trước hết, ngàm phải đỡ: phản lực $A_y$ hướng lên, bằng đúng tải.', [S.create(fy), S.write(nfy, { delay: 0.5 }), S.write(vat, { delay: 0.8 })]);
    S.step('Nhưng chỉ có $A_y$ thì tải và $A_y$ tạo thành ngẫu lực, dầm sẽ quay. Ngàm phải góp thêm một <b>mômen</b> $M_A$.', [S.create(cung), S.write(nM, { delay: 0.8 })]);
    S.step('Cân bằng mômen tại $A$: $M_A$ bằng tải nhân cánh tay đòn $x$.', [S.create(doan), S.write(nx, { delay: 0.5 }), S.write(pt, { delay: 0.8 }), S.write(ct, { delay: 1.4 })]);
    S.step('Kéo tải vào sát tường: $M_A$ giảm dần. $A_y$ vẫn là $4$ kN.', [S.set(x, { v: 0.6 }, { dur: 3 })]);
    S.step('Đẩy tải ra đầu dầm: $M_A$ lớn nhất, $10$ kN·m.', [S.set(x, { v: 2.5 }, { dur: 3 })]);
    S.step('Vì vậy tiết diện ở chân công xôn thường lớn nhất, và cốt thép đặt ở <b>phía trên</b> chỗ đó.', [S.indicate(cung), S.indicate(ct, { delay: 0.3 })], { wait: 1.5 });
  }
});
