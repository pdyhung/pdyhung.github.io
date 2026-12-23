/* Hoạt hình ch04 bài 4: x + 2y = 4 và 2x + ky = m — một nghiệm, vô nghiệm, vô số nghiệm. */
GeoAnim.register('ch04_ba_truong_hop', {
  bbox: [-5, 6, 11, -4], axes: true, grid: true,
  build: function (S, K) {
    var k = S.value(1), m = S.value(5);
    var l1 = S.line([0, 2], [4, 0], { color: K.blue, width: 4 });
    var l2 = S.line(function () { return [0, m.s.v / k.s.v]; }, function () { return [4, (m.s.v - 8) / k.s.v]; }, { color: K.orange, width: 4 });
    function cross() { var d = k.s.v - 4; if (Math.abs(d) < 0.15) return [0, 0]; var y = (m.s.v - 8) / d; return [4 - 2 * y, y]; }
    var P = S.point(cross, { color: K.yellow, r: 7, visible: function () { if (Math.abs(k.s.v - 4) < 0.15) return false; var q = cross(); return q[0] > -5 && q[0] < 5 && q[1] > -4 && q[1] < 6; } });
    var e1 = S.tex([5.3, 5], 'x + 2y = 4', { color: K.blue, anchor: 'left', size: 1.1 });
    var e2 = S.tex([5.3, 3.9], function () { return '2x + ' + S.fmt(k.s.v, 1) + 'y = ' + S.fmt(m.s.v, 1); }, { color: K.orange, anchor: 'left', size: 1.1 });
    var el = S.tex([5.3, 2.4], function () { return '(' + S.fmt(k.s.v - 4, 1) + ')\\,y = ' + S.fmt(m.s.v - 8, 1); }, { color: K.yellow, anchor: 'left', size: 1.1 });
    var v1 = S.tex([5.3, 0.8], '\\text{một nghiệm}', { color: K.green, anchor: 'left', size: 1.2 });

    S.step('Hệ có hai tham số: $x + 2y = 4$ và $2x + ky = m$. Lúc đầu $k = 1$, $m = 5$.', [S.create(l1), S.write(e1), S.create(l2, { delay: 0.7 }), S.write(e2, { delay: 0.7 })]);
    S.step('Khử $x$: lấy $d_2 - 2d_1$ được $(k - 4)\\,y = m - 8$. Khi $k \\neq 4$ hai đường cắt nhau tại <b>một</b> điểm.', [S.write(el), S.create(P, { delay: 1 }), S.write(v1, { delay: 1.2 })]);
    S.step('Cho $k$ tiến tới $4$: đường cam xoay dần, giao điểm trôi ra rất xa.', [S.set(k, { v: 4 }, { dur: 3.5 })], { wait: 0.8 });
    S.step('Tại $k = 4$, $m = 5$: dòng khử thành $0y = -3$, mâu thuẫn. Hai đường song song, hệ <b>vô nghiệm</b>.', [S.retex(v1, '\\text{vô nghiệm}'), S.set(v1, { color: K.red }), S.indicate(el, { delay: 0.4 })], { wait: 1 });
    S.step('Giữ $k = 4$ và tăng $m$ lên $8$: đường cam tịnh tiến đến khi <b>trùng</b> đường xanh.', [S.set(m, { v: 8 }, { dur: 3 })], { wait: 0.5 });
    S.step('Bây giờ dòng khử là $0y = 0$, luôn đúng: hệ có <b>vô số nghiệm</b>.', [S.retex(v1, '\\text{vô số nghiệm}'), S.set(v1, { color: K.green }), S.indicate([l1, l2], { delay: 0.4 })], { wait: 1 });
    S.step('Đổi $k$ đi một chút là hai đường lại cắt nhau tại đúng một điểm.', [S.set(k, { v: 7 }, { dur: 2 }), S.set(m, { v: 11 }, { dur: 2 }), S.retex(v1, '\\text{một nghiệm}', { delay: 1.5 })], { wait: 1 });
  }
});
