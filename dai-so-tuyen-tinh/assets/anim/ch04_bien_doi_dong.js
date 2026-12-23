/* Hoạt hình ch04 bài 1: cộng dần bội của dòng này vào dòng kia, đường thẳng xoay quanh giao điểm (2; 3). */
GeoAnim.register('ch04_bien_doi_dong', {
  bbox: [-5, 7, 11, -3], axes: true, grid: true,
  build: function (S, K) {
    var a = S.value(0), b = S.value(1), c = S.value(0);   // a: phần d1 cộng vào d2; b: hệ số nhân d2; c: phần d2 cộng vào d1
    function r2() { var k = b.s.v; return [k * (2 - 2 * a.s.v), k * (-1 - 2 * a.s.v), k * (1 - 10 * a.s.v)]; }
    function r1() { var q = r2(); return [1 - c.s.v * q[0], 1 - c.s.v * q[1], 5 - c.s.v * q[2]]; }
    function pt(row, i) {
      return function () {
        var r = row(), A = r[0], B = r[1], C = r[2];
        if (Math.abs(B) >= Math.abs(A)) { var x = i ? 8 : -4; return [x, (C - A * x) / B]; }
        var y = i ? 6 : -2; return [(C - B * y) / A, y];
      };
    }
    function n(v) { var s = S.fmt(Math.abs(v), 1); return s; }
    function eq(row) {
      var r = row(), s = '';
      [['x', r[0]], ['y', r[1]]].forEach(function (t) {
        var v = t[1]; if (Math.abs(v) < 0.02) return;
        var m = Math.abs(Math.abs(v) - 1) < 0.02 ? '' : n(v);
        s += (s ? (v < 0 ? ' - ' : ' + ') : (v < 0 ? '-' : '')) + m + t[0];
      });
      return s + ' = ' + (r[2] < -0.02 ? '-' : '') + n(r[2]);
    }
    var l1 = S.line(pt(r1, 0), pt(r1, 1), { color: K.blue, width: 4 });
    var l2 = S.line(pt(r2, 0), pt(r2, 1), { color: K.orange, width: 4 });
    var P = S.point([2, 3], { color: K.yellow, r: 7 });
    var lp = S.tex([2.3, 3.7], '(2;\\,3)', { color: K.yellow, anchor: 'left' });
    var e1 = S.tex([5.2, 5.8], function () { return 'd_1:\\; ' + eq(r1); }, { color: K.blue, anchor: 'left', size: 1.1 });
    var e2 = S.tex([5.2, 4.7], function () { return 'd_2:\\; ' + eq(r2); }, { color: K.orange, anchor: 'left', size: 1.1 });
    var op = S.tex([5.2, 1.6], '\\text{ }', { color: K.white, anchor: 'left', size: 1.1 });

    S.step('Hai phương trình là hai đường thẳng. Nghiệm của hệ là điểm chung $(2;\\,3)$.',
      [S.create(l1), S.write(e1), S.create(l2, { delay: 0.8 }), S.write(e2, { delay: 0.8 }), S.create(P, { delay: 1.8 }), S.write(lp, { delay: 2 })]);
    S.step('Cộng dần $-2$ lần dòng 1 vào dòng 2. Đường cam <b>xoay</b>, nhưng luôn đi qua điểm vàng.',
      [S.show(op), S.retex(op, 'd_2 \\to d_2 - 2d_1'), S.write(op), S.set(a, { v: 1 }, { delay: 0.8, dur: 3 })], { wait: 0.8 });
    S.step('Đến đây $x$ biến mất khỏi dòng 2: $-3y = -9$ là một đường nằm ngang.', [S.indicate(e2), S.indicate(l2, { delay: 0.3 })]);
    S.step('Nhân dòng 2 với $-\\tfrac13$: phương trình gọn thành $y = 3$. Đường thẳng không đổi chút nào.',
      [S.retex(op, 'd_2 \\to -\\tfrac13 d_2'), S.indicate(op), S.set(b, { v: -1 / 3 }, { delay: 0.6, dur: 1.6 }), S.indicate(l2, { delay: 2.3 })]);
    S.step('Trừ dòng 2 khỏi dòng 1: đường xanh xoay quanh giao điểm cho tới khi thẳng đứng.',
      [S.retex(op, 'd_1 \\to d_1 - d_2'), S.indicate(op), S.set(c, { v: 1 }, { delay: 0.8, dur: 2.6 })], { wait: 0.8 });
    S.step('Còn lại $x = 2$, $y = 3$: đọc được nghiệm ngay. Phép biến đổi dòng đổi đường thẳng nhưng <b>giữ nguyên tập nghiệm</b>.',
      [S.indicate([e1, e2]), S.indicate(P, { delay: 0.8 })], { wait: 1.2 });
  }
});
