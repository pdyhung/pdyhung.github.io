/* Hoạt hình ch07 b5: sức kháng cắt xà mũ - nứt xiên 45 độ, Vc của bê tông + Vs của cốt đai */
GeoAnim.register('ch07_cat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var bv = 1400, h = 1500, ds = 80, fc = 30, fy = 400, Vu = 2400, s0 = 150, nb = 4, phi = 0.9;
    var As = 10 * Math.PI * 28 * 28 / 4, de = h - ds;
    var a = As * fy / (0.85 * fc * bv), dv = Math.max(de - a / 2, 0.9 * de, 0.72 * h);
    var Av = nb * Math.PI * 12 * 12 / 4;
    var Vc = 0.083 * 2 * Math.sqrt(fc) * bv * dv / 1000;
    function Vs(s) { return Av * fy * dv / s / 1000; }
    var Vlim = 0.25 * fc * bv * dv / 1000;
    var Vn = Vc + Vs(s0), pVn = phi * Math.min(Vn, Vlim);

    var k = 0.002, x0 = -7.4, x1 = 3.2, yb = 0.4, yt = yb + h * k;
    var beam = S.polygon([[x0, yb], [x1, yb], [x1, yt], [x0, yt]], { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var sup = S.polygon([[x0 + 0.5, yb], [x0 + 0.1, yb - 0.55], [x0 + 0.9, yb - 0.55]], { color: K.grey, fill: K.grey, fillOpacity: 0.5, width: 2 });
    var arR = S.arrow([x0 + 0.5, yb - 1.2], [x0 + 0.5, yb - 0.6], { color: K.blue, width: 4 });
    var lR = S.tex([x0 + 1.25, yb - 0.95], 'V_u', { color: K.blue, size: 0.9 });
    var sp = s0 * k, stirrups = [], xs, cnt = 0, cxs = x0 + 0.8, cxe = cxs + dv * k, inCrack = [];
    for (xs = x0 + 1.0; xs < x0 + 8.2; xs += sp) {
      var inside = xs >= cxs + 0.02 && xs <= cxe;
      var st = S.segment([xs, yb + ds * k], [xs, yt - ds * k], { color: K.green, width: 2 });
      stirrups.push(st); if (inside) { inCrack.push(st); cnt++; }
    }
    var crack = S.path([[cxs, yb + ds * k], [cxe, yb + ds * k + dv * k]], { color: K.red, width: 4 });
    var lth = S.tex([cxs + 0.9, yb + 0.55], '45^\\circ', { color: K.red, size: 0.75 });
    var dvA = S.segment([cxe + 0.3, yb + ds * k], [cxe + 0.3, yb + ds * k + dv * k], { color: K.yellow, width: 3 });
    var ldv = S.tex([cxe + 0.55, yb + ds * k + dv * k / 2], 'd_v', { color: K.yellow, size: 0.9, anchor: 'left' });
    var arC = S.arrow([cxs + 1.0, yt + 0.2], [cxs + 1.0, yt - 0.7], { color: K.blue, width: 4 });
    var lC = S.tex([cxs + 1.45, yt + 0.25], 'V_c', { color: K.blue, size: 0.9 });
    var sdim = S.segment([x0 + 1.0 + 20 * sp, yt + 0.3], [x0 + 1.0 + 21 * sp, yt + 0.3], { color: K.green, width: 3 });
    var lsd = S.tex([x0 + 1.0 + 20.5 * sp, yt + 0.65], 's', { color: K.green, size: 0.8 });

    var f1 = S.tex([-2.2, -2.45], 'd_v = \\max(d_e - a/2;\\ 0{,}9d_e;\\ 0{,}72h) = ' + S.fmt(dv, 0) + '\\ \\mathrm{mm}', { size: 0.85, color: K.yellow });
    var f2 = S.tex([-2.2, -3.3], 'V_c = 0{,}083\\beta\\sqrt{f\'_c}\\,b_v d_v = ' + S.fmt(Vc, 0) + '\\ \\mathrm{kN}\\ \\ (\\beta = 2)', { size: 0.85, color: K.blue });
    var f3 = S.tex([-2.2, -4.15], 'V_s = \\dfrac{A_v f_y d_v}{s} = ' + S.fmt(Vs(s0), 0) + '\\ \\mathrm{kN}\\ \\ (\\theta = 45^\\circ)', { size: 0.85, color: K.green });

    var base = -1.2, sc = 0.0009, sv = S.value(s0);
    var cx0 = 4.6, cw = 1.2;
    var bC = S.polygon([[cx0, base], [cx0 + cw, base], [cx0 + cw, base + Vc * sc], [cx0, base + Vc * sc]], { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2.5 });
    var bS = S.polygon(function () { var v = Vs(sv.s.v) * sc; return [[cx0, base + Vc * sc], [cx0 + cw, base + Vc * sc], [cx0 + cw, base + Vc * sc + v], [cx0, base + Vc * sc + v]]; }, { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2.5 });
    var lbC = S.tex([cx0 + cw + 0.15, base + Vc * sc / 2], 'V_c', { color: K.blue, size: 0.8, anchor: 'left' });
    var lbS = S.tex(function () { return [cx0 + cw + 0.15, base + Vc * sc + Vs(sv.s.v) * sc / 2]; }, 'V_s', { color: K.green, size: 0.8, anchor: 'left' });
    var vuY = base + Vu / phi * sc;
    var vuL = S.segment([cx0 - 0.5, vuY], [cx0 + cw + 1.0, vuY], { color: K.yellow, width: 2.5, dash: 9 });
    var lvu = S.tex([cx0 - 0.5, vuY + 0.3], 'V_u/\\varphi', { color: K.yellow, size: 0.75, anchor: 'left' });
    var res = S.tex(function () { var Vn2 = Vc + Vs(sv.s.v), ok = phi * Math.min(Vn2, Vlim) >= Vu; return [1.4, 4.45]; }, function () { var Vn2 = Vc + Vs(sv.s.v), r = phi * Math.min(Vn2, Vlim); return '\\varphi V_n = ' + S.fmt(r, 0) + (r >= Vu ? ' \\ge ' : ' < ') + 'V_u = ' + Vu; }, { size: 0.95, color: K.yellow });
    var cap = S.tex([5.6, -2.25], '\\text{trần: } 0{,}25f\'_c b_v d_v = ' + S.fmt(Vlim, 0), { size: 0.7, color: K.red });
    var sum = S.tex([-2.2, -4.15], 'V_r = \\varphi\\,(V_c + V_s) \\ge V_u', { size: 1.3, color: K.yellow });

    S.step('Xà mũ nhận phản lực $V_u$ từ dầm: gần gối lực cắt lớn, bê tông bụng bị nứt xiên khoảng $45^\\circ$ so với trục dầm.',
      [S.create(beam, { dur: 1 }), S.create(sup, { delay: 0.6 }), S.create(arR, { delay: 0.9 }), S.write(lR, { delay: 1.2 }), S.create(crack, { delay: 1.6, dur: 1.4 }), S.write(lth, { delay: 2.6 })]);
    S.step('Phạm vi chịu cắt tính từ chiều cao hữu hiệu $d_v$ (khoảng cách hai hợp lực nén và kéo của uốn): vết nứt kéo dài khoảng $d_v$ theo mỗi phương.',
      [S.create(dvA), S.write(ldv, { delay: 0.4 }), S.write(f1, { delay: 0.8 })]);
    S.step('Bê tông chưa nứt hết, nhờ ma sát và ăn khớp mặt nứt vẫn chịu một phần: $V_c$, tỉ lệ với $\\sqrt{f\'_c}\\,b_vd_v$.',
      [S.create(arC), S.write(lC, { delay: 0.4 }), S.write(f2, { delay: 0.8 })]);
    S.step('Phần còn lại do <b>cốt đai</b> cắt qua vết nứt: cứ mỗi bước $s$ có một đai, cả $' + cnt + '$ đai cùng chảy ở trạng thái giới hạn nên $V_s = A_vf_yd_v/s$.',
      [S.lag(stirrups.map(function (st) { return S.create(st, { dur: 0.3 }); }), 0.05, 0), S.create(sdim, { delay: 1.8 }), S.write(lsd, { delay: 2 }),
       S.set(inCrack, { color: K.orange, width: 4 }, { delay: 2.3, dur: 0.8 }), S.write(f3, { delay: 2.5 })], { wait: 1 });
    S.step('Cộng hai phần: $V_n = V_c + V_s$ (bê tông xanh dương, đai xanh lá). Nhân $\\varphi = 0{,}9$ rồi so với $V_u$ (nét đứt).',
      [S.create(bC), S.create(bS, { delay: 0.6 }), S.write(lbC, { delay: 1 }), S.write(lbS, { delay: 1.3 }), S.create(vuL, { delay: 1.6 }), S.write(lvu, { delay: 1.8 }), S.write(res, { delay: 2 })], { wait: 1 });
    S.step('Thử <b>giãn bước đai</b> từ $s = ' + s0 + '$ lên $300$ mm: $V_s$ giảm một nửa, $\\varphi V_n$ tụt xuống dưới $V_u$. Bước đai quá thưa là không đạt.',
      [S.set(sv, { v: 300 }, { dur: 2.2, ease: 'inOut' })], { wait: 1 });
    S.step('Thu bước đai về $s = ' + s0 + '$ mm thì đạt trở lại. Nhớ thêm: $V_n \\le 0{,}25f\'_cb_vd_v$ (không quá nén vỡ bụng), đai tối thiểu và $s \\le s_{max}$.',
      [S.set(sv, { v: s0 }, { dur: 1.8, ease: 'inOut' }), S.write(cap, { delay: 1.2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> sức kháng cắt là tổng phần bê tông $V_c$ và phần cốt đai $V_s$, nhân $\\varphi$; phải không nhỏ hơn $V_u$.',
      [S.fadeOut([f1, f2, f3, cap]), S.write(sum, { delay: 0.6 }), S.indicate(sum, { delay: 1.6 })], { wait: 1.5 });
  }
});
