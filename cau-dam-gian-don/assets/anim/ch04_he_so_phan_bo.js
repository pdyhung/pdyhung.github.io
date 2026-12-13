GeoAnim.register('ch04_he_so_phan_bo', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
    function vm(x, d) { return x.toFixed(d).replace('.', '{,}'); }
    function vc(x, d) { return x.toFixed(d).replace('.', ','); }
    var Sp = 2200, L = 32400, ts = 200, I = 0.1930e12, A = 0.5647e6, yb = 818, h = 1650;
    var n = Ec(45) / Ec(30), eg = h - yb + ts / 2, Kg = n * (I + A * eg * eg);
    var kk = Math.pow(Kg / (L * Math.pow(ts, 3)), 0.1);
    var g1 = 0.06 + Math.pow(Sp / 4300, 0.4) * Math.pow(Sp / L, 0.3) * kk;
    var g2 = 0.075 + Math.pow(Sp / 2900, 0.6) * Math.pow(Sp / L, 0.2) * kk;
    var gM = Math.max(g1, g2);
    var gx = [-4.4, -2.2, 0, 2.2, 4.4];
    var slab = S.polygon([[-5.6, 1], [5.6, 1], [5.6, 1.4], [-5.6, 1.4]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var girders = gx.map(function (g) {
      return S.polygon([[g - 0.4, 1], [g + 0.4, 1], [g + 0.4, 0.75], [g + 0.1, 0.55], [g + 0.1, -1], [g - 0.1, -1], [g - 0.1, 0.55], [g - 0.4, 0.75]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    });
    var gl = gx.map(function (g, i) { return S.tex([g, -1.5], 'G_' + (i + 1), { color: K.blue, size: 0.9 }); });
    var w1 = S.arrow([-0.9, 3.4], [-0.9, 1.5], { color: K.orange, width: 4 });
    var w2 = S.arrow([0.9, 3.4], [0.9, 1.5], { color: K.orange, width: 4 });
    var wl = S.tex([0, 3.9], '\\text{Một làn xe (một trục, hai bánh)}', { color: K.orange, size: 0.9 });
    var mid = S.polygon([[-0.7, 0.5], [0.7, 0.5], [0.7, -0.9], [-0.7, -0.9]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 2.5 });
    var mlab = S.tex([0, -2.5], '\\text{Dầm giữa chịu một phần của làn xe}', { color: K.yellow, size: 0.9 });
    var sec = [slab].concat(girders, gl, [w1, w2, wl, mid, mlab]);

    var def = S.tex([0, 4.2], 'M_{\\text{dầm}} = g_M \\cdot M_{1\\ \\text{làn}}', { size: 1.15 });
    var f1 = S.tex([-7.4, 2.9], 'e_g = h - y_b + \\dfrac{t_s}{2} = ' + h + ' - ' + yb + ' + ' + ts / 2 + ' = ' + eg + '\\ \\text{mm}', { size: 0.85, anchor: 'left', color: K.green });
    var f2 = S.tex([-7.4, 1.6], 'K_g = n\\,(I + A\\,e_g^2) = ' + S.fmt(n, 4) + '\\cdot(' + S.fmt(I / 1e12, 4) + '\\cdot 10^{12} + ' + S.fmt(A / 1e6, 4) + '\\cdot 10^{6}\\cdot ' + eg + '^2) = ' + S.fmt(Kg / 1e12, 3) + '\\cdot 10^{12}\\ \\text{mm}^4', { size: 0.8, anchor: 'left', color: K.orange });
    var f3 = S.tex([-7.4, 0.3], '\\left(\\dfrac{K_g}{L\\,t_s^3}\\right)^{0{,}1} = ' + S.fmt(kk, 4), { size: 0.9, anchor: 'left', color: K.purple });
    var f4 = S.tex([-7.4, -1.0], 'g_{M,1} = 0{,}06 + \\left(\\dfrac{S}{4300}\\right)^{0{,}4}\\left(\\dfrac{S}{L}\\right)^{0{,}3}\\left(\\dfrac{K_g}{L t_s^3}\\right)^{0{,}1} = ' + S.fmt(g1, 3) + '\\ \\ (\\text{một làn})', { size: 0.78, anchor: 'left', color: K.blue });
    var f5 = S.tex([-7.4, -2.2], 'g_{M,2} = 0{,}075 + \\left(\\dfrac{S}{2900}\\right)^{0{,}6}\\left(\\dfrac{S}{L}\\right)^{0{,}2}\\left(\\dfrac{K_g}{L t_s^3}\\right)^{0{,}1} = ' + S.fmt(g2, 3) + '\\ \\ (\\text{hai làn})', { size: 0.78, anchor: 'left', color: K.teal });
    var gf = S.tex([0, -3.6], 'g_M = \\max(' + S.fmt(g1, 3) + ';\\ ' + S.fmt(g2, 3) + ') = ' + S.fmt(gM, 3), { size: 1.1, color: K.yellow });
    var F = [f1, f2, f3, f4, f5, gf, def];

    var sc = 7, bx = -7;
    var bL = S.segment([bx, 2.2], [bx + sc, 2.2], { color: K.white, width: 14 });
    var b1 = S.segment([bx, 0.9], [bx + sc * g1, 0.9], { color: K.blue, width: 14 });
    var b2 = S.segment([bx, -0.4], [bx + sc * g2, -0.4], { color: K.teal, width: 14 });
    var tL = S.tex([bx + sc + 0.3, 2.2], '100\\%\\ \\text{của một làn}', { size: 0.85, anchor: 'left' });
    var t1 = S.tex([bx + sc * g1 + 0.3, 0.9], '\\text{Dầm giữa, một làn: } g = ' + S.fmt(g1, 3), { size: 0.85, anchor: 'left', color: K.blue });
    var t2 = S.tex([bx + sc * g2 + 0.3, -0.4], 'g = ' + S.fmt(g2, 3), { size: 0.85, anchor: 'left', color: K.teal });
    var t2b = S.tex([bx + sc * g2 + 0.3, -1.2], '\\text{hai làn: khống chế}', { size: 0.8, anchor: 'left', color: K.yellow });
    var cond = S.tex([0, -3.0], '1100 \\le S \\le 4900;\\ 110 \\le t_s \\le 300;\\ 6000 \\le L \\le 73000;\\ N_b \\ge 4', { size: 0.85, color: K.muted });
    var cond2 = S.text([0, -4.0], 'Kiểm tra phạm vi áp dụng (mm) trước khi dùng công thức', { size: 0.9 });
    var G = [bL, b1, b2, tL, t1, t2, t2b];

    S.step('Xe chạy trên bản, không đè trực tiếp lên một dầm nào. Một làn xe được <b>năm dầm cùng chia nhau</b> chịu.', [S.create(slab), S.lag(girders.map(function (g) { return S.create(g); }), 0.15), S.fadeIn(gl, { delay: 1 }), S.create([w1, w2], { delay: 1.2 }), S.fadeIn(wl, { delay: 1.3 })]);
    S.step('Dầm giữa chỉ chịu <b>một phần</b> của làn xe. Phần đó gọi là hệ số phân bố hoạt tải $g$.', [S.create(mid), S.fadeIn(mlab, { delay: 0.5 }), S.indicate(girders[2], { color: K.yellow, delay: 0.8 })]);
    S.step('Nội lực dầm = $g$ nhân nội lực <b>một làn</b> đặt trên dầm giản đơn đứng riêng.', [S.fadeOut(sec), S.write(def, { delay: 0.8 })]);
    S.step('Trước hết cần độ cứng dọc. $e_g$ là khoảng cách giữa trọng tâm dầm và trọng tâm bản: ' + eg + ' mm.', [S.write(f1, { delay: 0.3 })]);
    S.step('$K_g = n(I + Ae_g^2)$, với $I$, $A$ của dầm <b>đơn</b>: $K_g = ' + vm(Kg / 1e12, 3) + '\\cdot 10^{12}$ mm⁴, nằm trong phạm vi áp dụng.', [S.write(f2, { dur: 2 })]);
    S.step('Thế vào công thức: $(K_g/Lt_s^3)^{0{,}1} = ' + vm(kk, 4) + '$. Số mũ rất nhỏ nên $g$ ít nhạy với độ cứng.', [S.write(f3), S.write(f4, { delay: 1.2, dur: 2 })]);
    S.step('Trường hợp hai làn trở lên cho $g_{M,2}$ lớn hơn. Hệ số thiết kế lấy giá trị <b>lớn hơn</b>: $g_M = ' + vm(gM, 3) + '$.', [S.write(f5, { dur: 2 }), S.write(gf, { delay: 1.8 }), S.indicate(gf, { color: K.yellow, delay: 2.8 })]);
    S.step('Như vậy một dầm giữa chỉ chịu khoảng <b>' + Math.round(gM * 100) + '%</b> mô men của một làn. Số làn thiết kế = phần nguyên của 8000/3500 = 2.', [S.fadeOut([f1, f2, f3, f4, f5, gf, def]), S.create(bL), S.fadeIn(tL, { delay: 0.5 }), S.create(b1, { delay: 0.8 }), S.fadeIn(t1, { delay: 1.2 }), S.create(b2, { delay: 1.6 }), S.fadeIn([t2, t2b], { delay: 2 })]);
    S.step('Nhớ: $S$, $L$, $t_s$ tính bằng <b>mm</b>; công thức một làn đã có sẵn hệ số làn 1,2; phải kiểm tra phạm vi áp dụng.', [S.write(cond), S.fadeIn(cond2, { delay: 0.8 }), S.indicate(b2, { color: K.yellow, delay: 1 })]);
  }
});
