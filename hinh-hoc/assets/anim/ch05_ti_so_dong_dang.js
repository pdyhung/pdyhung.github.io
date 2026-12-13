/* Hoạt hình ch05: tam giác vuông đồng dạng - tỉ số chỉ phụ thuộc vào góc */
GeoAnim.register('ch05_ti_so_dong_dang', {
  bbox: [-8, 5.4, 10, -4.2],
  build: function (S, K) {
    var A0 = [-6, -2.5];
    var al = S.value(35), tb = S.value(8);
    var t1 = 4;
    function rad() { return al.s.v * Math.PI / 180; }
    function B(t) { return [A0[0] + t * Math.cos(rad()), A0[1]]; }
    function C(t) { return [A0[0] + t * Math.cos(rad()), A0[1] + t * Math.sin(rad())]; }
    function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
    var A = S.point(A0, { color: K.white, label: 'A', labelDir: [-0.4, -0.4] });
    var B1 = S.point(function () { return B(t1); }, { color: K.blue, label: 'B', labelDir: [0.1, -0.5] });
    var C1 = S.point(function () { return C(t1); }, { color: K.blue, label: 'C', labelDir: [-0.45, 0.25] });
    var B2 = S.point(function () { return B(tb.s.v); }, { color: K.orange, label: "B'", labelDir: [0.35, -0.45] });
    var C2 = S.point(function () { return C(tb.s.v); }, { color: K.orange, label: "C'", labelDir: [0.1, 0.45] });
    var base = S.segment(A, [A0[0] + 9.5, A0[1]], { color: K.white, width: 2.5 });
    var ray = S.segment(A, C2, { color: K.white, width: 2.5 });
    var ang = S.angle([A0[0] + 3, A0[1]], A, C2, { r: 1, color: K.purple, label: '\\alpha', fill: K.purple, fillOpacity: 0.3 });
    var small = S.polygon(function () { return [A0, B(t1), C(t1)]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var big = S.polygon(function () { return [A0, B(tb.s.v), C(tb.s.v)]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 3 });
    var rs = S.angle(C1, B1, A, { right: true, r: 0.35, color: K.blue, width: 2 });
    var rb = S.angle(C2, B2, A, { right: true, r: 0.35, color: K.orange, width: 2 });
    var px = 6.2;
    function f(x) { return S.fmt(x, 3); }
    var rows = [
      S.tex([px, 3.8], function () { return '\\dfrac{BC}{AC}=' + f(dist(B(t1), C(t1)) / dist(A0, C(t1))) + '\\;\\;\\dfrac{B\'C\'}{A\'C\'}=' + f(dist(B(tb.s.v), C(tb.s.v)) / dist(A0, C(tb.s.v))); }, { size: 0.8 }),
      S.tex([px, 2.5], function () { return '\\dfrac{AB}{AC}=' + f(dist(A0, B(t1)) / dist(A0, C(t1))) + '\\;\\;\\dfrac{A\'B\'}{A\'C\'}=' + f(dist(A0, B(tb.s.v)) / dist(A0, C(tb.s.v))); }, { size: 0.8 }),
      S.tex([px, 1.2], function () { return '\\dfrac{BC}{AB}=' + f(dist(B(t1), C(t1)) / dist(A0, B(t1))) + '\\;\\;\\dfrac{B\'C\'}{A\'B\'}=' + f(dist(B(tb.s.v), C(tb.s.v)) / dist(A0, B(tb.s.v))); }, { size: 0.8 })
    ];
    var al_t = S.tex([px, -0.4], function () { return '\\alpha = ' + S.fmt(al.s.v, 0) + '^\\circ'; }, { color: K.purple, size: 1 });
    var note = S.tex([px, -1.9], '\\text{tỉ số chỉ phụ thuộc } \\alpha', { color: K.yellow, size: 0.95 });
    var note2 = S.text([px, -1.9], 'Tỉ số chỉ phụ thuộc vào góc $\\alpha$', { color: K.yellow, size: 0.95 });

    S.step('Cố định một góc nhọn $\\alpha$ tại đỉnh $A$: hai tia xuất phát từ $A$.',
      [S.create(A), S.create(base), S.create(ray, { delay: 0.3 }), S.create(ang, { delay: 1 })]);
    S.step('Hạ vuông góc từ $C$ xuống tia nằm ngang tại $B$: ta có tam giác $ABC$ vuông tại $B$.',
      [S.create([B1, C1]), S.create(small, { delay: 0.6 }), S.create(rs, { delay: 1.4 })]);
    S.step('Chọn $C\'$ xa hơn trên cùng tia và làm tương tự: tam giác $A B\' C\'$ lớn hơn. Hai tam giác có chung góc $\\alpha$ và góc vuông, nên <b>đồng dạng</b>.',
      [S.create([B2, C2]), S.create(big, { delay: 0.6 }), S.create(rb, { delay: 1.4 })]);
    S.step('Tính ba tỉ số của từng tam giác: cạnh đối / huyền, cạnh kề / huyền, cạnh đối / cạnh kề. Chúng <b>bằng nhau</b> từng đôi.',
      [S.lag(rows.map(function (r) { return S.write(r); }), 0.5)]);
    S.step('Kéo $C\'$ ra xa hoặc lại gần: tam giác lớn thay đổi kích thước nhưng các tỉ số vẫn giữ nguyên.',
      [S.set(tb, { v: 8.5 }, { dur: 2 }), S.set(tb, { v: 5.5 }, { dur: 2.5, delay: 2.2 }), S.set(tb, { v: 7 }, { dur: 1.5, delay: 4.8 })], { wait: 0.4 });
    S.step('Bây giờ đổi góc $\\alpha$: <b>cả hai</b> tỉ số đều đổi, nhưng hai tam giác vẫn cho cùng một kết quả.',
      [S.write(al_t), S.set(al, { v: 55 }, { dur: 2.4, delay: 0.4 }), S.set(al, { v: 20 }, { dur: 3, delay: 3.2 }), S.set(al, { v: 35 }, { dur: 2, delay: 6.4 })], { wait: 0.4 });
    S.step('<b>Kết luận:</b> với mỗi góc nhọn $\\alpha$, các tỉ số giữa hai cạnh của tam giác vuông xác định, không phụ thuộc kích thước. Đó là nền tảng của sin, cos, tan.',
      [S.write(note2), S.indicate(rows, { delay: 0.6, dur: 1.2 })], { wait: 1.5 });
  }
});
