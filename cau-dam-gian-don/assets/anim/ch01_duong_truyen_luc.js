/* Hoạt hình ch01 bài 1: các bộ phận cầu dầm giản đơn, đường truyền lực từ bánh xe xuống đất, nhịp tính toán */
GeoAnim.register('ch01_duong_truyen_luc', {
  bbox: [-3, 7, 19, -6.8],
  build: function (S, K) {
    var L = 33, a = 0.3, Ltt = L - 2 * a, hmin = 0.045 * Ltt, f = function (v, d) { return S.fmt(v, d); };
    var xs = [0.9, 15.1];
    function rect(x0, y0, x1, y1, col, o) {
      o = o || {};
      return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { color: col, fill: col, fillOpacity: o.fo || 0.3, width: 2.5 });
    }
    var deck = rect(0, 2.0, 16, 2.4, K.orange, { fo: 0.5 });
    var girder = rect(0, 0.6, 16, 2.0, K.blue);
    var bear = [], cap = [], col = [], pcap = [], pile = [];
    xs.forEach(function (x) {
      bear.push(rect(x - 0.35, 0.3, x + 0.35, 0.6, K.yellow, { fo: 0.6 }));
      cap.push(rect(x - 1.2, -0.5, x + 1.2, 0.3, K.teal));
      col.push(rect(x - 0.6, -3.0, x + 0.6, -0.5, K.teal));
      pcap.push(rect(x - 1.6, -3.8, x + 1.6, -3.0, K.purple));
      pile.push(rect(x - 1.2, -6.4, x - 0.8, -3.8, K.purple), rect(x + 0.8, -6.4, x + 1.2, -3.8, K.purple));
    });
    var ground = S.segment([-3, -4.3], [19, -4.3], { color: K.grey, width: 2, dash: 8 });
    var gtxt = S.text([16.9, -3.9], 'nền đất', { color: K.muted, anchor: 'left' });
    var lDeck = S.text([2.2, 3.0], 'bản mặt cầu', { color: K.orange, anchor: 'left' });
    var lGir = S.text([5.5, 1.3], 'dầm chủ', { color: K.blue, anchor: 'left' });
    var lBear = S.text([13.6, 0.45], 'gối cầu', { color: K.yellow, anchor: 'right' });
    var lCap = S.text([3.0, -0.15], 'xà mũ', { color: K.teal, anchor: 'left' });
    var lCol = S.text([3.0, -1.8], 'thân trụ', { color: K.teal, anchor: 'left' });
    var lPc = S.text([3.0, -3.4], 'bệ cọc', { color: K.purple, anchor: 'left' });
    var lPile = S.text([3.0, -5.2], 'cọc', { color: K.purple, anchor: 'left' });
    var wheel = S.circle([8, 3.5], 0.6, { color: K.white, fill: K.grey, fillOpacity: 0.6, width: 3 });
    var wArr = S.arrow([8, 5.2], [8, 4.2], { color: K.red, width: 4 });
    var wTxt = S.tex([9.2, 4.7], 'P', { color: K.red, size: 1 });
    var d1 = S.segment([0, 4.6], [16, 4.6], { color: K.white, width: 2 });
    var d1a = S.segment([0, 4.3], [0, 4.9], { color: K.white, width: 2 });
    var d1b = S.segment([16, 4.3], [16, 4.9], { color: K.white, width: 2 });
    var t1 = S.tex([8, 5.3], 'L = ' + L + '\\ \\text{m}', { color: K.white, size: 0.9 });
    var d2 = S.segment([xs[0], 3.5], [xs[1], 3.5], { color: K.yellow, width: 2 });
    var d2a = S.segment([xs[0], 2.8], [xs[0], 3.9], { color: K.yellow, width: 2, dash: 5 });
    var d2b = S.segment([xs[1], 2.8], [xs[1], 3.9], { color: K.yellow, width: 2, dash: 5 });
    var t2 = S.tex([8, 3.15], 'L_{tt} = L - 2a = ' + L + ' - 2\\cdot ' + f(a, 1) + ' = ' + f(Ltt, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.9 });
    var ta = S.tex([0.45, 3.9], 'a', { color: K.yellow, size: 0.8 });
    var da = S.segment([0, 3.5], [xs[0], 3.5], { color: K.yellow, width: 3 });
    var hb = S.segment([17.2, 0.6], [17.2, 2.4], { color: K.green, width: 3 });
    var ht = S.tex([17.9, 1.5], 'h', { color: K.green, size: 1 });
    var hmt = S.tex([8, -1.5], 'h \\ge 0{,}045L_{tt} = ' + f(hmin, 2) + '\\ \\text{m}', { color: K.green, size: 0.9 });
    var all = [deck, girder].concat(bear, cap, col, pcap, pile);
    S.step('Một nhịp <b>cầu dầm giản đơn</b>: <b>bản mặt cầu</b> nằm trên các <b>dầm chủ</b> – đây là kết cấu phần trên.',
      [S.create(girder, { dur: 1.2 }), S.create(deck, { delay: 0.8 }), S.write(lGir, { delay: 1.2 }), S.write(lDeck, { delay: 1.6 })]);
    S.step('Dầm kê lên hai <b>gối cầu</b>, gối đặt trên <b>xà mũ</b> của mố hoặc trụ.',
      [S.create(bear, { dur: 0.8 }), S.create(cap, { delay: 0.6 }), S.write(lBear, { delay: 0.8 }), S.write(lCap, { delay: 1.1 })]);
    S.step('Dưới xà mũ là <b>thân trụ</b>, rồi <b>bệ cọc</b> và <b>cọc</b> cắm sâu xuống đất tốt – đó là kết cấu phần dưới và móng.',
      [S.create(col, { dur: 0.8 }), S.create(pcap, { delay: 0.6 }), S.create(pile, { delay: 1.2 }), S.create(ground, { delay: 0.5 }), S.write(gtxt, { delay: 1 }),
       S.write(lCol, { delay: 0.8 }), S.write(lPc, { delay: 1.3 }), S.write(lPile, { delay: 1.7 })]);
    S.step('Một bánh xe đè lên mặt cầu. Lực đi xuống theo đường nào?',
      [S.fadeOut([lDeck], { dur: 0.3 }), S.create(wheel), S.create(wArr, { delay: 0.5 }), S.write(wTxt, { delay: 0.8 })]);
    S.step('<b>Bản mặt cầu → dầm chủ → gối → xà mũ → thân trụ → bệ → cọc → đất</b>. Từng bộ phận lần lượt “sáng” lên.',
      [S.indicate(deck, { dur: 0.9 }), S.indicate(girder, { delay: 0.8, dur: 0.9 }), S.indicate(bear, { delay: 1.6, dur: 0.9 }), S.indicate(cap, { delay: 2.4, dur: 0.9 }),
       S.indicate(col, { delay: 3.2, dur: 0.9 }), S.indicate(pcap, { delay: 4.0, dur: 0.9 }), S.indicate(pile, { delay: 4.8, dur: 0.9 })], { wait: 1 });
    S.step('Dầm dài $L = ' + L + '$ m, nhưng gối đặt cách đầu dầm một đoạn $a$ (vẽ phóng to).',
      [S.fadeOut([wheel, wArr, wTxt, lBear, lCap, lGir], { dur: 0.4 }), S.create([d1, d1a, d1b], { delay: 0.4 }), S.write(t1, { delay: 0.8 }), S.write(ta, { delay: 1.2 }), S.create(da, { delay: 1.2 })]);
    S.step('<b>Nhịp tính toán</b> là khoảng cách giữa tim hai gối: $L_{tt} = L - 2a = ' + f(Ltt, 1) + '$ m (với $a = ' + f(a, 1) + '$ m). Biểu đồ nội lực vẽ trên $L_{tt}$.',
      [S.create([d2, d2a, d2b]), S.write(t2, { delay: 0.8 })], { wait: 1 });
    S.step('Chiều cao dầm (kể cả bản mặt cầu) nên không nhỏ hơn $0{,}045L_{tt} = ' + f(hmin, 2) + '$ m – cầu ví dụ dùng $h = 1{,}65$ m là đạt.',
      [S.fadeOut([lPile, lPc, lCol, gtxt], { dur: 0.3 }), S.create(hb, { delay: 0.3 }), S.write(ht, { delay: 0.6 }), S.write(hmt, { delay: 1 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> lực đi từ bánh xe → bản → dầm → gối → xà mũ → trụ → bệ → cọc → đất; dầm tính trên nhịp $L_{tt} = L - 2a$.',
      [S.indicate(t2, { dur: 1.2 }), S.indicate(hmt, { delay: 0.4 })], { wait: 1.5 });
  }
});
