/* Hoạt hình ch10 b6: kiểm toán bệ cọc — uốn tại mép thân trụ, cắt một phương cách dv, chọc thủng cọc góc */
GeoAnim.register('ch10_kiem_toan_be_coc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var s = 3, e = 1, h = 2.0, ds = 0.1, d = h - ds, D = 1.0, colW = 2.4, fc = 30, By = 4.0;
    var Pa = 2262.5, Pb = 2412.5, Pc = 1862.5, Pd = 2012.5;       // phản lực cọc (bài 4): hàng x=1,5 và x=4,5 m
    var dv = Math.max(0.9 * d, 0.72 * h);
    var xf = colW / 2, xs2 = xf + dv;
    var Mu = ((Pa + Pc) * (1.5 - xf) + (Pb + Pd) * (4.5 - xf)) / By;       // kN·m/m
    var Vu = Pb + Pd;                                                      // cọc x=4,5 nằm ngoài mặt cắt II-II
    var Vr = 0.9 * 0.083 * 2 * Math.sqrt(fc) * By * 1000 * dv * 1000 / 1000;   // kN
    var rc = D / 2 + dv / 2;
    var cut = 2 * Math.acos(e / rc), bo = rc * (2 * Math.PI - 2 * cut);        // cọc góc: bị cắt ở 2 mép
    var Vp = 0.9 * 0.126 * Math.sqrt(fc) * bo * 1000 * dv * 1000 / 1000;
    var k = 0.6, cx = -3.2, B = 3 * s + 2 * e;
    function X(x) { return cx + k * x; }
    var hc = k * h;
    var cap = S.polygon([[X(-B / 2), 0], [X(B / 2), 0], [X(B / 2), hc], [X(-B / 2), hc]], { color: K.white, fill: K.white, fillOpacity: 0.12, width: 2.5 });
    var col = S.polygon([[X(-xf), hc], [X(xf), hc], [X(xf), hc + 2.0], [X(-xf), hc + 2.0]], { color: K.red, fill: K.red, fillOpacity: 0.2, width: 2.5 });
    var load = S.arrow([X(0), 4.95], [X(0), hc + 2.05], { color: K.red, width: 4 });
    var piles = [], rea = [];
    [-4.5, -1.5, 1.5, 4.5].forEach(function (x) {
      piles.push(S.polygon([[X(x - D / 2), 0], [X(x + D / 2), 0], [X(x + D / 2), -2.6], [X(x - D / 2), -2.6]], { color: K.teal, fill: K.teal, fillOpacity: 0.25, width: 2 }));
      rea.push(S.arrow([X(x), -1.6], [X(x), -0.1], { color: K.green, width: 3.5 }));
    });
    var l1 = S.segment([X(xf), -0.1], [X(xf), hc + 0.1], { color: K.yellow, width: 2.5, dash: 7 });
    var t1 = S.tex([X(xf) + 0.05, hc + 0.55], '\\text{I–I}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var l2 = S.segment([X(xs2), -0.1], [X(xs2), hc + 0.1], { color: K.orange, width: 2.5, dash: 7 });
    var t2 = S.tex([X(xs2) + 0.35, hc + 0.55], '\\text{II–II}', { color: K.orange, size: 0.8 });
    var dvDim = S.segment([X(xf), hc + 0.25], [X(xs2), hc + 0.25], { color: K.orange, width: 2 });
    var arm = S.segment([X(xf), -0.45], [X(4.5), -0.45], { color: K.green, width: 2 });
    var tArm = S.tex([X(2.8), -0.8], 'a_i', { color: K.green, size: 0.8 });
    var pL = S.segment([X(4.5 - rc), -0.1], [X(4.5 - rc), hc + 0.1], { color: K.pink, width: 2.5, dash: 7 });
    var pR = S.segment([X(4.5 + rc), -0.1], [X(4.5 + rc), hc + 0.1], { color: K.red, width: 2.5, dash: 7 });
    var tOut = S.text([X(4.5 + rc) + 0.15, hc + 0.55], 'ra ngoài bệ', { color: K.red, anchor: 'left', size: 0.7 });
    var edge = S.indicate;
    var x0 = 1.9, ok = function (v, r) { return v <= r ? '\\le ' : '> '; };
    var f1 = S.tex([x0, 3.6], 'M_u=' + S.fmt(Mu, 0) + '\\ \\text{kN}\\cdot\\text{m/m}', { color: K.yellow, anchor: 'left', size: 0.95 });
    var f1b = S.tex([x0, 2.8], '\\text{chọn }A_s:\\ \\varphi M_n\\ge M_u', { color: K.yellow, anchor: 'left', size: 0.85 });
    var f2 = S.tex([x0, 1.4], 'd_v=' + S.fmt(dv, 2) + '\\ \\text{m}', { color: K.orange, anchor: 'left', size: 0.95 });
    var f2b = S.tex([x0, 0.6], 'V_u=' + S.fmt(Vu, 0) + ok(Vu, Vr) + 'V_r=' + S.fmt(Vr, 0) + '\\ \\text{kN}', { color: K.orange, anchor: 'left', size: 0.85 });
    var f3 = S.tex([x0, -1.0], 'b_o=' + S.fmt(bo, 2) + '\\ \\text{m (đã cắt)}', { color: K.pink, anchor: 'left', size: 0.95 });
    var f3b = S.tex([x0, -1.8], 'P_u=' + S.fmt(Pb, 0) + ok(Pb, Vp) + 'V_r=' + S.fmt(Vp, 0) + '\\ \\text{kN}', { color: K.pink, anchor: 'left', size: 0.85 });
    S.step('Bệ dày $h=2{,}0$ m đỡ thân trụ ở trên, bị các cọc đẩy ngược lên từ dưới. Phản lực mỗi cọc lấy từ bài 4 (cọc hàng ngoài lớn nhất $' + S.fmt(Pb, 0) + '$ kN).', [S.create(cap), S.create(col, { delay: 0.3 }), S.create(load, { delay: 0.6 }), S.lag(piles.map(function (p) { return S.create(p); }), 0.1, 0.8), S.lag(rea.map(function (a) { return S.create(a); }), 0.1, 1.4)]);
    S.step('<b>Uốn:</b> mặt cắt I–I trùng mép thân trụ. Các phản lực cọc nằm ngoài mặt cắt nhân cánh tay đòn $a_i$ cho $M_u=\\sum P_ia_i$, chia cho bề rộng bệ ' + S.fmt(By, 1) + ' m.', [S.create(l1), S.write(t1, { delay: 0.4 }), S.create(arm, { delay: 0.8 }), S.write(tArm, { delay: 1 }), S.write(f1, { delay: 1.2 }), S.write(f1b, { delay: 1.8 })], { wait: 1 });
    S.step('<b>Cắt một phương:</b> mặt cắt II–II cách mặt thân trụ $d_v=\\max(0{,}9d;0{,}72h)=' + S.fmt(dv, 2) + '$ m. Chỉ cọc nằm ngoài mặt cắt (hàng $x=4{,}5$ m) được tính vào $V_u$.', [S.create(l2), S.write(t2, { delay: 0.4 }), S.create(dvDim, { delay: 0.6 }), S.write(f2, { delay: 0.9 }), S.write(f2b, { delay: 1.5 })], { wait: 1 });
    S.step('<b>Chọc thủng</b> quanh cọc góc: chu vi tới hạn cách mép cọc $d_v/2$, bán kính $r_c=' + S.fmt(rc, 2) + '$ m. Tim cọc cách mép bệ chỉ $e=1{,}0$ m nên một phần chu vi ra ngoài bệ và bị loại bỏ.', [S.create(pL), S.create(pR, { delay: 0.3 }), S.fadeIn(tOut, { delay: 0.8 }), S.write(f3, { delay: 1 }), S.write(f3b, { delay: 1.6 })], { wait: 1 });
    S.step('Cắt một phương và chọc thủng đều đạt ($V_u<V_r$, $P_u<V_r$); thép chịu uốn chọn sao cho $\\varphi M_n\\ge M_u$. Nếu không đạt, tăng $h$ (hiệu quả nhất cho cắt, chọc thủng) hoặc tăng cốt thép.', [S.indicate([f1b, f2b, f3b])]);
  }
});
