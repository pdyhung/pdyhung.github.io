/* Hoạt hình ch14 bài 4: móng lệch tâm, dầm móng khử moment Ne — phản lực cọc trở về (N+W)/4, cấu tạo thép dầm móng */
GeoAnim.register('ch14_mong_lech_tam_dam_mong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var N = 700, e = 0.75, Me = N * e, W = 1.1 * 25 * 1.25 * 1.25 * 0.8, base = (N + W) / 4, dPf = Me * 0.375 / (4 * 0.375 * 0.375), Qa = 420;
    var kT = S.value(1);
    function Pr(s) { return base + s * kT.s.v * dPf; }
    function stat(v) { return v < 0 ? K.orange : (v > Qa ? K.red : K.green); }
    // ---- đài 1 (lệch tâm) ----
    var bnd = S.segment([-7.1, -4.0], [-7.1, 4.2], { color: K.white, width: 2, dash: 8 });
    var bndT = S.text([-7.4, -4.75], 'ranh đất', { color: K.muted, size: 0.7, anchor: 'left' });
    var cap1 = S.polygon(rect(-7.0, -0.4, -4.0, 0.8), { color: K.grey, fill: K.grey, fillOpacity: 0.2, width: 2.5 });
    var pil1 = [S.polygon(rect(-6.75, -3.6, -6.25, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 }), S.polygon(rect(-4.75, -3.6, -4.25, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 })];
    var col1 = S.polygon(rect(-7.0, 0.8, -6.3, 3.8), { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var axC = S.segment([-6.65, 3.8], [-6.65, -4.2], { color: K.red, width: 1.5, dash: 6 });
    var axG = S.segment([-5.5, 3.8], [-5.5, -4.2], { color: K.yellow, width: 1.5, dash: 6 });
    var Nar = S.arrow([-6.65, 4.9], [-6.65, 3.9], { color: K.red, width: 4 });
    var NT = S.tex([-6.3, 4.4], 'N=700\\ \\text{kN}', { color: K.red, size: 0.85, anchor: 'left' });
    var eDim = [S.arrow([-5.5, -4.4], [-6.65, -4.4], { color: K.white, width: 2.5 }), S.arrow([-6.65, -4.4], [-5.5, -4.4], { color: K.white, width: 2.5 })];
    var eT = S.tex([-4.9, -4.4], 'e', { color: K.white, size: 0.95, anchor: 'left' });
    var mArc = S.arc([-5.5, 2.3], 0.8, 20, 160, { color: K.purple, width: 4 });
    var mT = S.tex([-4.0, 2.6], 'M=N\\cdot e=700\\cdot0{,}75=525\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 0.85, anchor: 'left' });
    // ---- bảng phản lực ----
    var by = 0, ks = 0.0065, cx1 = 4.4, cx2 = 6.4, cols3 = [K.green, K.red, K.orange];
    function tri(mk, getV) { return cols3.map(function (c) { return mk({ color: c, fill: c, fillOpacity: 0.4, width: 2, visible: function () { return stat(getV()) === c; } }); }); }
    var bL = tri(function (o) { return S.polygon(function () { return rect(cx1 - 0.5, by, cx1 + 0.5, by + Pr(-1) * ks); }, o); }, function () { return Pr(-1); });
    var bR = tri(function (o) { return S.polygon(function () { return rect(cx2 - 0.5, by, cx2 + 0.5, by + Pr(1) * ks); }, o); }, function () { return Pr(1); });
    var b0 = S.segment([3.4, by], [7.4, by], { color: K.white, width: 2 });
    var qL = S.segment([3.4, by + Qa * ks], [7.4, by + Qa * ks], { color: K.white, width: 2, dash: 7 });
    var qT = S.tex([3.4, by + Qa * ks + 0.35], 'Q_a=420', { size: 0.8, anchor: 'left' });
    var vL = S.tex([cx1, -2.6], function () { return S.fmt(Pr(-1), 0); }, { color: function () { return stat(Pr(-1)); }, size: 0.95 });
    var vR = S.tex([cx2, -2.6], function () { return S.fmt(Pr(1), 0); }, { color: function () { return stat(Pr(1)); }, size: 0.95 });
    var pT = S.text([5.4, -3.4], 'phản lực cọc trái | phải (kN)', { color: K.muted, size: 0.7 });
        var dP = S.tex([5.4, 4.15], '\\Delta P=\\dfrac{M\\,x}{\\sum x^2}=' + S.fmt(dPf, 0) + '\\ \\text{kN}', { color: K.yellow, size: 0.85 });
    var okT = S.tex([5.4, -4.3], '\\dfrac{N+W}{4}=' + S.fmt(base, 1) + '\\ \\text{kN}\\le Q_a', { color: K.green, size: 0.85 });
    // ---- đài 2 + dầm móng ----
    var cap2 = S.polygon(rect(-1.5, -0.4, 1.5, 0.8), { color: K.grey, fill: K.grey, fillOpacity: 0.2, width: 2.5 });
    var pil2 = [S.polygon(rect(-1.25, -3.6, -0.75, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 }), S.polygon(rect(0.75, -3.6, 1.25, -0.4), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 })];
    var col2 = S.polygon(rect(-0.35, 0.8, 0.35, 3.8), { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var beam = S.polygon(rect(-4.0, -0.2, -1.5, 0.6), { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2.5 });
    var beamT = S.text([-2.75, -1.0], 'dầm móng', { color: K.teal, size: 0.75 });
    var mD = S.polygon([[-6.3, 0.8], [-6.3, 2.2], [-0.35, 0.8]], { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 2.5 });
    var mDT = S.tex([-3.0, 1.75], 'Ne=525\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 0.8 });
    // ---- thép dầm ----
    var topB = S.segment([-6.9, 0.45], [-0.45, 0.45], { color: K.orange, width: 5 });
    var botB = S.segment([-3.85, -0.05], [-1.7, -0.05], { color: K.green, width: 5 });
    var topT = S.text([-4.4, 3.0], 'thép lớp trên: đi tới cột, neo 50d', { color: K.orange, size: 0.65, anchor: 'left' });
    var botT = S.text([-2.75, -1.7], 'lớp dưới: dừng lưng chừng', { color: K.green, size: 0.65 });

    S.step('Nhà phố sát ranh đất: cột biên không thể đặt đúng tâm nhóm cọc. Lực $N=700$ kN nằm lệch tâm nhóm cọc một đoạn $e$.',
      [S.create(bnd), S.fadeIn(bndT, { delay: 0.3 }), S.create(cap1, { delay: 0.5 }), S.lag(pil1.map(function (p) { return S.create(p); }), 0.3, 0.8), S.create(col1, { delay: 1.2 }),
        S.create([axC, axG], { delay: 1.6 }), S.create(Nar, { delay: 2 }), S.write(NT, { delay: 2.3 }), S.create(eDim, { delay: 2.6 }), S.write(eT, { delay: 2.9 })], { wait: 1 });
    S.step('Lệch tâm sinh ra <b>moment</b> $M=Ne=700\\cdot0{,}75=525$ kN·m, làm đài muốn xoay về phía lực.',
      [S.create(mArc, { dur: 1.4 }), S.write(mT, { delay: 1 })], { wait: 1 });
    S.step('Nếu để <b>đài tự chịu</b>: $\\Delta P=\\dfrac{M\\,x}{\\sum x^2}=' + S.fmt(dPf, 0) + '$ kN. Hai cọc nhận ' + S.fmt(Pr(1), 0) + ' kN, quá $Q_a=420$ kN; hai cọc còn lại bị <b>kéo</b> ' + S.fmt(-Pr(-1), 0) + ' kN. Không chấp nhận được.',
      [S.fadeOut(mT), S.create([b0, qL]), S.create([bL, bR], { delay: 0.3 }), S.write(qT, { delay: 0.6 }), S.write([vL, vR], { delay: 0.8 }), S.write(dP, { delay: 1 })], { wait: 1.5 });
    S.step('Cách khử moment: nối cột lệch tâm với đài kế bên bằng <b>dầm móng</b>. Dầm đóng vai trò như dầm tầng 1 giữ cột không xoay.',
      [S.create(cap2, { delay: 0.2 }), S.lag(pil2.map(function (p) { return S.create(p); }), 0.3, 0.5), S.create(col2, { delay: 0.8 }), S.create(beam, { delay: 1.2 }), S.fadeIn(beamT, { delay: 1.6 })], { wait: 1 });
    S.step('Dầm móng nhận moment $Ne$ (biểu đồ tím, căng thớ trên). Đài chỉ còn chịu lực dọc đúng tâm.',
      [S.create(mD, { dur: 1.5 }), S.write(mDT, { delay: 1 })], { wait: 1 });
    S.step('Phản lực cọc trở về đều nhau: $P=(N+W)/4=' + S.fmt(base, 1) + '$ kN $\\le Q_a$, không còn cọc bị kéo.',
      [S.set(kT, { v: 0 }, { dur: 3 }), S.fadeOut(dP, { delay: 2.5 }), S.write(okT, { delay: 3 })], { wait: 1.5 });
    S.step('Cấu tạo thép dầm móng: thép lớp trên chịu moment nên phải <b>đi tới cột</b> và neo $50d$ từ mép cột; lớp dưới có thể dừng lưng chừng.',
      [S.create(topB, { dur: 1.5 }), S.fadeIn(topT, { delay: 1 }), S.create(botB, { delay: 1.5 }), S.fadeIn(botT, { delay: 2 })], { wait: 1.5 });
    S.step('<b>Phương pháp 1:</b> dầm móng chịu moment lệch tâm, đài cọc chỉ cần thép lớp trên cấu tạo. Đây là phương pháp hay dùng nhất.',
      [S.indicate(mD, { dur: 1.2 }), S.indicate(beam, { delay: 0.4, dur: 1.2 }), S.indicate(okT, { delay: 0.8 })], { wait: 1.5 });
  }
});
