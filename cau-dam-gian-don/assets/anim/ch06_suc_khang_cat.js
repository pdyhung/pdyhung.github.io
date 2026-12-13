/* Hoạt hình ch06 b5: sức kháng cắt Vn = Vc + Vs + Vp, so với Vu */
GeoAnim.register('ch06_suc_khang_cat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {

    function rect(x0,x1,y0,y1){return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];}
    var f2=function(x){return S.fmt(x,2);}, f1=function(x){return S.fmt(x,1);}, f0=function(x){return S.fmt(Math.round(x),0);};

    var dv = 1332, bv = 200, fc = 45, fy = 400, Av = 2 * Math.PI * 25, s = 200, Vp = 433.672, Vu = 1313.753;
    var beta = 4.8, th = 29, cot = 1 / Math.tan(th * Math.PI / 180);
    var Vc = 0.083 * beta * Math.sqrt(fc) * bv * dv / 1e3, Vs = Av * fy * dv * cot / s / 1e3, Vn0 = Vc + Vs + Vp;
    var cap = 0.25 * fc * bv * dv / 1e3 + Vp, Vn = Math.min(Vn0, cap), phiVn = 0.9 * Vn;
    var ks = 0.00275, yb0 = 0.95, yt = yb0 + dv * ks, xs = -6.2, run = dv * ks * cot, ds = s * ks;
    var web = S.polygon(rect(-7.3, 7.3, yb0, yt), { color: K.white, fill: K.white, fillOpacity: 0.08, width: 2.5 });
    var crack = S.segment([xs, yb0], [xs + run, yt], { color: K.red, width: 3.5, dash: 9 });
    var cA = S.point([xs, yb0], { color: K.red, r: 3 }), cB = S.point([xs + run, yb0], { color: K.red, r: 2 }), cC = S.point([xs + run, yt], { color: K.red, r: 2 });
    var ang = S.angle(cB, cA, cC, { r: 0.9, color: K.red, ccw: false });
    var thT = S.tex([xs + 0.9, yb0 - 0.4], '\\theta = ' + th + '^\\circ', { color: K.red, size: 0.8, anchor: 'left' });
    var st = [], n = Math.round(run / ds), i;
    for (i = 0; i < n; i++) st.push(S.segment([xs + ds * (i + 0.5), yb0 + 0.05], [xs + ds * (i + 0.5), yt - 0.05], { color: K.green, width: 3 }));
    var stT = S.text([xs + run + 0.5, (yb0 + yt) / 2], 'Vết nứt cắt qua $' + n + '$ đai', { color: K.green, size: 0.85, anchor: 'left' });
    var cab = S.path([[-7.3, yb0 + 0.25], [-2, yb0 + 0.55], [7.3, yb0 + 1.7]], { color: K.orange, width: 4, dash: 8 });
    var cabT = S.text([5.2, yb0 + 0.55], 'cáp xiên', { color: K.orange, size: 0.8 });
    var x0 = -7.2, k = 0.0036, yB = -1.2, X = function (v) { return x0 + v * k; };
    function seg(a, b, y, col) { return S.polygon(rect(X(a), X(b), y - 0.3, y + 0.3), { color: col, fill: col, fillOpacity: 0.45, width: 2 }); }
    var bc = seg(0, Vc, yB, K.blue), bs = seg(Vc, Vc + Vs, yB, K.green), bp = seg(Vc + Vs, Vn0, yB, K.orange);
    var nC = S.tex([X(Vc / 2), yB], 'V_c', { color: K.white, size: 0.85 }), nS = S.tex([X(Vc + Vs / 2), yB], 'V_s', { color: K.white, size: 0.85 }), nP = S.tex([X(Vc + Vs + Vp / 2), yB], 'V_p', { color: K.white, size: 0.85 });
    var vC = S.tex([X(Vc / 2), yB - 0.65], f0(Vc), { color: K.blue, size: 0.8 }), vS = S.tex([X(Vc + Vs / 2), yB - 0.65], f0(Vs), { color: K.green, size: 0.8 }), vP = S.tex([X(Vc + Vs + Vp / 2), yB - 0.65], f0(Vp), { color: K.orange, size: 0.8 });
    var mN = S.segment([X(Vn0), yB + 0.5], [X(Vn0), yB - 0.5], { color: K.yellow, width: 2.5 }), tN = S.tex([X(Vn0), yB + 0.8], 'V_n = ' + f1(Vn0) + '\\ \\text{kN}', { color: K.yellow, size: 0.85 });
    var mCap = S.segment([X(cap), yB + 0.5], [X(cap), yB - 0.5], { color: K.red, dash: 6, width: 2.5 });
    var tCap = S.tex([X(cap), yB - 1.55], '0{,}25f\'_c b_v d_v + V_p = ' + f0(cap), { color: K.red, size: 0.75, anchor: 'right' });
    var bPhi = seg(0, phiVn, -3.35, K.teal), tPhi = S.tex([X(phiVn) + 0.15, -3.35], '\\varphi V_n = ' + f1(phiVn), { color: K.teal, size: 0.85, anchor: 'left' });
    var bU = seg(0, Vu, -4.25, K.yellow), tU = S.tex([X(Vu) + 0.15, -4.25], 'V_u = ' + f1(Vu), { color: K.yellow, size: 0.85, anchor: 'left' });
    var ok = S.text([5.2, -3.8], 'Đạt', { color: K.green, size: 1 });
    var lVc = S.tex([0, 0.25], 'V_c = 0{,}083\\beta\\sqrt{f\'_c}\\,b_v d_v,\\ \\beta = 4{,}8', { color: K.blue, size: 0.85 });
    var lVs = S.tex([0, 0.25], 'V_s = \\dfrac{A_v f_y d_v \\cot\\theta}{s}', { color: K.green, size: 0.85 });
    var lVp = S.tex([0, 0.25], 'V_p = P_e \\sin\\alpha', { color: K.orange, size: 0.85 });

    S.step('Gần gối, lực cắt gây <b>vết nứt xiên</b> ở sườn dầm. Góc nứt $\\theta = 29^\\circ$ khi biến dạng dọc $\\varepsilon_s = 0$ (cáp nén lớn); sườn $b_v = 200$ mm, $d_v = 1332$ mm.',
      [S.create(web), S.create(crack, { delay: 0.6, dur: 1.2 }), S.create([cA, cB, cC], { delay: 0.6 }), S.create(ang, { delay: 1.5 }), S.fadeIn(thT, { delay: 1.7 })]);
    S.step('Bê tông sườn tự chịu một phần: $V_c = ' + f1(Vc) + '$ kN.', [S.create(bc), S.write(nC, { delay: 0.3 }), S.fadeIn(vC, { delay: 0.5 }), S.write(lVc, { delay: 0.5 })]);
    S.step('Các đai d10 a200 bị vết nứt cắt qua đều <b>giữ</b> hai mép nứt: $V_s = ' + f1(Vs) + '$ kN.', [S.fadeOut(lVc), S.lag(st.map(function (x) { return S.create(x, { dur: 0.5 }); }), 0.12), S.fadeIn(stT, { delay: 1.2 }), S.create(bs, { delay: 1 }), S.write(nS, { delay: 1.3 }), S.fadeIn(vS, { delay: 1.5 }), S.write(lVs, { delay: 1.2 })]);
    S.step('Cáp cong lên về phía gối nên có thành phần thẳng đứng chống lại lực cắt: $V_p = ' + f1(Vp) + '$ kN.', [S.fadeOut([lVs, stT]), S.create(cab), S.fadeIn(cabT, { delay: 0.6 }), S.create(bp, { delay: 0.8 }), S.write(nP, { delay: 1.1 }), S.fadeIn(vP, { delay: 1.3 }), S.write(lVp, { delay: 1 })]);
    S.step('Cộng ba phần: $V_n = ' + f1(Vn0) + '$ kN, nhỏ hơn giới hạn chống nén vỡ thanh chống xiên ' + f0(cap) + ' kN nên lấy $V_n = ' + f1(Vn) + '$.',
      [S.fadeOut([lVp]), S.create(mN), S.write(tN, { delay: 0.3 }), S.create(mCap, { delay: 0.8 }), S.write(tCap, { delay: 1 })]);
    S.step('Sức kháng thiết kế $\\varphi V_n = 0{,}9\\cdot ' + f1(Vn) + ' = ' + f1(phiVn) + '$ kN lớn hơn lực cắt tính toán $V_u = ' + f1(Vu) + '$ kN: <b>đạt</b>.',
      [S.create(bPhi), S.write(tPhi, { delay: 0.4 }), S.create(bU, { delay: 0.8 }), S.write(tU, { delay: 1.2 }), S.fadeIn(ok, { delay: 1.6 })]);
    S.step('<b>Tóm lại:</b> $V_n = V_c + V_s + V_p$ — bê tông, đai và cáp xiên cùng chịu cắt; điều kiện $V_u \\le \\varphi V_n$ với $\\varphi = 0{,}9$.', [S.indicate([bc, bs, bp], { dur: 1.2 })], { wait: 1.5 });
  }
});
