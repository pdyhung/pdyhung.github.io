/* Hoạt hình ch08 bài 4: mô hình lợi nhuận P(q) = R(q) − C(q) — trục q tính theo chục, y theo triệu đồng */
GeoAnim.register('ch08_mo_hinh_ket_hop', {
  bbox: [-2, 7, 13, -3], axes: true,
  build: function (S, K) {
    var R = function (q) { return 45 * q; }, C = function (q) { return 20 * q + 1500; };
    var P = function (q) { return R(q) - C(q); };
    var X = function (q) { return q / 10; }, Y = function (v) { return v / 1000; };
    var v = S.value(1);   // q / 10
    var q = function () { return v.s.v * 10; };
    var lR = S.segment([0, 0], [X(120), Y(R(120))], { color: K.green, width: 3.5 });
    var lC = S.segment([0, Y(C(0))], [X(120), Y(C(120))], { color: K.red, width: 3.5 });
    var lP = S.segment([0, Y(P(0))], [X(120), Y(P(120))], { color: K.yellow, width: 3.5 });
    var tR = S.tex([-1.8, 6.3], 'R(q) = 45q', { color: K.green, anchor: 'left' });
    var tC = S.tex([-1.8, 5.5], 'C(q) = 20q + 1500', { color: K.red, anchor: 'left' });
    var tP = S.tex([-1.8, 4.7], 'P(q) = R(q) - C(q) = 25q - 1500', { color: K.yellow, anchor: 'left', size: 0.95 });
    var fixed = S.point([0, Y(1500)], { color: K.red, r: 6, label: '1500', labelDir: [-0.9, 0.3] });
    var gap = S.segment(function () { return [v.s.v, Y(R(q()))]; }, function () { return [v.s.v, Y(C(q()))]; }, { color: K.white, dash: 6, width: 2.5 });
    var pr = S.point(function () { return [v.s.v, Y(R(q()))]; }, { color: K.green, r: 5 });
    var pc = S.point(function () { return [v.s.v, Y(C(q()))]; }, { color: K.red, r: 5 });
    var pp = S.point(function () { return [v.s.v, Y(P(q()))]; }, { color: K.yellow, r: 6 });
    var dyn = S.tex([6.3, -1.8], function () { return 'q = ' + S.fmt(q(), 0) + ':\\; R - C = ' + S.fmt(P(q()), 0); }, { color: K.white, size: 0.95, anchor: 'left' });
    var be = S.point([6, 0], { color: K.yellow, r: 7, label: 'q = 60', labelDir: [0.2, -0.6] });
    var bev = S.segment([6, 0], [6, Y(R(60))], { color: K.muted, dash: 6, width: 2 });
    var q100 = S.point([10, Y(P(100))], { color: K.yellow, r: 7, label: '1000', labelDir: [0.9, -0.1] });
    var q100v = S.segment([10, 0], [10, Y(P(100))], { color: K.muted, dash: 6, width: 2 });
    var tq = S.tex([10, -0.55], '100', { color: K.muted, size: 0.8 });
    var chain = S.tex([7.5, 6.2], 'T\\bigl(h(t)\\bigr)', { color: K.purple, size: 1.2 });

    S.step('Một tiệm bán $q$ cốc cà phê, giá $45$ nghìn đồng mỗi cốc. Doanh thu $R(q) = 45q$ là một đường thẳng đi qua gốc.',
      [S.write(tR), S.create(lR, { dur: 1.8, delay: 0.6 })]);
    S.step('Chi phí $C(q) = 20q + 1500$: mỗi cốc tốn $20$ nghìn, và còn <b>chi phí cố định</b> $1500$ nghìn dù chưa bán cốc nào.',
      [S.write(tC), S.create(lC, { dur: 1.8, delay: 0.6 }), S.create(fixed, { delay: 1.5 })]);
    S.step('Lợi nhuận là <b>hiệu</b> hai hàm cùng biến $q$. Kéo $q$ từ $10$ tới $100$: khoảng cách giữa hai đường chính là $R - C$.',
      [S.fadeIn([gap, pr, pc, dyn]), S.set(v, { v: 10, dur: 4, delay: 0.4, ease: 'inOut' })]);
    S.step('Thu gọn: $P(q) = 45q - (20q + 1500) = 25q - 1500$. Hệ số $25$ là lãi thêm mỗi cốc; $-1500$ là mức lỗ khi chưa bán.',
      [S.fadeOut([gap, pr, pc, dyn], { dur: 0.4 }), S.write(tP), S.create(lP, { dur: 1.6, delay: 0.6 })]);
    S.step('<b>Hòa vốn</b> khi $P(q) = 0$: $25q = 1500$, suy ra $q = 60$. Tại đó hai đường $R$ và $C$ cắt nhau.',
      [S.create(be), S.create(bev, { delay: 0.5 }), S.indicate(lP, { delay: 0.8 })]);
    S.step('Khi bán $100$ cốc: $P(100) = 25 \\cdot 100 - 1500 = 1000$ nghìn đồng — đã có lãi.',
      [S.create(q100v), S.create(q100, { delay: 0.5 }), S.fadeIn(tq, { delay: 0.5 })]);
    S.step('Còn khi đầu ra của đại lượng này là đầu vào của đại lượng kia (nhiệt độ theo độ cao, độ cao theo thời gian), ta dùng <b>hàm hợp</b> $T(h(t))$.',
      [S.write(chain), S.indicate(chain, { delay: 1 })]);
    S.step('Tóm lại: cùng một biến thì dùng $f \\pm g$, $f \\cdot g$; nối tiếp nhau thì dùng hàm hợp. Luôn kiểm tra lại bằng một giá trị cụ thể.',
      [S.indicate(lP), S.indicate(be, { delay: 0.6 })], { wait: 1.5 });
  }
});
