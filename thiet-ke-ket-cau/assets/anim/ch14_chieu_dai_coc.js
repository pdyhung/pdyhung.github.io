/* Hoạt hình ch14 bài 7: lực ép nhỏ nhất/lớn nhất (1,5–2 và 2–3 lần Ptk), PVL, chiều dài Lmin, Ltk, Lmax theo các hố khoan */
GeoAnim.register('ch14_chieu_dai_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var Ptk = 574, pmin = [1.5 * Ptk, 2 * Ptk], pmax = [2 * Ptk, 3 * Ptk];
    var Pvl = 0.8 * (14.5 * 350 * 350 + 260 * 8 * Math.PI * 18 * 18 / 4) / 1000;
    var Ls = [45, 50, 55], Ltk = (Ls[0] + Ls[1] + Ls[2]) / 3;
    var YG = 3.6, DS = 0.1;
    function Y(d) { return YG - DS * d; }
    // ---- đất và cọc ----
    var soil = S.polygon(rect(-7.4, Y(70), -0.6, YG), { color: K.grey, fill: K.grey, fillOpacity: 0.15, width: 1.5 });
    var gl = S.segment([-7.6, YG], [-0.4, YG], { color: K.white, width: 2 });
    var xs = [-6.2, -4.0, -1.8];
    var good = S.polygon([[-7.4, Y(43)], [xs[0], Y(Ls[0])], [xs[1], Y(Ls[1])], [xs[2], Y(Ls[2])], [-0.6, Y(57)], [-0.6, Y(70)], [-7.4, Y(70)]], { color: K.teal, fill: K.teal, fillOpacity: 0.25, width: 2 });
    var goodT = S.text([-6.9, Y(64)], 'lớp đất tốt', { color: K.teal, size: 0.75, anchor: 'left' });
    var badT = S.text([-6.9, Y(15)], 'đất yếu', { color: K.muted, size: 0.75, anchor: 'left' });
    var tp = S.value(0), F = S.value(0);
    var pile2 = S.polygon(function () { return rect(xs[1] - 0.2, Y(tp.s.v), xs[1] + 0.2, YG + 0.9); }, { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2.5 });
    var pile1 = S.polygon(rect(xs[0] - 0.2, Y(Ls[0]), xs[0] + 0.2, YG + 0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2.5 });
    var pile3 = S.polygon(rect(xs[2] - 0.2, Y(Ls[2]), xs[2] + 0.2, YG + 0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.55, width: 2.5 });
    var jack = S.arrow([xs[1], YG + 1.6], [xs[1], YG + 0.95], { color: K.red, width: 4 });
    var lens = [S.tex([xs[0], Y(Ls[0]) - 0.5], 'L_{min}=45', { color: K.green, size: 0.8 }), S.tex([xs[1], Y(Ls[1]) - 0.5], 'L_{tb}=' + Ltk, { color: K.yellow, size: 0.8 }), S.tex([xs[2], Y(Ls[2]) - 0.5], 'L_{max}=55', { color: K.orange, size: 0.8 })];
    var ltkT = S.tex([-4.0, -4.35], 'L_{tk}\\ \\text{theo trung bình}:\\ \\dfrac{45+50+55}{3}=' + Ltk + '\\ \\text{m}', { color: K.yellow, size: 0.85 });
    // ---- trục lực ép ----
    var y0 = -3.6, ks = 0.0037, ax = 2.8;
    function YF(p) { return y0 + p * ks; }
    var axis = S.arrow([ax, y0], [ax, 4.0], { color: K.white, width: 2 });
    var axT = S.text([ax, 4.5], 'lực ép P (kN)', { color: K.muted, size: 0.75 });
    var band1 = S.polygon(rect(ax + 0.1, YF(pmin[0]), ax + 1.1, YF(pmin[1])), { color: K.green, fill: K.green, fillOpacity: 0.35, width: 2 });
    var band1T = S.tex([ax + 1.3, YF((pmin[0] + pmin[1]) / 2)], 'P_{\\text{ép,min}}:\\ ' + Math.round(pmin[0]) + '\\div' + Math.round(pmin[1]), { color: K.green, size: 0.75, anchor: 'left' });
    var band2 = S.polygon(rect(ax + 0.1, YF(pmax[0]), ax + 1.1, YF(pmax[1])), { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2 });
    var band2T = S.tex([ax + 1.3, YF((pmax[0] + pmax[1]) / 2)], 'P_{\\text{ép,max}}:\\ ' + Math.round(pmax[0]) + '\\div' + Math.round(pmax[1]), { color: K.orange, size: 0.75, anchor: 'left' });
    var lPtk = S.segment([ax - 0.2, YF(Ptk)], [ax + 1.1, YF(Ptk)], { color: K.yellow, width: 3 });
    var lPtkT = S.tex([ax + 1.3, YF(Ptk)], 'P_{tk}=574', { color: K.yellow, size: 0.8, anchor: 'left' });
    var lVl = S.segment([ax - 0.2, YF(Pvl)], [ax + 1.1, YF(Pvl)], { color: K.red, width: 3, dash: 7 });
    var lVlT = S.tex([ax + 1.3, YF(Pvl)], 'P_{VL}=' + Math.round(Pvl), { color: K.red, size: 0.8, anchor: 'left' });
    var mk = S.arrow(function () { return [ax - 0.9, YF(F.s.v)]; }, function () { return [ax - 0.05, YF(F.s.v)]; }, { color: K.red, width: 4 });
    var mkT = S.tex(function () { return [ax - 1.0, YF(F.s.v)]; }, function () { return S.fmt(F.s.v, 0); }, { color: K.red, size: 0.85, anchor: 'right' });
    var win = S.polygon(rect(ax + 0.05, YF(pmin[0]), ax + 1.15, YF(pmax[1])), { color: K.yellow, width: 3, fillOpacity: 0 });
    var wT = S.text([5.3, -3.4], 'dừng ép khi lực ép trong khoảng này', { color: K.yellow, size: 0.65 });

    S.step('Khi ép cọc, đồng hồ cho biết <b>lực ép</b> tăng dần khi mũi cọc xuống sâu. Câu hỏi: lực ép bao nhiêu và cọc dài bao nhiêu thì dừng?',
      [S.create([soil, gl]), S.fadeIn([goodT, badT], { delay: 0.3 }), S.create(pile2, { delay: 0.5 }), S.create(jack, { delay: 0.6 }), S.create([axis, axT], { delay: 0.8 }), S.create(mk, { delay: 1 }), S.write(mkT, { delay: 1 }),
        S.set(tp, { v: 30 }, { dur: 2.5, delay: 1.2 }), S.set(F, { v: 450 }, { dur: 2.5, delay: 1.2 })], { wait: 2 });
    S.step('Tải thiết kế $P_{tk}=574$ kN. <b>Lực ép nhỏ nhất</b> do thiết kế quy định, thường $1{,}5\\div2$ lần $P_{tk}$: $861\\div1148$ kN. Ép phải đạt vùng này để cọc chịu được tải thiết kế.',
      [S.create([lPtk, lPtkT]), S.create(band1, { delay: 0.5 }), S.write(band1T, { delay: 0.8 }), S.set(tp, { v: 50 }, { dur: 2.5, delay: 1.5 }), S.set(F, { v: 1000 }, { dur: 2.5, delay: 1.5 })], { wait: 1 });
    S.step('<b>Lực ép lớn nhất</b> thường $2\\div3$ lần $P_{tk}$: $1148\\div1722$ kN, và không được vượt sức chịu tải vật liệu $P_{VL}=' + Math.round(Pvl) + '$ kN, nếu không đầu cọc bị vỡ.',
      [S.create(band2, { delay: 0.3 }), S.write(band2T, { delay: 0.6 }), S.create([lVl, lVlT], { delay: 1 })], { wait: 1.5 });
    S.step('Lực ép phải nằm trong khoảng từ $P_{min}$ đến $P_{max}$. Ngoài khoảng này thì dừng ép và báo thiết kế.',
      [S.create(win, { delay: 0.2 }), S.fadeIn(wT, { delay: 0.5 }), S.set(F, { v: 1700 }, { dur: 2, delay: 1 }), S.set(F, { v: 1000 }, { dur: 1.5, delay: 3.2 })], { wait: 2 });
    S.step('Còn chiều dài cọc? Đất nền thay đổi theo từng hố khoan. Giả sử ba hố khoan cho lớp đất tốt ở 45, 50 và 55 m.',
      [S.create(good, { delay: 0.2 }), S.create([pile1, pile3], { delay: 0.8 }), S.write(lens, { delay: 1.5 })], { wait: 1 });
    S.step('Hố nông nhất cho $L_{min}=45$ m, sâu nhất cho $L_{max}=55$ m. $L_{tk}$ (đi với $P_{tk}$) lấy theo trung bình: $(45+50+55)/3=' + Ltk + '$ m.',
      [S.write(ltkT), S.indicate(lens[1], { delay: 0.8 })], { wait: 2.5 });
    S.step('<b>Tổng kết:</b> có $L_{min}$, $L_{max}$ và $P_{min}$, $P_{max}$ thì người ép cọc biết khi nào dừng, tránh sự cố. Nhà cao tầng cần thêm thử tải tĩnh.',
      [S.indicate(win, { dur: 1.2 }), S.indicate(lens, { delay: 0.3, dur: 1.2 })], { wait: 2 });
  }
});
