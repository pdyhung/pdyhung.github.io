/* Hoạt hình ch01 bài 2: đường thẳng - tia - đoạn thẳng, độ dài trên trục số, cộng đoạn thẳng, trung điểm */
GeoAnim.register('ch01_doan_thang_tia', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var a = -4, b = 3, i;
    var line = S.line([a, 0], [b, 0], { color: K.grey, width: 2.5 });
    var A = S.point([a, 0], { color: K.blue, label: 'A', labelDir: [0, 0.6] });
    var B = S.point([b, 0], { color: K.green, label: 'B', labelDir: [0, 0.6] });
    var rayAB = S.arrow([a, 0], [7.6, 0], { color: K.blue, width: 6 });
    var rayBA = S.arrow([b, 0], [-7.6, 0], { color: K.green, width: 6 });
    var seg = S.segment([a, 0], [b, 0], { color: K.yellow, width: 8 });
    var c1 = S.text([0, -3.6], 'Đường thẳng $AB$: kéo dài vô hạn về <b>hai phía</b>, không có đầu mút', { color: K.grey });
    var c2 = S.text([0, -3.6], 'Tia $AB$: gốc $A$, đi mãi về phía $B$ (<b>một</b> đầu mút)', { color: K.blue });
    var c3 = S.text([0, -3.6], 'Tia $BA$ ≠ tia $AB$: gốc là $B$, đi về phía $A$', { color: K.green });
    var c4 = S.text([0, -3.6], 'Đoạn thẳng $AB$: có <b>hai</b> đầu mút nên đo được độ dài', { color: K.yellow });
    S.step('Hãy nhìn đường thẳng $AB$: nó kéo dài mãi về cả hai phía, nên không có độ dài để đo.',
      [S.create(line, { dur: 1.4 }), S.lag([S.create(A), S.create(B)], 0.3, { delay: 0.8 }), S.fadeIn(c1, { delay: 1.4 })]);
    S.step('Chọn $A$ làm <b>gốc</b> rồi đi về phía $B$ và tiếp tục mãi: đó là <b>tia</b> $AB$.',
      [S.fadeOut(c1), S.create(rayAB, { delay: 0.4, dur: 1.6 }), S.fadeIn(c2, { delay: 1 })]);
    S.step('Đổi gốc thành $B$, đi về phía $A$: ta được tia $BA$, <b>khác</b> tia $AB$. Tia đọc gốc trước.',
      [S.fadeOut([rayAB, c2]), S.create(rayBA, { delay: 0.5, dur: 1.6 }), S.fadeIn(c3, { delay: 1 })]);
    S.step('Chỉ giữ phần nằm giữa hai điểm: đó là <b>đoạn thẳng</b> $AB$, với hai đầu mút $A$, $B$.',
      [S.fadeOut([rayBA, c3]), S.create(seg, { delay: 0.5, dur: 1.2 }), S.fadeIn(c4, { delay: 1 })]);
    /* trục số */
    var ticks = [], nums = [];
    for (i = -7; i <= 7; i++) {
      ticks.push(S.segment([i, -0.18], [i, 0.18], { color: K.grey, width: 2 }));
      nums.push(S.tex([i, -0.65], String(i), { color: K.muted, size: 0.75 }));
    }
    var tR = S.value(a);
    var R = S.point(function () { return [tR.s.v, 0]; }, { color: K.white, r: 5 });
    var bar = S.segment([a, -1.5], function () { return [tR.s.v, -1.5]; }, { color: K.yellow, width: 6 });
    var len = S.tex([-0.5, -2.4], function () { return 'AB = ' + S.fmt(Math.abs(tR.s.v - a), 1); }, { color: K.yellow, size: 1.2 });
    var fAB = S.tex([-0.5, -3.7], 'AB = |b - a| = |' + b + ' - (' + a + ')| = ' + Math.abs(b - a), { color: K.yellow, size: 1.15 });
    S.step('Đặt đoạn thẳng lên <b>trục số</b>: $A$ có tọa độ $a = ' + a + '$, $B$ có tọa độ $b = ' + b + '$. Cho một điểm chạy từ $A$ đến $B$ và đếm khoảng cách.',
      [S.fadeOut(c4), S.lag(ticks.map(function (t) { return S.fadeIn(t, { dur: 0.4 }); }), 0.05), S.lag(nums.map(function (t) { return S.fadeIn(t, { dur: 0.4 }); }), 0.05),
       S.create(R, { delay: 1.8 }), S.create(bar, { delay: 1.8 }), S.fadeIn(len, { delay: 1.8 }), S.set(tR, { v: b }, { dur: 3.5, delay: 2.4, ease: 'linear' })], { wait: 0.5 });
    S.step('Điểm chạy đi được $|b - a| = ' + Math.abs(b - a) + '$ đơn vị. Độ dài $AB$ luôn là hiệu hai tọa độ, lấy <b>giá trị tuyệt đối</b>.',
      [S.write(fAB), S.indicate(len, { delay: 0.8 })]);
    /* cộng đoạn thẳng */
    var tC = S.value(-1), c = -1;
    var C = S.point(function () { return [tC.s.v, 0]; }, { color: K.orange, label: 'C', labelDir: [0, 0.6] });
    var sAC = S.segment([a, 1.3], function () { return [tC.s.v, 1.3]; }, { color: K.blue, width: 6 });
    var sCB = S.segment(function () { return [tC.s.v, 2.1]; }, [b, 2.1], { color: K.orange, width: 6 });
    var tAC = S.tex([-6.4, 1.3], 'AC', { color: K.blue, size: 0.9 }), tCB = S.tex([-6.4, 2.1], 'CB', { color: K.orange, size: 0.9 });
    var sum = S.tex([-0.5, 3.9], function () {
      var ac = Math.abs(tC.s.v - a), cb = Math.abs(b - tC.s.v), inside = tC.s.v >= a && tC.s.v <= b;
      return 'AC + CB = ' + S.fmt(ac, 1) + ' + ' + S.fmt(cb, 1) + ' = ' + S.fmt(ac + cb, 1) + (inside ? ' = AB' : ' > AB = ' + (b - a));
    }, { color: K.white, size: 1.1 });
    S.step('Lấy điểm $C$ <b>nằm giữa</b> $A$ và $B$: $AC + CB = AB$. Hai đoạn nhỏ ghép lại vừa đúng đoạn lớn.',
      [S.fadeOut([bar, len, R, fAB], { dur: 0.6 }), S.create(C, { delay: 0.6 }), S.create([sAC, sCB], { delay: 1 }), S.fadeIn([tAC, tCB], { delay: 1 }), S.write(sum, { delay: 1.4 })], { wait: 1 });
    S.step('Kéo $C$ ra <b>ngoài</b> đoạn $AB$: tổng $AC + CB$ lớn hơn $AB$. Đẳng thức chỉ đúng khi $C$ nằm giữa.',
      [S.set(tC, { v: 1.5 }, { dur: 1.5 }), S.set(tC, { v: 5.5 }, { dur: 2.5, delay: 1.8 })], { wait: 0.5 });
    /* trung điểm */
    var m = (a + b) / 2;
    var M = S.point([m, 0], { color: K.pink, label: 'M', labelDir: [0, -0.7] });
    var tk1 = S.ticks([a, 0], [m, 0], 1, { color: K.pink }), tk2 = S.ticks([m, 0], [b, 0], 1, { color: K.pink });
    var fM = S.tex([-0.5, -3.7], 'm = \\dfrac{a + b}{2} = \\dfrac{' + a + ' + ' + b + '}{2} = ' + S.fmt(m, 1), { color: K.pink, size: 1.15 });
    var tMA = S.tex([-0.5, -2.5], 'MA = MB = ' + S.fmt(Math.abs(m - a), 1), { color: K.pink });
    S.step('Điểm $M$ nằm giữa và cách đều hai đầu mút là <b>trung điểm</b>. Tọa độ của nó là trung bình cộng của $a$ và $b$.',
      [S.fadeOut([C, sAC, sCB, tAC, tCB, sum], { dur: 0.7 }), S.create(M, { delay: 0.8 }), S.create([tk1, tk2], { delay: 1.2 }), S.write(tMA, { delay: 1.6 }), S.write(fM, { delay: 2 })], { wait: 1 });
    S.step('<b>Nhớ:</b> $AB = |b - a|$; $C$ nằm giữa thì $AC + CB = AB$; trung điểm $m = \\dfrac{a + b}{2}$.',
      [S.indicate(seg, { dur: 1.2 }), S.indicate(fM, { delay: 0.8 }), S.indicate(M, { delay: 1.2 })], { wait: 1.5 });
  }
});
