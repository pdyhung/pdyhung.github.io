/* Hoạt hình ch01 bài 5: mặt cắt ngang cầu ví dụ — bề rộng, số làn, bố trí 5 dầm, phần hẫng */
GeoAnim.register('ch01_mat_cat_ngang', {
  bbox: [-1.5, 5.2, 12.5, -3.6],
  build: function (S, K) {
    var f = function (v, d) { return S.fmt(v, d); };
    var parts = [['lan can', 0.5, K.grey], ['lề', 1, K.teal], ['xe chạy', 8, K.orange], ['lề', 1, K.teal], ['lan can', 0.5, K.grey]];
    var B = 0; parts.forEach(function (p) { B += p[1]; });
    var nL = Math.floor(8000 / 3500), nG = 5, Sg = 2.2, de = (B - (nG - 1) * Sg) / 2;
    var deck = S.polygon([[0, 0], [B, 0], [B, 0.2], [0, 0.2]], { color: K.white, fill: K.grey, fillOpacity: 0.5, width: 2.5 });
    var x = 0, segs = [], dims = [];
    parts.forEach(function (p) {
      segs.push(S.polygon([[x, 0.2], [x + p[1], 0.2], [x + p[1], 0.2 + (p[0] === 'lan can' ? 0.7 : 0.08)], [x, 0.2 + (p[0] === 'lan can' ? 0.7 : 0.08)]], { color: p[2], fill: p[2], fillOpacity: 0.55, width: 2 }));
      if (p[0] !== 'lan can') dims.push(S.tex([x + p[1] / 2, 1.5], String(p[1]).replace('.', '{,}'), { color: p[2], size: 0.8 }));
      x += p[1];
    });
    dims.push(S.tex([0.25, 1.5], '0{,}5', { color: K.muted, size: 0.7 }), S.tex([B - 0.25, 1.5], '0{,}5', { color: K.muted, size: 0.7 }));
    var dB = S.segment([0, 2.7], [B, 2.7], { color: K.white, width: 2 });
    var dBa = S.segment([0, 2.5], [0, 2.9], { color: K.white, width: 2 }), dBb = S.segment([B, 2.5], [B, 2.9], { color: K.white, width: 2 });
    var tB = S.tex([B / 2, 3.35], 'B = 0{,}5 + 1 + 8 + 1 + 0{,}5 = ' + f(B, 0) + '\\ \\text{m}', { color: K.white, size: 0.95 });
    var lanes = [], lt = [];
    for (var i = 0; i < nL; i++) {
      var x0 = 1.5 + i * 4;
      lanes.push(S.segment([x0, 0.3], [x0 + 4, 0.3], { color: K.yellow, width: 5 }));
      lt.push(S.tex([x0 + 2, 0.75], '\\text{làn ' + (i + 1) + '}', { color: K.yellow, size: 0.7 }));
    }
    var tL = S.tex([B / 2, 4.3], 'n_{làn} = \\lfloor 8000/3500 \\rfloor = ' + nL, { color: K.yellow, size: 0.95 });
    var gs = [], gx = [];
    for (i = 0; i < nG; i++) {
      var c = de + i * Sg; gx.push(c);
      gs.push(S.polygon([[c - 0.35, 0], [c + 0.35, 0], [c + 0.35, -0.2], [c + 0.1, -0.4], [c + 0.1, -1.3], [c + 0.3, -1.45], [c + 0.3, -1.65], [c - 0.3, -1.65], [c - 0.3, -1.45], [c - 0.1, -1.3], [c - 0.1, -0.4], [c - 0.35, -0.2]], { color: K.blue, fill: K.blue, fillOpacity: 0.45, width: 2.5 }));
    }
    var dS = S.segment([gx[0], -2.2], [gx[1], -2.2], { color: K.blue, width: 2 });
    var dSa = S.segment([gx[0], -2.0], [gx[0], -2.4], { color: K.blue, width: 2 }), dSb = S.segment([gx[1], -2.0], [gx[1], -2.4], { color: K.blue, width: 2 });
    var tS = S.tex([(gx[0] + gx[1]) / 2, -2.8], 'S = 2{,}2', { color: K.blue, size: 0.85 });
    var dE = S.segment([0, -2.2], [gx[0], -2.2], { color: K.green, width: 2 });
    var dEa = S.segment([0, -2.0], [0, -2.4], { color: K.green, width: 2 }), dEb = S.segment([gx[0], -2.0], [gx[0], -2.4], { color: K.green, width: 2 });
    var tE = S.tex([gx[0] / 2, -2.8], 'd_e', { color: K.green, size: 0.9 });
    var tR = S.tex([8.6, -2.8], 'd_e = \\dfrac{B-(n-1)S}{2} = ' + f(de, 1) + '\\ \\text{m} = ' + f(de / Sg, 1) + 'S', { color: K.green, size: 0.9 });
    var tH = S.tex([10.9, -0.8], 'h = 1{,}65', { color: K.blue, size: 0.75 });
    S.step('Mặt cắt ngang cầu ví dụ: <b>bản mặt cầu</b> dày $200$ mm. Trên bản là lan can, lề người đi và phần xe chạy.',
      [S.create(deck, { dur: 1 }), S.create(segs, { delay: 0.6 }), S.write(dims, { delay: 1.2 })]);
    S.step('Cộng các phần: bề rộng cầu $B = ' + f(B, 0) + '$ m.',
      [S.create([dB, dBa, dBb]), S.write(tB, { delay: 0.6 })]);
    S.step('Phần xe chạy rộng $8$ m. Số làn thiết kế là phần nguyên của $8000/3500 = ' + f(8000 / 3500, 2) + '$, tức <b>' + nL + ' làn</b>, mỗi làn $4$ m.',
      [S.fadeOut(dims, { dur: 0.3 }), S.create(lanes, { delay: 0.3 }), S.write(lt, { delay: 0.8 }), S.write(tL, { delay: 1 })], { wait: 1 });
    S.step('Dưới bản đặt <b>' + nG + ' dầm I</b> cao $1{,}65$ m, đối xứng qua tim cầu.',
      [S.fadeOut([tL, lt], { dur: 0.3 }), S.lag(S.create(gs, { dur: 0.8 }), 0.25, 0.3), S.write(tH, { delay: 1.8 })]);
    S.step('Khoảng cách giữa các dầm $S = 2{,}2$ m.',
      [S.create([dS, dSa, dSb]), S.write(tS, { delay: 0.6 })]);
    S.step('Hai đầu bản <b>hẫng</b> ra ngoài dầm biên: $d_e = (' + f(B, 0) + ' - ' + (nG - 1) + '\\cdot 2{,}2)/2 = ' + f(de, 1) + '$ m $= ' + f(de / Sg, 1) + 'S$, nằm trong khoảng $0{,}3S$–$0{,}6S$: hợp lý.',
      [S.create([dE, dEa, dEb]), S.write(tE, { delay: 0.6 }), S.write(tR, { delay: 1 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> khổ cầu $11$ m, $2$ làn, $5$ dầm cách $2{,}2$ m, hẫng $1{,}1$ m – cây cầu ví dụ dùng xuyên suốt sách.',
      [S.indicate(tB, { dur: 1.2 }), S.indicate(tR, { delay: 0.4 })], { wait: 1.5 });
  }
});
