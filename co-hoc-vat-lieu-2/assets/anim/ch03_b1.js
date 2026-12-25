/* Hoạt hình ch03 bài 1: cắt trục, giữ phần phải, biểu đồ mômen xoắn. */
GeoAnim.register('ch03_b1', {
  bbox: [-1.8, 4.6, 10.8, -4.2],
  build: function (S, K) {
    var R = 0.6, Y = 1.8, o = { y: Y }, W = 9, Y0 = -2.4, k = 1.3 / 7;
    var M = [6, -10, 3], T = [-1, -7, 3];
    var than = XO.shape.tru(0, W, R, o);
    var tru = CO.anim(S, than.vien, { color: K.white, width: 2.5 });
    var tuong = CO.anim(S, CO.shape.fixed([-0.2, Y], 1.3, 0), { color: K.grey, width: 2 });
    var mm = [], nh = [];
    M.forEach(function (v, i) {
      var x = 3 * (i + 1);
      mm = mm.concat(CO.anim(S, XO.shape.mm(x, R + 0.45, v, o), { color: K.purple, width: 4 }));
      nh.push(S.tex([x, Y + R + 1.0], (v > 0 ? '+' : '') + v + '\\,\\text{kN·m}'.replace('·', '}\\cdot\\text{'), { color: K.purple, size: 0.9 }));
    });
    var ten = ['A', 'B', 'C', 'D'].map(function (c, i) { return S.tex([3 * i + (i ? 0 : 0.35), Y - R - 1.15], c, { color: K.white, size: 1 }); });
    var x = S.value(8.2);
    var cat = S.path(function () { return XO.shape.vong(x.s.v, R + 0.02, o)[0]; }, { color: K.red, width: 6 });
    var vung = S.polygon(function () { return [[x.s.v, Y - R - 0.25], [W + 0.45, Y - R - 0.25], [W + 0.45, Y + R + 0.25], [x.s.v, Y + R + 0.25]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 2, dash: 8 });
    var seg = function () { return Math.max(0, Math.min(2, Math.floor(x.s.v / 3))); };
    var ct = S.tex([4.5, 4.1], function () {
      var i = seg(), s = ['6 - 10 + 3', '-10 + 3', '3'][i];
      return 'T = \\sum M_{\\text{phải}} = ' + s + (i < 2 ? ' = ' + T[i] : '') + '\\ \\text{kN}\\cdot\\text{m}';
    }, { color: K.yellow, size: 1.05 });
    var truc = S.segment([-0.2, Y0], [9.6, Y0], { color: K.white, width: 2 });
    var tT = S.tex([-0.8, Y0], 'T', { color: K.purple, size: 1.2 });
    var khoi = T.map(function (v, i) { var y = Y0 + k * v; return S.polygon([[3 * i, Y0], [3 * i, y], [3 * i + 3, y], [3 * i + 3, Y0]], { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 3 }); });
    var so = T.map(function (v, i) { return S.tex([3 * i + 1.5, Y0 + k * v + (v > 0 ? 0.35 : -0.35)], (v > 0 ? '+' : '') + v, { color: K.yellow, size: 1 }); });
    var nhay = S.arrow([6, Y0 + k * (-7)], [6, Y0 + k * 3], { color: K.green, width: 4 });
    var tn = S.tex([8.3, -3.4], '\\text{nhảy } 10 = -M_C', { color: K.green, size: 1 });
    S.step('Trục ngàm tại $A$, chịu ba mômen ngoài tại $B$, $C$, $D$ (vectơ dương hướng sang phải).', [S.create(tuong), S.create(tru), S.create(mm, { delay: 0.6 }), S.write(nh[0], { delay: 1 }), S.write(nh[1], { delay: 1.1 }), S.write(nh[2], { delay: 1.2 }), S.fadeIn(ten[0]), S.fadeIn(ten[1]), S.fadeIn(ten[2]), S.fadeIn(ten[3])]);
    S.step('Cắt đoạn $CD$, giữ lại phần <b>bên phải</b>. Trên đó chỉ có $M_D$.', [S.create(cat), S.fadeIn(vung, { delay: 0.3 }), S.write(ct, { delay: 0.8 })]);
    S.step('Dời mặt cắt sang đoạn $BC$: phần phải chứa thêm $M_C$, nên $T = -10 + 3 = -7$.', [S.set(x, { v: 4.5 }, { dur: 2 })]);
    S.step('Sang đoạn $AB$: cả ba mômen cùng nằm bên phải, $T = -1$.', [S.set(x, { v: 1.5 }, { dur: 2 })]);
    S.step('Vẽ biểu đồ $T$: dương phía trên, âm phía dưới, mỗi đoạn một giá trị không đổi.', [S.create(truc), S.write(tT), S.create(khoi, { delay: 0.5 }), S.write(so[0], { delay: 1 }), S.write(so[1], { delay: 1.3 }), S.write(so[2], { delay: 1.6 })]);
    S.step('Đi qua $C$ theo chiều $+x$, biểu đồ <b>nhảy lên 10</b>, đúng bằng $-M_C$. Đó là cách kiểm tra nhanh.', [S.create(nhay), S.write(tn, { delay: 0.6 }), S.indicate(nh[1], { delay: 0.8 })], { wait: 1.2 });
  }
});
