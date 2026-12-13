/* Hoạt hình ch02 bài 1: phương trình như chiếc cân thăng bằng, x + 3 = 7 */
GeoAnim.register('ch02_khai_niem_phuong_trinh', {
  bbox: [-8, 5.4, 8, -4.6],
  build: function (S, K) {
    var bg = K.bg || '#0f1117';
    var a = 3, b = 7, x = b - a;
    var beam = S.segment([-6.6, 1], [6.6, 1], { color: K.white, width: 4 });
    var fulcrum = S.polygon([[-1.6, -3.6], [1.6, -3.6], [0, 0.9]], { color: K.grey, fill: K.grey, fillOpacity: 0.2, width: 2 });
    var xb = S.polygon([[-6.4, 1], [-4.6, 1], [-4.6, 2.8], [-6.4, 2.8]], { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 3 });
    var xl = S.tex([-5.5, 1.9], 'x', { color: K.blue, size: 1.2 });
    function unit(x0) { return S.polygon([[x0, 1], [x0 + 0.7, 1], [x0 + 0.7, 1.7], [x0, 1.7]], { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 }); }
    var lu = [], ru = [], i;
    for (i = 0; i < a; i++) lu.push(unit(-4.4 + i * 0.8));
    for (i = 0; i < b; i++) ru.push(unit(0.9 + i * 0.8));
    var tl = S.text([-3.5, -0.8], 'vế trái', { color: K.muted });
    var tr = S.text([3.5, -0.8], 'vế phải', { color: K.muted });
    var eq = S.tex([0, 4.3], 'x + ' + a + ' = ' + b, { color: K.yellow, size: 1.5 });
    var chk = S.tex([0, -4.25], x + ' + ' + a + ' = ' + (x + a) + ' \\;\\checkmark', { color: K.green, size: 1.1 });
    var ex1 = S.tex([0, 2.6], 'x - 35 = 85', { color: K.blue, size: 1.3 });
    var ex2 = S.tex([0, 1.0], 'x - 35 + 35 = 85 + 35', { size: 1.2 });
    var ex3 = S.tex([0, -0.6], 'x = ' + (85 + 35), { color: K.yellow, size: 1.4 });
    var rule = S.tex([0, -2.4], 'x + a = b \\;\\Rightarrow\\; x = b - a', { color: K.yellow, size: 1.3 });

    S.step('Phương trình giống một <b>chiếc cân thăng bằng</b>: vế trái $x + 3$ và vế phải $7$ luôn bằng nhau.',
      [S.create(beam), S.create(fulcrum, { delay: 0.3 }), S.lag([S.create(xb), S.write(xl)], 0.3, 0.8), S.lag(S.fadeIn(lu, { shift: [0, 0.6] }), 0.15, 1.2),
       S.lag(S.fadeIn(ru, { shift: [0, 0.6] }), 0.1, 1.5), S.fadeIn([tl, tr], { delay: 2 }), S.write(eq, { delay: 2 })]);
    S.step('Muốn biết $x$, ta phải gỡ 3 viên đơn vị khỏi vế trái. Nhưng đã gỡ thì phải gỡ <b>cả hai bên</b>, nếu không cân sẽ lệch.',
      [S.indicate(lu, { dur: 1.2 })]);
    S.step('Bớt $3$ ở vế trái và bớt $3$ ở vế phải: cân vẫn thăng bằng.',
      [S.fadeOut(lu, { shift: [0, 1.2], dur: 1 }), S.fadeOut(ru.slice(b - a), { shift: [0, 1.2], dur: 1 }), S.retex(eq, 'x + ' + a + ' - ' + a + ' = ' + b + ' - ' + a, { delay: 0.6 })]);
    S.step('Còn lại: một khối $x$ cân bằng với $' + x + '$ viên. Vậy $x = ' + b + ' - ' + a + ' = ' + x + '$.',
      [S.indicate(ru.slice(0, b - a), { dur: 1.2 }), S.retex(eq, 'x = ' + x, { delay: 0.5 }), S.retex(xl, String(x), { delay: 0.8 })]);
    S.step('Kiểm tra: thay $x = ' + x + '$ vào vế trái $x + ' + a + '$ được $' + (x + a) + '$, bằng vế phải. Vậy $' + x + '$ là <b>nghiệm</b>.',
      [S.write(chk)]);
    S.step('Ví dụ: ví có $x$ nghìn, tiêu $35$ nghìn còn $85$ nghìn, tức $x - 35 = 85$. Ta cộng $35$ vào hai vế để hoàn trả.',
      [S.fadeOut([beam, fulcrum, xb, xl, tl, tr, eq, chk].concat(lu, ru), { dur: 0.6 }),
       S.write(ex1, { delay: 0.8 }), S.write(ex2, { delay: 1.8 }), S.write(ex3, { delay: 3 })]);
    S.step('<b>Tóm lại:</b> làm cùng một phép tính ở cả hai vế thì nghiệm không đổi; muốn gỡ phép cộng, ta trừ ở hai vế (và ngược lại).',
      [S.write(rule), S.indicate(rule, { delay: 1.2 })], { wait: 1.5 });
  }
});
