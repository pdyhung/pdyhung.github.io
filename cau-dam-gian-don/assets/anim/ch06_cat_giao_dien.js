/* Hoạt hình ch06 b6: cắt giao diện bản - dầm: v_ni = c + mu*Avf*fy/bvi so với v_ui */
GeoAnim.register('ch06_cat_giao_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function rect(x0,x1,y0,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];}
    var f2=function(x){return S.fmt(x,2);}, f1=function(x){return S.fmt(x,1);}, f0=function(x){return S.fmt(Math.round(x),0);};

    var Vu = 1313.753, dv = 1332, bvi = 800, Avf = 2 * Math.PI * 25 / 200, fy = 400, phi = 0.9;
    var vui = Vu * 1e3 / (bvi * dv), req = vui / phi;
    function vni(c, mu, K1, K2) { var fric = mu * Avf * fy / bvi; return { c: c, fr: fric, v: Math.min(c + fric, Math.min(K1 * 30, K2)) }; }
    var R = vni(1.9, 1.0, 0.3, 9), M = vni(0.52, 0.6, 0.2, 5.5), avmin = 0.35 * bvi / fy;
    var pl = function (x) { return (Math.round(x * 100) / 100).toString().replace('.', ','); };
    var slab = S.polygon(rect(-7.2, 7.2, 2.35, 3.55), { color: K.blue, fill: K.blue, fillOpacity: 0.2, width: 2.5 });
    var fl = S.polygon(rect(-3, 3, 1.15, 2.35), { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var zz = []; var i; for (i = 0; i <= 20; i++) zz.push([-3 + i * 0.3, 2.35 + (i % 2 ? 0.1 : -0.1)]);
    var itf = S.path(zz, { color: K.yellow, width: 3.5 });
    var tS = S.text([-6.9, 3.0], 'Bản $f\'_c = 30$ MPa', { color: K.blue, size: 0.8, anchor: 'left' }), tF = S.text([-2.9, 1.55], 'Cánh dầm', { color: K.muted, size: 0.8, anchor: 'left' });
    var bL = S.segment([-3, 0.95], [3, 0.95], { color: K.yellow, width: 2 }), bT = S.tex([0, 0.68], 'b_{vi} = 800\\ \\text{mm}', { color: K.yellow, size: 0.8 });
    var a1 = S.arrow([-2.6, 2.75], [-0.4, 2.75], { color: K.red, width: 4 }), a2 = S.arrow([2.6, 1.95], [0.4, 1.95], { color: K.red, width: 4 });
    var aT = S.tex([3.1, 2.75], 'V_{ui}', { color: K.red, anchor: 'left' });
    var sl = [-1.7, 1.7].map(function (x) { return S.segment([x, 1.2], [x, 3.25], { color: K.green, width: 4 }); });
    var slT = S.text([4.0, 1.7], 'Đai d10 a200 chui qua mặt tiếp xúc', { color: K.green, size: 0.8, anchor: 'left' });
    var x0 = -7, k = 3, yA = -0.35, yBm = -1.95;
    function bar(v0, v1, y, col) { return S.polygon(rect(x0 + v0 * k, x0 + v1 * k, y - 0.3, y + 0.3), { color: col, fill: col, fillOpacity: 0.5, width: 2 }); }
    var nA = S.text([-2.5, yA + 0.62], 'Mặt tạo nhám 6 mm ($c = 1{,}9$; $\\mu = 1{,}0$)', { color: K.white, size: 0.8, anchor: 'left' });
    var nB = S.text([-2.5, yBm + 0.62], 'Mặt không tạo nhám ($c = 0{,}52$; $\\mu = 0{,}6$)', { color: K.white, size: 0.8, anchor: 'left' });
    var cA = bar(0, R.c, yA, K.teal), fA = bar(R.c, R.c + R.fr, yA, K.orange);
    var cB = bar(0, M.c, yBm, K.teal), fB = bar(M.c, M.c + M.fr, yBm, K.orange);
    var tA = S.tex([x0 + (R.c + R.fr) * k + 0.2, yA], 'v_{ni} = ' + f2(R.v) + '\\ \\text{MPa}', { color: K.green, size: 0.85, anchor: 'left' });
    var tB = S.tex([Math.max(x0 + (M.c + M.fr) * k + 0.2, -2.55), yBm], 'v_{ni} = ' + f2(M.v) + '\\ \\text{MPa}', { color: K.red, size: 0.85, anchor: 'left' });
    var dm = S.segment([x0 + req * k, 0.55], [x0 + req * k, -2.75], { color: K.yellow, dash: 6, width: 2.5 });
    var dmT = S.tex([x0 + req * k, -3.1], 'v_{ui}/\\varphi = ' + f2(req), { color: K.yellow, size: 0.85 });
    var lg = S.tex([1.0, -3.1], '\\color{#2dd4bf}{c}\\ +\\ \\color{#fb923c}{\\mu A_{vf} f_y / b_{vi}}', { size: 0.85 });
    var ok = S.text([x0 + (R.c + R.fr) * k + 0.2, yA - 0.6], 'đạt: ' + pl(phi * R.v) + ' > ' + pl(vui), { color: K.green, size: 0.8, anchor: 'left' });
    var no = S.text([-2.55, yBm - 0.6], 'không đạt: ' + pl(phi * M.v) + ' < ' + pl(vui), { color: K.red, size: 0.8, anchor: 'left' });
    var amin = S.tex([0, -4.3], 'A_{vf} = ' + S.fmt(Avf, 3) + ' \\ge A_{vf,\\min} = 0{,}35\\,b_{vi}/f_y = ' + S.fmt(avmin, 3) + '\\ \\text{mm}^2/\\text{mm}', { color: K.green, size: 0.85 });

    S.step('Bản mặt cầu đổ sau, nằm trên cánh dầm. Muốn làm việc <b>liên hợp</b>, mặt tiếp xúc rộng $b_{vi} = 800$ mm không được trượt.',
      [S.create(slab), S.create(fl, { delay: 0.4 }), S.create(itf, { delay: 0.9 }), S.fadeIn([tS, tF], { delay: 1.2 }), S.create(bL, { delay: 1.4 }), S.write(bT, { delay: 1.6 })]);
    S.step('Khi tải tác dụng, bản có xu hướng trượt so với dầm. Lực cắt dọc mỗi đơn vị diện tích: $v_{ui} = V_u/(b_{vi} d_v) = ' + f2(vui) + '$ MPa.',
      [S.create([a1, a2]), S.write(aT, { delay: 0.5 })]);
    S.step('Cốt đai chui qua mặt tiếp xúc, bị căng khi hai mặt có xu hướng tách ra, tạo <b>ma sát cắt</b> (dùng d10 a200: $A_{vf} = ' + S.fmt(Avf, 3) + '$ mm²/mm).',
      [S.create(sl), S.fadeIn(slT, { delay: 0.8 })]);
    S.step('Sức kháng gồm lực dính $c$ và ma sát $\\mu A_{vf} f_y/b_{vi}$. Mặt tạo nhám: $v_{ni} = 1{,}9 + 1{,}0\\cdot ' + f2(R.fr) + ' = ' + f2(R.v) + '$ MPa (còn phải $\\le \\min(0{,}3f\'_c; 9) = 9$).',
      [S.fadeOut([a1, a2, aT, bL, bT, tS, tF, slT]), S.write(nA, { delay: 0.5 }), S.create([cA, fA], { delay: 0.8 }), S.fadeIn(tA, { delay: 1.4 }), S.fadeIn(lg, { delay: 1.6 })]);
    S.step('So với nhu cầu $v_{ui}/\\varphi = ' + f2(req) + '$ MPa: $\\varphi v_{ni} = ' + f2(phi * R.v) + ' \\gt ' + f2(vui) + '$, <b>đạt</b> — riêng lực dính đã gần đủ.',
      [S.create(dm), S.write(dmT, { delay: 0.4 }), S.fadeIn(ok, { delay: 0.8 })]);
    S.step('Nếu mặt dầm <b>để nhẵn</b>: $c$ và $\\mu$ nhỏ đi nhiều, $v_{ni} = ' + f2(M.v) + '$ MPa, $\\varphi v_{ni} = ' + f2(phi * M.v) + ' \\lt ' + f2(vui) + '$: <b>không đạt</b>. Tạo nhám rẻ hơn thêm cốt thép.',
      [S.write(nB), S.create([cB, fB], { delay: 0.4 }), S.fadeIn(tB, { delay: 1 }), S.fadeIn(no, { delay: 1.3 })]);
    S.step('<b>Tóm lại:</b> $\\varphi v_{ni} \\ge v_{ui}$ và $A_{vf} \\ge A_{vf,\\min}$. Cầu ví dụ có $A_{vf} = ' + S.fmt(Avf, 3) + '$ so với tối thiểu ' + S.fmt(avmin, 3) + ' mm²/mm: đạt.',
      [S.write(amin), S.indicate([cA, fA], { delay: 0.8, dur: 1.2 })], { wait: 1.5 });
  }
});
