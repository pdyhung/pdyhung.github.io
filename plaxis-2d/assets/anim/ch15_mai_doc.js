/* Mái dốc: cung trượt, các lát, Bishop, kéo tâm, F nhỏ nhất, giảm c và tanφ (dùng PK.bishop/PK.bishopMin có sẵn trên trang bài; cùng số Ví dụ 2–5) */
GeoAnim.register('ch15_mai_doc', {
  bbox: [-12, 15, 20, -3],
  build: function (S, K) {
    var o = { H: 6, beta: 30, c: 15, phi: 20, g: 18, ru: 0 }, H = 6, Lm = H / Math.tan(30 * Math.PI / 180), f1 = function (x) { return S.fmt(x, 2); };
    function ys(x) { return x <= 0 ? 0 : (x >= Lm ? H : x * H / Lm); }
    function arc(xc, yc, R) {
      function yc2(x) { return yc - Math.sqrt(Math.max(0, R * R - (x - xc) * (x - xc))); }
      var a = xc - R, b = xc + R, xs = [], pr = null, i;
      for (i = 0; i <= 800; i++) { var x = a + (b - a) * i / 800, g = ys(x) - yc2(x); if (pr !== null && (g > 0) !== (pr > 0)) xs.push(x); pr = g; }
      var x0 = xs[0], x1 = xs[xs.length - 1], pts = [], k; for (k = 0; k <= 40; k++) { var xx = x0 + (x1 - x0) * k / 40; pts.push([xx, yc2(xx)]); }
      return { x0: x0, x1: x1, pts: pts, y: yc2 };
    }
    var best = PK.bishopMin(o), cur = arc(best.xc, best.yc, best.R), Fb = best.F;
    var trials = [8, 5].map(function (xc) { var R = Math.hypot(xc, best.yc), F = PK.bishop({ H: H, beta: 30, c: 15, phi: 20, g: 18, ru: 0, xc: xc, yc: best.yc, R: R, n: 40 }); return { xc: xc, R: R, F: F, a: arc(xc, best.yc, R) }; });
    var ground = S.polygon([[-12, -3], [20, -3], [20, H], [Lm, H], [0, 0], [-12, 0]], { color: K.orange, fill: K.orange, fillOpacity: 0.16, width: 2.5 });
    var O = S.point([best.xc, best.yc], { color: K.blue, r: 6 }), tO = S.tex([best.xc + 0.9, best.yc + 0.7], 'O', { color: K.blue, size: 1.3 });
    var mass = S.polygon(cur.pts.concat([[cur.x1, ys(cur.x1)], [Lm, H], [cur.x0, ys(cur.x0)]]), { color: K.red, fill: K.red, fillOpacity: 0.2, width: 0 }), arcL = S.polyline(cur.pts, { color: K.red, width: 4 });
    var rad = S.segment([best.xc, best.yc], [cur.x0, cur.y(cur.x0)], { color: K.muted, dash: 6, width: 2 });
    var sl = [], wa = [], n = 7, i;
    for (i = 0; i <= n; i++) { var x = cur.x0 + (cur.x1 - cur.x0) * i / n; sl.push(S.segment([x, cur.y(x)], [x, ys(x)], { color: K.yellow, width: 2 })); }
    for (i = 0; i < n; i++) { var xm = cur.x0 + (cur.x1 - cur.x0) * (i + 0.5) / n, ym = (cur.y(xm) + ys(xm)) / 2; wa.push(S.arrow([xm, ym], [xm, ym - 1.6], { color: K.green, width: 3 })); }
    var tW = S.tex([cur.x1 + 2.2, 2.2], 'W_i', { color: K.green, size: 1.43 });
    var tF = S.tex([5.5, -1.4], 'F=\\dfrac{\\sum[c\'b+(W-ub)\\tan\\varphi\']/m_\\alpha}{\\sum W\\sin\\alpha}', { color: K.yellow, size: 1.30 });
    var tt = trials.map(function (t) { return { c: S.circle([t.xc, best.yc], t.R, { color: K.grey, width: 2, dash: 7 }), l: S.tex([t.xc + 1.3, best.yc + 1.2], 'F=' + f1(t.F), { color: K.grey, size: 1.30 }), o: S.point([t.xc, best.yc], { color: K.grey, r: 4 }) }; });
    var tMin = S.tex([best.xc - 5.2, best.yc + 1.5], 'F_{min}=' + f1(Fb), { color: K.red, size: 1.56 });
    var cr = o.c / Fb, pr = Math.atan(Math.tan(o.phi * Math.PI / 180) / Fb) * 180 / Math.PI;
    var tR = S.tex([-4.5, -1.4], 'c_{red}=c\'/F=' + f1(cr) + ',\\ \\varphi_{red}=' + S.fmt(pr, 1) + '^\\circ\\ \\Rightarrow\\ F\'=1', { color: K.teal, size: 1.30 });
    S.step('Mái dốc 6 m, góc $30^\\circ$, đất có $c\'$ và $\\varphi\'$. Câu hỏi: mái còn cách sụp bao xa?', [S.create(ground)]);
    S.step('Giả sử khối đất trượt theo một <b>cung tròn</b> tâm $O$. Khối này quay quanh $O$.', [S.show([O, tO]), S.create(arcL), S.fadeIn(mass, { delay: 0.8 }), S.create(rad, { delay: 1 })]);
    S.step('Chia khối thành các <b>lát đứng</b>. Mỗi lát có trọng lượng $W_i$ kéo xuống.', [S.create(sl, { dur: 1.2 }), S.create(wa, { delay: 1 }), S.write(tW, { delay: 1.4 })]);
    S.step('Bishop so mô men chống trượt (lực dính và ma sát đáy lát) với mô men gây trượt $W\\sin\\alpha$. Tỉ số đó là $F$.', [S.fadeOut(wa.concat([tW])), S.write(tF)]);
    S.step('Mỗi tâm cho một $F$. Thử vài tâm: tâm xa cho $F$ lớn hơn nhiều (nét đứt).', [S.fadeOut(tF), S.create(tt.map(function (t) { return t.c; })), S.show(tt.map(function (t) { return t.o; })), S.write(tt.map(function (t) { return t.l; }), { delay: 0.8 })]);
    S.step('Cung có $F$ nhỏ nhất là cung <b>nguy hiểm nhất</b>: $F_{min} = ' + f1(Fb) + '$. Đó là hệ số an toàn của mái.', [S.indicate(arcL, { color: K.yellow }), S.write(tMin, { delay: 0.5 })]);
    S.step('Phi-c reduction giảm $c\'$ và $\\tan\\varphi\'$ cùng chia cho $F$ cho tới khi mái vừa đủ cân bằng, tức $F\'=1$.', [S.fadeOut(tt.map(function (t) { return t.c; }).concat(tt.map(function (t) { return t.l; })).concat(tt.map(function (t) { return t.o; }))), S.write(tR)]);
    S.step('PLAXIS làm việc này và tự tìm cơ cấu trượt, không cần giả định cung. Hai cách phải cùng bậc kết quả.', [S.indicate(tR), S.indicate(tMin, { delay: 0.6 })], { wait: 1 });
  }
});
