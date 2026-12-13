GeoAnim.register('ch04_bao_noi_luc', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function vm(x, d) { return x.toFixed(d).replace('.', '{,}'); }
    var L = 32.4, IM = 0.33, qL = 9.3;
    var tr = [[35, 0], [145, 4.3], [145, 8.6]];
    function ilM(x, p) { return p <= x ? p * (L - x) / L : x * (L - p) / L; }
    function mTruck(x, s, dir) { var m = 0; tr.forEach(function (a) { var p = s + dir * a[1]; if (p >= 0 && p <= L) m += a[0] * ilM(x, p); }); return m; }
    function maxTruck(x) { var best = 0, s; for (s = -9; s <= L + 9; s += 0.05) { best = Math.max(best, mTruck(x, s, 1), mTruck(x, s, -1)); } return best; }
    var Mt = maxTruck(L / 2), Ml = qL * L * L / 8, MLL = Mt * (1 + IM) + Ml;
    var Vt = 145 + 145 * (1 - 4.3 / L) + 35 * (1 - 8.6 / L), Vl = qL * L / 2, VLL = Vt * (1 + IM) + Vl;
    var gM = 0.6313, gV = 0.769, gx = gM * MLL, gvv = gV * VLL;
    // tĩnh tải (Bài 5)
    var wDC1 = 13.84 + 0.2 * 2.2 * 24.5 + 5 * (0.2 * 1.1 * 2 * 24.5) / L, wDC2 = 2 * (6 + 0.15 * 24.5) / 5, wDW = 0.075 * 22.5 * 8 / 5;
    var Md = (wDC1 + wDC2 + wDW) * L * L / 8, Mdu = 1.25 * (wDC1 + wDC2) * L * L / 8 + 1.5 * wDW * L * L / 8;
    var Mu = Mdu + 1.75 * gx;
    var xl = -6.5, xr = 6.5, sx = (xr - xl) / L, by = 2.4;
    function X(x) { return xl + x * sx; }
    var beam = S.segment([xl, by], [xr, by], { color: K.white, width: 7 });
    var supL = S.polygon([[xl, by - 0.2], [xl - 0.35, by - 0.7], [xl + 0.35, by - 0.7]], { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 });
    var supR = S.polygon([[xr, by - 0.2], [xr - 0.35, by - 0.7], [xr + 0.35, by - 0.7]], { color: K.muted, fill: K.muted, fillOpacity: 0.4, width: 2 });
    var sv = S.value(-9);
    var cols = [K.orange, K.red, K.red];
    var arrows = tr.map(function (a, k) {
      return S.arrow(function () { return [X(sv.s.v + a[1]), by + 0.2 + a[0] / 145 * 1.2]; }, function () { return [X(sv.s.v + a[1]), by + 0.12]; }, { color: cols[k], width: 4, visible: function () { var p = sv.s.v + a[1]; return p >= 0 && p <= L; } });
    });
    var alab = tr.map(function (a, k) {
      return S.tex(function () { return [X(sv.s.v + a[1]), by + 0.45 + a[0] / 145 * 1.2]; }, a[0] + '', { color: cols[k], size: 0.75, visible: function () { var p = sv.s.v + a[1]; return p >= 0 && p <= L; } });
    });
    var sFinal = L / 2 - 4.3;
    var mid = S.segment([X(L / 2), by - 0.1], [X(L / 2), by - 1.0], { color: K.yellow, dash: 6, width: 2 });
    var midL = S.tex([X(L / 2), by - 1.3], 'L/2', { color: K.yellow, size: 0.8 });
    var tM = S.tex([0, -0.2 + 0.3], 'M_{\\text{xe tải}} = ' + vm(Mt, 1) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.red, size: 1 });
    var lane = S.polygon([[xl, by + 0.15], [xr, by + 0.15], [xr, by + 0.55], [xl, by + 0.55]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    var laneL = S.tex([0, by + 0.85], '9{,}3\\ \\text{kN/m}', { color: K.blue, size: 0.8 });
    var tL = S.tex([0, -0.9 + 0.3], 'M_{\\text{làn}} = \\dfrac{9{,}3\\cdot 32{,}4^2}{8} = ' + vm(Ml, 1) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.blue, size: 0.95 });
    var tIM = S.tex([0, -2.3], 'M_{LL+IM} = ' + vm(Mt, 1) + '\\cdot 1{,}33 + ' + vm(Ml, 1) + ' = ' + vm(MLL, 0) + '\\ \\text{kN}\\cdot\\text{m}', { color: K.yellow, size: 1.05 });
    var tNote = S.text([0, -3.3], 'Hệ số xung kích IM = 33% chỉ nhân cho xe tải, không nhân cho tải trọng làn', { size: 0.85, color: K.muted });
    var base = 1.0, Dm = 3.6, N = 36, ep = [], i;
    for (i = 0; i <= N; i++) { var x = L * i / N; var Mx = maxTruck(x) * (1 + IM) + qL * x * (L - x) / 2; ep.push([X(x), base - Mx / MLL * Dm]); }
    var env = S.path(ep, { color: K.yellow, width: 3 });
    var envA = S.polygon(ep, { color: K.yellow, fill: K.yellow, fillOpacity: 0.14, width: 0 });
    var bz = S.segment([xl, base], [xr, base], { color: K.muted, width: 1.5 });
    var envL = S.tex([X(L / 2) + 0.2, base - Dm - 0.45], 'M_{LL+IM} = ' + vm(MLL, 0) + '', { color: K.yellow, size: 0.9 });
    var envT = S.text([0, -4.2], 'Bao mô men: giá trị lớn nhất tại từng mặt cắt khi xe di động', { size: 0.9 });
    var g1 = S.tex([0, 0.9], 'M_{\\text{dầm}} = g_M\\,M_{LL+IM} = ' + vm(gM, 3) + '\\cdot ' + vm(MLL, 0) + ' = ' + vm(gx, 0) + '\\ \\text{kN}\\cdot\\text{m}', { size: 1, color: K.yellow });
    var g2 = S.tex([0, -0.7], 'V_{LL+IM} = ' + vm(Vt, 1) + '\\cdot 1{,}33 + ' + vm(Vl, 1) + ' = ' + vm(VLL, 1) + ';\\ \\ g_V V = ' + vm(gvv, 0) + '\\ \\text{kN (gối)}', { size: 0.85, color: K.teal });
    var u1 = S.tex([0, 3.2], 'M_u = 1{,}25(M_{DC1} + M_{DC2}) + 1{,}5\\,M_{DW} + 1{,}75\\,g_M M_{LL+IM}', { size: 0.85 });
    var u2 = S.tex([0, 1.9], '= ' + vm(Mdu, 0) + ' + 1{,}75\\cdot ' + vm(gx, 0) + ' = ' + vm(Mu, 0) + '\\ \\text{kN}\\cdot\\text{m}', { size: 1.1, color: K.yellow });
    var u3 = S.tex([0, 0.4], 'M_{sd} = ' + vm(Md, 0) + ' + ' + vm(gx, 0) + ' = ' + vm(Md + gx, 0) + '\\ \\text{kN}\\cdot\\text{m}', { size: 1, color: K.blue });
    var u4 = S.text([0, -1.2], 'Hoạt tải chiếm ' + Math.round(1.75 * gx / Mu * 100) + '% của $M_u$', { size: 0.95 });
    var u5 = S.text([0, -2.3], 'Giá trị này dùng để kiểm toán uốn và chọn số bó cáp ở các chương sau', { size: 0.85, color: K.muted });

    S.step('Xe tải HL-93 (35 + 145 + 145 kN, trục sau cách nhau 4,3 m) chạy dọc cầu: mỗi vị trí cho một nội lực khác nhau.', [S.create(beam), S.create([supL, supR], { delay: 0.3 }), S.tween(function (t) { sv.s.v = -9 + 20 * t; }, { dur: 3.5, ease: 'linear' })]);
    S.step('Mô men giữa nhịp lớn nhất khi trục 145 kN ở giữa đặt đúng <b>giữa nhịp</b>, trục 35 kN đứng sau: $M_{xe\\ tải} = ' + vm(Mt, 1) + '$ kN·m.', [S.tween(function (t) { sv.s.v = 11 + (sFinal - 11) * t; }, { dur: 0.5 }), S.create(mid, { delay: 0.3 }), S.fadeIn(midL, { delay: 0.5 }), S.write(tM, { delay: 0.8 })]);
    S.step('Cộng với tải trọng làn 9,3 kN/m rải đều: $M_{làn} = wL^2/8 = ' + vm(Ml, 1) + '$ kN·m.', [S.create(lane, { dur: 1 }), S.fadeIn(laneL, { delay: 0.6 }), S.write(tL, { delay: 0.8 })]);
    S.step('Xe tải nhân thêm hệ số xung kích $1 + IM = 1{,}33$, tải trọng làn thì không: $M_{LL+IM} = ' + vm(MLL, 0) + '$ kN·m.', [S.write(tIM), S.fadeIn(tNote, { delay: 1 }), S.indicate(tIM, { color: K.yellow, delay: 1.4 })]);
    S.step('Làm tương tự cho từng mặt cắt ta được <b>bao mô men</b>: giá trị lớn nhất của mỗi mặt cắt, lớn nhất tại giữa nhịp.', [S.fadeOut([tM, tL, tIM, tNote, lane, laneL, mid, midL].concat(arrows, alab)), S.create(bz, { delay: 0.5 }), S.create(env, { delay: 0.6, dur: 2 }), S.fadeIn(envA, { delay: 2 }), S.fadeIn([envL, envT], { delay: 2.2 })]);
    S.step('Một dầm chỉ chịu một phần: nhân hệ số phân bố. $M = ' + vm(gM, 3) + '\\cdot ' + vm(MLL, 0) + ' = ' + vm(gx, 0) + '$ kN·m; lực cắt gối dùng $g_V$.', [S.fadeOut([env, envA, bz, envL, envT, beam, supL, supR]), S.write(g1, { delay: 0.8 }), S.write(g2, { delay: 1.8, dur: 1.8 })]);
    S.step('Tổ hợp Cường độ I: tĩnh tải nhân 1,25 và 1,5, hoạt tải nhân 1,75. Tại giữa nhịp $M_u = ' + vm(Mu, 0) + '$ kN·m.', [S.fadeOut([g1, g2]), S.write(u1, { delay: 0.8, dur: 2 }), S.write(u2, { delay: 2.2 }), S.indicate(u2, { color: K.yellow, delay: 3.2 })]);
    S.step('Sử dụng I dùng mọi hệ số bằng 1,0: $M_{sd} = ' + vm(Md + gx, 0) + '$ kN·m. Hoạt tải là phần lớn nội lực bất lợi thêm vào.', [S.write(u3), S.fadeIn([u4, u5], { delay: 0.8 })]);
  }
});
