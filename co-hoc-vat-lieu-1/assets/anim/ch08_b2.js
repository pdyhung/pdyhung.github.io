/* Hoạt hình ch08 bài 2: thiết kế giá đỡ: nội lực → diện tích → chọn cỡ → kiểm tra chốt → đổi góc. */
GeoAnim.register('ch08_b2', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var D = Math.PI / 180, th = S.value(30), P = 24, L = 4.4;
    var h = function () { return L * Math.tan(th.s.v * D); }, A = [-6.4, 0];
    var a = function () { return [-6.4, -2 + h()]; }, b = [-6.4, -2], c = [-6.4 + L, -2];
    var Nt = function () { return P / Math.sin(th.s.v * D); };
    var tuong = S.segment([-6.4, -3], [-6.4, 4.4], { color: K.grey, width: 6 });
    var gi = S.segment(a, c, { color: K.orange, width: 7 }), ch = S.segment(b, c, { color: K.white, width: 9 });
    var diem = [S.point(a, { color: K.white, label: 'A', labelDir: [0.45, 0.2] }), S.point(b, { color: K.white, label: 'B', labelDir: [-0.5, -0.3] }), S.point(c, { color: K.white, label: 'C', labelDir: [0.4, 0.35] })];
    var luc = S.arrow(c, [c[0], c[1] - 1.7], { color: K.blue, width: 6 }), tP = S.tex([c[0] + 1.3, -3.2], 'P = 24\\ \\text{kN}', { color: K.blue });
    var goc = S.arc(c, 1.2, function () { return 180 - th.s.v; }, 180, { color: K.muted, width: 2 });
    var tg = S.tex([c[0] - 1.9, -1.65], function () { return S.fmt(th.s.v, 0) + '^\\circ'; }, { color: K.muted, size: 0.95 });
    var t1 = S.tex([3.4, 3.8], function () { return 'N_{AC} = \\dfrac{P}{\\sin\\theta} = ' + S.fmt(Nt(), 1) + '\\ \\text{kN}'; }, { color: K.orange });
    var t2 = S.tex([3.4, 2.2], function () { return 'A \\ge \\dfrac{N}{[\\sigma]} = \\dfrac{N}{120} = ' + S.fmt(Nt() * 1000 / 120, 0) + '\\ \\text{mm}^2'; }, { color: K.yellow });
    var t3 = S.tex([3.4, 0.7], function () { return 'd \\ge \\sqrt{4A/\\pi} = ' + S.fmt(Math.sqrt(4 * Nt() * 1000 / 120 / Math.PI), 1) + '\\ \\text{mm}'; }, { color: K.yellow });
    var t4 = S.tex([3.4, -0.6], 'd = 25\\ \\text{mm}\\quad (\\text{làm tròn lên})', { color: K.green, size: 1.15 });
    var t5 = S.tex([3.4, -2.1], '\\tau = \\dfrac{N_{AC}}{2A_c} \\le [\\tau] \\Rightarrow d_c = 24\\ \\text{mm}', { color: K.teal });
    var vong = S.circle(c, 0.42, { color: K.red, width: 4 });
    var t6 = S.tex([3.4, -3.9], function () { return '\\theta = ' + S.fmt(th.s.v, 0) + '^\\circ:\\ \\ A \\ge ' + S.fmt(Nt() * 1000 / 120, 0) + '\\ \\text{mm}^2'; }, { color: K.red });
    S.step('Giá đỡ gắn tường: thanh chống BC nằm ngang, thanh giằng AC nghiêng $30^\\circ$, tải $24$ kN tại C.', [S.create(tuong), S.create([gi, ch], { delay: 0.5 }), S.create(diem, { delay: 1 }), S.create(luc, { delay: 1.2 }), S.write(tP, { delay: 1.4 }), S.create(goc, { delay: 1 }), S.write(tg, { delay: 1.4 })]);
    S.step('<b>Bước 1.</b> Cân bằng nút C cho lực kéo trong thanh giằng.', [S.write(t1), S.indicate(gi)]);
    S.step('<b>Bước 2.</b> Với $[\\sigma] = 240/2 = 120$ MPa, tính diện tích cần.', [S.write(t2)]);
    S.step('Đổi ra đường kính thanh tròn.', [S.write(t3)]);
    S.step('<b>Bước 3.</b> Chọn cỡ có sẵn <b>lớn hơn</b>: $25$ mm.', [S.write(t4)]);
    S.step('<b>Bước 4.</b> Đừng quên chốt ở đầu thanh: nó bị cắt trên hai mặt.', [S.create(vong), S.write(t5)]);
    S.step('Giằng thoải hơn, còn $18^\\circ$: lực tăng vọt, cỡ đã chọn không còn đủ.', [S.fadeOut([t4, t5, vong]), S.set(th, { v: 18 }, { dur: 3 }), S.write(t6, { delay: 0.3 })], { wait: 1.5 });
    S.step('Dốc $45^\\circ$: lực nhỏ đi nhiều. Hình học cũng là một phần của thiết kế.', [S.set(th, { v: 45 }, { dur: 3 })], { wait: 1.5 });
  }
});
