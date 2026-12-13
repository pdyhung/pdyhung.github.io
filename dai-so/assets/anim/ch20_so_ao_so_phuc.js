/* Hoạt hình ch20 bài 1: nhân với i = quay 90°, i^n lặp chu kỳ 4; số phức a + bi */
GeoAnim.register('ch20_so_ao_so_phuc', {
  bbox: [-4, 3.2, 6, -3.0],
  build: function (S, K) {
    var u = 1.8, RAD = Math.PI / 180, th = S.value(0);
    function pos() { return [u * Math.cos(th.s.v * RAD), u * Math.sin(th.s.v * RAD)]; }
    var axR = S.arrow([-3, 0], [3, 0], { color: K.muted, width: 2 });
    var axI = S.arrow([0, -2.6], [0, 2.7], { color: K.muted, width: 2 });
    var lRe = S.tex([3.3, -0.3], '\\text{Re}', { color: K.muted, size: 0.8 });
    var lIm = S.tex([0.45, 2.85], '\\text{Im}', { color: K.muted, size: 0.8 });
    var circ = S.circle([0, 0], u, { color: K.muted, dash: 6, width: 2 });
    var n1 = S.tex([u + 0.3, -0.3], '1', { color: K.white, size: 0.9 });
    var ni = S.tex([0.3, u + 0.3], 'i', { color: K.white, size: 0.9 });
    var nm = S.tex([-u - 0.4, -0.3], '-1', { color: K.white, size: 0.9 });
    var nmi = S.tex([0.45, -u - 0.3], '-i', { color: K.white, size: 0.9 });
    var vec = S.arrow([0, 0], pos, { color: K.yellow, width: 3.5 });
    var P = S.point(pos, { color: K.yellow, r: 7 });
    var arcA = S.arc([0, 0], 0.5, 0, function () { return Math.min(th.s.v, 359.9); }, { color: K.orange, width: 2.5 });
    var eq = S.tex([4.7, 1.4], function () {
      var n = Math.round(th.s.v / 90), v = ['1', 'i', '-1', '-i'][((n % 4) + 4) % 4];
      return 'i^{' + n + '} = ' + v;
    }, { color: K.yellow, size: 1.3 });
    var def = S.tex([4.7, 2.5], 'i^2 = -1', { color: K.orange, size: 1.3 });
    var per = S.tex([4.7, 0.2], 'i^{n+4} = i^n', { color: K.green, size: 1.2 });
    var q27 = S.tex([4.7, -0.9], '27 = 4 \\cdot 6 + 3', { color: K.text, size: 1 });
    var zP = S.point([2.2, 1.5], { color: K.yellow, r: 7, label: 'z', labelDir: [0.3, 0.3] });
    var zV = S.arrow([0, 0], [2.2, 1.5], { color: K.yellow, width: 3.5 });
    var pa = S.segment([0, 0], [2.2, 0], { color: K.blue, width: 4 });
    var pb = S.segment([2.2, 0], [2.2, 1.5], { color: K.green, width: 4 });
    var la = S.tex([1.1, -0.35], 'a', { color: K.blue, size: 1 });
    var lb = S.tex([2.6, 0.75], 'b', { color: K.green, size: 1 });
    var zz = S.tex([4.7, 1.4], 'z = a + bi', { color: K.yellow, size: 1.4 });
    var ab = S.tex([4.7, 0.2], '\\text{Re}\\,z = a,\\ \\text{Im}\\,z = b', { color: K.text, size: 1 });

    S.step('Không có số thực nào bình phương bằng $-1$. Ta "tạo" số mới $i$ với $i^2 = -1$ — gọi là <b>đơn vị ảo</b>.',
      [S.create([axR, axI]), S.write([lRe, lIm], { delay: 0.5 }), S.write(def, { delay: 0.8 })]);
    S.step('Đặt vào mặt phẳng: số $1$ ở bên phải gốc. Các số $1, i, -1, -i$ sẽ nằm trên đường tròn đơn vị.',
      [S.create(circ), S.fadeIn([n1, ni, nm, nmi], { delay: 0.6 }), S.create([vec, P], { delay: 0.8 }), S.write(eq, { delay: 1 })]);
    S.step('Nhân với $i$ nghĩa là <b>quay $90^{\\circ}$</b> ngược chiều kim đồng hồ: $1 \\cdot i = i$.',
      [S.create(arcA), S.set(th, { v: 90, dur: 1.8, ease: 'inOut' })]);
    S.step('Nhân với $i$ lần nữa: quay thêm $90^{\\circ}$, ta tới $-1$. Vậy $i \\cdot i = i^2 = -1$ đúng như định nghĩa.',
      [S.set(th, { v: 180, dur: 1.8, ease: 'inOut' }), S.indicate(def, { delay: 1.6 })]);
    S.step('Tiếp tục: $i^3 = -i$, rồi $i^4 = 1$ — sau 4 lần quay ta về chỗ cũ.',
      [S.set(th, { v: 360, dur: 3.2, ease: 'inOut' })]);
    S.step('Vì thế lũy thừa của $i$ <b>lặp chu kỳ 4</b>: $1, i, -1, -i, 1, \\ldots$ Chỉ cần lấy số mũ chia 4 lấy dư.',
      [S.write(per), S.indicate(per, { delay: 0.8 })]);
    S.step('Ví dụ $i^{27}$: $27 = 4 \\cdot 6 + 3$, dư $3$ nên $i^{27} = i^3 = -i$.',
      [S.write(q27), S.set(th, { v: 27 * 90, dur: 4, ease: 'inOut' }), S.indicate(eq, { delay: 4 })], { wait: 0.8 });
    S.step('Số phức tổng quát: $z = a + bi$ với $a, b$ thực — đi $a$ đơn vị theo chiều thực, $b$ đơn vị theo chiều ảo.',
      [S.fadeOut([circ, n1, ni, nm, nmi, vec, P, arcA, eq, per, q27, def], { dur: 0.6 }),
       S.create([zV, zP], { delay: 0.7 }), S.create(pa, { delay: 1.3 }), S.create(pb, { delay: 1.9 }), S.write([la, lb], { delay: 2.4 })]);
    S.step('<b>Tổng kết:</b> $z = a + bi$ có phần thực $a$ (xanh dương), phần ảo $b$ (xanh lá); $i^2 = -1$ và $i^n$ lặp chu kỳ 4.',
      [S.write(zz), S.write(ab, { delay: 0.6 }), S.indicate(zz, { delay: 1.2 })], { wait: 1.5 });
  }
});
