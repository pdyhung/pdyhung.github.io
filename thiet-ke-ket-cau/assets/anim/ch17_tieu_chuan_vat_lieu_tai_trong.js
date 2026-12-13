/* Hoạt hình ch17 bài 1: ba mục đầu của hồ sơ — tiêu chuẩn, vật liệu, tải trọng (Go! Phủ Lý) */
GeoAnim.register('ch17_tieu_chuan_vat_lieu_tai_trong', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    // ---- ba hộp đầu hồ sơ
    var bx = [-5, 0, 5], nm = ['Tiêu chuẩn', 'Vật liệu', 'Tải trọng'], cl = [K.blue, K.green, K.orange];
    var boxes = [], names = [];
    for (var i = 0; i < 3; i++) {
      boxes.push(rect(bx[i] - 2, 4.7, bx[i] + 2, 3.5, { color: cl[i], fill: cl[i], fillOpacity: 0.15, width: 2.5 }));
      names.push(S.text([bx[i], 4.1], nm[i], { color: cl[i], size: 1.1 }));
    }
    var cnt = S.text([0, 2.6], '777 trang thuyết minh · 151 bản vẽ · 11 phụ lục', { color: K.muted, size: 0.95 });
    // ---- tiêu chuẩn
    var std = [['TCVN 2737:1995', 'tải trọng và tác động'], ['TCVN 5574:2018', 'bê tông cốt thép'], ['TCVN 10304:2014', 'móng cọc'],
      ['TCVN 9386:2012', 'động đất'], ['EN 1992-1-1:2004', 'sàn dự ứng lực']];
    var stdObjs = [];
    std.forEach(function (s, j) {
      stdObjs.push(S.tex([-6.6, 1.6 - j * 0.95], '\\text{' + s[0] + '}', { color: K.blue, size: 0.9, anchor: 'left' }));
      stdObjs.push(S.text([-2.3, 1.6 - j * 0.95], '→ ' + s[1], { color: K.text, size: 0.95, anchor: 'left' }));
    });
    // ---- vật liệu: Rs = fy / 1,15
    var fy = 500, gs = 1.15, Rs = fy / gs, sc = 0.0125, x0 = -6.4;
    var g = S.value(1);
    var fyBar = rect(x0, 1.2, x0 + fy * sc, 0.4, { color: K.grey, width: 2, dash: 6 });
    var rsBar = S.polygon(function () { var L = fy / g.s.v * sc; return [[x0, 1.2], [x0 + L, 1.2], [x0 + L, 0.4], [x0, 0.4]]; },
      { color: K.green, fill: K.green, fillOpacity: 0.5, width: 2.5 });
    var fyT = S.tex([x0 + fy * sc + 0.2, 0.8], 'f_y = 500', { color: K.grey, size: 0.85, anchor: 'left' });
    var rsT = S.tex([-6.4, -0.4], function () { return 'R_s = \\dfrac{f_y}{\\gamma_s} = \\dfrac{500}{' + S.fmt(g.s.v, 2) + '} = ' + S.fmt(fy / g.s.v, 0) + '\\ \\text{MPa}'; },
      { color: K.green, size: 1, anchor: 'left' });
    var bt = S.tex([-6.4, -1.9], '\\text{B30: } R_b = 17,\\ R_{bt} = 1{,}15,\\ E_b = 32{,}5\\ \\text{GPa}', { color: K.white, size: 0.9, anchor: 'left' });
    var ck = S.tex([-6.4, -3.0], '\\text{PHC: } f_c = 80\\ \\text{MPa};\\ \\ \\text{cáp A416: } f_{pu} = 1860\\ \\text{MPa}', { color: K.muted, size: 0.85, anchor: 'left' });
    // ---- tải sàn: 25·0,26 ; SDL 3,0 ; hoạt tải 4,0
    var sw = 25 * 0.26, sdl = 3.0, ll = 4.0, nsw = 1.1, nsdl = 1.25, nll = 1.2;
    var tc = [sw, sdl, ll], tt = [sw * nsw, sdl * nsdl, ll * nll], q0 = tc[0] + tc[1] + tc[2], q1 = tt[0] + tt[1] + tt[2];
    var k = 0.27, yb = -4.2, gr = S.value(0), cols = [K.blue, K.yellow, K.orange], segsA = [], segsB = [], xa = -4.2, xb = 0.4, w = 2.2;
    function seg(arr, x, vals, idx) {
      return S.polygon(function () {
        var lo = 0, t;
        for (t = 0; t < idx; t++) lo += vals[t];
        var hi = lo + vals[idx];
        return [[x, yb + lo * k * gr.s.v], [x + w, yb + lo * k * gr.s.v], [x + w, yb + hi * k * gr.s.v], [x, yb + hi * k * gr.s.v]];
      }, { color: cols[idx], fill: cols[idx], fillOpacity: 0.45, width: 2 });
    }
    for (i = 0; i < 3; i++) { segsA.push(seg(segsA, xa, tc, i)); segsB.push(seg(segsB, xb, tt, i)); }
    var lbA = S.text([xa + w / 2, yb - 0.45], 'tiêu chuẩn', { color: K.muted, size: 0.8 });
    var lbB = S.text([xb + w / 2, yb - 0.45], 'tính toán', { color: K.muted, size: 0.8 });
    var lg = [
      S.tex([3.3, yb + 0.5], '\\text{bản thân } 6{,}5\\ \\times 1{,}1', { color: K.blue, size: 0.85, anchor: 'left' }),
      S.tex([3.3, yb + 1.6], '\\text{SDL } 3{,}0\\ \\times 1{,}25', { color: K.yellow, size: 0.85, anchor: 'left' }),
      S.tex([3.3, yb + 2.6], '\\text{hoạt tải } 4{,}0\\ \\times 1{,}2', { color: K.orange, size: 0.85, anchor: 'left' })];
    var qA = S.tex([xa + w / 2, yb + q0 * k + 0.45], S.fmt(q0, 1), { color: K.white, size: 0.95 });
    var qB = S.tex([xb + w / 2, yb + q1 * k + 0.45], S.fmt(q1, 1) + '\\ \\text{kN/m}^2', { color: K.yellow, size: 1.05 });
    // ---- gió tĩnh
    function kz(z) { return 1.844 * Math.pow(z / 300, 0.18); }
    var zs = [3.1, 6.4, 11.9, 14.7], sy = 0.4, gy = -4.4, bw = 1.2, wind = [];
    var ground = S.segment([-7.6, gy], [7.6, gy], { color: K.grey, width: 2 });
    var bld = rect(-bw, gy, bw, gy + 14.7 * sy, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 3 });
    zs.forEach(function (z) {
      var W = 1.25 * kz(z) * 1.4, y = gy + z * sy, L = W * 1.7;
      wind.push(S.arrow([-bw - L, y], [-bw, y], { color: K.orange, width: 3 }));
      wind.push(S.tex([bw + 0.3, y], 'z = ' + S.fmt(z, 1) + ':\\ W_j = ' + S.fmt(W, 3), { color: K.orange, size: 0.8, anchor: 'left' }));
    });
    var wf = S.tex([-4.8, 2.9], 'W_j = W_0\\,k(z_j)\\,c', { color: K.orange, size: 1.15 });
    var wp = S.tex([-4.8, 2.2], 'W_0 = 1{,}25,\\ c = 1{,}4', { color: K.muted, size: 0.85 });
    // ---- tổng kết
    var sum = [S.tex([-5, 1.7], '\\text{TCVN + EN}', { color: K.blue, size: 1 }), S.tex([0, 1.7], 'R_s = 435', { color: K.green, size: 1.1 }),
      S.tex([5, 1.7], 'q = ' + S.fmt(q1, 1) + ',\\ W_j', { color: K.orange, size: 1.1 })];
    var fin = S.text([0, 0.2], 'Đầu vào khai báo rõ → mọi con số đều kiểm lại được', { color: K.yellow, size: 1.1 });

    S.step('Mở hồ sơ, người làm nghề xem ba chỗ đầu tiên: <b>tiêu chuẩn</b>, <b>vật liệu</b> và <b>tải trọng</b>.',
      [S.lag(S.create(boxes), 0.3), S.lag(S.write(names), 0.3, 0.4), S.fadeIn(cnt, { delay: 1.4 })]);
    S.step('Tiêu chuẩn cho biết mỗi phần được tính theo quy định nào. Hồ sơ <b>trộn</b> TCVN với Eurocode cho sàn căng cáp.',
      [S.fadeOut(cnt, { dur: 0.3 }), S.indicate(boxes[0], { color: K.blue }), S.lag(S.fadeIn(stdObjs, { shift: [0.3, 0] }), 0.18, 0.3)]);
    S.step('Vật liệu: thép CB500-V có $f_y = 500$ MPa, nhưng khi tính phải chia cho hệ số an toàn $\\gamma_s = 1{,}15$ nên $R_s \\approx 435$ MPa.',
      [S.fadeOut(stdObjs, { dur: 0.4 }), S.indicate(boxes[1], { color: K.green }), S.create(fyBar, { delay: 0.5 }), S.fadeIn([rsBar, fyT], { delay: 0.9 }), S.fadeIn(rsT, { delay: 1 }),
        S.set(g, { v: gs, dur: 2, delay: 1.8, ease: 'inOut' }), S.fadeIn([bt, ck], { delay: 2.5 })], { wait: 1 });
    S.step('Tải trọng: sàn dày 260 mm có bản thân $25 \\cdot 0{,}26 = 6{,}5$, tĩnh tải hoàn thiện SDL $= 3{,}0$, hoạt tải $4{,}0$ kN/m².',
      [S.fadeOut([fyBar, rsBar, fyT, rsT, bt, ck], { dur: 0.4 }), S.indicate(boxes[2], { color: K.orange }),
        S.fadeIn([segsA[0], segsA[1], segsA[2], lbA], { delay: 0.5 }), S.set(gr, { v: 1, dur: 1.6, delay: 0.6, ease: 'inOut' }), S.write(qA, { delay: 2 })]);
    S.step('Nhân hệ số vượt tải <b>1,1 · 1,25 · 1,2</b> cho từng loại, tải tính toán lớn hơn tải tiêu chuẩn.',
      [S.fadeIn([segsB[0], segsB[1], segsB[2], lbB], { delay: 0.1 }), S.lag(S.write(lg), 0.3, 0.6), S.write(qB, { delay: 1.6 })], { wait: 1 });
    S.step('Gió tĩnh tăng theo độ cao: $W_j = W_0\\,k(z_j)\\,c$. Mái trên cùng ($z = 14{,}7$ m) chịu $W_j \\approx 1{,}875$ kN/m².',
      [S.fadeOut([segsA[0], segsA[1], segsA[2], segsB[0], segsB[1], segsB[2], lbA, lbB, lg[0], lg[1], lg[2], qA, qB], { dur: 0.4 }),
        S.create([ground, bld], { delay: 0.4 }), S.write([wf, wp], { delay: 0.6 }), S.lag(S.create(wind), 0.3, 1.2)], { wait: 1 });
    S.step('Tóm lại: tiêu chuẩn chọn luật chơi, vật liệu cho cường độ tính toán, tải trọng cho lực tác dụng. Đủ ba thứ này mới dựng được mô hình.',
      [S.fadeOut([ground, bld, wf, wp].concat(wind), { dur: 0.4 }), S.lag(S.write(sum), 0.3, 0.5), S.write(fin, { delay: 1.6 }), S.indicate(fin, { delay: 2.4 })], { wait: 1.5 });
  }
});
