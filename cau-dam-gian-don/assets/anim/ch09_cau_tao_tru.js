/* Hoạt hình ch09 bài 1: cấu tạo trụ thân đặc, trụ khung, trọng lượng và độ mảnh */
GeoAnim.register('ch09_cau_tao_tru', {
  bbox: [-8.5, 7.6, 8.5, -4.2],
  build: function (S, K) {
    var k = 0.6, cx = -3.4;
    function R(x0, x1, y0, y1) { return [[cx + x0 * k, y0 * k], [cx + x1 * k, y0 * k], [cx + x1 * k, y1 * k], [cx + x0 * k, y1 * k]]; }
    var Lx = 10, Bx = 1.6, hx = 1.5, a = 7, b = 1.4, H = 7;
    var Vxm = Lx * Bx * hx, Wxm = 25 * Vxm;
    var rr = b / 2, x0 = (a - b) / 2, As = Math.PI * rr * rr / 2;
    var A = (a - b) * b + Math.PI * rr * rr;
    var It = b * Math.pow(a - b, 3) / 12 + 2 * (Math.PI * Math.pow(rr, 4) / 8 + As * x0 * x0 + 2 * As * x0 * 4 * rr / (3 * Math.PI));
    var Il = (a - b) * Math.pow(b, 3) / 12 + Math.PI * Math.pow(rr, 4) / 4;
    var Wt = 25 * A * H, Lu = H + hx;
    var slt = 2.1 * Lu / Math.sqrt(It / A), sll = 2.1 * Lu / Math.sqrt(Il / A);
    var L = 32.4, Rdc = (5 * 13.84 + 0.2 * 11 * 25 + 15) * L, Rdw = 0.075 * 22.5 * 8 * L;
    var Rtr = 145 + 180 * (1 - 4.3 / L), Rll = 2 * (1.33 * Rtr + 9.3 * L), Rtot = Rdc + Rdw + Rll;
    var f0 = function (x) { return S.fmt(Math.round(x), 0); };
    var f2 = function (x) { return S.fmt(x, 2); };

    var xs = [-4.4, -2.2, 0, 2.2, 4.4];
    var pile = [-3, -1, 1, 3].map(function (x) { return S.polygon(R(x - 0.3, x + 0.3, -6, -2), { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 2 }); });
    var cap = S.polygon(R(-4, 4, -2, 0), { color: K.teal, fill: K.teal, fillOpacity: 0.2, width: 3 });
    var stem = S.polygon(R(-3.5, 3.5, 0, 7), { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var col1 = S.polygon(R(-3.1, -1.5, 0, 7), { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var col2 = S.polygon(R(1.5, 3.1, 0, 7), { color: K.green, fill: K.green, fillOpacity: 0.2, width: 3 });
    var xm = S.polygon(R(-5, 5, 7, 8.5), { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 3 });
    var ped = xs.map(function (x) { return S.polygon(R(x - 0.3, x + 0.3, 8.5, 8.7), { color: K.white, fill: K.white, fillOpacity: 0.5, width: 1.5 }); });
    var gir = xs.map(function (x) { return S.polygon(R(x - 0.5, x + 0.5, 8.7, 10.35), { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 }); });
    var arr = xs.map(function (x) { return S.arrow([cx + x * k, 7.35], [cx + x * k, 6.4], { color: K.yellow, width: 3 }); });
    var flow = [S.arrow([cx, 5.6], [cx, 0.3], { color: K.yellow, width: 4 }), S.arrow([cx, 0.1], [cx, -3.9], { color: K.yellow, width: 4 })];

    var lx = 0.9;
    var lbBed = S.text([lx, -0.6], '<b>Bệ trụ</b> trên cọc', { color: K.teal, anchor: 'left', size: 0.95 });
    var lbStem = S.text([lx, 2.1], '<b>Thân trụ</b> 7,0 × 1,4 m, cao 7,0 m', { color: K.green, anchor: 'left', size: 0.95 });
    var lbCap = S.text([lx, 4.65], '<b>Xà mũ</b> 10,0 × 1,6 × 1,5 m', { color: K.orange, anchor: 'left', size: 0.95 });
    var lbBr = S.text([lx, 5.45], '<b>Đá kê gối</b> + gối cầu', { color: K.white, anchor: 'left', size: 0.95 });
    var lbG = S.text([lx, 6.15], '5 dầm của một nhịp', { color: K.blue, anchor: 'left', size: 0.95 });
    var eqV = S.tex([4.7, 3.6], 'V = 10{,}0\\cdot 1{,}6\\cdot 1{,}5 = ' + f0(Vxm) + '\\ \\text{m}^3', { color: K.orange, size: 0.85 });
    var eqW = S.tex([4.7, 3.0], 'W_{xm} = 25\\cdot ' + f0(Vxm) + ' = ' + f0(Wxm) + '\\ \\text{kN}', { color: K.orange, size: 0.9 });
    var eqR = S.tex([4.7, 7.1], 'R \\approx ' + f0(Rtot) + '\\ \\text{kN}', { color: K.yellow, size: 1 });
    var eqA = S.tex([4.7, 1.2], 'A = ' + f2(A) + '\\ \\text{m}^2,\\ W_t = ' + f0(Wt) + '\\ \\text{kN}', { color: K.green, size: 0.85 });
    var sl1 = S.tex([4.7, 3.3], '\\dfrac{KL_u}{r}\\Big|_{\\text{ngang}} = ' + S.fmt(slt, 1) + ' < 22', { color: K.green, size: 0.9 });
    var sl2 = S.tex([4.7, 2.2], '\\dfrac{KL_u}{r}\\Big|_{\\text{dọc}} = ' + S.fmt(sll, 1) + ' > 22', { color: K.red, size: 0.9 });
    var lbFr = S.text([lx, 3.9], '<b>Trụ khung</b>: hai cột tròn', { color: K.green, anchor: 'left', size: 0.95 });
    var lbHalf = S.tex([4.7, 2.5], 'R/2 \\approx ' + f0(Rtot / 2) + '\\ \\text{kN mỗi cột}', { color: K.yellow, size: 0.9 });
    var res = S.text([4.7, -2.2], 'Gom lực → một thân → bệ → cọc', { color: K.yellow, size: 1 });

    S.step('Nhìn trụ từ phía dọc cầu: dưới cùng là <b>cọc</b> và <b>bệ trụ</b>, đỡ cả công trình phía trên.',
      [S.lag(S.create(pile, { dur: 0.8 }), 0.15), S.create(cap, { delay: 0.6 }), S.fadeIn(lbBed, { delay: 1.2 })]);
    S.step('Trên bệ là <b>thân trụ</b> đặc, đầu bo tròn, chịu nén lệch tâm theo hai phương.',
      [S.create(stem, { dur: 1.2 }), S.fadeIn(lbStem, { delay: 0.8 })]);
    S.step('Đỉnh thân là <b>xà mũ</b> $10{,}0 \\times 1{,}6 \\times 1{,}5$ m: thể tích ' + f0(Vxm) + ' m³, nặng ' + f0(Wxm) + ' kN.',
      [S.create(xm, { dur: 1 }), S.fadeIn(lbCap, { delay: 0.6 }), S.write(eqV, { delay: 1.2 }), S.write(eqW, { delay: 2.2 })]);
    S.step('Trên xà mũ là <b>đá kê gối</b> và gối, rồi 5 dầm của nhịp. Mỗi dầm một gối.',
      [S.lag(S.fadeIn(ped, { shift: [0, 0.3] }), 0.1), S.lag(S.fadeIn(gir, { shift: [0, 0.3] }), 0.1, 0.5), S.fadeIn(lbBr, { delay: 0.6 }), S.fadeIn(lbG, { delay: 1 })]);
    S.step('Hai nhịp kề nhau dồn xuống: tĩnh tải ' + f0(Rdc + Rdw) + ' kN cộng hoạt tải ' + f0(Rll) + ' kN, tổng khoảng <b>' + f0(Rtot) + ' kN</b>.',
      [S.fadeOut([eqV, eqW], { dur: 0.4 }), S.lag(S.create(arr), 0.12), S.write(eqR, { delay: 1 })]);
    S.step('Lực đi theo một đường: gối $\\to$ xà mũ $\\to$ thân trụ $\\to$ bệ $\\to$ cọc. Thân trụ chịu nén lớn nhất.',
      [S.create(flow[0], { dur: 1.2 }), S.create(flow[1], { dur: 1.2, delay: 1 }), S.indicate(stem, { delay: 0.8 }), S.write(eqA, { delay: 1.2 })]);
    S.step('Đổi thân đặc bằng <b>trụ khung</b>: hai cột tròn dưới xà mũ, mỗi cột nhận một nửa lực.',
      [S.fadeOut([stem, lbStem, eqA], { dur: 0.6 }), S.fadeOut(flow, { dur: 0.6 }), S.fadeIn([col1, col2], { delay: 0.5 }), S.fadeIn(lbFr, { delay: 0.8 }), S.write(lbHalf, { delay: 1.2 })]);
    S.step('Thân trụ đặc: độ mảnh $\\dfrac{KL_u}{r}$ với $K = 2{,}1$, $L_u = 8{,}5$ m. Phương ngang cầu thì thấp, phương dọc cầu (mỏng 1,4 m) vượt 22 nên phải xét độ mảnh.',
      [S.fadeOut([col1, col2, lbFr, lbHalf], { dur: 0.5 }), S.fadeIn(stem, { delay: 0.4 }), S.write(sl1, { delay: 0.8 }), S.write(sl2, { delay: 2 })], { wait: 1 });
    S.step('<b>Tổng kết:</b> gối $\\to$ xà mũ $\\to$ thân $\\to$ bệ $\\to$ cọc; thân đặc hợp sông có dòng chảy, trụ khung hợp cầu cạn; kiểm $\\dfrac{KL_u}{r}$ theo từng phương.',
      [S.fadeOut([eqR, sl1, sl2], { dur: 0.4 }), S.fadeIn(res, { delay: 0.4 }), S.indicate([xm, stem, cap], { delay: 0.8, dur: 1.2 })], { wait: 1.5 });
  }
});
