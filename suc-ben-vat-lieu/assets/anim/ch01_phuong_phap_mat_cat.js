/* Hoạt hình ch01 bài 1: phương pháp mặt cắt — cắt thanh, nội lực N, ứng suất σ = N/A phân bố đều, tiết diện lớn thì σ nhỏ */
GeoAnim.register('ch01_phuong_phap_mat_cat', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var th = S.value(0.8), sx = S.value(0), i;
    function t() { return th.s.v; }
    var left = S.polygon(function () { return [[-6, -t()], [0, -t()], [0, t()], [-6, t()]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 });
    var right = S.polygon(function () { var d = sx.s.v; return [[0 + d, -t()], [6 + d, -t()], [6 + d, t()], [0 + d, t()]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 });
    var PL = S.arrow([-6, 0], [-8, 0], { color: K.red, width: 4 });
    var PR = S.arrow(function () { return [6 + sx.s.v, 0]; }, function () { return [8 + sx.s.v, 0]; }, { color: K.red, width: 4 });
    var lPL = S.tex([-7.2, 0.7], 'P', { color: K.red });
    var lPR = S.tex(function () { return [7.2 + sx.s.v, 0.7]; }, 'P', { color: K.red });
    var cut = S.segment([0, -2.2], [0, 2.2], { color: K.yellow, width: 2.5, dash: 8 });
    var lcut = S.tex([0, 2.7], 'm\\!-\\!m', { color: K.yellow });
    var N = S.arrow([0, 0], [2.2, 0], { color: K.orange, width: 4 });
    var lN = S.tex([1.1, 0.6], 'N', { color: K.orange });
    var eq = S.tex([-3, -3], '\\sum F_x = 0:\\; N - P = 0 \\;\\Rightarrow\\; N = P', { color: K.white, size: 0.9 });
    var arr = [];
    for (i = 0; i < 7; i++) (function (k) {
      arr.push(S.arrow(function () { var y = -t() + (k + 0.5) * 2 * t() / 7; return [0, y]; },
        function () { var y = -t() + (k + 0.5) * 2 * t() / 7; return [0.15 + 1.1 * 0.8 / t(), y]; }, { color: K.orange, width: 2.5 }));
    })(i);
    var sig = S.tex([3.6, 2.4], '\\sigma = \\dfrac{N}{A}', { color: K.yellow, size: 1.2 });
    var val = S.tex([3.6, -2.6], function () { var a = (t() / 0.8) * (t() / 0.8); return 'A \\times ' + fmt(a) + '\\;\\Rightarrow\\; \\sigma \\div ' + fmt(a); }, { color: K.white, size: 0.85 });
    function fmt(x) { return (Math.round(x * 100) / 100).toString().replace('.', '{,}'); }

    S.step('Một thanh thẳng chịu hai lực kéo $P$ ở hai đầu. Nhìn từ ngoài, ta chỉ thấy thanh <b>cân bằng</b>. Nhưng bên trong, các thớ vật liệu đang kéo nhau.',
      [S.create([left, right]), S.create([PL, PR], { delay: 0.8 }), S.write([lPL, lPR], { delay: 1.2 })], { wait: 0.5 });
    S.step('Tưởng tượng <b>cắt</b> thanh bằng mặt cắt $m\\!-\\!m$ vuông góc với trục.',
      [S.create(cut), S.write(lcut, { delay: 0.5 })]);
    S.step('Tách phần phải ra. Để phần trái vẫn cân bằng, trên mặt cắt phải có một lực thay cho phần đã bỏ: đó là <b>nội lực</b> $N$.',
      [S.set(sx, { v: 2.5 }, { dur: 1.5 }), S.fadeOut([right, PR, lPR], { delay: 1.2 }), S.create(N, { delay: 1.6 }), S.write(lN, { delay: 2 })]);
    S.step('Viết phương trình cân bằng cho phần trái: $N = P$. Lực dọc dương vì nó <b>kéo</b> ra khỏi mặt cắt.',
      [S.write(eq)], { wait: 0.5 });
    S.step('Thực ra nội lực không tập trung ở một điểm mà rải đều trên cả mặt cắt. Cường độ của nó trên mỗi đơn vị diện tích là <b>ứng suất pháp</b> $\\sigma = N/A$.',
      [S.fadeOut([N, lN, eq]), S.lag(arr.map(function (a) { return S.create(a, { dur: 0.6 }); }), 0.15, 0.5), S.write(sig, { delay: 1.8 })]);
    S.step('Cùng lực $N$ nhưng mặt cắt to hơn: mỗi mũi tên ứng suất ngắn lại. Diện tích tăng bao nhiêu lần thì ứng suất giảm bấy nhiêu lần.',
      [S.write(val), S.set(th, { v: 1.6 }, { dur: 2.5, delay: 0.6 })], { wait: 1 });
    S.step('Ngược lại, thanh mảnh đi thì ứng suất tăng nhanh. Đó là lý do ta kiểm tra bền bằng <b>ứng suất</b> chứ không bằng lực.',
      [S.set(th, { v: 0.5 }, { dur: 2.5 })], { wait: 1 });
  }
});
