/* STAMP: 25.5|1082|-600|-33,263,380,267|877 */
/* Bao Peck (cát) cộng nước chênh so với lực chống Winkler (PK.wall, đồ án 1, giai đoạn cuối). */
GeoAnim.register('ch11_doi_chieu_peck', {
  bbox: [-8, 3.5, 8, -6.5],
  build: function (S, K) {
    function F2(x, d) { return x.toFixed(d).replace('.', ','); }
    var Nw = [-32.8,263.3,380.1,266.7], ZS = [1,4.5,7.5,10.5], H = 13, gw = 3, gE = 10.423, phi = 30;
    var Ka = Math.pow(Math.tan((45 - phi / 2) * Math.PI / 180), 2), p = 0.65 * Ka * gE * H, sc = 1 / 3.2, x0 = -1.0, kp = 0.01, kb = 1 / 130;
    var bd = [0]; for (var j = 0; j + 1 < ZS.length; j++) bd.push((ZS[j] + ZS[j + 1]) / 2); bd.push(H);
    var Ps = ZS.map(function (z, k) { return p * (bd[k + 1] - bd[k]); }), Pw = ZS.map(function (z, k) { return 5 * (Math.pow(Math.max(0, bd[k + 1] - gw), 2) - Math.pow(Math.max(0, bd[k] - gw), 2)); });
    var tot = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); }, SP = tot(Ps) + tot(Pw), SN = tot(Nw);
    var wall = S.segment([x0, 0.3], [x0, -H / sc * 0 - H * sc * 1.0], { color: K.grey, width: 6 });
    var sts = ZS.map(function (z) { return S.segment([x0 - 1.2, -z * sc], [x0, -z * sc], { color: K.red, width: 5 }); });
    var rect = S.polygon([[x0, 0], [x0 + p * kp * 4, 0], [x0 + p * kp * 4, -H * sc], [x0, -H * sc]], { color: K.orange, width: 3, fill: K.orange, fillOpacity: 0.25 });
    var water = S.polygon([[x0, -gw * sc], [x0 + 10 * (H - gw) * kp * 4, -H * sc], [x0, -H * sc]], { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.25 });
    var tp = S.tex([0.4, 1.2], 'p=0{,}65K_a\\gamma H=' + S.fmt(p, 1) + '\\ \\mathrm{kN/m^2}', { color: K.orange, size: 0.95 }), tw = S.text([1.8, -H * sc - 0.35], 'nước chênh', { color: K.blue });
    var ln = bd.slice(1, -1).map(function (b) { return S.segment([x0 - 1.4, -b * sc], [x0 + 3.2, -b * sc], { color: K.muted, width: 1.5, dash: 5 }); });
    var bx = 4.0;
    var bW = ZS.map(function (z, k) { return S.polygon([[bx, -z * sc + 0.02], [bx + Math.max(0, Nw[k]) * kb, -z * sc + 0.02], [bx + Math.max(0, Nw[k]) * kb, -z * sc - 0.3], [bx, -z * sc - 0.3]], { color: K.blue, width: 0, fill: K.blue, fillOpacity: 0.7 }); });
    var bP = ZS.map(function (z, k) { return S.polygon([[bx, -z * sc - 0.34], [bx + (Ps[k] + Pw[k]) * kb, -z * sc - 0.34], [bx + (Ps[k] + Pw[k]) * kb, -z * sc - 0.64], [bx, -z * sc - 0.64]], { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.7 }); });
    var tv = S.text([4.4, 2.6], 'xanh: Winkler; cam: Peck (kN/m)', { color: K.muted });
    var tt = S.tex([2.2, -5.2], '\\sum P=' + S.fmt(SP, 0) + '\\ \\mathrm{kN/m}\\ \\approx\\ \\sum N=' + S.fmt(SN, 0) + '\\ \\mathrm{kN/m}', { color: K.yellow, size: 1 });
    var tc = S.tex([2.2, -5.9], '\\text{Tổng khớp, từng tầng lệch: chấp nhận}', { color: K.white, size: 0.95 });
    S.step('Kết quả Winkler ở giai đoạn cuối: bốn tầng chống, lực (kN/m) vẽ bằng thanh xanh.', [S.create(wall), S.lag(sts.map(function (s) { return S.create(s); }), 0.15, 0.3), S.lag(bW.map(function (b) { return S.fadeIn(b); }), 0.2, 0.9), S.write(tv, { delay: 0.6 })]);
    S.step('Đối chiếu độc lập: bao Peck cho cát là áp lực đều $p = 0{,}65K_a\\gamma H$ từ mặt đất tới đáy hố.', [S.create(rect), S.write(tp, { delay: 0.5 })]);
    S.step('Cát thì cộng riêng áp lực nước chênh hai bên tường, bắt đầu từ mực nước ngầm.', [S.create(water), S.write(tw, { delay: 0.5 })]);
    S.step('Chia diện chịu tải bằng các mặt phẳng nằm giữa hai tầng chống kề nhau.', [S.lag(ln.map(function (l) { return S.create(l); }), 0.2)]);
    S.step('Lực mỗi tầng theo Peck = diện chịu tải nhân áp lực (đất + nước), vẽ bằng thanh cam.', [S.lag(bP.map(function (b) { return S.fadeIn(b); }), 0.25)]);
    S.step('So <b>tổng</b> trước: Peck ' + F2(SP, 0) + ' và Winkler ' + F2(SN, 0) + ' kN/m, cùng bậc và rất gần.', [S.write(tt), S.indicate(tt, { delay: 0.7 })]);
    S.step('Từng tầng lệch nhiều hơn vì Peck là bao kinh nghiệm còn Winkler là một chuỗi giai đoạn. Tổng khớp thì chấp nhận.', [S.write(tc)], { wait: 1 });
  }
});
