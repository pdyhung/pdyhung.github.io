/* Hoạt hình ch08 bài 4: tường lệch tâm trên dầm móng, moment xoắn, đai kín, áp lực đáy móng đỡ tường */
GeoAnim.register('ch08_dam_mong_lech_tam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function vc(x, d) { return x.toFixed(d).replace('.', ','); }
    var i;
    // ---- số liệu ----
    var b = 400, hb = 500, tw = 200, L = 5.5, L2 = 4;
    var e = (b - tw) / 2;                                              // 100 mm
    var DL = 0.1 * 24, SDL = 1.5, LL = 1.5, qs = 1.1 * (DL + SDL) + 1.2 * LL, q = qs * 3;
    var tt = q * e / 1000, T = tt * L / 2, T2 = tt * L2 / 2;
    var cov = 34, b1 = b - 2 * cov, h1 = hb - 2 * cov, A0 = b1 * h1, need = T * 1e6 / (2 * A0 * 210), have = Math.PI * 64 / 4 / 200;
    var Fz = 100, Ar = 0.8, Fzt = Fz + Ar * (1.0 * 24.5 + 0.3 * 18), Mxt = 37.96, Ly = 0.8;
    var ef = Mxt / Fzt - Ly / 2, qm = Fzt / (1.0 * Ly), qmax = qm * (1 + 6 * Math.abs(ef) / Ly), qmin = qm * (1 - 6 * Math.abs(ef) / Ly), ratio = qmax / 240;
    // ---- mặt cắt ngang: dầm 400 x 500 và tường 200 sát mép ----
    var u = 0.008, cxs = -3.7, X0 = cxs - b * u / 2, X1 = cxs + b * u / 2, Yb = -3.9, Yt = Yb + hb * u;
    var beam = S.polygon(rect(X0, Yb, X1, Yt), { color: K.white, fill: K.grey, fillOpacity: 0.25, width: 3 });
    var wallS = S.polygon(rect(X0, Yt, X0 + tw * u, Yt + 2.0), { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var xw = X0 + tw * u / 2;                                           // tâm tường
    var clB = S.polyline([[cxs, Yb - 0.4], [cxs, Yt + 2.5]], { color: K.muted, width: 2, dash: 8 });
    var clW = S.polyline([[xw, Yt], [xw, Yt + 2.5]], { color: K.orange, width: 2, dash: 8 });
    var eA = S.arrow([xw, -1.2], [cxs, -1.2], { color: K.yellow, width: 2.5 });
    var eA2 = S.arrow([cxs, -1.2], [xw, -1.2], { color: K.yellow, width: 2.5 });
    var eL = S.tex([(xw + cxs) / 2, -0.7], 'e', { color: K.yellow, size: 0.9 });
    var lWall = S.tex([X0 - 0.9, Yt + 1.0], 't = 200', { color: K.orange, size: 0.75 });
    var lBeam = S.tex([cxs, Yb - 0.7], 'b \\times h = 400 \\times 500', { color: K.white, size: 0.75 });
    var eq1 = S.tex([3.4, 2.3], 'e = \\dfrac{b - t}{2} = \\dfrac{400 - 200}{2} = ' + e + '\\ \\mathrm{mm}', { color: K.yellow, size: 0.95 });
    var eqN = S.text([3.4, 0.9], 'tường sát mép ngoài nên lệch khỏi tâm dầm', { color: K.text, size: 0.72 });
    // ---- tải đứng ----
    var qArr = [];
    for (i = 0; i < 4; i++) qArr.push(S.arrow([X0 + 0.2 + i * 0.35, Yt + 4.0], [X0 + 0.2 + i * 0.35, Yt + 2.1], { color: K.blue, width: 3 }));
    var qLab = S.tex([X0 - 0.1, Yt + 4.4], 'q', { color: K.blue, size: 0.9 });
    var eqq1 = S.tex([3.4, 3.7], 'q_s = 1{,}1(2{,}4 + 1{,}5) + 1{,}2\\cdot1{,}5 = ' + S.fmt(qs, 2), { color: K.blue, size: 0.85 });
    var eqq2 = S.tex([3.4, 2.9], 'q = q_s \\times 3\\ \\mathrm{m} = ' + S.fmt(q, 2) + '\\ \\mathrm{kN/m}', { color: K.blue, size: 0.95 });
    // ---- xoắn ----
    var cc = [cxs, (Yb + Yt) / 2];
    var tors = S.arc(cc, 2.9, 130, 222, { color: K.purple, width: 4 });
    var tipP = [cc[0] + 2.9 * Math.cos(222 * Math.PI / 180), cc[1] + 2.9 * Math.sin(222 * Math.PI / 180)], tipQ = [cc[0] + 2.9 * Math.cos(232 * Math.PI / 180), cc[1] + 2.9 * Math.sin(232 * Math.PI / 180)];
    var tipA = S.arrow(tipP, tipQ, { color: K.purple, width: 4 });
    var twist = S.polygon(rect(X0, Yb, X1, Yt), { color: K.teal, width: 2.5, dash: 8, fill: K.teal, fillOpacity: 0.05 });
    var lT = S.tex([-6.9, -4.0], 't = qe', { color: K.purple, size: 0.9 });
    var eqt = S.tex([3.4, 1.5], 't = q\\,e = ' + S.fmt(q, 2) + '\\times0{,}1 = ' + S.fmt(tt, 3) + '\\ \\mathrm{kN{\\cdot}m/m}', { color: K.purple, size: 0.95 });
    // ---- dầm dọc: biểu đồ xoắn ----
    var sx = 1.2, bx0 = -L * sx / 2, bx1 = L * sx / 2, by = 0.6;
    var beamE = S.polygon(rect(bx0, by - 0.3, bx1, by + 0.3), { color: K.white, fill: K.grey, fillOpacity: 0.3, width: 2.5 });
    var colE = [S.polygon(rect(bx0 - 0.3, by - 1.2, bx0 + 0.3, by - 0.3), { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 }), S.polygon(rect(bx1 - 0.3, by - 1.2, bx1 + 0.3, by - 0.3), { color: K.grey, fill: K.grey, fillOpacity: 0.35, width: 2 })];
    var arcs = [];
    for (i = 0; i < 9; i++) arcs.push(S.arc([bx0 + 0.35 + i * (L * sx - 0.7) / 8, by + 0.75], 0.28, 30, 330, { color: K.purple, width: 2.5 }));
    var lTe = S.tex([0, by + 1.6], 't = ' + S.fmt(tt, 3) + '\\ \\mathrm{kN{\\cdot}m/m}', { color: K.purple, size: 0.85 });
    var dL = S.arrow([bx0, by + 2.4], [bx1, by + 2.4], { color: K.white, width: 2 }), dL2 = S.arrow([bx1, by + 2.4], [bx0, by + 2.4], { color: K.white, width: 2 });
    var lL = S.tex([0, by + 2.85], 'L = 5{,}5\\ \\mathrm{m}', { color: K.white, size: 0.8 });
    var Tv = S.value(0), ty = -2.5, ts = 0.28;
    var Tdia = S.polygon(function () { var d = T * ts * Tv.s.v; return [[bx0, ty], [bx0, ty + d], [0, ty], [bx1, ty - d], [bx1, ty]]; }, { color: K.purple, fill: K.purple, fillOpacity: 0.25, width: 3 });
    var Tax = S.polyline([[bx0 - 0.5, ty], [bx1 + 0.5, ty]], { color: K.muted, width: 2 });
    var lTm = S.tex([bx0 - 0.4, ty + T * ts - 0.1], 'T = \\dfrac{tL}{2} = ' + S.fmt(T, 2), { color: K.purple, size: 0.8, anchor: 'right' });
    var lT4 = S.tex([0, -4.3], 'L = 4\\ \\mathrm{m}:\\ T = ' + S.fmt(T2, 2) + '\\ \\mathrm{kN{\\cdot}m}', { color: K.muted, size: 0.8 });
    // ---- đai kín ----
    var stir = S.polygon(rect(X0 + cov * u, Yb + cov * u, X1 - cov * u, Yt - cov * u), { color: K.green, width: 4 });
    var lg = [], pts = [[X0 + 0.45, Yb + 0.45], [X1 - 0.45, Yb + 0.45], [X0 + 0.45, Yt - 0.45], [X1 - 0.45, Yt - 0.45]];
    pts.forEach(function (p) { lg.push(S.point(p, { color: K.orange, r: 6 })); });
    var lSt = S.text([cxs, Yb - 0.7], 'đai vòng kín Φ8a200', { color: K.green, size: 0.75 });
    var eA0 = S.tex([3.4, 3.7], 'A_0 = ' + b1 + '\\times' + h1 + ' = ' + S.fmt(A0, 0) + '\\ \\mathrm{mm^2}', { color: K.text, size: 0.85 });
    var eAs = S.tex([3.4, 2.5], '\\dfrac{A_{sw}}{s} = \\dfrac{T}{2A_0R_{sw}} = ' + S.fmt(need, 3) + '\\ \\mathrm{mm^2/mm}', { color: K.green, size: 0.9 });
    var eOk = S.tex([3.4, 1.0], '\\dfrac{50{,}27}{200} = ' + S.fmt(have, 3) + ' > ' + S.fmt(need, 3) + '\\ \\Rightarrow\\ \\text{đạt}', { color: K.yellow, size: 0.9 });
    var eNote = S.text([3.4, -0.2], 'chỉ đai vòng chịu xoắn; nhánh đai phụ chỉ chịu cắt', { color: K.muted, size: 0.68 });
    // ---- móng đỡ tường ----
    var fs = 5, fx0 = -2, fx1 = 2, fy0 = -0.6, fy1 = 0.2;
    var foot = S.polygon(rect(fx0, fy0, fx1, fy1), { color: K.white, fill: K.grey, fillOpacity: 0.3, width: 3 });
    var wallF = S.polygon(rect(fx0 + 0.25 * fs - 0.5, fy1, fx0 + 0.25 * fs + 0.5, fy1 + 2.0), { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var wxc = fx0 + 0.25 * fs;
    var fzA = S.arrow([wxc, 4.2], [wxc, fy1 + 2.1], { color: K.blue, width: 3 });
    var fzL = S.tex([wxc - 0.9, 3.6], 'F_z', { color: K.blue, size: 0.85 });
    var qsc = 0.011;
    var prs = S.polygon([[fx0, fy0], [fx1, fy0], [fx1, fy0 - qmin * qsc], [fx0, fy0 - qmax * qsc]], { color: K.red, fill: K.red, fillOpacity: 0.22, width: 3 });
    var pa = [];
    for (i = 0; i < 5; i++) { var xx = fx0 + 0.4 + i * 0.8, qq = qmax + (qmin - qmax) * (xx - fx0) / (fx1 - fx0); pa.push(S.arrow([xx, fy0 - qq * qsc], [xx, fy0 - 0.05], { color: K.red, width: 2.5 })); }
    var alw = S.polyline([[fx0, fy0 - 240 * qsc], [fx1 + 0.3, fy0 - 240 * qsc]], { color: K.yellow, width: 2.5, dash: 8 });
    var lAl = S.tex([fx1 + 0.5, fy0 - 240 * qsc], 'q_{allow} = 240', { color: K.yellow, size: 0.8, anchor: 'left' });
    var lMax = S.tex([fx0 - 0.3, fy0 - qmax * qsc - 0.45], 'q_{\\max} = ' + S.fmt(qmax, 1), { color: K.red, size: 0.85, anchor: 'right' });
    var lMin = S.tex([fx1 + 0.5, fy0 - qmin * qsc - 0.1], 'q_{\\min} = ' + S.fmt(qmin, 1), { color: K.red, size: 0.85, anchor: 'left' });
    var eF1 = S.tex([3.6, 3.4], 'F_{zt} = ' + S.fmt(Fzt, 2) + '\\ \\mathrm{kN}', { color: K.blue, size: 0.85 });
    var eF2 = S.tex([3.6, 2.5], '|e| = ' + S.fmt(Math.abs(ef), 3) + '\\ \\mathrm{m}', { color: K.text, size: 0.85 });
    var eF3 = S.tex([3.6, 1.6], 'q = \\dfrac{F_{zt}}{L_xL_y}\\Big(1 \\pm \\dfrac{6|e|}{L_y}\\Big)', { color: K.text, size: 0.8 });
    var rat = S.tex([0, -4.65], 'q_{\\max}/q_{allow} = ' + S.fmt(ratio, 3) + ' > 1\\ \\Rightarrow\\ \\text{không đạt}', { color: K.red, size: 0.95 });

    S.step('Tường hầm 200 mm thường xây <b>sát mép</b> dầm móng 400 x 500 để khỏi lấn sang đất bên cạnh. Tâm tường vì thế lệch khỏi tâm dầm một đoạn $e = (b - t)/2 = ' + e + '$ mm.',
      [S.create(beam, { dur: 1 }), S.create(wallS, { delay: 0.7 }), S.create([clB, clW], { delay: 1.2 }), S.write(lWall, { delay: 1.2 }), S.write(lBeam, { delay: 1.4 }), S.create([eA, eA2], { delay: 1.8 }), S.write(eL, { delay: 2 }), S.write(eq1, { delay: 2.2 }), S.write(eqN, { delay: 2.8 })]);
    S.step('Sàn tầng 1 đè xuống tường. Với $DL = 2{,}4$, $SDL = 1{,}5$, $LL = 1{,}5$ kN/m² và bề rộng truyền tải 3 m: $q_s = ' + vc(qs, 2) + '$ kN/m², $q = ' + vc(q, 2) + '$ kN/m.',
      [S.fadeOut([eq1, eqN], { dur: 0.5 }), S.lag(S.create(qArr), 0.12, 0.3), S.write(qLab, { delay: 0.8 }), S.write(eqq1, { delay: 0.8 }), S.write(eqq2, { delay: 1.6 })]);
    S.step('Lực $q$ đặt lệch tâm $e$ nên dầm bị <b>vặn</b>: moment xoắn phân bố $t = qe = ' + vc(q, 2) + '\\times0{,}1 = ' + vc(tt, 3) + '$ kN·m trên mỗi mét dài dầm.',
      [S.create(twist, { delay: 0.2 }), S.rotate(twist, 9, cc, { delay: 0.4, dur: 1.4 }), S.create(tors, { delay: 0.6 }), S.create(tipA, { delay: 1.4, dur: 0.3 }), S.write(lT, { delay: 1.5 }), S.write(eqt, { delay: 1.2 })]);
    S.step('Dọc dầm dài $L = 5{,}5$ m, hai đầu bị ngăn xoay. Xoắn dồn về hai gối: $T = \\dfrac{tL}{2} = ' + vc(T, 2) + '$ kN·m, và bằng 0 ở giữa nhịp. Nhịp 4 m chỉ còn ' + vc(T2, 2) + '.',
      [S.fadeOut([beam, wallS, clB, clW, eA, eA2, eL, lWall, lBeam, qArr, qLab, eqq1, eqq2, twist, tors, tipA, lT, eqt], { dur: 0.7 }), S.create([beamE, colE], { delay: 0.8 }), S.lag(S.create(arcs), 0.08, 1.0), S.write(lTe, { delay: 1.2 }), S.create([dL, dL2], { delay: 1.5 }), S.write(lL, { delay: 1.7 }),
        S.create(Tax, { delay: 1.8 }), S.create(Tdia, { delay: 1.8 }), S.set(Tv, { v: 1 }, { delay: 1.9, dur: 1.6 }), S.write(lTm, { delay: 3.2 }), S.write(lT4, { delay: 3.6 })], { wait: 1 });
    S.step('Chống xoắn bằng <b>đai vòng kín</b> quanh chu vi. Với $A_0 = ' + vc(A0, 0) + '$ mm², cần $A_{sw}/s = ' + vc(need, 3) + '$ mm²/mm; đai Φ8a200 cho ' + vc(have, 3) + ' nên đạt, còn dư khoảng ' + vc(have / need, 1) + ' lần.',
      [S.fadeOut([beamE, colE, arcs, lTe, dL, dL2, lL, Tax, Tdia, lTm, lT4], { dur: 0.7 }), S.fadeIn(beam, { delay: 0.8 }), S.create(stir, { delay: 1.2 }), S.lag(S.create(lg), 0.12, 1.5), S.write(lSt, { delay: 1.8 }), S.write(eA0, { delay: 1.6 }), S.write(eAs, { delay: 2.4 }), S.write(eOk, { delay: 3.2 }), S.write(eNote, { delay: 3.8 })], { wait: 1 });
    S.step('Tường còn đặt trên móng băng ngắn: tải $F_z = 100$ kN cộng trọng lượng móng và đất thành $F_{zt} = ' + vc(Fzt, 2) + '$ kN, lệch tâm $|e| = ' + vc(Math.abs(ef), 3) + '$ m nên áp lực đáy phân bố hình thang.',
      [S.fadeOut([beam, stir, lg, lSt, eA0, eAs, eOk, eNote], { dur: 0.7 }), S.create([foot, wallF], { delay: 0.8 }), S.create(fzA, { delay: 1.2 }), S.write(fzL, { delay: 1.3 }), S.write(eF1, { delay: 1.6 }), S.write(eF2, { delay: 2 }), S.write(eF3, { delay: 2.4 }),
        S.create(prs, { delay: 2.4 }), S.lag(S.create(pa), 0.12, 2.8), S.write(lMax, { delay: 3.2 }), S.write(lMin, { delay: 3.4 })]);
    S.step('So với $q_{allow} = 240$ kN/m²: $q_{\\max} = ' + vc(qmax, 1) + '$ vượt, hệ số sử dụng ' + vc(ratio, 3) + ' > 1. Phải mở rộng móng hoặc giảm độ lệch tâm.',
      [S.create(alw), S.write(lAl, { delay: 0.5 }), S.write(rat, { delay: 1 }), S.indicate(prs, { delay: 1.6, dur: 1.2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> $e = (b - t)/2$; $t = qe$; $T = tL/2$ dồn về gối, chịu bằng đai vòng kín. Móng đỡ tường lệch tâm phải kiểm tra $q_{\\max}$ so với $q_{allow}$.',
      [S.indicate(rat, { dur: 1.2 })], { wait: 1.5 });
  }
});
