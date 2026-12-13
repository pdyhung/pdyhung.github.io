/* Mô hình cổ cột (stub column) trong ETABS: kéo chân cột xuống đáy móng, ghim đầu cột thép, M = H·h_cc */
GeoAnim.register('ch11_co_cot_etabs', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, x1, ya, yb) { return [[x0, ya], [x1, ya], [x1, yb], [x0, yb]]; }
    // --- số liệu ---
    var sc = 1.2, hcc = 1.75, H = 30, Mb = H * hcc, N = 800, Bf = 1.7, Wf = 20 * Bf * Bf * 1.5;
    var ptb = (N + Wf) / (Bf * Bf), dP = Mb / (Bf * Bf * Bf / 6);
    // --- hình học (trái) ---
    var cx = -4.5, yG = 0, yF = 3.6, yBase = -hcc * sc;
    var soil = S.polygon(rect(-7.6, -1.4, yBase - 0.9, yG), { color: K.orange, fill: K.orange, fillOpacity: 0.15, width: 1.5 });
    var gl = S.segment([-7.6, yG], [-1.4, yG], { color: K.muted, width: 2 });
    var gt = S.text([-7.5, yG + 0.3], 'mặt đất', { color: K.muted, size: 0.62, anchor: 'left' });
    var foot = S.polygon(rect(cx - Bf * sc / 2, cx + Bf * sc / 2, yBase, yBase + 0.6), { color: K.muted, fill: K.muted, fillOpacity: 0.45, width: 2.5 });
    var colS = S.polygon(rect(cx - 0.17, cx + 0.17, yG, yF), { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var slab = S.segment([cx - 2, yF], [cx + 1.6, yF], { color: K.white, width: 3 });
    var aH = S.arrow([cx - 3.0, yF], [cx - 0.3, yF], { color: K.orange, width: 3.5 }), tH = S.tex([cx - 1.9, yF + 0.5], 'H = ' + H + '\\ \\mathrm{kN}', { color: K.orange, size: 0.8 });
    var gapT = S.tex([cx + 0.4, yG - 0.9], '?', { color: K.yellow, size: 1.3 });
    var base0 = S.tex([cx + 1.0, yBase - 0.5], '\\text{đáy móng}', { color: K.muted, size: 0.62, anchor: 'left' });
    // cổ cột mọc dần xuống đáy móng
    var sv = S.value(0);
    var stub = S.polygon(function () { return rect(cx - 0.27, cx + 0.27, yG - sv.s.v * (yG - yBase), yG); }, { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 3 });
    var dim1 = S.arrow([cx - 1.3, yG], [cx - 1.3, yBase], { color: K.white, width: 2 }), dim2 = S.arrow([cx - 1.3, yBase], [cx - 1.3, yG], { color: K.white, width: 2 });
    var tdim = S.tex([cx - 1.5, (yG + yBase) / 2 + 0.3], 'h_{cc} = ' + S.fmt(hcc, 2), { color: K.white, size: 0.75, anchor: 'right' });
    var fix = S.polygon([[cx - 0.5, yBase], [cx + 0.5, yBase], [cx + 0.7, yBase - 0.25], [cx - 0.7, yBase - 0.25]], { color: K.muted, fill: K.muted, fillOpacity: 0.3, width: 2 });
    var pin = S.point([cx, yG], { color: K.yellow, r: 7 });
    var tpin = S.text([cx - 0.45, yG + 0.5], 'pin', { color: K.yellow, size: 0.75, anchor: 'right' });
    // biểu đồ mô men trong cổ cột
    var mv = S.value(0), ms = 0.03;
    var mD = S.polygon(function () { var w = Mb * ms * mv.s.v, y = yG - (yG - yBase) * Math.min(1, mv.s.v + 0.0001); return [[cx + 0.27, yG], [cx + 0.27, yBase], [cx + 0.27 + w, yBase]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.35, width: 2.5 });
    var tM = S.tex([cx, yBase - 1.5], 'M = H\\,h_{cc} = ' + H + '\\cdot' + S.fmt(hcc, 2) + ' = ' + S.fmt(Mb, 1) + '\\ \\mathrm{kN\\cdot m}', { color: K.purple, size: 0.85 });
    var tM0 = S.text([cx, yBase - 2.2], 'nếu bỏ qua cổ cột: thiếu đúng mô men này', { color: K.red, size: 0.65 });
    // --- áp lực đáy móng (phải) ---
    var pyB = 2.3, px0 = 1.9, px1 = 5.3, pk = 1 / 110;
    var mp = S.value(0), gp = S.value(0);
    var ft = S.polygon(rect(px0, px1, pyB, pyB + 0.4), { color: K.muted, fill: K.muted, fillOpacity: 0.45, width: 2.5 });
    var fcol = S.polygon(rect(3.35, 3.85, pyB + 0.4, pyB + 1.3), { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var pLf = function () { return gp.s.v * (ptb - mp.s.v * dP); }, pRf = function () { return gp.s.v * (ptb + mp.s.v * dP); };
    var press = S.polygon(function () { return [[px0, pyB], [px1, pyB], [px1, pyB - pRf() * pk], [px0, pyB - pLf() * pk]]; }, { color: K.red, fill: K.red, fillOpacity: 0.3, width: 2.5 });
    var tpm = S.tex(function () { return [px1 + 0.15, pyB - pRf() * pk]; }, function () { return 'p_{max} = ' + S.fmt(pRf(), 0); }, { color: K.red, size: 0.75, anchor: 'left' });
    var tpn = S.tex(function () { return [px0 - 0.15, pyB - pLf() * pk]; }, function () { return 'p_{min} = ' + S.fmt(pLf(), 0); }, { color: K.red, size: 0.75, anchor: 'right' });
    var tpt = S.tex([3.6, -1.8], 'p_{tb} = ' + S.fmt(ptb, 1) + '\\ \\mathrm{kPa}', { color: K.white, size: 0.85 });
    var tpd = S.tex([3.6, -2.8], '\\pm\\dfrac{M}{W} = \\pm ' + S.fmt(dP, 1) + '\\ \\mathrm{kPa}', { color: K.purple, size: 0.85 });
    var tpn2 = S.text([3.6, -3.8], 'móng ' + '$1{,}7\\times1{,}7$ m, $N = 800$ kN', { color: K.muted, size: 0.62 });
    // --- các bước làm trong ETABS ---
    var st = [
      S.text([0.5, 3.9], '<b>1.</b> Copy mô hình thành tệp riêng để tính móng', { color: K.white, size: 0.72, anchor: 'left' }),
      S.text([0.5, 2.6], '<b>2.</b> Vẽ <b>cổ cột</b> bê tông xuống đáy móng', { color: K.blue, size: 0.72, anchor: 'left' }),
      S.text([0.5, 1.3], '<b>3.</b> <b>Pin</b> đầu cột thép (nhả $M_{22}$, $M_{33}$)', { color: K.yellow, size: 0.72, anchor: 'left' }),
      S.text([0.5, 0.0], '<b>4.</b> Gán gối ở đáy cổ cột', { color: K.white, size: 0.72, anchor: 'left' }),
      S.text([0.5, -1.3], '<b>5.</b> Chạy SLS, ULS, đọc phản lực', { color: K.green, size: 0.72, anchor: 'left' }),
      S.text([0.5, -2.6], '     hoặc xuất sang SAFE (.f2k)', { color: K.green, size: 0.72, anchor: 'left' })];
    var fin = S.tex([3.6, 4.2], 'M = H\\,h_{cc}', { color: K.purple, size: 1.2 });

    S.step('Mô hình thường dừng chân cột ở <b>mặt đất</b>, nhưng móng nằm sâu hơn $1{,}5 - 2$ m. Đoạn cột trong đất đang bị bỏ quên.',
      [S.create(soil), S.create(gl, { delay: 0.2 }), S.fadeIn(gt, { delay: 0.3 }), S.create(foot, { delay: 0.4 }), S.create(colS, { delay: 0.7 }), S.create(slab, { delay: 1 }), S.create(aH, { delay: 1.3 }), S.write(tH, { delay: 1.5 }), S.write(gapT, { delay: 2 }), S.fadeIn(base0, { delay: 2 })], { wait: 1 });
    S.step('Cách xử lý: kéo cột xuống <b>đáy móng</b> bằng một <b>cổ cột</b> bê tông (xanh dương), cao $h_{cc} = ' + S.fmt(hcc, 2) + '$ m, ngàm tại đáy.',
      [S.fadeOut(gapT, { dur: 0.4 }), S.create(stub, { delay: 0.2 }), S.set(sv, { v: 1 }, { dur: 1.8, delay: 0.3 }), S.create(fix, { delay: 1.6 }), S.create([dim1, dim2], { delay: 1.8 }), S.write(tdim, { delay: 2 })], { wait: 1 });
    S.step('Chân cột thép thường là <b>khớp</b>, nên ta <b>ghim</b> (pin) đầu cột: nhả mô men tại đây. Cổ cột làm việc như một cột console ngàm ở móng.',
      [S.create(pin), S.write(tpin, { delay: 0.4 }), S.indicate(pin, { color: K.yellow, dur: 1.2, delay: 0.6 })], { wait: 1 });
    S.step('Lực ngang $H$ truyền xuống đầu cổ cột. Lực này nhân với cánh tay đòn $h_{cc}$ tạo <b>mô men đáy cổ cột</b>: $M = H\\,h_{cc} = ' + H + '\\cdot' + S.fmt(hcc, 2) + ' = ' + S.fmt(Mb, 1) + '$ kN·m.',
      [S.indicate(aH, { color: K.yellow, dur: 1 }), S.create(mD, { delay: 0.5 }), S.set(mv, { v: 1 }, { dur: 2, delay: 0.6 }), S.write(tM, { delay: 1.8 }), S.fadeIn(tM0, { delay: 2.4 })], { wait: 1 });
    S.step('Mô men này làm <b>áp lực đáy móng</b> lệch: không có cổ cột chỉ thấy $p_{tb} = ' + S.fmt(ptb, 1) + '$ kPa đều; có cổ cột $p_{max} = ' + S.fmt(ptb + dP, 0) + '$ và $p_{min} = ' + S.fmt(ptb - dP, 0) + '$ kPa.',
      [S.create([ft, fcol], { delay: 0.2 }), S.create(press, { delay: 0.5 }), S.set(gp, { v: 1 }, { dur: 1.4, delay: 0.5 }), S.write(tpt, { delay: 1.4 }), S.set(mp, { v: 1 }, { dur: 2, delay: 2.2 }), S.write(tpm, { delay: 2.4 }), S.write(tpn, { delay: 2.4 }),
        S.write(tpd, { delay: 3 }), S.fadeIn(tpn2, { delay: 3.2 })], { wait: 1 });
    S.step('Các bước làm trong ETABS: copy mô hình, vẽ cổ cột, pin đầu cột thép, gán gối đáy, chạy tổ hợp rồi đọc phản lực hoặc xuất sang SAFE.',
      [S.fadeOut([ft, fcol, press, tpm, tpn, tpt, tpd, tpn2], { dur: 0.6 }), S.lag(st.map(function (s) { return S.write(s); }), 0.8, 0.8)], { wait: 1 });
    S.step('Tóm lại: cột trong đất là cột console, <b>lực ngang quy về mô men</b> $M = H\\,h_{cc}$ ở đáy cổ cột; bỏ qua nó là bỏ qua một phần mô men đáy móng.',
      [S.fadeOut(st, { dur: 0.5 }), S.write(fin, { delay: 0.6 }), S.indicate(tM, { color: K.yellow, dur: 1.2, delay: 1 }), S.indicate(mD, { color: K.yellow, dur: 1.2, delay: 1.3 })], { wait: 1.5 });
  }
});
