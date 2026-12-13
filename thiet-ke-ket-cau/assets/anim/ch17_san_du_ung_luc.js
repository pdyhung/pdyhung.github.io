/* Hoạt hình ch17 bài 4: sàn phẳng căng cáp — cáp cong tạo tải cân bằng w_bal = 8Pe/L² */
GeoAnim.register('ch17_san_du_ung_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    // ---- số liệu: L = 10 m, e = 0,12 m, h = 0,26 m, 3 sợi/m, SDL = 3,0
    var L = 10, e = 0.12, h = 0.26, mu = 0.2, kw = 0.0017, Pu = 259, P0 = 0.75 * Pu, EA = 139e-6 * 195000 * 1e3, dl = 0.006, n = 3;
    var th = 8 * e / L, Pf = P0 * Math.exp(-(mu * th + kw * L)), rate = P0 * (mu * th + kw * L) / L;
    var Pav = (P0 + Pf) / 2 - dl * EA / L, tot = n * Pav, sig = tot / h / 1000, wb = 8 * tot * e / (L * L);
    var sw = 25 * h, q = sw + 3.0, ratio = wb / q;
    function Pl(x) { return P0 * Math.exp(-(mu * 8 * e * x / (L * L) + kw * x)); }
    // ---- hình dạng sàn: nhịp 10 m trải trên 12 đơn vị
    var x0 = -6, x1 = 6, sx = (x1 - x0) / L, ys = 1.2, ht = 0.5, defl = S.value(0);
    function sag(t) { return -defl.s.v * 4 * t * (1 - t); }
    var slab = S.polygon(function () {
      var pts = [], i, t;
      for (i = 0; i <= 24; i++) { t = i / 24; pts.push([x0 + t * (x1 - x0), ys + ht / 2 + sag(t)]); }
      for (i = 24; i >= 0; i--) { t = i / 24; pts.push([x0 + t * (x1 - x0), ys - ht / 2 + sag(t)]); }
      return pts;
    }, { color: K.white, fill: K.white, fillOpacity: 0.15, width: 3 });
    var col = [rect(x0 - 0.5, ys - 0.45, x0 + 0.2, ys - 1.4, { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 }),
      rect(x1 - 0.2, ys - 0.45, x1 + 0.5, ys - 1.4, { color: K.grey, fill: K.grey, fillOpacity: 0.3, width: 2 })];
    var lt = S.tex([0, ys - 1.35], 'L = 10\\ \\text{m}', { color: K.muted, size: 0.8 });
    var wdn = [], ii;
    for (ii = 0; ii < 9; ii++) {
      var xa = x0 + 0.7 + ii * (x1 - x0 - 1.4) / 8;
      wdn.push(S.arrow([xa, ys + 1.9], [xa, ys + ht / 2 + 0.05], { color: K.orange, width: 3 }));
    }
    var wlab = S.tex([0, ys + 2.4], 'g = ' + S.fmt(sw, 1) + ' + 3{,}0 = ' + S.fmt(q, 1) + '\\ \\text{kN/m}^2', { color: K.orange, size: 0.9 });
    var dflab = S.text([x1 - 0.8, ys - 1.0], 'võng', { color: K.muted, size: 0.85 });
    // ---- cáp parabol (vẽ phóng đại): đầu cao ở giữa chiều dày, giữa nhịp thấp xuống e
    var ex = 1.3, cab = S.path(function () {
      var pts = [], i, t;
      for (i = 0; i <= 40; i++) { t = i / 40; pts.push([x0 + t * (x1 - x0), ys + 0.12 - ex * 3 * e * 4 * t * (1 - t) + sag(t)]); }
      return pts;
    }, { color: K.blue, width: 4 });
    var el = S.tex([0.0, ys - 0.8], 'e = 0{,}12\\ \\text{m}', { color: K.blue, size: 0.8 });
    var cabT = S.tex([-4.8, ys - 2.15], '\\text{cáp ASTM A416: } 75\\%\\,P_u = ' + S.fmt(P0, 2) + '\\ \\text{kN/sợi}', { color: K.blue, size: 0.85, anchor: 'left' });
    // ---- tải cân bằng hướng lên
    var gw = S.value(0), wup = [];
    for (ii = 0; ii < 9; ii++) {
      var xb = x0 + 0.7 + ii * (x1 - x0 - 1.4) / 8, tt = (xb - x0) / (x1 - x0);
      wup.push(S.arrow(function (xx, t2) { return function () { return [xx, ys - ht / 2 - 0.05 - 1.5 * gw.s.v + sag(t2)]; }; }(xb, tt), function (xx, t2) { return function () { return [xx, ys - ht / 2 - 0.05 + sag(t2)]; }; }(xb, tt),
        { color: K.green, width: 3 }));
    }
    var wbT = S.tex([-5.1, ys - 3.0], 'w_{bal} = \\dfrac{8\\,nP\\,e}{L^2} = ' + S.fmt(wb, 2) + '\\ \\text{kN/m}^2', { color: K.green, size: 0.9, anchor: 'left' });
    var wbT2 = S.tex([2.9, ys - 3.0], '\\dfrac{w_{bal}}{g} = ' + S.fmt(100 * ratio, 0) + '\\ \\%', { color: K.yellow, size: 1, anchor: 'left' });
    // ---- đồ thị mất mát P(x) ở dưới
    var gx0 = -6.0, gx1 = 2.2, gy0 = -3.6, gy1 = 3.4, pLo = 150, pHi = 200;
    function GX(x) { return gx0 + x / L * (gx1 - gx0); }
    function GY(p) { return gy0 + (p - pLo) / (pHi - pLo) * (gy1 - gy0); }
    var ax = [S.arrow([gx0, gy0], [gx1 + 0.4, gy0], { color: K.grey, width: 2 }), S.arrow([gx0, gy0], [gx0, gy1 + 0.4], { color: K.grey, width: 2 })];
    var axl = [S.tex([gx1 + 0.6, gy0 - 0.1], 'x', { color: K.grey, size: 0.8 }), S.tex([gx0 + 0.3, gy1 + 0.45], 'P\\ (\\text{kN})', { color: K.grey, size: 0.8 })];
    var pts1 = [], pts2 = [], j;
    for (j = 0; j <= 40; j++) { pts1.push([GX(L * j / 40), GY(Pl(L * j / 40))]); pts2.push([GX(L * j / 40), GY(Pl(L * j / 40) - dl * EA / L)]); }
    var c1 = S.path(pts1, { color: K.blue, width: 3 }), c2 = S.path(pts2, { color: K.orange, width: 3, dash: 8 });
    var t0 = S.tex([gx0 + 0.15, GY(P0) + 0.35], 'P_0 = ' + S.fmt(P0, 2), { color: K.blue, size: 0.75, anchor: 'left' });
    var tf = S.tex([GX(L) - 0.1, GY(Pf) + 0.4], 'P_f = ' + S.fmt(Pf, 1), { color: K.blue, size: 0.75, anchor: 'right' });
    var tm = S.tex([GX(L) - 0.1, GY(Pl(L) - dl * EA / L) - 0.45], '\\text{tụt nêm } 6\\ \\text{mm: } P_{tb} = ' + S.fmt(Pav, 1), { color: K.orange, size: 0.75, anchor: 'right' });
    var gn1 = S.tex([3.0, 2.4], '\\theta = \\dfrac{8e}{L} = ' + S.fmt(th, 3), { color: K.muted, size: 0.8, anchor: 'left' });
    var gn2 = S.tex([3.0, 1.2], 'P_f = P_0\\,e^{-(\\mu\\theta + kL)}', { color: K.blue, size: 0.8, anchor: 'left' });
    var gn3 = S.tex([3.0, 0.2], '\\text{mất } ' + S.fmt(100 * (1 - Pf / P0), 1) + '\\ \\%\\ \\text{dọc nhịp}', { color: K.yellow, size: 0.85, anchor: 'left' });
    var gtk = [S.tex([GX(0), gy0 - 0.35], '0', { color: K.grey, size: 0.75 }), S.tex([GX(L), gy0 - 0.35], 'L = 10\\ \\text{m}', { color: K.grey, size: 0.75 })];
    // ---- ứng suất nén
    var sg1 = S.tex([-0.5, 1.0], '\\sigma = \\dfrac{nP}{b\\,h} = \\dfrac{' + S.fmt(tot, 1) + '}{1 \\cdot 0{,}26 \\cdot 1000} = ' + S.fmt(sig, 2) + '\\ \\text{MPa}', { color: K.teal, size: 0.95 });
    var gsc = 8.5 / 15, bx = -5.6, sgB = rect(bx, -1.0, bx + 12 * gsc, -0.4, { color: K.yellow, width: 2.5, dash: 7 });
    var sgF = rect(bx, -1.0, bx + sig * gsc, -0.4, { color: K.teal, fill: K.teal, fillOpacity: 0.6, width: 2.5 });
    var sgL = S.tex([bx + 12 * gsc + 0.2, -0.7], '0{,}6\\,f_{ci} = 12', { color: K.yellow, size: 0.8, anchor: 'left' });
    // ---- các giai đoạn kiểm tra
    var st = [['Truyền lực', 'nén ≤ $0{,}6 f_{ci} = 12$ MPa'], ['Characteristic', 'nén ≤ $0{,}6 f_{ck} = 15$ MPa'], ['Frequent', 'vết nứt ≤ 0,2 mm'], ['Quasi-permanent', 'võng $L/250 = ' + S.fmt(L * 1000 / 250, 0) + '$ mm'], ['Cường độ', 'cáp + thép thường']];
    var stObjs = [];
    st.forEach(function (s, k2) {
      var y = 3.2 - k2 * 1.15;
      stObjs.push(S.text([-6.5, y], '✔ ' + s[0], { color: K.green, size: 1, anchor: 'left' }));
      stObjs.push(S.text([-1.6, y], s[1], { color: K.text, size: 0.95, anchor: 'left' }));
    });
    var fin = S.tex([0, 0.4], 'w_{bal} \\approx 50\\text{–}80\\ \\%\\ g,\\quad \\sigma \\le 0{,}6 f_{ci}', { color: K.yellow, size: 1.1 });

    S.step('Sàn nhịp $10$ m, chịu tải $g = 6{,}5 + 3{,}0 = 9{,}5$ kN/m² (bản thân + hoàn thiện). Tải làm sàn <b>võng xuống</b>.',
      [S.create(col, { delay: 0.1 }), S.fadeIn(slab, { delay: 0.2 }), S.fadeIn(lt, { delay: 0.6 }), S.lag(S.create(wdn), 0.08, 0.7), S.write(wlab, { delay: 1.5 }),
        S.set(defl, { v: 0.7, dur: 2, delay: 1.6, ease: 'inOut' }), S.fadeIn(dflab, { delay: 2 })]);
    S.step('Đặt trong sàn <b>cáp căng sau</b> uốn cong như võng: hai đầu cao, giữa nhịp thấp hơn đoạn $e$. Mỗi sợi kéo $75\\%\\,P_u = 194{,}25$ kN.',
      [S.fadeOut(dflab, { dur: 0.2 }), S.create(cab, { dur: 2, delay: 0.3 }), S.write([el, cabT], { delay: 1.8 })]);
    S.step('Cáp căng muốn duỗi thẳng nên <b>đẩy sàn lên</b>: tải cân bằng $w_{bal} = \\dfrac{8\\,nP\\,e}{L^2}$ hướng lên, ngược với tải thẳng đứng.',
      [S.fadeOut([el, cabT, lt], { dur: 0.3 }), S.fadeIn(wup, { delay: 0.2 }), S.set(gw, { v: 1, dur: 1.8, delay: 0.4, ease: 'inOut' }), S.write(wbT, { delay: 1.4 })], { wait: 1 });
    S.step('Tải hướng lên trừ bớt tải hướng xuống: $w_{bal}$ bằng khoảng $' + S.fmt(100 * ratio, 0) + '\\%$ của $g$, độ võng giảm rõ rệt.',
      [S.set(defl, { v: 0.7 * (1 - ratio), dur: 2.5, ease: 'inOut' }), S.write(wbT2, { delay: 1 }), S.indicate(wbT2, { delay: 2 })], { wait: 1 });
    S.step('Lực cáp <b>không đều</b>: do ma sát, $P_f = P_0 e^{-(\\mu\\theta + kL)}$, mất khoảng $' + S.fmt(100 * (1 - Pf / P0), 1) + '\\%$ dọc nhịp; tụt nêm $6$ mm kéo cả đường xuống nữa.',
      [S.fadeOut([wbT, wbT2].concat(wup, wdn, wlab, slab, col, cab), { dur: 0.5 }), S.create(ax, { delay: 0.4 }), S.fadeIn(axl.concat(gtk), { delay: 0.6 }), S.create(c1, { delay: 0.8, dur: 1.8 }), S.write([t0, tf], { delay: 2 }),
        S.create(c2, { delay: 2.5, dur: 1.5 }), S.write(tm, { delay: 3.5 }), S.fadeIn([gn1, gn2, gn3], { delay: 2.2 })], { wait: 1 });
    S.step('Lực nén trước truyền vào bê tông: $\\sigma = nP/(bh) = 2{,}01$ MPa, còn xa giới hạn $0{,}6 f_{ci} = 12$ MPa lúc truyền lực.',
      [S.fadeOut([ax, axl, gtk, c1, c2, t0, tf, tm, gn1, gn2, gn3].reduce(function (a, b) { return a.concat(b); }, []), { dur: 0.4 }), S.write(sg1, { delay: 0.5 }), S.create(sgB, { delay: 1 }), S.fadeIn(sgF, { delay: 1.4 }), S.fadeIn(sgL, { delay: 1.6 })], { wait: 1 });
    S.step('Hồ sơ kiểm tra theo Eurocode ở <b>năm giai đoạn</b>: truyền lực, characteristic, frequent (nứt), quasi-permanent (võng) và cường độ.',
      [S.fadeOut([sg1, sgB, sgF, sgL], { dur: 0.4 }), S.lag(S.fadeIn(stObjs, { shift: [0.3, 0] }), 0.35, 0.5)], { wait: 1 });
    S.step('Tóm lại: cáp cong tạo $w_{bal}$ đẩy lên, nên chọn $w_{bal}$ khoảng $50$–$80\\%$ tĩnh tải; kiểm tra lực nén, nứt và võng ở từng giai đoạn.',
      [S.fadeOut(stObjs, { dur: 0.4 }), S.write(fin, { delay: 0.5 }), S.indicate(fin, { delay: 1.5 })], { wait: 1.5 });
  }
});
