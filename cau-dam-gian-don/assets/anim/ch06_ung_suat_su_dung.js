/* Hoạt hình ch06 b2: ứng suất thớ dưới giữa nhịp ở giai đoạn sử dụng — cộng dồn từng tác động */
GeoAnim.register('ch06_ung_suat_su_dung', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function rect(x0,x1,y0,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];}
    var f2=function(x){return S.fmt(x,2);}, f1=function(x){return S.fmt(x,1);}, f0=function(x){return S.fmt(Math.round(x),0);};

    var A = 564700, yb = 818, I = 1.930e11, Sb = I / yb, Ic = 384779833581.044, ybc = 1180.5625949319133, Sbc = Ic / ybc;
    var L = 32.4, wg = 13.84, wsl = 0.2 * 2.2 * 24.5 + 5 * 0.2 * 1.1 * 2 * 24.5 / 32.4, wdc2 = 2 * (6 + 0.15 * 24.5) / 5, wdw = 0.075 * 22.5 * 8 / 5;
    var Mw = function (w) { return w * L * L / 8; };
    var Pe = 48 * 98.7 * 1121.041003977045, e = 643, MLL = 2655.668;   // N ; mm ; kN.m (Chương 4)
    var M1 = Mw(wg) + Mw(wsl), M2 = Mw(wdc2) + Mw(wdw);
    var v = [Pe / A, Pe * e / Sb, -M1 * 1e6 / Sb, -M2 * 1e6 / Sbc, -0.8 * MLL * 1e6 / Sbc];
    var cum = [0], i; for (i = 0; i < 5; i++) cum.push(cum[i] + v[i]);
    var fin = cum[5], lim = -0.5 * Math.sqrt(45);
    var x0 = -2.4, k = 0.3, Y = [3.55, 2.55, 1.55, 0.55, -0.45], yf = -1.9;
    var X = function (m) { return x0 + m * k; };
    function bar(a, b, y, col) { return S.polygon(rect(Math.min(X(a), X(b)), Math.max(X(a), X(b)), y - 0.28, y + 0.28), { color: col, fill: col, fillOpacity: 0.45, width: 2 }); }
    var cols = [K.orange, K.orange, K.purple, K.teal, K.red];
    var names = ['\\dfrac{P_e}{A}', '\\dfrac{P_e e}{S_b}', '-\\dfrac{M_{DC1}}{S_b}', '-\\dfrac{M_{DC2}+M_{DW}}{S_{bc}}', '-\\dfrac{0{,}8\\,M_{LL+IM}}{S_{bc}}'];
    var bars = [], labs = [], nms = [];
    for (i = 0; i < 5; i++) {
      bars.push(bar(cum[i], cum[i + 1], Y[i], cols[i]));
      labs.push(S.tex([X((cum[i] + cum[i + 1]) / 2), Y[i]], (v[i] > 0 ? '+' : '-') + f2(Math.abs(v[i])), { color: K.white, size: 0.8 }));
      nms.push(S.tex([-7.9, Y[i]], names[i], { color: cols[i], size: 0.7, anchor: 'left' }));
    }
    var zero = S.segment([x0, 4.15], [x0, -2.4], { color: K.grey, dash: 5, width: 1.5 });
    var ttl = S.text([0, 4.65], 'Thớ dưới giữa nhịp, đơn vị MPa (nén dương)', { color: K.muted, size: 0.85 });
    var bF = bar(0, fin, yf, K.yellow), tF = S.tex([X(fin) + 0.2, yf], 'f_{bot} = ' + f2(fin), { color: K.yellow, size: 0.95, anchor: 'left' });
    var nF = S.tex([-7.9, yf], 'f_{bot}', { color: K.yellow, anchor: 'left' });
    var limL = S.segment([X(lim), yf + 0.7], [X(lim), yf - 0.7], { color: K.red, dash: 6, width: 2.5 });
    var limT = S.tex([X(lim) - 0.1, yf - 1.05], '-0{,}5\\sqrt{f\'_c} = -' + f2(-lim), { color: K.red, size: 0.8, anchor: 'center' });
    var okT = S.text([0.6, -4.3], 'Không bị kéo quá giới hạn: dầm không nứt', { color: K.green, size: 0.9 });
    var bsum = S.segment([X(cum[1]) , Y[1] + 0.5], [X(cum[1]), Y[1] + 0.5], { color: K.muted, width: 0 });

    S.step('Ở giai đoạn sử dụng, tải tác dụng <b>từng đợt</b>. Ta cộng dồn ứng suất thớ dưới giữa nhịp (nén dương), bắt đầu từ lực cáp hữu hiệu $P_e = ' + f1(Pe / 1000) + '$ kN.',
      [S.fadeIn(ttl), S.create(zero, { delay: 0.3 })]);
    S.step('Cáp nén đều: $P_e/A = ' + f2(v[0]) + '$ MPa.', [S.create(bars[0]), S.write(nms[0], { delay: 0.3 }), S.fadeIn(labs[0], { delay: 0.6 })]);
    S.step('Cáp lệch tâm $e = 643$ mm nén thêm thớ dưới $P_e e/S_b = ' + f2(v[1]) + '$ MPa.', [S.create(bars[1]), S.write(nms[1], { delay: 0.3 }), S.fadeIn(labs[1], { delay: 0.6 })]);
    S.step('Dầm và bản ướt ($M_{DC1} = ' + f1(M1) + '$ kN·m) còn do <b>dầm đơn</b> chịu, chia cho $S_b$: giảm ' + f2(-v[2]) + ' MPa.', [S.create(bars[2]), S.write(nms[2], { delay: 0.3 }), S.fadeIn(labs[2], { delay: 0.6 })]);
    S.step('Bản đã đông cứng, từ đây tải chia cho <b>mặt cắt liên hợp</b> ($S_{bc} = ' + f1(Sbc / 1e6) + '\\cdot 10^6$ mm³ lớn hơn): $M_{DC2}+M_{DW} = ' + f1(M2) + '$ kN·m làm giảm ' + f2(-v[3]) + ' MPa.', [S.create(bars[3]), S.write(nms[3], { delay: 0.3 }), S.fadeIn(labs[3], { delay: 0.6 })]);
    S.step('Hoạt tải Sử dụng III: $0{,}8\\,M_{LL+IM} = 0{,}8\\cdot ' + f1(MLL) + '$ kN·m, làm giảm ' + f2(-v[4]) + ' MPa.', [S.create(bars[4]), S.write(nms[4], { delay: 0.3 }), S.fadeIn(labs[4], { delay: 0.6 })]);
    S.step('Cộng dồn: $f_{bot} = ' + f2(fin) + '$ MPa, vẫn là nén, lớn hơn giới hạn kéo $-0{,}5\\sqrt{f\'_c} = ' + f2(lim) + '$ MPa. Dầm <b>không nứt</b> dưới hoạt tải.',
      [S.create(bF), S.write(nF, { delay: 0.3 }), S.fadeIn(tF, { delay: 0.6 }), S.create(limL, { delay: 1 }), S.fadeIn(limT, { delay: 1.2 }), S.fadeIn(okT, { delay: 1.6 })]);
    S.step('<b>Tóm lại:</b> chú ý mỗi tải chia cho mô đun chống uốn của mặt cắt đang làm việc ($S_b$ trước, $S_{bc}$ sau khi liên hợp). Thớ dưới đạt, vì lực cáp lớn bù được cả hoạt tải.', [S.indicate(bF, { dur: 1.2 })], { wait: 1.5 });
  }
});
