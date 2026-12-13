/* Hoạt hình ch06 b4: giới hạn cốt thép — quá ít cáp thì giòn, đủ cáp thì dẻo; quét số tao N */
GeoAnim.register('ch06_gioi_han_cot_thep', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function rect(x0,x1,y0,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];}
    var f2=function(x){return S.fmt(x,2);}, f1=function(x){return S.fmt(x,1);}, f0=function(x){return S.fmt(Math.round(x),0);};

    var A = 564700, yb = 818, I = 1.930e11, Sb = I / yb, Sbc = 384779833581.044 / 1180.5625949319133;
    var L = 32.4, wg = 13.84, wsl = 0.2 * 2.2 * 24.5 + 5 * 0.2 * 1.1 * 2 * 24.5 / 32.4, Mdnc = (wg + wsl) * L * L / 8;
    var aps1 = 98.7, fpu = 1860, fpe = 1121.041003977045, Mu = 10124.801, Hc = 1850, dp = 1675, e = 643;
    var fr = 0.63 * Math.sqrt(45);
    function flex(N) {
      var Aps = N * aps1, fc = 30, b = 2200, hf = 200, bw = 200, kk = 0.28, b1 = 0.836, T = false;
      var c = Aps * fpu / (0.85 * fc * b1 * b + kk * Aps * fpu / dp);
      if (b1 * c > hf) { T = true; c = (Aps * fpu - 0.85 * fc * (b - bw) * hf) / (0.85 * fc * b1 * bw + kk * Aps * fpu / dp); }
      var a = b1 * c, fps = fpu * (1 - kk * c / dp), Mn = Aps * fps * (dp - a / 2);
      if (T) Mn += 0.85 * fc * (b - bw) * hf * (a / 2 - hf / 2);
      var et = 0.003 * (dp - c) / c, phi = et >= 0.005 ? 1 : (et <= 0.002 ? 0.75 : 0.75 + 0.25 * (et - 0.002) / 0.003);
      return { phiMn: phi * Mn / 1e6, c: c, et: et, cdp: c / dp };
    }
    function req(N) {
      var P = N * aps1 * fpe, fcpe = P / A + P * e / Sb;
      var Mcr = Math.max(Sbc * (fr + fcpe) / 1e6 - Mdnc * (Sbc / Sb - 1), Sbc * fr / 1e6);
      return Math.min(1.2 * Mcr, 1.33 * Mu);
    }
    var Nmax = 70, ymax = flex(Nmax).phiMn * 1.02, y0 = -3.1, ky = 6.5 / ymax, x0 = -6.2, kx = 12.4 / Nmax;
    var X = function (N) { return x0 + N * kx; }, Y = function (M) { return y0 + M * ky; };
    var ptsF = [], ptsR = [], N, N1 = 0, N2 = 0;
    for (N = 1; N <= Nmax; N++) { ptsF.push([X(N), Y(flex(N).phiMn)]); ptsR.push([X(N), Y(req(N))]); }
    for (N = 1; N <= Nmax; N++) { if (!N1 && flex(N).phiMn >= req(N)) N1 = N; if (!N2 && flex(N).phiMn >= Mu) N2 = N; }
    var fx = flex(48), fx5 = flex(5);
    var axX = S.segment([x0, y0], [6.7, y0], { color: K.grey, width: 2 }), axY = S.segment([x0, y0], [x0, 3.6], { color: K.grey, width: 2 });
    var tk = [], tl = [];
    for (N = 10; N <= 70; N += 10) { tk.push(S.segment([X(N), y0], [X(N), y0 - 0.12], { color: K.grey, width: 1.5 })); tl.push(S.tex([X(N), y0 - 0.45], String(N), { color: K.muted, size: 0.75 })); }
    var xl = S.tex([6.2, y0 - 1.05], 'N\\ \\text{(số tao)}', { color: K.muted, size: 0.85, anchor: 'right' });
    var yl = S.text([x0 + 0.1, 4.3], 'kN·m', { color: K.muted, size: 0.8, anchor: 'left' });
    var cF = S.path(ptsF, { color: K.blue, width: 4 }), cR = S.path(ptsR, { color: K.orange, width: 4 });
    var lF = S.tex([6.6, Y(flex(70).phiMn) + 0.1], '\\varphi M_n', { color: K.blue, anchor: 'right' });
    var lR = S.tex([6.6, Y(req(70)) - 0.5], '\\min(1{,}2M_{cr};\\,1{,}33M_u)', { color: K.orange, size: 0.75, anchor: 'right' });
    var pF5 = S.point([X(5), Y(fx5.phiMn)], { color: K.red, r: 7 }), pR5 = S.point([X(5), Y(req(5))], { color: K.orange, r: 5 });
    var d5 = S.segment([X(5), Y(fx5.phiMn)], [X(5), Y(req(5))], { color: K.red, width: 2.5 });
    var t5 = S.tex([X(5) + 0.35, Y(fx5.phiMn) - 0.6], 'N=5:\\ ' + f0(fx5.phiMn) + ' \\lt ' + f0(req(5)), { color: K.red, size: 0.8, anchor: 'left' });
    var p48 = S.point([X(48), Y(fx.phiMn)], { color: K.green, r: 7 }), r48 = S.point([X(48), Y(req(48))], { color: K.orange, r: 5 });
    var d48 = S.segment([X(48), y0], [X(48), Y(fx.phiMn)], { color: K.green, dash: 6, width: 2 });
    var t48 = S.tex([X(48) - 0.25, Y(fx.phiMn) + 0.55], 'N=48:\\ ' + f0(fx.phiMn) + ' \\gt ' + f0(req(48)), { color: K.green, size: 0.8, anchor: 'right' });
    var mu = S.segment([x0, Y(Mu)], [X(Nmax), Y(Mu)], { color: K.yellow, dash: 7, width: 2 }), muL = S.tex([x0 + 0.15, Y(Mu) + 0.35], 'M_u = ' + f0(Mu), { color: K.yellow, size: 0.8, anchor: 'left' });
    var up1 = S.tex([-6.6, 3.45], 'c/d_p = ' + S.fmt(fx.cdp, 3) + ' \\le 0{,}42', { color: K.green, size: 0.85, anchor: 'left' });
    var up2 = S.tex([-6.6, 2.65], '\\varepsilon_t = ' + S.fmt(fx.et, 4) + ' \\ge 0{,}005', { color: K.green, size: 0.85, anchor: 'left' });

    S.step('Sức kháng uốn $\\varphi M_n$ tăng theo số tao $N$ — ta vẽ đường này bằng công thức bài trước ($N$ từ 1 đến 70).',
      [S.create([axX, axY]), S.create(tk, { delay: 0.3 }), S.fadeIn([tl, xl, yl], { delay: 0.5 }), S.create(cF, { delay: 0.8, dur: 1.6 }), S.write(lF, { delay: 2 })]);
    S.step('<b>Giới hạn dưới:</b> cốt thép phải đủ để $\\varphi M_n \\ge \\min(1{,}2M_{cr};\\,1{,}33M_u)$. Đường cam là yêu cầu này, tăng theo $N$ vì lực nén cáp làm tăng $M_{cr}$.',
      [S.create(cR, { dur: 1.6 }), S.write(lR, { delay: 1.8 })]);
    S.step('Nếu chỉ có 5 tao: $\\varphi M_n = ' + f0(fx5.phiMn) + '$ nhỏ hơn yêu cầu ' + f0(req(5)) + ' kN·m. Dầm nứt xong là <b>gãy giòn</b> trước khi cáp kịp làm việc.',
      [S.create(pF5), S.create(pR5, { delay: 0.2 }), S.create(d5, { delay: 0.4 }), S.write(t5, { delay: 0.7 })]);
    S.step('Cầu ví dụ có 48 tao: $\\varphi M_n = ' + f0(fx.phiMn) + '$ lớn hơn cả yêu cầu tối thiểu (' + f0(req(48)) + ') lẫn $M_u = ' + f0(Mu) + '$ kN·m. Đường cong cắt $M_u$ từ $N = ' + N2 + '$.',
      [S.create(mu), S.write(muL, { delay: 0.4 }), S.create([p48, r48, d48], { delay: 0.8 }), S.write(t48, { delay: 1.2 })]);
    S.step('<b>Giới hạn trên:</b> quá nhiều cáp thì bê tông nén vỡ trước. Phải giữ $c/d_p \\le 0{,}42$ và $\\varepsilon_t \\ge 0{,}005$ (kiểm soát kéo). Với 48 tao, cả hai đều đạt xa.',
      [S.write([up1, up2], { dur: 1.2 })]);
    S.step('<b>Tóm lại:</b> số tao phải nằm giữa hai giới hạn — đủ nhiều để không giòn khi nứt, đủ ít để cáp chảy trước khi bê tông vỡ. 48 tao nằm trong vùng an toàn.', [S.indicate([p48, d48], { dur: 1.2 })], { wait: 1.5 });
  }
});
