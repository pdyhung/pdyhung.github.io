GeoAnim.register('ch04_be_rong_canh', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var L = 32.4, Sp = 2.2, ts = 0.2, bw = 0.2, bf = 0.8;
    var v1 = L / 4, v2 = 12 * ts + Math.max(bw, bf / 2), v3 = Sp, beff = Math.min(v1, v2, v3);
    function vc(x, d) { return x.toFixed(d).replace('.', ','); }
    function Ec(fc) { return 0.043 * Math.pow(2400, 1.5) * Math.sqrt(fc); }
    var n = Ec(45) / Ec(30), bt = beff * 1000 / n;
    var gx = [-3.3, -1.1, 1.1, 3.3], sy0 = 0.1, sy1 = 0.6;
    // ứng suất trong bản (minh hoạ trễ cắt): lớn trên sườn dầm, giảm dần ra xa; chu kỳ theo khoảng cách dầm 2,2
    function sig(x) { var d = 9; gx.forEach(function (g) { d = Math.min(d, Math.abs(x - g)); }); return 0.55 + 1.65 * Math.pow(1 - d / 1.1, 1.6); }
    var slab = S.polygon([[-4.6, sy0], [4.6, sy0], [4.6, sy1], [-4.6, sy1]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2 });
    var girders = gx.map(function (g) {
      return S.polygon([[g - 0.4, sy0], [g + 0.4, sy0], [g + 0.4, sy0 - 0.3], [g + 0.1, sy0 - 0.45], [g + 0.1, -2.3], [g - 0.1, -2.3], [g - 0.1, sy0 - 0.45], [g - 0.4, sy0 - 0.3]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2 });
    });
    var pts = [], i; for (i = 0; i <= 90; i++) { var x = -4.5 + i * 0.1; pts.push([x, sy1 + 0.1 + sig(x) * 0.9]); }
    var curve = S.path(pts, { color: K.orange, width: 3 });
    var fillPts = [[-4.5, sy1 + 0.1]].concat(pts, [[4.5, sy1 + 0.1]]);
    var area = S.polygon(fillPts, { color: K.orange, width: 0, fill: K.orange, fillOpacity: 0.18 });
    var lab1 = S.text([-2.8, 4.3], 'Ứng suất nén trong bản <b>không đều</b>', { color: K.orange, size: 1, anchor: 'center' });
    // chiều rộng tương đương quanh dầm thứ 3 (x = 1,1): diện tích quanh một dầm / đỉnh
    var ar = 0, dx = 0.01, xx; for (xx = 0; xx < 1.1; xx += dx) ar += sig(1.1 + xx) * dx; ar *= 2; var weq = ar / sig(1.1);
    var rect = S.polygon([[1.1 - weq / 2, sy1 + 0.1], [1.1 + weq / 2, sy1 + 0.1], [1.1 + weq / 2, sy1 + 0.1 + sig(1.1) * 0.9], [1.1 - weq / 2, sy1 + 0.1 + sig(1.1) * 0.9]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.25, width: 3 });
    var beL = S.tex([1.1, 4.2], 'b_{eff}', { color: K.yellow, size: 1.1 });
    var beA = S.arrow([1.1 - weq / 2, 3.6], [1.1 + weq / 2, 3.6], { color: K.yellow, width: 2.5 });
    var beA2 = S.arrow([1.1 + weq / 2, 3.6], [1.1 - weq / 2, 3.6], { color: K.yellow, width: 2.5 });
    var fEq = S.tex([0, -3.2], '\\text{Diện tích đều} = \\text{diện tích thật}', { color: K.yellow, size: 0.95 });
    var ground = [slab].concat(girders, [curve, area, lab1, rect, beL, beA, beA2, fEq]);

    // ba điều kiện
    var sc = 0.6, X0 = -7, ys = [2.6, 1.3, 0];
    var names = ['L/4', '12\\,t_s + \\max(b_w;\\, b_f/2)', 'S'];
    var vals = [v1, v2, v3], cols = [K.blue, K.green, K.purple];
    var bars = vals.map(function (v, k) { return S.segment([X0, ys[k]], [X0 + v * sc, ys[k]], { color: cols[k], width: 14 }); });
    var bl = vals.map(function (v, k) { return S.tex([-1.8, ys[k]], names[k] + ' = ' + S.fmt(v, 2) + '\\ \\text{m}', { color: cols[k], size: 0.85, anchor: 'left' }); });
    var minLine = S.segment([X0 + beff * sc, 3.3], [X0 + beff * sc, -0.8], { color: K.yellow, width: 2.5, dash: 8 });
    var minL = S.tex([X0 + beff * sc + 0.15, -1.3], 'b_{eff} = \\min = ' + S.fmt(beff, 2) + '\\ \\text{m}', { color: K.yellow, size: 1, anchor: 'left' });
    var hd = S.tex([0, 4.2], 'b_{eff} = \\min\\{\\ L/4,\\ 12t_s + \\max(b_w, b_f/2),\\ S\\ \\}', { size: 0.95 });
    var note = S.text([0, -2.8], 'Khoảng cách dầm S khống chế: cả bản giữa hai dầm đều tham gia', { color: K.text, size: 0.9 });
    // hệ số n
    var nf = [
      S.tex([0, 2.7], 'E_c = 0{,}043\\,\\gamma_c^{1{,}5}\\sqrt{f\'_c}', { size: 1 }),
      S.tex([0, 1.3], 'n = \\dfrac{E_{\\text{dầm}}}{E_{\\text{bản}}} = \\sqrt{\\dfrac{45}{30}} = ' + S.fmt(n, 4), { size: 1, color: K.orange }),
      S.tex([0, -0.4], '\\dfrac{b_{eff}}{n} = \\dfrac{' + Math.round(beff * 1000) + '}{' + S.fmt(n, 4) + '} = ' + Math.round(bt) + '\\ \\text{mm}', { size: 1.1, color: K.yellow })
    ];
    var nt = S.text([0, -2.3], 'Bản được thay bằng dải bê tông của dầm, rộng $b_{eff}/n$', { size: 0.95 });

    S.step('Ứng suất nén trong bản mặt cầu giảm dần khi ra xa sườn dầm (<b>trễ cắt</b>): gần dầm lớn, giữa hai dầm nhỏ.', [S.create(slab), S.lag(girders.map(function (g) { return S.create(g); }), 0.2), S.create(curve, { delay: 0.8, dur: 1.5 }), S.fadeIn(area, { delay: 1.5 }), S.fadeIn(lab1, { delay: 1.5 })]);
    S.step('Tính chính xác thì rất phức tạp. Ta giả thiết ứng suất <b>đều</b> trên một bề rộng nhỏ hơn: bề rộng hữu hiệu $b_{eff}$.', [S.create(rect), S.create([beA, beA2]), S.write(beL, { delay: 0.6 }), S.write(fEq, { delay: 1 })]);
    S.step('Bề rộng hữu hiệu của dầm giữa là giá trị <b>nhỏ nhất</b> trong ba điều kiện. Cầu ví dụ: $L = 32{,}4$ m, $S = 2{,}2$ m, $t_s = 200$ mm, $b_w = 200$, $b_f = 800$ mm.', [S.fadeOut(ground), S.write(hd, { delay: 0.8 })]);
    S.step('Ba giá trị: $L/4 = ' + S.fmt(v1, 2) + '$ m; $12t_s + \\max(b_w, b_f/2) = ' + S.fmt(v2, 2) + '$ m; $S = ' + S.fmt(v3, 2) + '$ m.', [S.lag(bars.map(function (b) { return S.create(b, { dur: 0.9 }); }), 0.4, 0.8), S.lag(bl.map(function (b) { return S.fadeIn(b); }), 0.4, 0.8)]);
    S.step('Nhỏ nhất là <b>' + vc(v3, 1) + ' m</b>, nên $b_{eff} = S$: khoảng cách giữa hai dầm khống chế. Dầm biên cũng cho kết quả này (Ví dụ 2).', [S.create(minLine), S.write(minL, { delay: 0.5 }), S.indicate(bars[2], { color: K.yellow, delay: 0.8 }), S.fadeIn(note, { delay: 1 })]);
    S.step('Bản và dầm khác mác bê tông. Để tính chung một vật liệu, quy bản về bê tông dầm bằng hệ số $n = E_{dầm}/E_{bản}$.', [S.fadeOut([hd, minLine, minL, note].concat(bars, bl)), S.write(nf[0], { delay: 0.8 }), S.write(nf[1], { delay: 1.8 })]);
    S.step('Bản rộng $b_{eff} = 2200$ mm trở thành dải <b>hẹp hơn</b> $b_{eff}/n = ' + Math.round(bt) + '$ mm, vì bản yếu hơn dầm ($n > 1$).', [S.write(nf[2]), S.fadeIn(nt, { delay: 0.6 }), S.indicate(nf[2], { color: K.yellow, delay: 1.2 })]);
    S.step('Tóm lại: $b_{eff}$ = <b>giá trị nhỏ nhất</b> của ba điều kiện, rồi chia cho $n = \\sqrt{f\'_{c,dầm}/f\'_{c,bản}}$ để quy về một vật liệu.', [S.indicate(nf[1], { color: K.yellow }), S.indicate(nf[2], { color: K.yellow, delay: 0.5 })]);
  }
});
