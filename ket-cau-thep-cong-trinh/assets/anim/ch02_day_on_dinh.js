/* Hoạt hình ch02 bài 4: dây đơn một lớp mềm dưới tải lệch và bị gió hút lật; thêm dây ổn định căng trước (dàn dây hai lớp)
   giữ hình dạng mái. Hình dạng biến dạng vẽ phóng đại để dễ thấy. */
GeoAnim.register('ch02_day_on_dinh', {
  bbox: [-8.6, 5, 8.6, -4.8],
  build: function (S, K) {
    var hw = 6, ya = 0.9, f1 = 2.4, f2 = 1.5, n = 40, i;
    function xs(k) { return -hw + 2 * hw * k / n; }
    function shape(fn) { var p = []; for (var k = 0; k <= n; k++) p.push([xs(k), fn(xs(k))]); return p; }
    function sag(x) { return ya - f1 * (1 - (x / hw) * (x / hw)); }
    function hog(x) { return ya + f2 * (1 - (x / hw) * (x / hw)); }
    function anti(x, d) { return Math.sin(Math.PI * (x + hw) / hw) * d; }     // dạng phản xứng: xuống bên trái, lên bên phải
    var c0 = shape(sag);
    var cHalf = shape(function (x) { return sag(x) - anti(x, 0.9); });
    var cUp = shape(function (x) { return ya + 0.9 * (1 - (x / hw) * (x / hw)); });
    var cHalf2 = shape(function (x) { return sag(x) - anti(x, 0.25); });
    var cUp2 = shape(function (x) { return sag(x) + 0.3 * (1 - (x / hw) * (x / hw)); });
    var cab = S.polyline(c0, { color: K.blue, width: 4 });
    var twL = S.polygon([[-hw - 0.5, ya + 2.1], [-hw, ya + 2.1], [-hw, -4], [-hw - 0.5, -4]], { color: K.grey, width: 2 });
    var twR = S.polygon([[hw + 0.5, ya + 2.1], [hw, ya + 2.1], [hw, -4], [hw + 0.5, -4]], { color: K.grey, width: 2 });
    var gArr = [];
    for (i = 1; i < 12; i++) { var xg = -hw + i; gArr.push(S.arrow([xg, sag(xg) + 0.8], [xg, sag(xg) + 0.1], { color: K.red, width: 2 })); }
    var fH = S.tex([0, -2.6], 'H = \\dfrac{gL^2}{8f}', { color: K.green, size: 0.85 });
    var pArr = [];
    for (i = 1; i < 6; i++) { var xp = -hw + i; pArr.push(S.arrow([xp, 3.4], [xp, 2.5], { color: K.orange, width: 2.5 })); }
    var lp = S.tex([-3, 3.9], 'p', { color: K.orange, size: 0.85 });
    var wArr = [];
    for (i = 1; i < 12; i++) { var xw = -hw + i; wArr.push(S.arrow([xw, 2.6], [xw, 3.6], { color: K.orange, width: 2.5 })); }
    var lw = S.text([0, 4.3], 'gió hút', { color: K.orange, size: 0.8 });
    var stab = S.polyline(shape(hog), { color: K.purple, width: 4 });
    var struts = [];
    for (i = 1; i < 12; i++) { var xs_ = -hw + i; struts.push(S.segment([xs_, sag(xs_)], [xs_, hog(xs_)], { color: K.white, width: 1.5 })); }
    var pre = [S.arrow([-hw - 0.6, ya + 0.15], [-hw - 2.1, ya + 0.15], { color: K.purple, width: 3 }), S.arrow([hw + 0.6, ya + 0.15], [hw + 2.1, ya + 0.15], { color: K.purple, width: 3 })];
    var lpre = S.tex([-hw - 1.4, ya + 0.7], 'H_2', { color: K.purple, size: 0.8 });
    var fP = S.tex([0, -3.2], 'p_0 = \\dfrac{8H_2 f_2}{L^2}, \\qquad H_1 = \\dfrac{(g + p_0)L^2}{8f_1}', { color: K.yellow, size: 0.8 });
    var label1 = S.text([0, -4.3], 'Dây đơn một lớp', { color: K.muted, size: 0.75 });
    var label2 = S.text([0, -4.3], 'Dàn dây hai lớp: dây chịu lực (xanh) + dây ổn định (tím)', { color: K.muted, size: 0.75 });

    S.step('Mái dây đơn: các dây cáp căng giữa hai trụ neo. Dưới tĩnh tải $g$ phân bố đều, dây có dạng parabol với lực căng ngang $H = gL^2/(8f)$.',
      [S.create([twL, twR]), S.create(cab, { delay: 0.5, dur: 1.4 }), S.write(label1, { delay: 0.6 }), S.lag(gArr.map(function (a) { return S.create(a, { dur: 0.35 }); }), 0.05, 1.4), S.write(fH, { delay: 2.2 })]);
    S.step('Đặt thêm hoạt tải trên nửa nhịp trái. Dây không chống được bằng độ cứng uốn, nó đổi hình dạng: nửa trái võng xuống, nửa phải bị kéo lên. Chuyển vị lớn dù lực căng thay đổi không nhiều.',
      [S.lag(pArr.map(function (a) { return S.create(a, { dur: 0.35 }); }), 0.06), S.write(lp, { delay: 0.3 }), S.transform(cab, cHalf, { delay: 0.8, dur: 1.8 }),
        gArr.map(function (a, k) { var x = -hw + k + 1, y = sag(x) - anti(x, 0.9); return S.transform(a, [[x, y + 0.8], [x, y + 0.1]], { delay: 0.8, dur: 1.8 }); })], { wait: 0.5 });
    S.step('Bỏ hoạt tải. Khi gió hút lên mái lớn hơn trọng lượng mái, dây mất lực căng, mái bị lật lên và rung lắc. Đó là nhược điểm lớn nhất của mái dây đơn nhẹ.',
      [S.fadeOut(pArr.concat([lp]), { dur: 0.5 }), S.transform(cab, c0, { dur: 0.8 }), gArr.map(function (a, k) { var x = -hw + k + 1; return S.transform(a, [[x, sag(x) + 0.8], [x, sag(x) + 0.1]], { dur: 0.8 }); }),
        S.fadeOut(gArr, { delay: 0.8, dur: 0.4 }), S.lag(wArr.map(function (a) { return S.create(a, { dur: 0.3 }); }), 0.04, 1), S.write(lw, { delay: 1.2 }),
        S.transform(cab, cUp, { delay: 1.6, dur: 1.2 }), S.set(cab, { color: K.red }, { delay: 1.6 })], { wait: 0.6 });
    S.step('Cách chữa: thêm một <b>dây ổn định</b> cong ngược chiều, nối với dây chịu lực bằng các thanh chống, rồi kéo căng trước dây ổn định với lực $H_2$.',
      [S.fadeOut(wArr.concat([lw, fH, label1]), { dur: 0.5 }), S.transform(cab, c0, { dur: 1 }), S.set(cab, { color: K.blue }, { dur: 1 }), S.create(stab, { delay: 0.8, dur: 1.3 }),
        S.lag(struts.map(function (s) { return S.create(s, { dur: 0.3 }); }), 0.05, 1.6), S.create(pre, { delay: 2.4 }), S.write(lpre, { delay: 2.6 }), S.write(label2, { delay: 1 })]);
    S.step('Thanh chống ép dây chịu lực xuống với lực $p_0$ trên mỗi mét, nên dây chịu lực cũng được căng sẵn. Hai dây giữ nhau như một dàn.',
      [S.write(fP), S.indicate(struts, { delay: 0.5 })], { wait: 0.6 });
    S.step('Cùng tải lệch nửa nhịp: lực căng sẵn trong hai dây chống lại sự đổi hình dạng, chuyển vị giảm hẳn so với dây đơn.',
      [S.lag(pArr.map(function (a) { return S.create(a, { dur: 0.3 }); }), 0.05), S.write(lp, { delay: 0.3 }), S.transform(cab, cHalf2, { delay: 0.6, dur: 1.2 }),
        struts.map(function (s, k) { var x = -hw + k + 1; return S.transform(s, [[x, sag(x) - anti(x, 0.25)], [x, hog(x) - anti(x, 0.25)]], { delay: 0.6, dur: 1.2 }); }),
        S.transform(stab, shape(function (x) { return hog(x) - anti(x, 0.25); }), { delay: 0.6, dur: 1.2 })], { wait: 0.6 });
    S.step('Cùng gió hút: dây chịu lực bớt căng nhưng vẫn còn căng, dây ổn định căng thêm và giữ mái lại. Mái chỉ nâng lên một chút, không bị lật.',
      [S.fadeOut(pArr.concat([lp]), { dur: 0.5 }), S.lag(wArr.map(function (a) { return S.create(a, { dur: 0.3 }); }), 0.04, 0.4), S.write(lw, { delay: 0.6 }),
        S.transform(cab, cUp2, { delay: 0.9, dur: 1.2 }),
        struts.map(function (s, k) { var x = -hw + k + 1, d = 0.3 * (1 - (x / hw) * (x / hw)); return S.transform(s, [[x, sag(x) + d], [x, hog(x) + d]], { delay: 0.9, dur: 1.2 }); }),
        S.transform(stab, shape(function (x) { return hog(x) + 0.3 * (1 - (x / hw) * (x / hw)); }), { delay: 0.9, dur: 1.2 })], { wait: 1 });
  }
});
