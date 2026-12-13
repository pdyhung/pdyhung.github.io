/* Hoạt hình ch04 bài 3: lỗ mở 2D vs lỗ thật; Filter Height Offset From Level tô hatch sàn âm */
GeoAnim.register('ch04_hatch_san', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function fx(x, d) { return x.toFixed(d).replace('.', '{,}'); }
    function pv(x, d) { return x.toFixed(d).replace('.', ','); }
    function lagC(list, gap, delay) { return S.lag(list.map(function (o) { return S.create(o); }), gap, delay); }
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function hatch(x0, y0, x1, y1, gap) {
      var w = x1 - x0, h = y1 - y0, out = [];
      for (var t = -h + gap / 2; t < w; t += gap) {
        var a = [Math.max(t, 0), Math.max(-t, 0)], b = [Math.min(t + h, w), Math.min(w - t, h)];
        if (b[0] > a[0]) out.push([[x0 + a[0], y0 + a[1]], [x0 + b[0], y0 + b[1]]]);
      }
      return out;
    }
    var SL = [
      { n: 'S1', w: 4.2, h: 4.5, off: 0, x0: -7.6, y0: -2.0 },
      { n: 'S2', w: 2.4, h: 1.8, off: -100, x0: -2.6, y0: 0.4 },
      { n: 'S3', w: 3.6, h: 1.2, off: -50, x0: -2.6, y0: -1.7 },
      { n: 'S4', w: 2.4, h: 1.5, off: -100, x0: 0.2, y0: 0.7 }
    ];
    var outs = [], names = [], hat = [];
    SL.forEach(function (s) {
      s.x1 = s.x0 + s.w; s.y1 = s.y0 + s.h; s.a = s.w * s.h;
      outs.push(S.polygon(rect(s.x0, s.y0, s.x1, s.y1), { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.07 }));
      names.push(S.tex([s.x0 + 0.45, s.y1 - 0.35], '\\text{' + s.n + '}', { color: K.white, size: 0.75 }));
      names.push(S.tex([s.x0 + s.w - 0.65, s.y0 + 0.3], s.off + '', { color: K.orange, size: 0.65 }));
      s.hs = hatch(s.x0, s.y0, s.x1, s.y1, 0.35).map(function (g) { return S.segment(g[0], g[1], { color: K.yellow, width: 1.5 }); });
      s.fillp = S.polygon(rect(s.x0, s.y0, s.x1, s.y1), { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.2 });
    });
    var op = [-6.6, -0.6, -5.7, 0.6]; // lỗ 0,9 x 1,2 trong S1
    var opSym = [
      S.polygon(rect(op[0], op[1], op[2], op[3]), { color: K.orange, width: 3 }),
      S.segment([op[0], op[1]], [op[2], op[3]], { color: K.orange, width: 2.5 }),
      S.segment([op[0], op[3]], [op[2], op[1]], { color: K.orange, width: 2.5 })
    ];
    var opTxt = S.text([-6.15, 1.1], 'lỗ 0,9×1,2', { color: K.orange, size: 0.65 });
    var hole = S.polygon(rect(op[0], op[1], op[2], op[3]), { color: K.orange, width: 3, fill: K.black || '#0b0d12', fillOpacity: 1 });
    var tagW = S.text([-5.5, 3.1], 'Ký hiệu 2D: chỉ là nét trong khung nhìn', { color: K.orange, size: 0.7 });
    var area1 = 4.2 * 4.5, ho = 0.9 * 1.2, anet = area1 - ho, vnet = anet * 0.12, vcut = ho * 0.12;
    var fV = S.tex([0, -3.6], 'V=(4{,}2\\cdot4{,}5-0{,}9\\cdot1{,}2)\\cdot0{,}12\\approx' + fx(vnet, 3) + '\\ \\text{m}^3', { color: K.blue, size: 0.9 });
    var fV2 = S.tex([0, -4.4], '\\text{giảm }0{,}9\\cdot1{,}2\\cdot0{,}12\\approx' + fx(vcut, 3) + '\\ \\text{m}^3\\ \\text{so với sàn đặc}', { color: K.blue, size: 0.75 });

    var rule = S.tex([5.4, 3.9], '\\text{Filter: Sàn âm}', { color: K.yellow, size: 0.85 });
    var rcat = S.tex([5.4, 3.0], '\\text{Floors}', { color: K.white, size: 0.75 });
    var rr = S.tex([5.4, 2.1], '\\text{Offset}=-100', { color: K.yellow, size: 0.85 });
    var ruleBox = S.polygon(rect(2.9, 1.5, 7.9, 4.5), { color: K.yellow, width: 2, dash: 6 });
    function sum(list) { return list.reduce(function (a, s) { return a + s.a; }, 0); }
    var m1 = [SL[1], SL[3]], m2 = [SL[1], SL[2], SL[3]];
    var a1 = sum(m1), a2 = sum(m2);
    var resTxt = S.tex([5.4, 0.7], '2{,}4\\cdot1{,}8+2{,}4\\cdot1{,}5=' + fx(a1, 2) + '\\ \\text{m}^2', { color: K.yellow, size: 0.75 });
    var resTxt2 = S.tex([5.4, 0.7], '\\Sigma=' + fx(a2, 2) + '\\ \\text{m}^2\\ (3\\ \\text{sàn})', { color: K.yellow, size: 0.75 });
    var resTxt3 = S.tex([5.4, 0.7], '\\Sigma=' + fx(a1, 2) + '\\ \\text{m}^2\\ (-50\\not<-50)', { color: K.yellow, size: 0.75 });

    S.step('Mặt bằng có bốn sàn: S1 phòng (offset 0), S2 là WC (−100), S3 ban công (−50), S4 logia (−100); số màu cam là Height Offset From Level (mm).',
      [lagC(outs, 0.2), lagC(names, 0.12, 1)]);
    S.step('Lỗ thang máy vẽ bằng Detail Line, Filled Region hay Detail Component đều chỉ là <b>ký hiệu 2D</b>: hình chữ nhật cùng hai đường chéo, sàn trong mô hình vẫn đặc.',
      [S.create(opSym), S.fadeIn(opTxt, { delay: 0.8 }), S.fadeIn(tagW, { delay: 1 })]);
    S.step('Muốn khối lượng bê tông giảm phải tạo <b>lỗ thật</b> (Edit Boundary hoặc Opening). Khi đó thể tích sàn trừ phần lỗ.',
      [S.fadeOut(tagW), S.create(hole, { delay: 0.4 }), S.fadeOut(opSym.concat([opTxt]), { delay: 0.6, dur: 0.4 }), S.write(fV, { delay: 1 }), S.write(fV2, { delay: 1.8 })], { wait: 1 });
    S.step('Còn hatch sàn âm: tạo <b>Filter</b> cho Category Floors với quy tắc Height Offset From Level bằng −100, rồi gán mẫu hatch trong VV.',
      [S.fadeOut([fV, fV2], { dur: 0.5 }), S.create(ruleBox, { delay: 0.5 }), S.fadeIn([rule, rcat], { delay: 0.8 }), S.write(rr, { delay: 1.3 })]);
    S.step('Filter tự tô mọi sàn thỏa quy tắc: S2 và S4 khớp. Diện tích hatch $2{,}4\\cdot1{,}8 + 2{,}4\\cdot1{,}5 = ' + pv(a1, 2) + '$ m².',
      [S.create([SL[1].fillp, SL[3].fillp], { dur: 0.8 }), lagC(SL[1].hs.concat(SL[3].hs), 0.03, 0.4), S.write(resTxt, { delay: 1.4 })]);
    S.step('Đổi điều kiện thành <b>is less than 0</b>: S3 (−50) cũng bị tô vì −50 < 0. Tổng ' + pv(a2, 2) + ' m² trên 3 sàn.',
      [S.retex(rr, '\\text{Offset}<0'), S.fadeOut(resTxt, { dur: 0.4 }), S.create(SL[2].fillp, { delay: 0.5 }), lagC(SL[2].hs, 0.03, 0.9), S.write(resTxt2, { delay: 1.6 })]);
    S.step('Nhưng <b>is less than −50</b> so sánh nghiêm ngặt: −50 không nhỏ hơn −50 nên S3 rơi ra khỏi bộ lọc, còn lại ' + pv(a1, 2) + ' m².',
      [S.retex(rr, '\\text{Offset}<-50'), S.fadeOut(resTxt2, { dur: 0.4 }), S.fadeOut(SL[2].hs.concat([SL[2].fillp]), { delay: 0.5 }), S.write(resTxt3, { delay: 1.2 })]);
    S.step('<b>Tóm lại:</b> lỗ mở 2D chỉ là ký hiệu, lỗ thật mới giảm bê tông; Filter theo Height Offset tô hatch tự động cho mọi sàn âm.',
      [S.indicate([ruleBox, rr], { dur: 1.2 }), S.indicate(hole, { delay: 0.4 })], { wait: 1.5 });
  }
});
