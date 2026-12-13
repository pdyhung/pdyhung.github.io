/* Hoạt hình ch03 bài 1: dòng điện — hạt tải trôi có hướng, I = ΔQ/Δt = n q v_d A, tốc độ trôi rất nhỏ so với tốc độ lan truyền tín hiệu */
GeoAnim.register('ch03_dong_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = -6, R = 6, H = 1.3;
    var e = 1.60e-19, n = 8.5e28, Aw = 2e-6, I0 = 10;
    var vd = I0 / (n * e * Aw);                       // m/s
    var cSig = 1e8, ratio = cSig / vd;
    function sci(x, d) { var k = Math.floor(Math.log10(x)), m = x / Math.pow(10, k); return S.fmt(m, d) + '\\cdot 10^{' + k + '}'; }
    var wire = S.polygon([[L, -H], [R, -H], [R, H], [L, H]], { color: K.grey, fill: K.grey, fillOpacity: 0.12, width: 2.5 });
    var d = S.value(0), th = S.value(0);
    var dots = [], i, j;
    for (i = 0; i < 11; i++) for (j = 0; j < 3; j++) (function (i, j) {
      var bx = L + 0.6 + i * 1.1, by = -0.8 + j * 0.8;
      dots.push(S.point(function () {
        var x = (((bx - d.s.v + 6) % 12) + 12) % 12 - 6;
        return [x + 0.13 * Math.sin(2.3 * th.s.v + i * 1.7 + j), by + 0.12 * Math.cos(1.9 * th.s.v + i * 2.1 + j * 1.3)];
      }, { color: K.blue, r: 4 }));
    })(i, j);
    var lblE = S.text([-6.8, -0.1], '$e^-$', { color: K.blue, size: 0.9 });
    var Ea = S.arrow([2.6, 2.4], [5.6, 2.4], { color: K.green, width: 4 }), El = S.tex([4.1, 3.0], '\\vec E', { color: K.green });
    var Ia = S.arrow([-5.6, -2.4], [-2.6, -2.4], { color: K.orange, width: 4 }), Il = S.tex([-4.1, -3.0], 'I', { color: K.orange });
    var eNote = S.text([2.6, -2.5], 'electron trôi <b>ngược</b> chiều $I$', { color: K.blue, size: 0.85, anchor: 'left' });
    var plane = S.segment([0, -H - 0.3], [0, H + 0.3], { color: K.yellow, dash: 7, width: 2.5 });
    var planeL = S.tex([-0.9, 1.9], 'A', { color: K.yellow });
    var f1 = S.tex([0, 3.5], 'I = \\dfrac{\\Delta Q}{\\Delta t}\\qquad 1\\ \\text{A} = 1\\ \\text{C/s}', { color: K.orange, size: 1.1 });
    var box = S.polygon([[0, -H], [1.6, -H], [1.6, H], [0, H]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.2, width: 2 });
    var br = S.segment([0, -1.95], [1.6, -1.95], { color: K.yellow, width: 2.5 });
    var brL = S.tex([0.8, -2.5], 'v_d\\,\\Delta t', { color: K.yellow, size: 0.95 });
    var f2 = S.tex([0, 4.35], '\\Delta Q = n\\,q\\,A\\,v_d\\,\\Delta t\\ \\Rightarrow\\ I = n\\,q\\,v_d\\,A', { color: K.yellow, size: 1.1 });
    var num1 = S.tex([0, -3.5], 'v_d = \\dfrac{I}{nqA} = \\dfrac{' + I0 + '}{8{,}5\\cdot10^{28}\\cdot 1{,}6\\cdot10^{-19}\\cdot 2\\cdot10^{-6}}', { color: K.white, size: 0.85 });
    var num2 = S.tex([0, -4.45], '\\approx ' + sci(vd, 1) + '\\ \\text{m/s} \\approx ' + S.fmt(vd * 1000, 2) + '\\ \\text{mm/s}', { color: K.yellow, size: 1.0 });
    var fr = S.value(-6);
    var front = S.segment(function () { return [fr.s.v, -H - 0.3]; }, function () { return [fr.s.v, H + 0.3]; }, { color: K.green, width: 4 });
    var cmp = S.tex([0, -3.5], '\\dfrac{v_{\\text{lan}}}{v_d} \\approx \\dfrac{10^{8}}{' + sci(vd, 1) + '} \\approx ' + sci(ratio, 1), { color: K.yellow, size: 1.0 });
    var cmpT = S.text([0, -4.5], 'tín hiệu lan nhanh hơn electron trôi cỡ $10^{11}$–$10^{12}$ lần', { color: K.white, size: 0.85 });
    var sum = S.tex([0, 4.0], 'I = \\dfrac{\\Delta Q}{\\Delta t} = n\\,q\\,v_d\\,A', { color: K.yellow, size: 1.3 });

    S.step('Dây dẫn chứa rất nhiều <b>hạt tải điện</b> tự do (kim loại: electron). Chúng chuyển động nhiệt hỗn loạn, nên chưa có dòng điện.',
      [S.create(wire, { dur: 1.2 }), S.lag(S.fadeIn(dots, { scale: 0.2, dur: 0.4 }), 0.02, 0.5), S.fadeIn(lblE, { delay: 1.5 }), S.set(th, { v: 8 }, { dur: 4, ease: 'linear' })]);
    S.step('Nối nguồn: điện trường $\\vec E$ trong dây làm các electron <b>trôi có hướng</b>. Chiều dòng điện quy ước là chiều của điện tích dương, nên ngược chiều electron.',
      [S.create([Ea, El]), S.create([Ia, Il], { delay: 0.6 }), S.fadeIn(eNote, { delay: 1 }), S.set(d, { v: 1.6 }, { dur: 4, ease: 'linear' }), S.set(th, { v: 16 }, { dur: 4, ease: 'linear' })]);
    S.step('Cường độ dòng điện là điện tích qua một <b>tiết diện</b> trong một đơn vị thời gian: $I = \\Delta Q / \\Delta t$. Đơn vị ampe: $1$ A $= 1$ C/s.',
      [S.create(plane), S.fadeIn(planeL, { delay: 0.5 }), S.write(f1, { delay: 0.6 }), S.set(d, { v: 3.2 }, { dur: 4, ease: 'linear' }), S.set(th, { v: 24 }, { dur: 4, ease: 'linear' })]);
    S.step('Trong $\\Delta t$, mọi electron trong đoạn dài $v_d \\Delta t$ đều đi qua tiết diện: có $n A v_d \\Delta t$ hạt, mỗi hạt mang $q$. Suy ra $I = nqv_dA$.',
      [S.create(box), S.create([br, brL], { delay: 0.5 }), S.write(f2, { delay: 0.8 }), S.set(d, { v: 4.8 }, { dur: 4, ease: 'linear' }), S.set(th, { v: 32 }, { dur: 4, ease: 'linear' })]);
    S.step('Dây đồng $A = 2$ mm², $n = 8{,}5\\cdot10^{28}\\ \\text{m}^{-3}$, dòng $10$ A thì electron chỉ trôi cỡ <b>' + S.fmt(vd * 1000, 2).replace('{,}', ',') + ' mm/s</b>. Rất chậm!',
      [S.fadeOut([f1, box, br, brL, plane, planeL], { dur: 0.4 }), S.write(num1, { delay: 0.5 }), S.write(num2, { delay: 1.5 }), S.set(d, { v: 5.2 }, { dur: 4, ease: 'linear' })], { wait: 1 });
    S.step('Vậy sao đèn sáng tức thì? Vì khi đóng mạch, điện trường lan dọc dây với tốc độ cỡ $10^8$ m/s và <b>mọi electron</b> bắt đầu trôi gần như cùng lúc.',
      [S.fadeOut([num1, num2], { dur: 0.4 }), S.fadeIn(front), S.set(fr, { v: 6 }, { dur: 1.6, delay: 0.5, ease: 'linear' }), S.write(cmp, { delay: 2 }), S.write(cmpT, { delay: 2.6 })], { wait: 1 });
    S.step('Tổng kết: dòng điện là dòng hạt tải chuyển động có hướng, $I = \\Delta Q/\\Delta t = nqv_dA$; electron trôi rất chậm nhưng tín hiệu lan gần bằng tốc độ ánh sáng.',
      [S.fadeOut([front, cmp, cmpT, f2], { dur: 0.5 }), S.write(sum, { delay: 0.6 }), S.indicate(sum, { delay: 1.8, dur: 1.2 })], { wait: 1.5 });
  }
});
