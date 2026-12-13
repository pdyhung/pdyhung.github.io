GeoAnim.register('ch04_mat_cat_lien_hop', {
  bbox: [-6, 6, 10, -4],
  build: function (S, K) {
    
  var POLY = [[325, 0], [325, 200], [100, 350], [100, 1400], [400, 1530], [400, 1650]];
  function shape(P) { return P.concat(P.slice().reverse().map(function (p) { return [-p[0], p[1]]; })); }
  function polyProps(P) {
    var A = 0, Sx = 0, Ix = 0, n = P.length, i, a, b, c;
    for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; c = a[0] * b[1] - b[0] * a[1]; A += c; Sx += (a[1] + b[1]) * c; Ix += (a[1] * a[1] + a[1] * b[1] + b[1] * b[1]) * c; }
    A /= 2; if (A < 0) { A = -A; Sx = -Sx; Ix = -Ix; }
    return { A: A, y: Sx / 6 / A, I0: Ix / 12 };
  }
  var GP = polyProps(shape(POLY));
  var G = { A: GP.A, yb: GP.y, I: GP.I0 - GP.A * GP.y * GP.y, h: 1650 };
  function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
  function comp(beff, ts, fcg, fcd) {
    var n = Ec(fcg) / Ec(fcd), bt = beff / n, As = bt * ts, ysl = G.h + ts / 2, A = G.A + As, yc = (G.A * G.yb + As * ysl) / A;
    var I = G.I + G.A * Math.pow(yc - G.yb, 2) + bt * Math.pow(ts, 3) / 12 + As * Math.pow(ysl - yc, 2);
    return { n: n, bt: bt, As: As, A: A, yc: yc, I: I, H: G.h + ts, eg: G.h - G.yb + ts / 2 };
  }
  function th(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,'); }

    var c = comp(2200, 200, 45, 30);
    var sc = 1 / 400, ox = -2.6, oy = -2.8;
    function X(x) { return ox + x * sc; }
    function Y(y) { return oy + y * sc; }
    function mp(P) { return P.map(function (p) { return [X(p[0]), Y(p[1])]; }); }
    function rect(w, y0, y1) { return [[-w, y0], [w, y0], [w, y1], [-w, y1]]; }
    function trap(w0, y0, w1, y1) { return [[-w0, y0], [w0, y0], [w1, y1], [-w1, y1]]; }
    var defs = [rect(325, 0, 200), trap(325, 200, 100, 350), rect(100, 350, 1400), trap(100, 1400, 400, 1530), rect(400, 1530, 1650)];
    var cols = [K.blue, K.teal, K.blue, K.teal, K.blue];
    var outline = S.polygon(mp(shape(POLY)), { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    var parts = defs.map(function (d, i) { return S.polygon(mp(d), { color: cols[i], fill: cols[i], fillOpacity: 0.3, width: 2 }); });
    var info = defs.map(function (d) { var p = polyProps(d); return { A: p.A, y: p.y }; });
    var pnum = info.map(function (q, i) { return S.tex([X(i === 2 ? 0 : (i % 2 ? 0 : 0)), Y(q.y)], String(i + 1), { color: K.white, size: 0.75 }); });
    var rows = info.map(function (q, i) {
      return S.tex([2.0, 4.9 - i * 0.85], String(i + 1) + ':\\; A_' + (i + 1) + ' = ' + th(q.A) + '\\ \\text{mm}^2,\\; y_' + (i + 1) + ' = ' + S.fmt(q.y, 1), { color: cols[i], size: 0.78, anchor: 'left' });
    });
    var hLab = S.tex([X(520), Y(820)], 'H = 1650', { color: K.muted, size: 0.75, anchor: 'left' });
    var hSeg = S.segment([X(470), Y(0)], [X(470), Y(1650)], { color: K.muted, width: 1.5 });
    var yv = S.value(G.yb);
    var cline = S.segment(function () { return [X(-1250), Y(yv.s.v)]; }, function () { return [X(1250), Y(yv.s.v)]; }, { color: K.yellow, dash: 8, width: 2.5 });
    var cpt = S.point(function () { return [X(0), Y(yv.s.v)]; }, { color: K.yellow, r: 6 });
    var ybl = S.tex(function () { return [X(1330), Y(yv.s.v)]; }, function () { return 'y_b = ' + S.fmt(yv.s.v, 1); }, { color: K.yellow, size: 0.8, anchor: 'left' });
    var f1 = S.tex([2.0, 4.6], 'y_b = \\dfrac{\\sum A_i y_i}{A},\\quad I = \\sum \\left[ I_i + A_i (y_i - y_b)^2 \\right]', { size: 0.85, anchor: 'left' });
    var r1 = S.tex([2.0, 3.35], 'A = ' + th(G.A) + '\\ \\text{mm}^2 = ' + S.fmt(G.A / 1e6, 4) + '\\ \\text{m}^2', { color: K.blue, size: 0.9, anchor: 'left' });
    var r2 = S.tex([2.0, 2.45], 'y_b = ' + S.fmt(G.yb, 1) + '\\ \\text{mm}', { color: K.yellow, size: 0.9, anchor: 'left' });
    var r3 = S.tex([2.0, 1.55], 'I = ' + S.fmt(G.I / 1e12, 4) + '\\ \\text{m}^4', { color: K.blue, size: 0.9, anchor: 'left' });
    var slab = S.polygon(mp(rect(1100, 1650, 1850)), { color: K.orange, fill: K.orange, fillOpacity: 0.35, width: 2.5 });
    var ghost = S.polygon(mp(rect(1100, 1650, 1850)), { color: K.orange, width: 1.5, dash: 6 });
    var slabLab = S.tex([X(-1500), Y(1750)], 'b = 2200', { color: K.orange, size: 0.75, anchor: 'right' });
    var e1 = S.tex([2.0, 4.6], "f'_c:\\ \\text{dầm } 45,\\ \\text{bản } 30\\ \\text{MPa}", { size: 0.85, anchor: 'left' });
    var e2 = S.tex([2.0, 3.6], 'E_{c,dầm} = ' + th(Ec(45)) + ',\\ E_{c,bản} = ' + th(Ec(30)) + '\\ \\text{MPa}', { size: 0.8, anchor: 'left' });
    var n1 = S.tex([2.0, 2.6], 'n = \\dfrac{E_{dầm}}{E_{bản}} = ' + S.fmt(c.n, 4), { color: K.orange, size: 0.95, anchor: 'left' });
    var n2 = S.tex([2.0, 1.4], '\\dfrac{b}{n} = \\dfrac{2200}{' + S.fmt(c.n, 4) + '} = ' + th(c.bt) + '\\ \\text{mm}', { color: K.orange, size: 0.95, anchor: 'left' });
    var q1 = S.tex([2.0, 4.6], 'A = ' + th(c.A) + '\\ \\text{mm}^2 = ' + S.fmt(c.A / 1e6, 4) + '\\ \\text{m}^2', { color: K.yellow, size: 0.85, anchor: 'left' });
    var q2 = S.tex([2.0, 3.8], 'I = ' + S.fmt(c.I / 1e12, 4) + '\\ \\text{m}^4', { color: K.yellow, size: 0.85, anchor: 'left' });
    var q3 = S.tex([2.0, 3.0], 'S_b = I / y_b = ' + S.fmt(c.I / c.yc / 1e9, 4) + '\\ \\text{m}^3', { color: K.yellow, size: 0.85, anchor: 'left' });
    var M = 3000, s1 = M / (G.I / G.yb / 1e9) / 1000, s2 = M / (c.I / c.yc / 1e9) / 1000;
    var b1 = S.polygon([[2.0, -0.9], [2.0 + s1 * 0.4, -0.9], [2.0 + s1 * 0.4, -1.5], [2.0, -1.5]], { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2 });
    var b2 = S.polygon([[2.0, -2.5], [2.0 + s2 * 0.4, -2.5], [2.0 + s2 * 0.4, -3.1], [2.0, -3.1]], { color: K.green, fill: K.green, fillOpacity: 0.45, width: 2 });
    var bl1 = S.tex([2.0, -0.45], '\\text{Dầm đơn: } \\sigma = M/S_b = ' + S.fmt(s1, 2) + '\\ \\text{MPa}', { color: K.red, size: 0.78, anchor: 'left' });
    var bl2 = S.tex([2.0, -2.05], '\\text{Liên hợp: } \\sigma = ' + S.fmt(s2, 2) + '\\ \\text{MPa}', { color: K.green, size: 0.78, anchor: 'left' });
    var cap = S.tex([2.0, 0.5], 'M = 3000\\ \\text{kN·m (thớ dưới)}', { color: K.muted, size: 0.75, anchor: 'left' });

    S.step('Đây là mặt cắt <b>dầm I33</b> cao $1650$ mm. Muốn biết dầm chịu uốn tốt đến đâu, ta cần biết diện tích, trọng tâm và mô men quán tính của nó.',
      [S.create(outline, { dur: 1.5 }), S.create(hSeg, { delay: 1 }), S.write(hLab, { delay: 1.2 })]);
    S.step('Chia mặt cắt thành <b>5 hình đơn giản</b>: cánh dưới, vút dưới, sườn, vút trên, cánh trên. Mỗi hình có diện tích $A_i$ và trọng tâm $y_i$ tính từ đáy.',
      [S.lag(S.create(parts, { dur: 0.8 }), 0.25), S.fadeIn(pnum, { delay: 1.2 }), S.lag(S.write(rows, { dur: 0.8 }), 0.35, 1.0)]);
    S.step('Cộng lại: $A = \\sum A_i$, trọng tâm $y_b = \\sum A_i y_i / A$ và $I = \\sum [I_i + A_i (y_i - y_b)^2]$.',
      [S.fadeOut(rows, { dur: 0.4 }), S.fadeOut(pnum, { dur: 0.4 }), S.fadeOut(parts, { delay: 0.2, dur: 0.6 }), S.write(f1, { delay: 0.6 }),
       S.create(cline, { delay: 1.2 }), S.create(cpt, { delay: 1.4 }), S.fadeIn(ybl, { delay: 1.4 }),
       S.write(r1, { delay: 1.8 }), S.write(r2, { delay: 2.4 }), S.write(r3, { delay: 3.0 })]);
    S.step('Khi bản mặt cầu đã cứng, nó cùng làm việc với dầm như một cánh chịu nén. Nhưng bê tông bản ($30$ MPa) kém dầm ($45$ MPa) — cộng thẳng diện tích thì không công bằng.',
      [S.fadeOut([f1, r1, r2, r3], { dur: 0.4 }), S.create(slab, { delay: 0.3, dur: 1.2 }), S.write(slabLab, { delay: 1 }), S.write(e1, { delay: 1.2 }), S.write(e2, { delay: 2 })]);
    S.step('Quy đổi bản về vật liệu dầm: hệ số $n = E_{dầm}/E_{bản} = ' + S.fmt(c.n, 4) + '$. Dải bản thu hẹp còn rộng $b/n = ' + th(c.bt) + '$ mm, cùng chiều dày.',
      [S.fadeOut([e1, e2], { dur: 0.4 }), S.show(ghost), S.transform(slab, mp(rect(c.bt / 2, 1650, 1850)), { dur: 1.6, delay: 0.3 }), S.fadeOut(slabLab, { dur: 0.3 }), S.write(n1, { delay: 0.8 }), S.write(n2, { delay: 1.8 })]);
    S.step('Mặt cắt liên hợp có trọng tâm <b>dâng lên</b> từ $' + S.fmt(G.yb, 1) + '$ đến $' + S.fmt(c.yc, 1) + '$ mm, còn $A$ và $I$ đều tăng mạnh.',
      [S.fadeOut([n1, n2], { dur: 0.4 }), S.set(yv, { v: c.yc, dur: 2, delay: 0.4, ease: 'inOut' }), S.indicate(slab, { delay: 0.6 }),
       S.write(q1, { delay: 1.2 }), S.write(q2, { delay: 1.8 }), S.write(q3, { delay: 2.4 })]);
    S.step('Hệ quả: cùng mô men $M = 3000$ kN·m, ứng suất thớ dưới giảm từ $' + S.fmt(s1, 2) + '$ xuống $' + S.fmt(s2, 2) + '$ MPa (giảm khoảng $' + Math.round((1 - s2 / s1) * 100) + '\\%$).',
      [S.write(cap), S.write(bl1, { delay: 0.5 }), S.create(b1, { delay: 0.8, dur: 1.2 }), S.write(bl2, { delay: 2 }), S.create(b2, { delay: 2.3, dur: 1.2 })]);
    S.step('<b>Tóm lại:</b> chia hình để tính $A$, $y_b$, $I$; quy bản về dầm bằng $n$ và dải $b/n$. Dầm đơn chịu bản ướt, mặt cắt liên hợp chịu phần tải còn lại.',
      [S.indicate([q1, q2, q3], { dur: 1.2 }), S.indicate(slab, { delay: 0.4 })], { wait: 1.5 });
  }
});
