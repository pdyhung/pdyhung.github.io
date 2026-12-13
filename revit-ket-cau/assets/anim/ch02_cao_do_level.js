/* Hoạt hình ch02 b1: Level (cao độ tầng), z_k và Top Offset trên mặt đứng */
GeoAnim.register('ch02_cao_do_level', {
  bbox: [-3.6, 9.8, 12.4, -0.2],
  build: function (S, K) {
    var k = 0.8, h2 = 3.3, XL = 7;
    var h1 = S.value(3.6), off = S.value(0);
    var f = function (x, d) { return S.fmt(x, d); };
    function z(i) { return i === 1 ? 0 : h1.s.v + (i - 2) * h2; }
    function Y(i) { return z(i) * k; }
    var lines = [], names = [], vals = [], i;
    function mk(i) {
      lines.push(S.segment(function () { return [0, Y(i)]; }, function () { return [XL, Y(i)]; }, { color: K.yellow, width: 2.5, dash: 10 }));
      names.push(S.text(function () { return [-0.3, Y(i)]; }, 'Level ' + i, { color: K.yellow, anchor: 'right' }));
      vals.push(S.tex(function () { return [XL + 0.3, Y(i)]; },
        function () { return i === 1 ? 'z_1 = \\pm 0{,}000' : 'z_' + i + ' = ' + f(z(i), 3); }, { color: K.white, size: 0.85, anchor: 'left' }));
    }
    for (i = 1; i <= 4; i++) mk(i);
    var d1 = S.arrow(function () { return [1, Y(1)]; }, function () { return [1, Y(2)]; }, { color: K.green });
    var d1b = S.arrow(function () { return [1, Y(2)]; }, function () { return [1, Y(1)]; }, { color: K.green });
    var t1 = S.tex(function () { return [1.3, (Y(1) + Y(2)) / 2]; }, function () { return 'h_1 = ' + f(h1.s.v, 3); }, { color: K.green, size: 0.8, anchor: 'left' });
    var d2 = S.arrow(function () { return [1, Y(2)]; }, function () { return [1, Y(3)]; }, { color: K.teal });
    var d2b = S.arrow(function () { return [1, Y(3)]; }, function () { return [1, Y(2)]; }, { color: K.teal });
    var t2 = S.tex(function () { return [1.3, (Y(2) + Y(3)) / 2]; }, 'h_2 = 3{,}300', { color: K.teal, size: 0.8, anchor: 'left' });
    var fz = S.tex([XL + 0.3, 9.1], 'z_k = h_1 + (k-2)\\,h_2', { color: K.yellow, size: 0.95, anchor: 'left' });
    var fz3 = S.tex(function () { return [XL + 0.3, (Y(2) + Y(3)) / 2]; },
      function () { return 'z_4 = ' + f(h1.s.v, 1) + ' + 2\\cdot ' + f(h2, 1); }, { color: K.white, size: 0.8, anchor: 'left' });
    var col = S.polygon(function () {
      var t = Y(2) + off.s.v / 50 * 0.3;
      return [[4.2, Y(1)], [5.0, Y(1)], [5.0, t], [4.2, t]];
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var cl = S.text(function () { return [5.3, Y(1) + 1.0]; }, 'Cột: Base = Level 1', { color: K.blue, anchor: 'left', size: 0.9 });
    var cl2 = S.text(function () { return [5.3, Y(1) + 0.5]; }, 'Top = Level 2', { color: K.blue, anchor: 'left', size: 0.9 });
    var oT = S.text(function () { return [5.3, Y(2) - 0.55]; }, 'Top Offset = −50 (vẽ phóng đại)', { color: K.orange, anchor: 'left', size: 0.85 });
    var len = S.tex(function () { return [5.5, (Y(1) + Y(2)) / 2 + 0.15]; },
      function () { return '\\ell = ' + f(h1.s.v, 3) + ' - 0{,}050 = ' + f(h1.s.v - 0.05, 3); }, { color: K.orange, size: 0.8, anchor: 'left' });
    var ground = S.segment([-1.2, 0], [XL + 0.3, 0], { color: K.grey, width: 1, show: false });

    S.step('Trên <b>mặt đứng</b>, Level 1 là cao độ chuẩn: ta lấy làm mốc $\\pm 0{,}000$. Mọi Level là một mặt phẳng nằm ngang.',
      [S.create(lines[0], { dur: 1.2 }), S.write(names[0], { delay: 0.5 }), S.write(vals[0], { delay: 0.9 })]);
    S.step('Tầng 1 cao $h_1 = 3600$ mm nên Level 2 nằm ở $z_2 = h_1 = 3{,}600$ m.',
      [S.create([d1, d1b], { dur: 0.8 }), S.write(t1, { delay: 0.5 }), S.create(lines[1], { delay: 0.6 }), S.write(names[1], { delay: 1 }), S.write(vals[1], { delay: 1.2 })]);
    S.step('Các tầng trên cao $h_2 = 3300$ mm mỗi tầng: Level 3 và Level 4 cách đều nhau 3,3 m.',
      [S.create([d2, d2b]), S.write(t2, { delay: 0.4 }), S.lag([S.create(lines[2]), S.create(lines[3])], 0.5, 0.4),
       S.lag([S.write(names[2]), S.write(names[3])], 0.5, 0.8), S.lag([S.write(vals[2]), S.write(vals[3])], 0.5, 1)]);
    S.step('Quy tắc: $z_k = h_1 + (k-2)\\,h_2$. Ví dụ Level 4 có $k = 4$: cộng $h_1$ với hai tầng $h_2$.',
      [S.write(fz), S.write(fz3, { delay: 0.8 }), S.fadeOut([d2, d2b, t2], { delay: 0.5 })]);
    S.step('Cột tầng 1 chọn <b>Base Level</b> = Level 1 và <b>Top Level</b> = Level 2, nên cao đúng $h_1$.',
      [S.fadeOut(fz3, { dur: 0.3 }), S.create(col, { dur: 1.2 }), S.write([cl, cl2], { delay: 0.8 })]);
    S.step('Đặt <b>Top Offset = −50 mm</b>: đỉnh cột hạ xuống dưới Level 2, chiều dài thực $\\ell = h_1 - 0{,}050$.',
      [S.write(oT), S.tween(function (t) { off.s.v = -50 * t; }, { dur: 1.2 }), S.write(len, { delay: 1 })]);
    S.step('Kiến trúc đổi $h_1$ từ 3,6 lên 4,2 m: các Level phía trên dịch lên và cột <b>tự bám theo</b>.',
      [S.tween(function (t) { h1.s.v = 3.6 + 0.6 * t; }, { dur: 2.2 }), S.indicate(col, { delay: 1.8 })]);
    S.step('Tóm lại: cấu kiện tham chiếu Level cộng Offset, nên sửa một cao độ là cả mô hình đổi theo. $z_k = h_1 + (k-2)\\,h_2$.',
      [S.indicate(fz, { dur: 1.2 }), S.indicate(lines, { dur: 1.2 })], { wait: 1.2 });
  }
});
