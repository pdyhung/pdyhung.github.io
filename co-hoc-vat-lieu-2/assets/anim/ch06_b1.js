/* Hoạt hình ch06 bài 1: bỏ một ngàm, trả lại phản lực, cộng tác dụng; dời điểm đặt mômen. */
GeoAnim.register('ch06_b1', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var x0 = -6, x1 = 6, L = 12, y = 2.3, r = 0.55, al = S.value(1 / 3), MM = 3;
    var a = function () { return al.s.v; }, Xc = function () { return x0 + L * a(); };
    var than = S.polygon(XO.shape.tru(x0, x1, r, { y: y }).than[0], { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 0 });
    var vien = CO.anim(S, XO.shape.tru(x0, x1, r, { y: y }).vien, { color: K.white });
    var hatch = function (x, d) { var out = [S.segment([x, y - 1.1], [x, y + 1.1], { color: K.white, width: 3 })]; for (var i = 0; i <= 6; i++) out.push(S.segment([x, y - 1.1 + 0.36 * i], [x - 0.3 * d, y - 1.36 + 0.36 * i], { color: K.white, width: 2 })); return out; };
    var gA = hatch(x0, 1), gB = hatch(x1, -1);
    var tA = S.tex([x0 - 0.8, y], 'A', { color: K.white }), tB = S.tex([x1 + 0.8, y], 'B', { color: K.white });
    var mm = S.path(function () { return XO.shape.mm(Xc(), r + 0.35, 1, { y: y })[0]; }, { color: K.purple, width: 6 });
    var mh = S.path(function () { return XO.shape.mm(Xc(), r + 0.35, 1, { y: y })[1]; }, { color: K.purple, width: 6 });
    var tM = S.tex(function () { return [Xc() + 0.1, y + 1.5]; }, 'M,\\;C', { color: K.purple, size: 1.2 });
    var mb = S.path(function () { return XO.shape.mm(x1 + 0.3, r + 0.35, -1, { y: y })[0]; }, { color: K.orange, width: 6 });
    var mbh = S.path(function () { return XO.shape.mm(x1 + 0.3, r + 0.35, -1, { y: y })[1]; }, { color: K.orange, width: 6 });
    var tMB = S.tex([x1 + 0.4, y + 1.6], 'M_B', { color: K.orange, size: 1.2 });
    /* đồ thị góc xoắn: đơn vị: φ_tự do tại B khi a = 1 ứng với MM */
    var y0 = -2.6, truc0 = S.segment([x0, y0], [x1 + 0.4, y0], { color: K.grey, width: 2 }), tphi = S.tex([x0 - 0.7, y0], '\\varphi', { color: K.green, size: 1.3 });
    var free = S.path(function () { return [[x0, y0], [Xc(), y0 + MM * a()], [x1, y0 + MM * a()]]; }, { color: K.purple, width: 4 });
    var back = S.path(function () { return [[x0, y0], [x1, y0 - MM * a()]]; }, { color: K.orange, width: 4, dash: 10 });
    var tong = S.polygon(function () { return [[x0, y0], [Xc(), y0 + MM * a() * (1 - a())], [x1, y0]]; }, { color: K.green, fill: K.green, fillOpacity: 0.25, width: 5 });
    var tF = S.tex([x1 + 0.2, y0 + 1.35], '\\varphi_B^{M} = \\dfrac{Ma}{GJ}', { color: K.purple });
    var tR = S.tex([x1 - 0.3, y0 - 1.55], '\\varphi_B^{M_B} = -\\dfrac{M_B L}{GJ}', { color: K.orange });
    var eq = S.tex([0, -4.0], '\\varphi_B = \\dfrac{Ma - M_B L}{GJ} = 0 \\;\\Rightarrow\\; M_B = M\\,\\dfrac{a}{L}', { color: K.yellow, size: 1.15 });
    /* biểu đồ T */
    var k = 2.2, yT = -2.6;
    var T1 = S.polygon(function () { var h = k * (1 - a()); return [[x0, yT], [x0, yT + h], [Xc(), yT + h], [Xc(), yT]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 4 });
    var T2 = S.polygon(function () { var h = -k * a(); return [[Xc(), yT], [Xc(), yT + h], [x1, yT + h], [x1, yT]]; }, { color: K.orange, fill: K.orange, fillOpacity: 0.3, width: 4 });
    var tT = S.tex([x0 - 0.7, yT], 'T', { color: K.purple, size: 1.3 });
    var t1 = S.tex(function () { return [(x0 + Xc()) / 2, yT + k * (1 - a()) + 0.45]; }, function () { return 'T_{AC} = +' + S.fmt(1 - a(), 2) + '\\,M'; }, { color: K.purple });
    var t2 = S.tex(function () { return [(Xc() + x1) / 2, yT - k * a() - 0.45]; }, function () { return 'T_{CB} = -' + S.fmt(a(), 2) + '\\,M'; }, { color: K.orange });
    S.step('Trục $AB$ bị <b>ngàm cả hai đầu</b>, mômen $M$ đặt tại $C$ cách $A$ một đoạn $a$.', [S.create(than), S.create(vien), S.create(gA.concat(gB)), S.write(tA), S.write(tB), S.create([mm, mh], { delay: 0.6 }), S.write(tM, { delay: 0.8 })]);
    S.step('Tạm <b>bỏ ngàm B</b>. Chỉ có $M$: đoạn $AC$ xoắn, đoạn $CB$ quay theo như vật cứng.', [S.fadeOut(gB), S.create([truc0], { delay: 0.3 }), S.write(tphi, { delay: 0.3 }), S.create(free, { delay: 0.7 }), S.write(tF, { delay: 1.2 })]);
    S.step('Trả lại phản lực $M_B$ (ngược chiều $M$). Nó xoắn cả chiều dài $L$ theo chiều ngược.', [S.create([mb, mbh]), S.write(tMB, { delay: 0.3 }), S.create(back, { delay: 0.6 }), S.write(tR, { delay: 1 })]);
    S.step('Thật ra đầu $B$ không quay. Cộng hai tác dụng và buộc $\\varphi_B = 0$.', [S.fadeOut([free, back, tF, tR]), S.create(tong, { delay: 0.6 }), S.create(gB, { delay: 0.6 }), S.write(eq, { delay: 1 })]);
    S.step('Biết $M_B$ thì có biểu đồ $T$: $T_{AC} = M\\,b/L$, $T_{CB} = -M\\,a/L$.', [S.fadeOut([tong, tphi, mb, mbh, tMB, eq]), S.create([T1, T2], { delay: 0.5 }), S.write(tT, { delay: 0.5 }), S.write(t1, { delay: 1 }), S.write(t2, { delay: 1.2 })]);
    S.step('Dời $C$ sang phải: đoạn <b>ngắn hơn</b> (cứng hơn) nhận phần mômen lớn hơn.', [S.set(al, { v: 0.8 }, { dur: 3 })]);
    S.step('Đặt $C$ ở giữa: hai đầu chia đôi, mỗi đoạn chỉ chịu $M/2$.', [S.set(al, { v: 0.5 }, { dur: 2 })], { wait: 1.5 });
  }
});
