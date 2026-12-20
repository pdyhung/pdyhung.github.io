/* Hoạt hình ch09 bài 3: độ võng giữa nhịp dầm đơn giản chịu tải đều bằng tải khả dĩ đơn vị và nhân biểu đồ Vêrêsaghin */
GeoAnim.register('ch09_nhan_bieu_do', {
  bbox: [-8, 4.6, 8, -4.4],
  build: function (S, K) {
    var x0 = -7, Lv = 10, yb = 2.85, xc = x0 + Lv / 2, y1 = 1.05, h1 = 1.7, y2 = -1.9, h2 = 1.4;
    function X(s) { return x0 + Lv * s; }
    var beam = S.segment([x0, yb], [x0 + Lv, yb], { color: K.white, width: 4 });
    var sA = S.polygon([[x0, yb], [x0 - 0.35, yb - 0.6], [x0 + 0.35, yb - 0.6]], { color: K.white, width: 2 });
    var sB = S.polygon([[x0 + Lv, yb], [x0 + Lv - 0.35, yb - 0.6], [x0 + Lv + 0.35, yb - 0.6]], { color: K.white, width: 2 });
    var lA = S.tex([x0 - 0.55, yb + 0.3], 'A', { size: 0.8 }), lB = S.tex([x0 + Lv + 0.55, yb + 0.3], 'B', { size: 0.8 }), lC = S.tex([xc + 0.4, yb + 0.35], 'C', { size: 0.8 });
    var wl = [];
    for (var i = 0; i <= 10; i++) wl.push(S.arrow([X(i / 10), yb + 1.0], [X(i / 10), yb + 0.15], { color: K.red, width: 2 }));
    var wtop = S.segment([x0, yb + 1.0], [x0 + Lv, yb + 1.0], { color: K.red, width: 2 });
    var lw = S.tex([x0 + Lv + 0.6, yb + 1.0], 'w', { color: K.red, size: 0.9 });
    var mp = [[x0, y1]]; for (i = 0; i <= 40; i++) { var s = i / 40; mp.push([X(s), y1 - h1 * 4 * s * (1 - s)]); } mp.push([x0 + Lv, y1]);
    var Mdg = S.polygon(mp, { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 });
    var lM = S.tex([xc + 1.4, y1 - h1 - 0.2], '\\tfrac{wL^2}{8}', { color: K.blue, size: 0.8 });
    var tM = S.text([x0 - 0.6, y1 - 0.5], 'M', { color: K.blue, size: 0.9 });
    var half = [[x0, y1]]; for (i = 0; i <= 20; i++) { s = i / 40; half.push([X(s), y1 - h1 * 4 * s * (1 - s)]); } half.push([xc, y1]);
    var Hl = S.polygon(half, { color: K.yellow, fill: K.yellow, fillOpacity: 0.35, width: 2.5 });
    var P1 = S.arrow([xc, yb + 1.5], [xc, yb + 0.15], { color: K.orange, width: 3.5 });
    var l1 = S.tex([xc + 0.45, yb + 1.3], '1', { color: K.orange, size: 0.9 });
    var mdg = S.polygon([[x0, y2], [xc, y2 - h2], [x0 + Lv, y2]], { color: K.orange, fill: K.orange, fillOpacity: 0.22, width: 2.5 });
    var lm = S.tex([xc + 0.7, y2 - h2 - 0.15], '\\tfrac{L}{4}', { color: K.orange, size: 0.8 });
    var tm = S.tex([x0 - 0.6, y2 - 0.5], '\\bar m', { color: K.orange, size: 0.9 });
    var xg = X(5 / 16), yg = y2 - h2 * (5 / 16) / 0.5;
    var G = S.point([xg, y1 - 0.68], { color: K.yellow, r: 5 });
    var drop = S.segment([xg, y1 - 0.68], [xg, yg], { color: K.yellow, width: 2, dash: 6 });
    var ord = S.segment([xg, y2], [xg, yg], { color: K.purple, width: 4 });
    var lyc = S.tex([xg - 0.9, yg - 0.35], 'y_c', { color: K.purple, size: 0.85 });
    var lg = S.tex([xg, y1 + 0.35], '\\tfrac{5}{8}\\cdot\\tfrac{L}{2}', { color: K.yellow, size: 0.75 });
    var f1 = S.tex([5.6, 2.2], '\\Delta_C = \\int \\frac{M\\,\\bar m}{EI}dx', { size: 0.85 });
    var f2 = S.tex([5.6, 0.9], '\\Omega = \\tfrac23\\cdot\\tfrac L2\\cdot\\tfrac{wL^2}{8} = \\tfrac{wL^3}{24}', { color: K.yellow, size: 0.78 });
    var f3 = S.tex([5.6, -0.3], 'y_c = \\tfrac12\\cdot\\tfrac{5L}{16} = \\tfrac{5L}{32}', { color: K.purple, size: 0.78 });
    var f4 = S.tex([5.6, -1.6], '\\Delta_C = \\frac{2\\,\\Omega\\, y_c}{EI} = \\frac{5wL^4}{384EI}', { color: K.green, size: 0.82 });
    S.step('Dầm đơn giản $AB$ nhịp $L$ chịu tải đều $w$. Ta cần độ võng tại $C$, giữa nhịp.',
      [S.create([beam, sA, sB]), S.write([lA, lB, lC], { delay: 0.3 }), S.lag(S.create(wl, { dur: 0.4 }), 0.05, 0.5), S.create(wtop, { delay: 1 }), S.write(lw, { delay: 1.2 })]);
    S.step('Trạng thái thật: biểu đồ mômen $M$ là một parabol, lớn nhất $wL^2/8$ ở giữa nhịp, vẽ về phía thớ dưới căng.',
      [S.create(Mdg), S.write([lM, tM], { delay: 0.6 })]);
    S.step('Trạng thái khả dĩ: bỏ tải thật, đặt lực đơn vị tại $C$ theo phương cần tìm. Biểu đồ $\\bar m$ là tam giác, đỉnh $L/4$.',
      [S.fadeOut(wl.concat([wtop, lw]), { dur: 0.6 }), S.create(P1, { delay: 0.5 }), S.write(l1, { delay: 0.8 }), S.create(mdg, { delay: 1.1 }), S.write([lm, tm], { delay: 1.6 })]);
    S.step('Công khả dĩ cho độ võng bằng tích phân của tích hai biểu đồ chia cho $EI$.', [S.write(f1)]);
    S.step('Vì $\\bar m$ gãy khúc tại $C$, ta nhân từng nửa. Nửa trái của $M$ là nửa parabol: diện tích bằng hai phần ba hình chữ nhật bao quanh, trọng tâm cách $A$ năm phần tám của $L/2$.',
      [S.create(Hl), S.create(G, { delay: 0.8 }), S.write(lg, { delay: 1 }), S.write(f2, { delay: 1.4 })]);
    S.step('Chiếu trọng tâm xuống biểu đồ $\\bar m$: tung độ ở đó là $y_c$. Đây là quy tắc Vêrêsaghin: diện tích của biểu đồ bất kỳ nhân với tung độ của biểu đồ đường thẳng dưới trọng tâm.',
      [S.create(drop), S.create(ord, { delay: 0.8 }), S.write(lyc, { delay: 1.1 }), S.write(f3, { delay: 1.4 })]);
    S.step('Nửa phải cho kết quả bằng nửa trái do đối xứng. Cộng hai nửa và chia cho $EI$, ta được độ võng giữa nhịp quen thuộc $5wL^4/(384EI)$.',
      [S.write(f4), S.indicate(f4, { delay: 1.3 })], { wait: 1.5 });
  }
});
