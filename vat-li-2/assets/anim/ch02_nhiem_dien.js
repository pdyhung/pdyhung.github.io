/* Hoạt hình ch02 bài 2: nhiễm điện — bảo toàn điện tích, hưởng ứng, hai quả cầu giống nhau chạm nhau */
GeoAnim.register('ch02_nhiem_dien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var i, k;
    // ---- Pha 1: quả cầu trung hòa ----
    var ball = S.circle([0, 0], 2.2, { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var pos0 = [[-1.0, 0.9], [1.0, 0.9], [-1.0, -0.9], [1.0, -0.9], [0, 0], [-1.5, 0], [1.5, 0], [0, 1.4]];
    var plus0 = [], minus0 = [];
    for (i = 0; i < pos0.length; i++) {
      plus0.push(S.point(pos0[i], { color: K.red, r: 8 }));
      minus0.push(S.point([pos0[i][0] + 0.38, pos0[i][1] - 0.3], { color: K.blue, r: 6 }));
    }
    var q0 = S.tex([0, -3.4], 'q = 8e - 8e = 0', { color: K.white, size: 1.1 });
    // ---- Pha 2: cọ xát ----
    var cA = [-3.8, 0.2], cB = [3.8, 0.2];
    var bA = S.circle(cA, 2.1, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.06 });
    var bB = S.circle(cB, 2.1, { color: K.white, width: 3, fill: K.white, fillOpacity: 0.06 });
    var rp = [[-0.9, 0.6], [0.9, 0.6], [0, -0.9]];
    var plA = [], plB = [], el = [], elB0 = [];
    for (i = 0; i < 3; i++) {
      plA.push(S.point([cA[0] + rp[i][0], cA[1] + rp[i][1]], { color: K.red, r: 8 }));
      plB.push(S.point([cB[0] + rp[i][0], cB[1] + rp[i][1]], { color: K.red, r: 8 }));
    }
    var u = S.value(0);   // tiến độ chuyển electron
    var ePos = [[-0.5, 0.0], [0.5, 0.0], [0, 1.2]];   // vị trí electron trong quả cầu
    var eA = [], eB = [];
    for (i = 0; i < 3; i++) {   // electron bị chuyển sang B: i = 0,1 ; electron thứ 3 ở lại
      (function (i) {
        var from = [cA[0] + ePos[i][0], cA[1] + ePos[i][1] - 0.4];
        var to = [cB[0] + [-0.5, 0.5][i % 2] , cB[1] + (i === 0 ? 0.0 : 0.0) - 0.4 + (i === 0 ? -0.9 : 0.8)];
        if (i < 2) eA.push(S.point(function () { var s = u.s.v; return [from[0] + (to[0] - from[0]) * s, from[1] + (to[1] - from[1]) * s + 1.0 * Math.sin(Math.PI * s)]; }, { color: K.blue, r: 7 }));
        else eA.push(S.point(from, { color: K.blue, r: 7 }));
      })(i);
      eB.push(S.point([cB[0] + ePos[i][0] * 1.4 - (i === 2 ? 0 : 0), cB[1] + ePos[i][1] * 0.0 + 1.0 - i * 0.0 - (i === 0 ? 0.2 : 0)], { color: K.blue, r: 7 }));
    }
    // (electron riêng của B: 3 hạt, ở vị trí cố định dưới các proton)
    eB = [S.point([cB[0] - 1.1, cB[1] - 0.2], { color: K.blue, r: 7 }), S.point([cB[0] + 1.1, cB[1] - 0.2], { color: K.blue, r: 7 }), S.point([cB[0] + 0.6, cB[1] + 1.4], { color: K.blue, r: 7 })];
    var nA = function () { return Math.round(3 - 2 * u.s.v); };
    var qa = S.tex([cA[0], -2.9], function () { var q = 3 - nA(); return 'q_A = ' + (q > 0 ? '+' : '') + q + 'e'; }, { color: K.red, size: 1.0 });
    var qb = S.tex([cB[0], -2.9], function () { var q = 3 - (3 + Math.round(2 * u.s.v)); return 'q_B = ' + (q > 0 ? '+' : '') + q + 'e'; }, { color: K.blue, size: 1.0 });
    var tot = S.tex([0, -4.2], function () { var a = 3 - nA(), b = -Math.round(2 * u.s.v); return 'q_A + q_B = ' + (a + b); }, { color: K.yellow, size: 1.2 });
    var cap = S.text([-3.8, 3.1], 'vật A', { color: K.white }), cap2 = S.text([3.8, 3.1], 'vật B', { color: K.white });
    // ---- Pha 3: hưởng ứng ----
    var Qp = S.point([-5.8, 0], { color: K.red, r: 14, label: '+Q', labelDir: [0, 1.0] });
    var cd = [1.8, 0];
    var body = S.polygon(S.circlePts(cd, 2.7, 0, 2 * Math.PI, 60), { color: K.white, width: 3, fill: K.white, fillOpacity: 0.06 });
    var w = S.value(0);   // electron dồn về phía điện tích dương
    var el3 = [], pl3 = [], rows = [1.2, 0.4, -0.4, -1.2];
    for (i = 0; i < 4; i++) {
      (function (i) {
        el3.push(S.point(function () { return [cd[0] + 0.7 - 1.7 * w.s.v + (i % 2 ? 0.7 : -0.1), cd[1] + rows[i]]; }, { color: K.blue, r: 7 }));
        pl3.push(S.point([cd[0] + 0.7 + (i % 2 ? 0.7 : -0.1) - 0.0 + 0.25 - 0.25, cd[1] + rows[i]], { color: K.red, r: 6, }));
      })(i);
    }
    var lab3 = S.tex([cd[0], -3.6], '\\text{vật dẫn trung hòa: tổng điện tích vẫn bằng }0', { color: K.white, size: 0.9 });
    var near = S.tex([cd[0] - 2.2, 3.4], '\\text{âm}', { color: K.blue, size: 0.9 });
    var far = S.tex([cd[0] + 2.2, 3.4], '\\text{dương}', { color: K.red, size: 0.9 });
    var fa = S.arrow([-5.0, 0], [-3.4, 0], { color: K.yellow, width: 3 });
    // ---- Pha 4: hai quả cầu giống nhau chạm nhau ----
    var sx = S.value(3.6), tv = S.value(0);   // tâm cách gốc; tv: phần điện tích đã chia
    var Qa = function () { return 6 - 3 * tv.s.v; }, Qb = function () { return 3 * tv.s.v; };
    var S1 = S.circle(function () { return [-sx.s.v, 0]; }, 1.7, { color: K.red, width: 3, fill: K.red, fillOpacity: 0.12 });
    var S2 = S.circle(function () { return [sx.s.v, 0]; }, 1.7, { color: function () { return Qb() > 0.01 ? K.red : K.white; }, width: 3, fill: K.red, fillOpacity: 0.06 });
    var T1 = S.tex(function () { return [-sx.s.v, 0]; }, function () { var q = Qa(); return '+' + S.fmt(q, 1) + '\\ \\mu C'; }, { color: K.white, size: 1.0 });
    var T2 = S.tex(function () { return [sx.s.v, 0]; }, function () { var q = Qb(); return (q > 0.01 ? '+' : '') + S.fmt(q, 1) + '\\ \\mu C'; }, { color: K.white, size: 1.0 });
    var formula = S.tex([0, -3.3], "q_1' = q_2' = \\dfrac{q_1 + q_2}{2} = \\dfrac{6 + 0}{2} = 3\\ \\mu C", { color: K.yellow, size: 1.2 });
    var cons = S.tex([0, 3.6], '\\text{Tổng điện tích: } q_1 + q_2 = 6\\ \\mu C \\text{ trước và sau}', { color: K.white, size: 1.0 });
    var arr = S.arrow([-0.6, 2.2], [0.6, 2.2], { color: K.yellow, width: 3 });
    var fin = S.tex([0, -4.4], 'q = ne,\\quad \\sum q \\ \\text{không đổi}', { color: K.yellow, size: 1.2 });

    S.step('Một vật <b>trung hòa</b> có số điện tích dương (proton) bằng số điện tích âm (electron): tổng điện tích $q = 0$.',
      [S.create(ball), S.lag(S.fadeIn(plus0, { scale: 0.2 }), 0.08, 0.5), S.lag(S.fadeIn(minus0, { scale: 0.2 }), 0.08, 1.0), S.write(q0, { delay: 1.6 })]);
    S.step('<b>Cọ xát</b> hai vật A và B vào nhau: electron (âm) di chuyển từ A sang B, còn proton đứng yên.',
      [S.fadeOut([ball, q0].concat(plus0, minus0), { dur: 0.5 }), S.create([bA, bB], { delay: 0.6 }), S.fadeIn(plA.concat(plB, eA, eB), { delay: 0.9, scale: 0.2 }),
       S.fadeIn([cap, cap2], { delay: 1 }), S.write([qa, qb], { delay: 1.4 })]);
    S.step('Vật A mất $2$ electron nên mang điện <b>dương</b>; vật B nhận thêm $2$ electron nên mang điện <b>âm</b>.',
      [S.set(u, { v: 1, dur: 2.5, ease: 'inOut' }), S.write(tot, { delay: 1.5 })]);
    S.step('<b>Bảo toàn điện tích:</b> tổng đại số điện tích của hệ cô lập luôn không đổi. Điện tích chỉ chuyển từ vật này sang vật khác.',
      [S.indicate(tot, { dur: 1.2 })], { wait: 0.8 });
    S.step('<b>Hưởng ứng:</b> đưa điện tích $+Q$ lại gần một vật dẫn trung hòa. Electron tự do bị hút về phía gần.',
      [S.fadeOut([bA, bB, cap, cap2, qa, qb, tot].concat(plA, plB, eA, eB), { dur: 0.6 }), S.fadeIn(Qp, { delay: 0.7 }), S.create(body, { delay: 0.7 }),
       S.fadeIn(el3.concat(pl3), { delay: 1.3, scale: 0.2 }), S.create(fa, { delay: 1.8 }), S.set(w, { v: 1, dur: 2.5, delay: 2.4, ease: 'inOut' })]);
    S.step('Đầu gần mang điện <b>âm</b>, đầu xa mang điện <b>dương</b>, nhưng tổng điện tích của vật vẫn bằng $0$.',
      [S.fadeIn([near, far]), S.write(lab3, { delay: 0.6 })]);
    S.step('Hai quả cầu kim loại <b>giống nhau</b>: $q_1 = +6\\ \\mu$C và $q_2 = 0$. Cho chúng chạm nhau.',
      [S.fadeOut([Qp, body, fa, near, far, lab3].concat(el3, pl3), { dur: 0.6 }), S.create([S1, S2], { delay: 0.7 }), S.fadeIn([T1, T2], { delay: 1.0 }),
       S.set(sx, { v: 1.7, dur: 2, delay: 2, ease: 'inOut' })]);
    S.step('Điện tích chia đều cho hai quả cầu: mỗi quả mang $\\dfrac{q_1 + q_2}{2} = 3\\ \\mu$C.',
      [S.fadeIn(arr), S.set(tv, { v: 1, dur: 2.5, ease: 'inOut' }), S.write(formula, { delay: 1 })]);
    S.step('Tách ra: mỗi quả giữ $3\\ \\mu$C. Tổng vẫn là $6\\ \\mu$C, đúng định luật bảo toàn điện tích.',
      [S.fadeOut(arr, { dur: 0.4 }), S.set(sx, { v: 3.6, dur: 2, ease: 'inOut' }), S.write(cons, { delay: 1.2 })]);
    S.step('<b>Tổng kết:</b> điện tích bị lượng tử hóa $q = ne$ và luôn được bảo toàn: nhiễm điện chỉ là sự dịch chuyển electron.',
      [S.write(fin), S.indicate(fin, { delay: 1 })], { wait: 1.5 });
  }
});
