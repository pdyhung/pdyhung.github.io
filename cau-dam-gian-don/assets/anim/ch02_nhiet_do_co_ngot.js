/* Hoạt hình ch02 bài 5: chuyển vị dọc dầm do nhiệt độ, co ngót, từ biến -> khoảng chuyển vị gối di động */
GeoAnim.register('ch02_nhiet_do_co_ngot', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var f = function (v, d) { return S.fmt(v, d); };
    var Lm = 33000, al = 10.8e-6, dTc = 20, esh = 0.0002, psi = 1.5, sc = 8, Ec = 0.043 * Math.pow(2400, 1.5) * Math.sqrt(45);
    var dT = al * Lm * dTc, sh = esh * Lm, cr = psi * sc / Ec * Lm, co = dT + sh + cr, rg = co + dT;
    var k = 0.08, x0 = -6, x1 = 6, dd = S.value(0);
    var xR = function () { return x1 + k * dd.s.v; };

    var beam = S.polygon(function () { return [[x0, 0], [xR(), 0], [xR(), 1], [x0, 1]]; }, { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2.5 });
    var fix = S.polygon([[x0, 0], [x0 - 0.45, -0.8], [x0 + 0.45, -0.8]], { color: K.white, width: 2 });
    var rol = S.polygon(function () { return [[xR(), 0], [xR() - 0.45, -0.7], [xR() + 0.45, -0.7]]; }, { color: K.white, width: 2 });
    var wh = S.circle(function () { return [xR(), -0.9]; }, 0.18, { color: K.white, width: 2 });
    var ref = S.segment([x1, -1.2], [x1, 1.8], { color: K.muted, dash: 6, width: 1.5 });
    var tF = S.tex([x0, -1.5], '\\text{gối cố định}', { color: K.muted, size: 0.8 });
    var tM = S.tex([x1 - 0.2, -1.6], '\\text{gối di động}', { color: K.muted, size: 0.8 });
    var tLm = S.tex([0, 1.5], 'L = 33\\ \\text{m}', { color: K.muted, size: 0.85 });

    var t1 = S.tex([0, 3.8], '\\Delta_T = \\alpha L\\,\\Delta T = 10{,}8\\cdot 10^{-6}\\cdot 33000\\cdot 20 = +' + f(dT, 2) + '\\ \\text{mm}', { color: K.orange, size: 0.9 });
    var t2 = S.tex([0, 3.8], '\\Delta_T = -' + f(dT, 2) + '\\ \\text{mm}\\quad (\\text{nhiệt độ giảm})', { color: K.blue, size: 0.95 });
    var t3 = S.tex([0, 3.8], '\\Delta_{sh} = \\varepsilon_{sh}L = 0{,}0002\\cdot 33000 = ' + f(sh, 2) + '\\ \\text{mm}', { color: K.teal, size: 0.95 });
    var t4 = S.tex([0, 3.8], '\\Delta_{cr} = \\psi\\dfrac{\\sigma_c}{E_c}L = ' + f(cr, 2) + '\\ \\text{mm}', { color: K.purple, size: 0.95 });
    var gy = -3.4, gs = k;
    var gCo = S.polygon([[x1 - gs * co, gy - 0.25], [x1, gy - 0.25], [x1, gy + 0.25], [x1 - gs * co, gy + 0.25]], { color: K.blue, fill: K.blue, fillOpacity: 0.4, width: 2 });
    var gNo = S.polygon([[x1, gy - 0.25], [x1 + gs * dT, gy - 0.25], [x1 + gs * dT, gy + 0.25], [x1, gy + 0.25]], { color: K.orange, fill: K.orange, fillOpacity: 0.5, width: 2 });
    var tCo = S.tex([x1 - gs * co / 2, gy + 0.85], '\\text{co } ' + f(co, 1), { color: K.blue, size: 0.85 });
    var tNo = S.tex([x1 + gs * dT / 2 + 0.3, gy + 0.85], '\\text{nở } ' + f(dT, 1), { color: K.orange, size: 0.85 });
    var tTot = S.tex([0, -4.5], '\\Delta_{tp} = ' + f(co, 1) + ' + ' + f(dT, 1) + ' = ' + f(rg, 1) + '\\ \\text{mm}', { color: K.yellow, size: 1.05 });
    var tNote = S.tex([-4.2, gy], '\\text{(vẽ phóng đại)}', { color: K.muted, size: 0.75 });

    S.step('Dầm dài $33$ m, một đầu là <b>gối cố định</b>, đầu kia là <b>gối di động</b> cho dầm trượt. Vạch đứt là vị trí lúc lắp.',
      [S.create([beam, fix, rol, wh]), S.create(ref, { delay: 0.8 }), S.fadeIn([tF, tM, tLm], { delay: 1 })]);
    S.step('Nhiệt độ tăng $20^\\circ$C: dầm dài ra $\\alpha L\\Delta T = ' + f(dT, 2) + '$ mm về phía gối di động.',
      [S.write(t1), S.set(dd, { v: dT, dur: 2, delay: 0.5 })]);
    S.step('Nhiệt độ giảm $20^\\circ$C: dầm co lại, gối di động chạy ngược về phía gối cố định, cũng $' + f(dT, 2) + '$ mm.',
      [S.fadeOut(t1, { dur: 0.3 }), S.write(t2, { delay: 0.3 }), S.set(dd, { v: -dT, dur: 2.2, delay: 0.5, ease: 'inOut' })]);
    S.step('<b>Co ngót</b> của bê tông làm dầm ngắn thêm $' + f(sh, 2) + '$ mm, luôn cùng chiều với nhiệt độ giảm.',
      [S.fadeOut(t2, { dur: 0.3 }), S.write(t3, { delay: 0.3 }), S.set(dd, { v: -(dT + sh), dur: 1.8, delay: 0.5 })]);
    S.step('<b>Từ biến</b> dưới ứng suất nén $\\sigma_c = 8$ MPa, $E_c = ' + f(Ec, 0) + '$ MPa, ngắn thêm $' + f(cr, 2) + '$ mm.',
      [S.fadeOut(t3, { dur: 0.3 }), S.write(t4, { delay: 0.3 }), S.set(dd, { v: -co, dur: 1.8, delay: 0.5 })]);
    S.step('Co về phía gối cố định tối đa $' + f(dT, 2) + ' + ' + f(sh, 2) + ' + ' + f(cr, 2) + ' = ' + f(co, 1) + '$ mm, nở ra tối đa $' + f(dT, 1) + '$ mm.',
      [S.fadeOut(t4, { dur: 0.3 }), S.create([gCo, gNo], { delay: 0.3 }), S.fadeIn([tCo, tNo, tNote], { delay: 0.9 })]);
    S.step('<b>Tóm lại:</b> gối di động và khe co giãn phải đáp ứng khoảng chuyển vị toàn phần $' + f(rg, 1) + '$ mm.',
      [S.write(tTot), S.indicate(tTot, { delay: 1 })], { wait: 1.5 });
  }
});
