/* Giảm bền giản lược: chia tanφ' và c' cho F, theo dõi chuyển vị tường và cân bằng mô men (không phải Phi-c reduction của PLAXIS) */
GeoAnim.register('ch12_on_dinh', {
  bbox: [-2.4, 7.2, 11.5, -2.6],
  build: function (S, K) {
    var F1 = function (x, d) { return S.fmt(x, d).replace(/\{,\}/g, ','); }, D = window.DA1W, F = S.value(1), kx = 8.5 / 1.2, ky = 5.6 / 400, i;
    function red(f) { return D.layers.map(function (l) { return Object.assign({}, l, { c: l.c / f, phi: Math.atan(Math.tan(l.phi * Math.PI / 180) / f) * 180 / Math.PI }); }); }
    function wm(f) { var r = D.run({ layers: red(f) }); return r[r.length - 1].wmax * 1000; }
    function fsm(f) {
      var L = D.L, H = D.H, zs = D.struts[3].z, g0 = D.gwl, ly = red(f), hb = L - g0, hf = L - H, toe = 2 * PK.GW * hb * hf / (hb + hf), Md = 0, Mr = 0, z, Hs = PK.stress(ly, H, H, 0).sv;
      for (z = zs + 0.05; z < L; z += 0.1) { var l = ly[PK.stress(ly, g0, z, 0).layer], ub = toe * Math.max(0, z - g0) / hb, sb = Math.max(0, PK.stress(ly, g0, z, D.q).sv - ub); Md += (PK.pa(sb, l.c, l.phi) + ub) * (z - zs) * 0.1; if (z > H) { var uf = toe * (z - H) / hf, sf = Math.max(0, PK.stress(ly, H, z, 0).sv - Hs - uf); Mr += (PK.pp(sf, l.c, l.phi) + uf) * (z - zs) * 0.1; } }
      return Mr / Md;
    }
    var TB = []; (function () { for (var f = 1; f <= 2.2001; f += 0.02) TB.push([f, wm(f)]); })();
    function wt(f) { var j = Math.min(TB.length - 2, Math.max(0, Math.floor((f - 1) / 0.02 + 1e-9))), t = (f - TB[j][0]) / 0.02; return TB[j][1] + (TB[j + 1][1] - TB[j][1]) * Math.max(0, Math.min(1, t)); }
    var w1 = wm(1), w15 = wm(1.5), w16 = wm(1.6), w17 = wm(1.7), fs1 = fsm(1), fs16 = fsm(1.6), X = function (f) { return (f - 1) * kx; }, Y = function (w) { return Math.min(w, 400) * ky; };
    var ax = S.arrow([0, 0], [10.4, 0], { color: K.grey, width: 2 }), ay = S.arrow([0, 0], [0, 6.6], { color: K.grey, width: 2 });
    var tx = S.tex([10.4, -0.6], 'F', { color: K.grey, size: 1.0 }), ty = S.text([0.2, 6.9], 'w (mm), cắt ở 400', { color: K.grey, size: 0.8, anchor: 'left' });
    var cv = S.polyline(function () { var a = [], f; for (f = 1; f <= F.s.v + 1e-9 && f <= 2.2; f += 0.02) a.push([X(f), Y(wt(f))]); a.push([X(Math.min(2.2, F.s.v)), Y(wt(Math.min(2.2, F.s.v)))]); return a; }, { color: K.blue, width: 4 });
    var dot = S.point(function () { return [X(F.s.v), Y(wt(F.s.v))]; }, { color: K.yellow, r: 7 });
    var l400 = S.segment([0, Y(200)], [10.4, Y(200)], { color: K.red, dash: 7, width: 2 }), t400 = S.text([10.3, Y(200) + 0.3], '200 mm', { color: K.red, size: 0.8, anchor: 'right' });
    var t1 = S.tex([X(1) + 0.9, Y(w1) + 0.7], S.fmt(w1, 1) + '\\ \\text{mm}', { color: K.yellow, size: 0.9 });
    var tt = S.tex([X(1.5) + 1.5, 0.9], S.fmt(w15, 0) + '\\ \\text{mm}', { color: K.yellow, size: 0.9 });
    var vl = S.segment([X(1.6), 0], [X(1.6), 6.2], { color: K.green, dash: 7, width: 2 }), tv = S.tex([X(1.6) - 0.5, 6.4], 'F \\approx 1{,}6', { color: K.green, size: 0.95, anchor: 'right' });
    var f1 = S.tex([5.4, -1.35], 'FS_M(F = 1) = ' + S.fmt(fs1, 2), { color: K.green, size: 0.9 }), f2 = S.tex([5.4, -2.1], 'FS_M(F = 1{,}6) = ' + S.fmt(fs16, 2), { color: K.green, size: 0.9 });
    S.step('Ý tưởng của Phi-c reduction: giảm dần cường độ đất cho tới khi hệ mất ổn định. Ở đây ta làm bản giản lược trên bộ giải trong sách: chia $\\tan\\varphi\'$ và $c\'$ cho $F$.', [S.create([ax, ay]), S.write(tx), S.fadeIn(ty, { delay: 0.4 })]);
    S.step('Với đất nguyên cường độ ($F = 1$), tường võng ' + F1(w1, 1) + ' mm ở giai đoạn cuối.', [S.show(cv), S.show(dot), S.write(t1, { delay: 0.5 })]);
    S.step('Giảm cường độ tới $F = 1{,}5$: chuyển vị tăng tới ' + S.fmt(w15, 0) + ' mm, tăng nhanh hơn nhưng vẫn còn êm.', [S.set(F, { v: 1.5 }, { dur: 2.2 }), S.write(tt, { delay: 2.3 })]);
    S.step('Quanh $F = 1{,}6$ đất bị động trước tường chảy dẻo gần hết: chuyển vị vọt từ ' + S.fmt(w16, 0) + ' lên ' + S.fmt(w17, 0) + ' mm khi $F = 1{,}7$.', [S.set(F, { v: 1.7 }, { dur: 1.6 }), S.fadeIn(l400, { delay: 0.3 }), S.fadeIn(t400, { delay: 0.3 })]);
    S.step('Đường cong dựng đứng: đó là dấu hiệu mất ổn định. Giá trị $F$ tại chỗ đó chính là hệ số an toàn của phương pháp.', [S.set(F, { v: 2.0 }, { dur: 1.4 }), S.create(vl, { delay: 0.5 }), S.write(tv, { delay: 0.7 })]);
    S.step('Kiểm tra bằng tay: cân bằng mô men quanh tầng chống thấp nhất (Rankine) cho kết quả cùng cỡ.', [S.write(f1), S.write(f2, { delay: 0.6 })]);
    S.step('Trong PLAXIS bạn chạy <b>Safety</b> sau mỗi lần đào để lấy $\\Sigma M_{sf}$. Với lớp sét dẻo mềm mỏng, chạy cả Drained lẫn Undrained (A) rồi lấy kết quả bất lợi.', [S.indicate(tv)], { wait: 1.5 });
  }
});
