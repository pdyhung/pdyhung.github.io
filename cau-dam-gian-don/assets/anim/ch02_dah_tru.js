/* Hoạt hình ch02 bài 4: đường ảnh hưởng phản lực trụ giữa hai nhịp, xếp xe bất lợi */
GeoAnim.register('ch02_dah_tru', {
  bbox: [-9, 5.5, 9, -5.5],
  build: function (S, K) {
    var L = 32.4, sx = 0.25, f = function (v, d) { return S.fmt(v, d); };
    var P = [35, 145, 145], off = [0, 4.3, 8.6];
    function il(x) { return Math.max(0, 1 - Math.abs(x) / L); }
    function R(u) { var r = 0; for (var i = 0; i < 3; i++) r += P[i] * il(u + off[i]); return r; }
    var bu = 0, bR = -1;
    for (var u = -L - 9; u <= L; u += 0.01) { var r = R(u); if (r > bR) { bR = r; bu = u; } }
    var mLn = 9.3 * L, Rim = 1.33 * bR + mLn;
    var uu = S.value(-33), yB = 0.4, b0 = -3.6, h = 2.4;

    var beam = S.polygon([[-8.1, 0], [8.1, 0], [8.1, yB], [-8.1, yB]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2.5 });
    var sup = [-8.1, 0, 8.1].map(function (x) { return S.polygon([[x, 0], [x - 0.35, -0.7], [x + 0.35, -0.7]], { color: K.white, width: 2 }); });
    var tL = S.tex([-4.05, 1.5], 'L = 32{,}4\\ \\text{m}', { color: K.muted, size: 0.85 });
    var tR = S.tex([4.05, 1.5], 'L = 32{,}4\\ \\text{m}', { color: K.muted, size: 0.85 });
    var tP = S.tex([-0.9, -1.05], '\\text{trụ}', { color: K.muted, size: 0.8 });
    var ilT = S.polygon([[-8.1, b0], [8.1, b0], [0, b0 + h]], { color: K.purple, fill: K.purple, fillOpacity: 0.2, width: 2.5 });
    var il1 = S.tex([0.5, b0 + h + 0.5], '1', { color: K.purple, size: 0.9, anchor: 'left' });
    var ilN = S.tex([6.5, b0 + 1.3], '\\text{ĐAH } R_{tru}', { color: K.purple, size: 0.85 });
    var arrs = [], labs = [], drops = [];
    P.forEach(function (p, i) {
      var hh = 0.014 * p + 0.3, px = function () { return (uu.s.v + off[i]) * sx; };
      arrs.push(S.arrow(function () { return [px(), yB + hh]; }, function () { return [px(), yB + 0.02]; }, { color: K.orange, width: 4 }));
      labs.push(S.tex(function () { return [px(), yB + hh + 0.5]; }, String(p), { color: K.orange, size: 0.8 }));
      drops.push(S.segment(function () { return [px(), 0]; }, function () { return [px(), b0 + h * il(uu.s.v + off[i])]; }, { color: K.yellow, dash: 5, width: 1.5, visible: function () { return Math.abs(px()) < 8.1; } }));
    });
    var vehicle = arrs.concat(labs);
    var live = S.tex([0, -4.6], function () { return 'R_{tru} = \\sum P_i y_i = ' + f(R(uu.s.v), 1) + '\\ \\text{kN}'; }, { color: K.yellow, size: 1 });
    var lane = S.polygon([[-8.1, yB], [8.1, yB], [8.1, yB + 0.7], [-8.1, yB + 0.7]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var laneT = S.tex([0, 3.9], 'q = 9{,}3\\ \\text{kN/m}\\ \\to\\ 9{,}3\\cdot L = ' + f(mLn, 1) + '\\ \\text{kN}', { color: K.blue, size: 0.95 });
    var truckT = S.tex([0, 4.7], '145 + (145 + 35)\\left(1 - \\tfrac{4{,}3}{32{,}4}\\right) = ' + f(bR, 1) + '\\ \\text{kN}', { color: K.orange, size: 0.9 });
    var resT = S.tex([0, -4.6], 'R = 1{,}33\\cdot ' + f(bR, 1) + ' + ' + f(mLn, 1) + ' = ' + f(Rim, 1) + '\\ \\text{kN}', { color: K.yellow, size: 1.05 });

    S.step('Trụ giữa nhận phản lực của <b>cả hai nhịp</b> giản đơn kề nhau, mỗi nhịp $32{,}4$ m.',
      [S.create([beam].concat(sup)), S.write([tL, tR], { delay: 0.8 }), S.fadeIn(tP, { delay: 1 })]);
    S.step('<b>Đường ảnh hưởng</b> phản lực trụ là tam giác trải trên hai nhịp: bằng $1$ tại trụ, giảm tuyến tính về $0$ ở hai đầu ngoài.',
      [S.create(ilT), S.fadeIn([il1, ilN], { delay: 1 })]);
    S.step('Cho xe tải chạy qua: $R = \\sum P_i y_i$ thay đổi theo vị trí. Đọc tung độ $y_i$ dưới từng trục.',
      [S.fadeIn(vehicle), S.fadeIn(drops, { delay: 0.3 }), S.fadeIn(live, { delay: 0.3 }), S.set(uu, { v: 14, dur: 4, delay: 0.8, ease: 'inOut' }), S.set(uu, { v: bu, dur: 2.5, delay: 5, ease: 'inOut' })], { wait: 1 });
    S.step('Bất lợi nhất khi trục $145$ kN nằm trên trụ, các trục còn lại vắt sang hai nhịp: $R = ' + f(bR, 1) + '$ kN.',
      [S.write(truckT, { delay: 0.2 }), S.indicate(arrs[1], { delay: 0.6 })], { wait: 1 });
    S.step('Tải trọng làn đặt kín cả hai nhịp; diện tích ĐAH (tam giác đáy $2L$, cao $1$) bằng $L$, nên làn cho $9{,}3\\cdot 32{,}4 = ' + f(mLn, 1) + '$ kN.',
      [S.create(lane), S.write(laneT, { delay: 0.6 })]);
    S.step('Nhân xung kích cho xe rồi cộng làn: $R_{LL+IM} = 1{,}33\\cdot ' + f(bR, 1) + ' + ' + f(mLn, 1) + ' = ' + f(Rim, 1) + '$ kN. Số này dùng tính trụ ở Chương 9.',
      [S.fadeOut(live, { dur: 0.3 }), S.write(resT, { delay: 0.4 }), S.indicate(resT, { delay: 1.6 })], { wait: 1.5 });
  }
});
