/* Hoạt hình ch19 bài 1: đổi đơn vị bằng nhân tử đổi đơn vị, triệt tiêu đơn vị */
GeoAnim.register('ch19_doi_don_vi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var sc = 0.11;
    var u = S.value(0);
    var v1 = 60, v2 = 60 / 3.6;
    function len1() { return (v1 + (v2 - v1) * u.s.v) * sc; }
    var bar1 = S.polygon(function () { var L = len1(); return [[-6, 3.5], [-6 + L, 3.5], [-6 + L, 2.6], [-6, 2.6]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.45 });
    var bar2 = S.polygon([[-6, 1.7], [-6 + 10 * sc, 1.7], [-6 + 10 * sc, 0.8], [-6, 0.8]], { color: K.green, fill: K.green, fillOpacity: 0.45 });
    var t1 = S.tex(function () { return [-6 + len1() + 0.3, 3.05]; }, function () {
      return u.s.v < 0.5 ? '60\\ \\text{km/h}' : S.fmt(v2, 1) + '\\ \\text{m/s}'; }, { color: K.blue, anchor: 'left', size: 0.95 });
    var t2 = S.tex([-6 + 10 * sc + 0.3, 1.25], '10\\ \\text{m/s}', { color: K.green, anchor: 'left', size: 0.95 });
    var n1 = S.text([-6, 4.3], 'Xe máy', { color: K.blue, anchor: 'left' });
    var n2 = S.text([-6, 0.1], 'Vận động viên', { color: K.green, anchor: 'left' });
    var q = S.tex([0, -1.6], '60 > 10\\ ?', { color: K.red, size: 1.2 });
    var res = S.tex([0, -2.2], function () { return S.fmt(v2, 1) + '\\ \\text{m/s} > 10\\ \\text{m/s}'; }, { color: K.yellow, size: 1.1 });

    var f1 = S.tex([0, 2.6], '1\\ \\text{km} = 1000\\ \\text{m}\\ \\Rightarrow\\ \\dfrac{1000\\ \\text{m}}{1\\ \\text{km}} = 1', { color: K.green, size: 1 });
    var f2 = S.tex([0, 1.0], '1\\ \\text{h} = 3600\\ \\text{s}\\ \\Rightarrow\\ \\dfrac{1\\ \\text{h}}{3600\\ \\text{s}} = 1', { color: K.orange, size: 1 });
    var c1 = '72\\ \\dfrac{\\text{km}}{\\text{h}}';
    var c2 = '72\\ \\dfrac{\\text{km}}{\\text{h}}\\cdot\\dfrac{1000\\ \\text{m}}{1\\ \\text{km}}\\cdot\\dfrac{1\\ \\text{h}}{3600\\ \\text{s}}';
    var c3 = '72\\ \\dfrac{\\cancel{\\text{km}}}{\\cancel{\\text{h}}}\\cdot\\dfrac{1000\\ \\text{m}}{1\\ \\cancel{\\text{km}}}\\cdot\\dfrac{1\\ \\cancel{\\text{h}}}{3600\\ \\text{s}}';
    var ch = S.tex([0, -0.9], c1, { size: 1, color: K.white });
    var vv = 72 * 1000 / 3600;
    var rs = S.tex([0, -2.7], '=\\dfrac{72\\cdot 1000}{3600}\\ \\dfrac{\\text{m}}{\\text{s}} = ' + String(vv).replace('.', '{,}') + '\\ \\text{m/s}', { color: K.yellow, size: 1.1 });
    var rule = S.tex([0, 3.3], '1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}', { color: K.yellow, size: 1.2 });
    var rule2 = S.tex([0, 2.0], '72 : 3{,}6 = ' + (72 / 3.6) + '\\qquad 25 \\cdot 3{,}6 = ' + (25 * 3.6), { color: K.white, size: 1 });
    var chk = S.tex([0, 0.2], '60\\ \\dfrac{\\cancel{\\text{km}}}{\\text{giờ}}\\cdot 2{,}5\\ \\cancel{\\text{giờ}} = ' + (60 * 2.5) + '\\ \\text{km}', { color: K.white, size: 1.1 });
    var chk2 = S.tex([0, -1.2], '\\text{giờ triệt tiêu, còn km: đúng là quãng đường}', { color: K.muted, size: 0.9 });
    var sum = S.tex([0, -3.4], '\\text{đổi đơn vị} = \\text{nhân với phân số bằng } 1', { color: K.yellow, size: 1.1 });

    S.step('Xe máy chạy $60$ km/h, vận động viên chạy $10$ m/s. Số $60$ lớn hơn $10$, nhưng <b>đơn vị khác nhau</b> nên chưa so sánh được.',
      [S.write(n1), S.create(bar1, { dur: 1.2 }), S.write(t1, { delay: 0.8 }), S.write(n2, { delay: 1 }), S.create(bar2, { delay: 1.4, dur: 1 }), S.write(t2, { delay: 2 }), S.write(q, { delay: 2.4 })]);
    S.step('Đổi xe máy ra m/s: $60 : 3{,}6 \\approx ' + S.fmt(v2, 1) + '$ m/s. Thanh ngắn lại và vận động viên chạy nhanh hơn.',
      [S.fadeOut(q, { dur: 0.4 }), S.set(u, { v: 1, dur: 2.2, ease: 'inOut' }), S.write(res, { delay: 2.3 })]);
    S.step('Làm sao đổi đúng? Từ $1\\ \\text{km} = 1000\\ \\text{m}$ ta có phân số bằng $1$; tương tự cho giờ và giây.',
      [S.fadeOut([bar1, bar2, t1, t2, n1, n2, res], { dur: 0.5 }), S.write(f1, { delay: 0.6 }), S.write(f2, { delay: 1.6 })]);
    S.step('Đổi $72$ km/h sang m/s: nhân với hai phân số trên. Đặt đơn vị cần bỏ ở <b>mẫu</b>.',
      [S.fadeOut([f1, f2], { dur: 0.4 }), S.write(ch, { delay: 0.5 }), S.retex(ch, c2, { delay: 1.6 })]);
    S.step('Các đơn vị km và giờ <b>triệt tiêu</b> như những số trong phân số; chỉ còn m/s.',
      [S.retex(ch, c3, { dur: 0.8 }), S.indicate(ch, { delay: 0.8 })]);
    S.step('Tính phần số: $\\dfrac{72 \\cdot 1000}{3600} = 20$. Vậy $72$ km/h $= 20$ m/s.',
      [S.write(rs), S.indicate(rs, { delay: 1.2 })]);
    S.step('Mẹo: $1$ m/s $= 3{,}6$ km/h. Đổi km/h sang m/s thì <b>chia</b> $3{,}6$, ngược lại thì <b>nhân</b> $3{,}6$.',
      [S.fadeOut([ch, rs], { dur: 0.5 }), S.write(rule, { delay: 0.6 }), S.write(rule2, { delay: 1.6 })]);
    S.step('Đơn vị còn giúp kiểm tra: $60$ km/giờ nhân $2{,}5$ giờ — giờ triệt tiêu, còn km, đúng là quãng đường.',
      [S.fadeOut([rule, rule2], { dur: 0.5 }), S.write(chk, { delay: 0.6 }), S.write(chk2, { delay: 1.6 })]);
    S.step('<b>Tổng kết:</b> đơn vị cũng nhân, chia, triệt tiêu như số. Đổi đơn vị là nhân với các phân số bằng $1$.',
      [S.write(sum), S.indicate(sum, { delay: 1 })], { wait: 1.5 });
  }
});
