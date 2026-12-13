GeoAnim.register('ch04_don_bay', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function vm(x, d) { return x.toFixed(d).replace('.', '{,}'); }
    function vm(x, d) { return x.toFixed(d).replace('.', '{,}'); }
    function vc(x, d) { return x.toFixed(d).replace('.', ','); }
    var Sg = 2.2, m = 1.2;
    var gx = [-5, -2.8, -0.6, 1.6, 3.8];
    var left = -6.1, right = 4.9, y0 = 0.1, y1 = 0.5;
    var w1x = gx[0] + 1.0, w2x = gx[0] + 2.8;
    var eta1 = (Sg - 1.0) / Sg, gE1 = m * 0.5 * eta1;
    var gV1 = 0.36 + 2200 / 7600, gV2 = 0.2 + 2200 / 3600 - Math.pow(2200 / 10700, 2);
    var gV = Math.max(gV1, gV2);
    var slab = S.polygon([[left, y0], [right, y0], [right, y1], [left, y1]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var girders = gx.map(function (g) {
      return S.polygon([[g - 0.4, y0], [g + 0.4, y0], [g + 0.4, y0 - 0.25], [g + 0.1, y0 - 0.45], [g + 0.1, -2], [g - 0.1, -2], [g - 0.1, y0 - 0.45], [g - 0.4, y0 - 0.25]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    });
    var gl = gx.map(function (g, i) { return S.tex([g, -2.5], 'G_' + (i + 1), { color: K.blue, size: 0.85 }); });
    var edgeLab = S.text([gx[0], -3.3], 'dầm biên', { color: K.yellow, size: 0.85 });
    var hinge = gx.map(function (g) { return S.point([g, y0 + 0.0], { color: K.white, r: 4 }); });
    // đường ảnh hưởng phản lực dầm biên: 1 tại G1, 0 tại G2
    var H = 2.0, base = y1 + 0.2;
    var IL = S.polygon([[gx[0], base], [gx[0], base + H], [gx[1], base]], { color: K.purple, fill: K.purple, fillOpacity: 0.22, width: 2.5 });
    var ilL = S.tex([-6.6, 1.9], '\\text{ĐAH}', { color: K.purple, size: 0.95 });
    var one = S.tex([gx[0] - 0.35, base + H], '1', { color: K.purple, size: 0.9 });
    var ya = 4.3;
    var wb1 = S.arrow([w1x, ya], [w1x, y1 + 0.05], { color: K.orange, width: 4 });
    var wb2 = S.arrow([w2x, ya], [w2x, y1 + 0.05], { color: K.orange, width: 4 });
    var wl1 = S.tex([w1x + 0.25, ya + 0.35], 'P/2', { color: K.orange, size: 0.8 });
    var wl2 = S.tex([w2x + 0.25, ya + 0.35], 'P/2', { color: K.orange, size: 0.8 });
    var laneE = S.segment([gx[0] + 0.4, y1 + 0.02], [gx[0] + 0.4, -2.0], { color: K.muted, dash: 6, width: 1.5 });
    var d1 = S.segment([gx[0], -1.15], [w1x, -1.15], { color: K.orange, width: 2 });
    var d1l = S.tex([(gx[0] + w1x) / 2, -1.6], '1{,}0\\ \\text{m}', { color: K.orange, size: 0.8 });
    var proj = S.segment([w1x, ya - 0.5], [w1x, base + H * eta1], { color: K.yellow, dash: 6, width: 2 });
    var ep = S.point([w1x, base + H * eta1], { color: K.yellow, r: 6 });
    var etaL = S.tex([w2x + 0.5, 3.2], '\\eta_1 = \\dfrac{2{,}2 - 1{,}0}{2{,}2} = ' + S.fmt(eta1, 3), { color: K.yellow, size: 0.85, anchor: 'left' });
    var out2 = S.text([w2x + 0.5, 1.9], 'bánh kia: ngoài ĐAH, $\\eta = 0$', { color: K.muted, size: 0.8, anchor: 'left' });
    var gform = S.tex([0, -4.0], 'g = m\\cdot\\dfrac{1}{2}\\sum\\eta_i = 1{,}2\\cdot\\dfrac12\\cdot ' + S.fmt(eta1, 3) + ' = ' + S.fmt(gE1, 3), { color: K.yellow, size: 1.1 });
    var part1 = [slab].concat(girders, gl, [edgeLab, IL, ilL, one, wb1, wb2, wl1, wl2, laneE, d1, d1l, proj, ep, etaL, out2, gform].concat(hinge));
    var ruleTitle = S.tex([0, 4.0], '\\text{Quy tắc đòn bẩy: } g = m\\cdot\\dfrac12\\sum\\eta_i', { size: 1.1 });
    var mrow = S.tex([0, 2.4], 'm = 1{,}2\\ (\\text{1 làn});\\quad 1{,}0\\ (\\text{2 làn});\\quad 0{,}85\\ (\\text{3 làn})', { size: 0.9, color: K.orange });
    var v1 = S.tex([0, 0.6], 'g_{V,1} = 0{,}36 + \\dfrac{S}{7600} = ' + S.fmt(gV1, 3), { size: 1, color: K.blue });
    var v2 = S.tex([0, -1.0], 'g_{V,2} = 0{,}2 + \\dfrac{S}{3600} - \\left(\\dfrac{S}{10700}\\right)^2 = ' + S.fmt(gV2, 3), { size: 1, color: K.teal });
    var vf = S.tex([0, -2.6], 'g_V = \\max = ' + S.fmt(gV, 3), { size: 1.15, color: K.yellow });
    var vn = S.text([0, -3.8], 'Dầm giữa: hệ số lực cắt khống chế (lớn hơn đòn bẩy dầm biên)', { size: 0.9 });

    S.step('Dầm biên khác dầm giữa: bên ngoài nó chỉ có phần bản hẫng. Ta cần một cách tính khác cho hoạt tải.', [S.create(slab), S.lag(girders.map(function (g) { return S.create(g); }), 0.15), S.fadeIn(gl, { delay: 1 }), S.fadeIn(edgeLab, { delay: 1.2 })]);
    S.step('<b>Quy tắc đòn bẩy</b>: coi bản như dầm giản đơn có khớp tại các dầm chủ. Dầm biên chịu phản lực của đầu bên trái.', [S.create(hinge, { dur: 0.5 }), S.create(IL, { delay: 0.5, dur: 1.2 }), S.fadeIn([one, ilL], { delay: 1.2 })]);
    S.step('Xếp xe một làn sát bên trái: mép phần xe chạy cách mép bản 1,5 m, bánh xe cách mép đó 0,6 m. Bánh gần nhất cách tim dầm biên 1,0 m.', [S.create([wb1, wb2], { dur: 0.9 }), S.fadeIn([wl1, wl2], { delay: 0.7 }), S.create(d1, { delay: 1 }), S.fadeIn(d1l, { delay: 1.2 })]);
    S.step('Tung độ ĐAH tại bánh đó: $\\eta_1 = (S - 1{,}0)/S = ' + vm(eta1, 3) + '$. Bánh kia (cách 2,8 m) đã vượt dầm giữa nên $\\eta = 0$.', [S.create(proj), S.create(ep, { delay: 0.5 }), S.write(etaL, { delay: 0.8 }), S.fadeIn(out2, { delay: 1.3 })]);
    S.step('$g = m\\cdot\\frac12\\sum\\eta_i = 1{,}2\\cdot\\frac12\\cdot ' + vm(eta1, 3) + ' = ' + vm(gE1, 3) + '$. Phải tự nhân hệ số làn $m$; công thức trong bảng thì đã có sẵn.', [S.write(gform), S.indicate(gform, { color: K.yellow, delay: 1.2 })]);
    S.step('Quy tắc đòn bẩy dùng cho dầm biên khi một làn, và khi công thức hệ số $e$ không áp dụng được. Hệ số làn $m$ phụ thuộc số làn xếp tải.', [S.fadeOut(part1), S.write(ruleTitle, { delay: 0.8 }), S.fadeIn(mrow, { delay: 1.8 })]);
    S.step('Lực cắt dầm giữa dùng công thức theo $S$ (mm): một làn cho ' + vc(gV1, 3) + ', hai làn cho ' + vc(gV2, 3) + '.', [S.write(v1, { delay: 0.2 }), S.write(v2, { delay: 1.2 })]);
    S.step('Hệ số thiết kế dầm giữa $g_V = ' + vm(gV, 3) + '$, lớn hơn hệ số đòn bẩy dầm biên (' + vc(gE1, 3) + '). Hoạt tải xe khống chế ở dầm <b>giữa</b>.', [S.write(vf), S.fadeIn(vn, { delay: 0.8 }), S.indicate(vf, { color: K.yellow, delay: 1.2 })]);
  }
});
