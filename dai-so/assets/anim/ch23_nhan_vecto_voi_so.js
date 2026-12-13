/* Hoạt hình ch23 bài 3: nhân vectơ với số k — co dãn, đổi hướng khi k âm */
GeoAnim.register('ch23_nhan_vecto_voi_so', {
  bbox: [-8, 5, 8, -4.5], grid: true, axes: true,
  build: function (S, K) {
    var vx = 2, vy = 1, O = [0, 0];
    var k = S.value(1);
    var v = S.arrow(O, [vx, vy], { color: K.blue, width: 4 });
    var lv = S.tex([2.3, 0.3], '\\vec{v}', { color: K.blue, size: 1.1 });
    var ghost = S.arrow(O, [vx, vy], { color: K.blue, width: 2, dash: 6 });
    var kv = S.arrow(O, function () { return [k.s.v * vx, k.s.v * vy]; }, { color: K.yellow, width: 4 });
    var kt = S.tex([-7.5, 4.2], function () { return 'k = ' + S.fmt(k.s.v, 1); }, { color: K.orange, size: 1.15, anchor: 'left' });
    var ct = S.tex([-7.5, 3.0], function () { return 'k\\vec{v} = (' + S.fmt(k.s.v * vx, 1) + ';\\; ' + S.fmt(k.s.v * vy, 1) + ')'; }, { color: K.yellow, size: 1.05, anchor: 'left' });
    var lt = S.tex([-7.5, 1.8], function () { return '|k\\vec{v}| = |k|\\cdot|\\vec{v}| = ' + S.fmt(Math.abs(k.s.v), 1) + ' \\cdot ' + S.fmt(Math.hypot(vx, vy), 2) + ' = ' + S.fmt(Math.abs(k.s.v) * Math.hypot(vx, vy), 2); }, { color: K.white, size: 0.9, anchor: 'left' });
    var rule = S.tex([-7.5, -3.6], 'k\\vec{v} = (ka;\\; kb)', { color: K.yellow, size: 1.3, anchor: 'left' });

    S.step('Cho vectơ $\\vec{v} = (2; 1)$. Ta sẽ <b>nhân</b> nó với một số $k$.',
      [S.create(v, { dur: 1.2 }), S.write(lv, { delay: 1 })]);
    S.step('Nhân với $k = 2$: vectơ <b>dài gấp đôi</b>, vẫn cùng hướng: $2\\vec{v} = (4; 2)$.',
      [S.fadeIn([ghost, kv, kt, ct, lt]), S.set(k, { v: 2, dur: 2.5, delay: 0.6, ease: 'inOut' })]);
    S.step('Tăng $k$ lên $3$: vectơ tiếp tục dãn ra trên cùng một đường thẳng.',
      [S.set(k, { v: 3, dur: 2, ease: 'inOut' })]);
    S.step('Với $0 < k < 1$, vectơ <b>ngắn lại</b>. Ví dụ $k = 0{,}5$.',
      [S.set(k, { v: 0.5, dur: 2.5, ease: 'inOut' })]);
    S.step('Cho $k = 0$: vectơ co về một điểm, đó là vectơ-không $\\vec{0}$.',
      [S.set(k, { v: 0, dur: 1.8, ease: 'inOut' })]);
    S.step('Với $k$ <b>âm</b>, vectơ quay sang <b>hướng ngược lại</b>. Lúc $k = -1$ ta được vectơ đối.',
      [S.set(k, { v: -1, dur: 2, ease: 'inOut' })]);
    S.step('$k = -2$: đổi hướng và dài gấp đôi. Độ dài luôn là $|k|\\cdot|\\vec{v}|$.',
      [S.set(k, { v: -2, dur: 2, ease: 'inOut' }), S.indicate(lt, { delay: 1.6 })]);
    S.step('Tổng kết: $k\\vec{v} = (ka;\\, kb)$. $k > 0$ cùng hướng, $k < 0$ ngược hướng, $|k| > 1$ dãn, $|k| < 1$ co.',
      [S.write(rule), S.indicate(rule, { delay: 1.5 })], { wait: 1.5 });
  }
});
