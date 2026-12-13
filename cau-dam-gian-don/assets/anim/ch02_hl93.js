/* Hoạt hình ch02 bài 2: HL-93 — xe tải, xe hai trục, tải trọng làn; tìm vị trí xếp xe làm mô men giữa nhịp lớn nhất */
GeoAnim.register('ch02_hl93', {
  bbox: [-2.8, 8.2, 20.8, -6.4],
  build: function (S, K) {
    var L = 32.4, X = 18, sx = X / L, f = function (v, d) { return S.fmt(v, d); };
    var truck = { P: [145, 145, 35], off: [0, 4.3, 8.6] }, tandem = { P: [110, 110], off: [0, 1.2] };
    function il(x) { return x <= L / 2 ? x / 2 : (L - x) / 2; }
    function mom(v, u) { var m = 0; for (var i = 0; i < v.P.length; i++) m += v.P[i] * il(u + v.off[i]); return m; }
    function best(v) {
      var span = v.off[v.off.length - 1], bu = 0, bm = -1;
      for (var u = 0; u <= L - span; u += 0.01) { var m = mom(v, u); if (m > bm) { bm = m; bu = u; } }
      return { u: bu, m: bm };
    }
    var bT = best(truck), bD = best(tandem), mLane = 9.3 * L * L / 8;
    var uu = S.value(0);
    var yB = 0.3, baseIL = -2.6, hIL = 2.6;

    var beam = S.polygon([[0, -0.6], [X, -0.6], [X, yB], [0, yB]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2.5 });
    var supA = S.polygon([[0, -0.6], [-0.5, -1.4], [0.5, -1.4]], { color: K.white, width: 2 });
    var supB = S.polygon([[X, -0.6], [X - 0.5, -1.4], [X + 0.5, -1.4]], { color: K.white, width: 2 });
    function vehicle(v, col, name) {
      var arrs = [], labs = [], hs = [];
      v.P.forEach(function (P, i) {
        var h = 0.014 * P + 0.3;
        var px = function () { return (uu.s.v + v.off[i]) * sx; };
        arrs.push(S.arrow(function () { return [px(), yB + h]; }, function () { return [px(), yB + 0.02]; }, { color: col, width: 4 }));
        labs.push(S.tex(function () { return [px(), yB + h + 0.55]; }, String(P), { color: col, size: 0.85 }));
      });
      return arrs.concat(labs);
    }
    var vT = vehicle(truck, K.orange), vD = vehicle(tandem, K.green);
    var dimT = S.tex([X / 2, 6.7], '35 + 145 + 145 = 325\\ \\text{kN}', { color: K.orange, size: 0.95 });
    var dimT2 = S.tex([X / 2, 5.8], 'd_1 = 4{,}3\\ \\text{m},\\quad d_2 = 4{,}3 \\div 9{,}0\\ \\text{m}', { color: K.muted, size: 0.8 });
    var dimD = S.tex([X / 2, 6.7], '110 + 110 = 220\\ \\text{kN},\\quad d = 1{,}2\\ \\text{m}', { color: K.green, size: 0.95 });
    var ilTri = S.polygon([[0, baseIL], [X, baseIL], [X / 2, baseIL + hIL]], { color: K.purple, fill: K.purple, fillOpacity: 0.2, width: 2.5 });
    var ilTxt = S.tex([X + 0.4, baseIL + hIL - 0.2], '\\text{ĐAH } M_{L/2}', { color: K.purple, size: 0.8, anchor: 'left' });
    var ilPk = S.tex([X / 2 + 0.3, baseIL + hIL + 0.3], 'L/4', { color: K.purple, size: 0.75, anchor: 'left' });
    var cur = null;
    var live = S.tex([X / 2, -5.6], function () {
      var v = cur === 'D' ? tandem : truck;
      return 'M_{L/2} = ' + f(mom(v, uu.s.v), 0) + '\\ \\text{kN}\\!\\cdot\\!\\text{m}';
    }, { color: K.yellow, size: 1.05 });
    var drops = [];
    function dropsFor(v) {
      var a = [];
      v.P.forEach(function (P, i) {
        var xx = function () { return (uu.s.v + v.off[i]) * sx; };
        a.push(S.segment(function () { return [xx(), yB]; }, function () { return [xx(), baseIL + il(uu.s.v + v.off[i]) / (L / 4) * hIL]; }, { color: K.yellow, dash: 5, width: 1.5 }));
      });
      return a;
    }
    var dT = dropsFor(truck), dD = dropsFor(tandem);
    var lane = S.polygon([[0, yB], [X, yB], [X, yB + 1.1], [0, yB + 1.1]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var laneArr = [];
    for (var i = 0; i <= 12; i++) laneArr.push(S.arrow([X * i / 12, yB + 1.1], [X * i / 12, yB + 0.03], { color: K.blue, width: 1.8 }));
    var laneTxt = S.tex([X / 2, 2.95], 'q = 9{,}3\\ \\text{kN/m}', { color: K.blue, size: 0.95 });
    var laneM = S.tex([X / 2, -5.6], 'M_{làn} = \\dfrac{9{,}3\\,L^2}{8} = ' + f(mLane, 0) + '\\ \\text{kN}\\!\\cdot\\!\\text{m}', { color: K.blue, size: 0.95 });
    var res = S.tex([X / 2, 7.4], 'E = \\max(E_{xe\\ tải},\\,E_{xe\\ hai\\ trục}) + E_{làn}', { color: K.yellow, size: 1 });
    var resN = S.tex([X / 2, -5.6], 'M = ' + f(bT.m, 0) + ' + ' + f(mLane, 0) + ' = ' + f(bT.m + mLane, 0) + '\\ \\text{kN}\\!\\cdot\\!\\text{m}', { color: K.yellow, size: 1.05 });
    var cmp = S.tex([X / 2, -4.7], f(bT.m, 0) + ' > ' + f(bD.m, 0), { color: K.muted, size: 0.85 });
    var cmp2 = S.tex([X / 2, 6.8], 'M_{xe\\ tải} = ' + f(bT.m, 0) + '\\ >\\ M_{hai\\ trục} = ' + f(bD.m, 0), { color: K.orange, size: 0.95 });

    S.step('Xe cộ thật rất đa dạng, nên tiêu chuẩn dùng mô hình <b>HL-93</b>. Thứ nhất là <b>xe tải thiết kế</b>: ba trục $35$, $145$, $145$ kN, tổng $325$ kN.',
      [S.create([beam, supA, supB]), S.lag(S.fadeIn(vT, { shift: [0, 0.8] }), 0.15, 0.6), S.write(dimT, { delay: 1 }), S.write(dimT2, { delay: 1.4 })]);
    S.step('Thứ hai là <b>xe hai trục</b>: hai trục $110$ kN cách nhau $1{,}2$ m, tổng $220$ kN. Mỗi lần chỉ lấy loại gây nội lực lớn hơn.',
      [S.fadeOut(vT, { dur: 0.4 }), S.fadeOut([dimT, dimT2], { dur: 0.4 }), S.lag(S.fadeIn(vD, { shift: [0, 0.8] }), 0.15, 0.5), S.write(dimD, { delay: 0.9 })]);
    S.step('Xe nằm ở đâu thì mô men giữa nhịp lớn nhất? Ta cho xe tải chạy dọc dầm và đọc mô men từ <b>đường ảnh hưởng</b> (tam giác tím).',
      [S.fadeOut(vD, { dur: 0.3 }), S.fadeOut(dimD, { dur: 0.3 }), S.fadeIn(vT, { delay: 0.3 }), S.create(ilTri, { delay: 0.4 }), S.fadeIn([ilTxt, ilPk], { delay: 1 }), S.fadeIn(dT, { delay: 1 }), S.fadeIn(live, { delay: 1 }),
       S.set(uu, { v: 0.001, dur: 0.01 }), S.tween(function () { }, { dur: 0.1 })]);
    S.step('Kéo xe qua lại: $M_{L/2} = \\sum P_i y_i$ đổi liên tục. Lớn nhất khi trục nặng đứng gần đỉnh tam giác: $M_{xe\\ tải} = ' + f(bT.m, 0) + '$ kN·m.',
      [S.set(uu, { v: L - 8.6, dur: 3, ease: 'inOut' }), S.set(uu, { v: bT.u, dur: 2.5, delay: 3.1, ease: 'inOut' })], { wait: 1 });
    S.step('Làm tương tự với xe hai trục: $M_{hai\\ trục} = ' + f(bD.m, 0) + '$ kN·m, nhỏ hơn, nên ở nhịp ' + f(L, 1) + ' m xe tải chi phối.',
      [S.fadeOut(vT, { dur: 0.3 }), S.fadeOut(dT, { dur: 0.3 }), S.set(uu, { v: bD.u, dur: 0.01, delay: 0.3 }), S.tween(function () { cur = 'D'; }, { dur: 0.05, delay: 0.3 }),
       S.fadeIn(vD, { delay: 0.4 }), S.fadeIn(dD, { delay: 0.4 }), S.write(cmp2, { delay: 1 })], { wait: 1.5 });
    S.step('Tải trọng <b>làn</b>: $9{,}3$ kN/m rải đều suốt nhịp (xanh dương), cho $M_{làn} = 9{,}3L^2/8 = ' + f(mLane, 0) + '$ kN·m.',
      [S.fadeOut(vD, { dur: 0.3 }), S.fadeOut(dD, { dur: 0.3 }), S.fadeOut([live, cmp2], { dur: 0.3 }), S.create(lane, { delay: 0.3 }), S.lag(S.create(laneArr, { dur: 0.4 }), 0.05, 0.5), S.write(laneTxt, { delay: 0.8 }), S.write(laneM, { delay: 1.2 })]);
    S.step('Ghép lại: nội lực một làn là <b>lớn hơn của hai loại xe, cộng với tải trọng làn</b>: $' + f(bT.m, 0) + ' + ' + f(mLane, 0) + ' = ' + f(bT.m + mLane, 0) + '$ kN·m (chưa kể xung kích).',
      [S.fadeOut(laneM, { dur: 0.3 }), S.fadeIn(vT, { delay: 0.3 }), S.set(uu, { v: bT.u, dur: 0.01 }), S.write(res, { delay: 0.5 }), S.write(resN, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> HL-93 = (xe tải hoặc xe hai trục) + tải trọng làn $9{,}3$ kN/m; xếp tải theo đường ảnh hưởng để tìm vị trí bất lợi.',
      [S.indicate(res, { dur: 1.2 }), S.indicate(resN, { delay: 0.4 })], { wait: 1.5 });
  }
});
