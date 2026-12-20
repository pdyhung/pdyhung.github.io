/* Hoạt hình ch05 bài 2: cánh trên của dàn mất ổn định ngoài mặt phẳng khi không có giằng, và khi có thanh chống nối vào hệ giằng */
GeoAnim.register('ch05_mat_on_dinh', {
  bbox: [-9, 5, 9, -5.2],
  build: function (S, K) {
    var x0 = -7, x1 = 7, yA = 2.2, yB = -0.6, yC = -3.4;
    var a1 = S.value(0), a2 = S.value(0);
    function wave(n, amp) { var p = []; for (var i = 0; i <= 120; i++) { var x = x0 + (x1 - x0) * i / 120; p.push([x, yA + amp * Math.sin(n * Math.PI * (x - x0) / (x1 - x0))]); } return p; }
    var chordA0 = S.segment([x0, yA], [x1, yA], { color: K.grey, width: 1.5, dash: 6 });
    var chordA = S.path(function () { return wave(1, a1.s.v); }, { color: K.blue, width: 4 });
    var chordA4 = S.path(function () { return wave(4, a2.s.v); }, { color: K.blue, width: 4 });
    var chordB = S.segment([x0, yB], [x1, yB], { color: K.white, width: 3 });
    var chordC = S.segment([x0, yC], [x1, yC], { color: K.white, width: 3 });
    var lA = S.text([x0 - 0.3, yA + 0.9], 'Dàn đang xét', { color: K.blue, size: 0.8 });
    var lB = S.text([x0 - 0.3, yB + 0.6], 'Dàn bên cạnh', { color: K.grey, size: 0.7 });
    var NL = S.arrow([x0 - 1.9, yA], [x0 - 0.2, yA], { color: K.red, width: 3 });
    var NR = S.arrow([x1 + 1.9, yA], [x1 + 0.2, yA], { color: K.red, width: 3 });
    var lN = S.tex([x1 + 1.1, yA + 0.6], 'N', { color: K.red });
    var brace = [];
    for (var k = 0; k < 4; k++) {
      var xa = x0 + 3.5 * k, xb = xa + 3.5;
      brace.push(S.segment([xa, yB], [xb, yC], { color: K.orange, width: 2 }), S.segment([xa, yC], [xb, yB], { color: K.orange, width: 2 }));
    }
    var struts = [];
    for (var q = 0; q <= 4; q++) { var xs = x0 + 3.5 * q; struts.push(S.segment([xs, yA], [xs, yB], { color: K.green, width: 3 })); }
    var lBr = S.text([0, yC - 0.7], 'khoang giằng chữ thập', { color: K.orange, size: 0.7 });
    var f1 = S.tex([0, 4.3], 'N_{cr} = \\dfrac{\\pi^2 E I_y}{l_y^2}', { color: K.white, size: 1 });
    var f2 = S.tex([0, -4.7], 'l_y = L/4 \\;\\Rightarrow\\; N_{cr}\\ \\text{tăng}\\ 16\\ \\text{lần}', { color: K.yellow, size: 0.9 });
    S.step('Nhìn từ trên xuống mái: hai dàn phẳng đứng song song. Cánh trên của dàn đang xét chịu lực nén $N$.',
      [S.create([chordA0, chordB]), S.write([lA, lB], { delay: 0.3 }), S.create([NL, NR], { delay: 0.6 }), S.write(lN, { delay: 0.8 }), S.show(chordA)]);
    S.step('Dàn phẳng rất cứng trong mặt phẳng của nó nhưng rất mềm theo phương ngang. Nếu không có gì giữ, cánh trên cong ra khỏi mặt phẳng dàn thành một nửa sóng dài cả nhịp.',
      [S.set(a1, { v: 1.4 }, { dur: 2.2 })]);
    S.step('Lực tới hạn ngoài mặt phẳng tỉ lệ nghịch với bình phương chiều dài nửa sóng. Với $l_y$ bằng cả nhịp, lực này rất nhỏ: dàn mất ổn định khi ứng suất còn thấp.',
      [S.write(f1)]);
    S.step('Thêm giằng chữ thập giữa hai dàn ở khoang đầu hồi, rồi dùng các thanh chống và xà gồ nối cánh trên vào khoang giằng đó.',
      [S.set(a1, { v: 0 }, { dur: 1.2 }), S.create(brace, { delay: 0.4 }), S.create(chordC, { delay: 0.2 }), S.write(lBr, { delay: 1 }), S.create(struts, { delay: 1.4 })]);
    S.step('Bây giờ các điểm nối với thanh chống không dịch ngang được. Cánh trên chỉ có thể cong giữa hai điểm được giữ liền nhau: bốn nửa sóng ngắn, $l_y = L/4$.',
      [S.hide(chordA), S.show(chordA4), S.set(a2, { v: 0.45 }, { dur: 2 }), S.write(f2, { delay: 1.4 })]);
    S.step('Vì vậy chiều dài tính toán ngoài mặt phẳng của thanh cánh lấy bằng khoảng cách giữa các điểm được hệ giằng giữ cố định, và hệ giằng là một phần không thể thiếu của dàn.',
      [S.indicate(struts)], { wait: 1 });
  }
});
