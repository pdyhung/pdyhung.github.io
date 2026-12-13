/* Hoạt hình ch06 bài 3: triển khai thép dầm D1 - thép dọc Fixed Number, đai Maximum Spacing */
GeoAnim.register('ch06_trien_khai_thep_dam', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function kgm(d) { return 0.00617 * d * d; }
    function rad(Db, d) { return (Db + d) / 2; }
    function stirL(b, h, c, d, Db, hl) { return 2 * ((b - 2 * c - d) + (h - 2 * c - d)) - 4 * (2 - Math.PI / 2) * rad(Db, d) + 2 * hl; }
    function nStir(L, a, s1, s2) { var nE = Math.floor((a - 50) / s1) + 1, iv = Math.ceil((L - 2 * a) / s2 - 1e-9); return { nE: nE, iv: iv, nM: iv - 1, n: 2 * nE + iv - 1 }; }
    var L = 3980, a = 1000, s1 = 100, s2 = 200, Lb = L + 600;
    var st = nStir(L, a, s1, s2);
    var X0 = -6.4, kk = 12.8 / L, y1 = 1.2, y2 = 3.6;
    function X(m) { return X0 + m * kk; }
    var beam = S.polygon([[X(0), y1], [X(L), y1], [X(L), y2], [X(0), y2]], { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var colL = S.polyline([[X(0), y1 - 0.5], [X(0), y1], [X(0), y2], [X(0), y2 + 0.5]], { color: K.grey, width: 4 });
    var colR = S.polyline([[X(L), y1 - 0.5], [X(L), y2 + 0.5]], { color: K.grey, width: 4 });
    var dimL = S.arrow([X(0), 0.55], [X(L), 0.55], { color: K.white, width: 2 });
    var dimL2 = S.arrow([X(L), 0.55], [X(0), 0.55], { color: K.white, width: 2 });
    var tL = S.tex([0, 0.1], 'L = 3980', { size: 0.85 });
    var tTitle = S.tex([0, 4.45], '\\text{Mặt cắt dọc dầm D1 220×400}', { size: 0.85, color: K.muted });
    var botB = S.segment([X(0) + 0.1, y1 + 0.3], [X(L) - 0.1, y1 + 0.3], { color: K.blue, width: 7 });
    var topB = S.segment([X(0) + 0.1, y2 - 0.3], [X(L) - 0.1, y2 - 0.3], { color: K.teal, width: 5 });
    var tBot = S.tex([4.3, y1 - 0.4], '3\\varnothing 20', { color: K.blue, size: 0.85 });
    var tTop = S.tex([4.3, y2 + 0.4], '2\\varnothing 16', { color: K.teal, size: 0.85 });
    function bar(m) { return S.segment([X(m), y1 + 0.15], [X(m), y2 - 0.15], { color: K.green, width: 2.5 }); }
    var pL = [], pM = [], pR = [], i, j;
    for (i = 0; i < st.nE; i++) pL.push(50 + i * s1);
    for (j = 1; j < st.iv; j++) pM.push(a + j * (L - 2 * a) / st.iv);
    for (i = st.nE - 1; i >= 0; i--) pR.push(L - (50 + i * s1));
    var first = bar(pL[0]);
    var sL = pL.slice(1).map(bar), sM = pM.map(bar), sR = pR.map(bar);
    var zA = S.arrow([X(0), y1 - 0.4], [X(a), y1 - 0.4], { color: K.orange, width: 3 });
    var zA2 = S.arrow([X(a), y1 - 0.4], [X(0), y1 - 0.4], { color: K.orange, width: 3 });
    var tA = S.tex([X(a / 2), y1 - 0.8], 'a = 1000', { color: K.orange, size: 0.8 });
    var zB = S.arrow([X(a), y2 + 0.45], [X(L - a), y2 + 0.45], { color: K.purple, width: 3 });
    var zB2 = S.arrow([X(L - a), y2 + 0.45], [X(a), y2 + 0.45], { color: K.purple, width: 3 });
    var tB = S.tex([0, y2 + 0.85], 's_2 = 200\\ \\text{(đai thưa)}', { color: K.purple, size: 0.8 });
    var tS1 = S.tex([X(a / 2), y2 + 0.85], 's_1 = 100', { color: K.orange, size: 0.8 });
    var tFix = S.tex([0, -1.0], '\\text{Thép dọc: Fixed Number } n = 3\\ (\\text{bước} = A/(n - 1))', { color: K.blue, size: 0.85 });
    var tMax = S.tex([0, -1.0], '\\text{Cốt đai: Maximum Spacing } (n = \\lceil A/s \\rceil + 1)', { color: K.green, size: 0.85 });
    var f1 = S.tex([0, -2.1], 'n_{\\text{đầu}} = \\left\\lfloor \\dfrac{1000 - 50}{100} \\right\\rfloor + 1 = ' + st.nE, { color: K.orange, size: 0.95 });
    var f2 = S.tex([0, -3.2], 'n_{\\text{giữa}} = \\left\\lceil \\dfrac{3980 - 2000}{200} \\right\\rceil - 1 = ' + st.nM, { color: K.purple, size: 0.95 });
    var f3 = S.tex([0, -4.3], 'n = 2\\cdot ' + st.nE + ' + ' + st.nM + ' = ' + st.n, { color: K.yellow, size: 1.15 });
    var Ls = stirL(220, 400, 25, 8, 32, 75);
    var kgM = (kgm(20) * 3 + kgm(16) * 2) * Lb / 1000, kgS = kgm(8) * Ls / 1000 * st.n, kg = kgM + kgS;
    var m1 = S.tex([0, -1.0], 'm_{\\text{dọc}} = (3\\cdot 20^2 + 2\\cdot 16^2)\\cdot 0{,}00617\\cdot 4{,}58 = ' + S.fmt(kgM, 1) + '\\ \\text{kg}', { color: K.blue, size: 0.85 });
    var m2 = S.tex([0, -2.3], 'm_{\\text{đai}} = ' + st.n + '\\cdot 0{,}00617\\cdot 8^2\\cdot ' + S.fmt(Ls / 1000, 3) + ' = ' + S.fmt(kgS, 1) + '\\ \\text{kg}', { color: K.green, size: 0.85 });
    var m3 = S.tex([0, -3.6], 'm = ' + S.fmt(kgM, 1) + ' + ' + S.fmt(kgS, 1) + ' = ' + S.fmt(kg, 1) + '\\ \\text{kg}', { color: K.yellow, size: 1.2 });

    S.step('Nhìn dọc dầm D1 giữa hai cột: nhịp thông thủy $L = 3980$ mm. Cần đặt thép dọc và cốt đai mà không vẽ từng thanh bằng tay.',
      [S.create(beam, { dur: 1.2 }), S.create([colL, colR], { delay: 0.6 }), S.create([dimL, dimL2], { delay: 1 }), S.write(tL, { delay: 1.3 }), ]);
    S.step('Thép dọc: lớp dưới 3Ø20 và lớp trên 2Ø16 chạy suốt dầm. Chỉ cần quy tắc <b>Fixed Number</b> (nhập số thanh) cho mỗi lớp.',
      [S.create([botB, topB], { dur: 1.2 }), S.write(tBot, { delay: 0.8 }), S.write(tTop, { delay: 0.8 }), S.write(tFix, { delay: 1.2 })]);
    S.step('Cốt đai: đặt <b>một đai</b> sát đầu dầm (cách mặt cột 50 mm). Đai là Rebar Set với quy tắc <b>Maximum Spacing</b>.',
      [S.fadeOut(tFix, { dur: 0.3 }), S.create(first, { delay: 0.3 }), S.write(tMax, { delay: 0.8 })]);
    S.step('Đoạn gần cột dài $a = 1000$ mm chịu cắt lớn nên đai dày, bước $s_1 = 100$: $n_{\\text{đầu}} = ' + st.nE + '$ đai.',
      [S.create([zA, zA2], { delay: 0.2 }), S.write(tA, { delay: 0.4 }), S.write(tS1, { delay: 0.4 }), S.lag(S.create(sL, { dur: 0.3 }), 0.12, 0.6), S.write(f1, { delay: 1.8 })], { wait: 1 });
    S.step('Đoạn giữa nhịp thưa hơn, bước tối đa $s_2 = 200$: $n_{\\text{giữa}} = ' + st.nM + '$ đai, bước thực $' + S.fmt((L - 2 * a) / st.iv, 0) + '$ mm.',
      [S.fadeOut(tS1, { dur: 0.3 }), S.create([zB, zB2], { delay: 0.3 }), S.write(tB, { delay: 0.5 }), S.lag(S.create(sM, { dur: 0.3 }), 0.12, 0.6), S.write(f2, { delay: 1.8 })], { wait: 1 });
    S.step('Đầu bên kia đối xứng. Tổng số đai $n = 2n_{\\text{đầu}} + n_{\\text{giữa}} = ' + st.n + '$.',
      [S.lag(S.create(sR, { dur: 0.3 }), 0.12, 0.2), S.write(f3, { delay: 1.8 }), S.indicate(f3, { delay: 2.8 })], { wait: 1 });
    S.step('Khối lượng: thép dọc dài $3980 + 600 = ' + Lb + '$ mm (kể cả đoạn neo), đai dài $' + S.fmt(Ls, 1) + '$ mm. Tổng ' + S.fmt(kg, 1).replace('{,}', ',') + ' kg.',
      [S.fadeOut([f1, f2, f3, tMax], { dur: 0.4 }), S.write(m1, { delay: 0.5 }), S.write(m2, { delay: 1.3 }), S.write(m3, { delay: 2.1 })], { wait: 1.2 });
    S.step('<b>Tóm lại:</b> thép chủ dùng Fixed Number, cốt đai dùng Maximum Spacing với hai vùng (dày ở đầu, thưa ở giữa); số đai và khối lượng tính được ngay trên mô hình.',
      [S.indicate([m3], { dur: 1.2 })], { wait: 1.2 });
  }
});
