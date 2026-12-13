/* Hoạt hình ch01 bài 2: công trình ví dụ — mặt cắt cao độ, hồ bơi mái, móng cọc 250x250 */
GeoAnim.register('ch01_cong_trinh_vi_du', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function fm(x, d) { return x.toFixed(d == null ? 2 : d).replace('.', ','); }
    function Y(z) { return (z - 1.65) * 0.36; }          // cao độ (m) -> toạ độ vẽ
    var X0 = -5.0, X1 = -0.4, XM = (X0 + X1) / 2;
    var lv = [[-2.5, 'Hầm'], [-0.1, 'Tầng 1'], [2.78, 'Tầng 2'], [5.68, 'Tầng 3'], [9.88, 'Sân thượng'], [12.68, 'Mái'], [14.8, 'Đỉnh mái']];
    var gz = -0.1, i;
    // đất và nền
    var soil = S.polygon([[X0 - 1.2, Y(gz)], [X1 + 1.2, Y(gz)], [X1 + 1.2, Y(-11.8)], [X0 - 1.2, Y(-11.8)]], { color: K.orange, fill: K.orange, fillOpacity: 0.12, width: 2, dash: 6 });
    var gl = S.segment([X0 - 1.2, Y(gz)], [X1 + 1.2, Y(gz)], { color: K.orange, width: 2.5 });
    var gtx = S.text([X1 + 0.5, Y(-7)], 'đất', { color: K.orange, size: 0.7 });
    // sàn các tầng và nhãn cao độ
    var slabs = [], labs = [], ticks = [];
    for (i = 0; i < lv.length; i++) {
      var y = Y(lv[i][0]);
      slabs.push(S.segment([X0, y], [X1, y], { color: K.blue, width: 5 }));
      ticks.push(S.segment([X0 - 0.15, y], [X0, y], { color: K.muted, width: 1.5 }));
      labs.push(S.text([X0 - 0.2, y], lv[i][1] + '  ' + (lv[i][0] < 0 ? '−' : '+') + fm(Math.abs(lv[i][0]), 2), { color: K.blue, size: 0.62, anchor: 'right' }));
    }
    var names = [];
        // chiều cao tầng tính từ cao độ
    var hs = [], hl = [];
    for (i = 0; i < lv.length - 1; i++) {
      var h = lv[i + 1][0] - lv[i][0], ym = Y((lv[i][0] + lv[i + 1][0]) / 2);
      hs.push(S.segment([X1 + 0.3, Y(lv[i][0])], [X1 + 0.3, Y(lv[i + 1][0])], { color: K.teal, width: 2 }));
      hl.push(S.text([X1 + 0.55, ym], fm(h, 2) + ' m', { color: K.teal, size: 0.6, anchor: 'left' }));
    }
    // vách hầm và cột
    var wall = [S.polygon([[X0 - 0.12, Y(-2.5)], [X0, Y(-2.5)], [X0, Y(-0.1)], [X0 - 0.12, Y(-0.1)]], { color: K.grey, fill: K.grey, fillOpacity: 0.7, width: 1 }),
      S.polygon([[X1, Y(-2.5)], [X1 + 0.12, Y(-2.5)], [X1 + 0.12, Y(-0.1)], [X1, Y(-0.1)]], { color: K.grey, fill: K.grey, fillOpacity: 0.7, width: 1 })];
    var cols = [];
    [X0 + 0.5, XM + 0.3, X1 - 0.5].forEach(function (cx) { cols.push(S.segment([cx, Y(-2.5)], [cx, Y(14.8)], { color: K.purple, width: 3 })); });
    // hồ bơi trên sân thượng: dài 8 x 5,4 m, sâu 1,2 m, mặt nước +8,70
    var zs = 8.7, zb = zs - 1.2, px0 = XM - 0.1, px1 = X1 - 0.25;
    var pool = S.polygon([[px0, Y(zs)], [px1, Y(zs)], [px1, Y(zb)], [px0, Y(zb)]], { color: K.teal, fill: K.teal, fillOpacity: 0.45, width: 2.5 });
    var pls = S.text([XM + 1.0, Y(zb) - 0.2], 'hồ bơi', { color: K.teal, size: 0.6 });
    var V = 8 * 5.4 * 1.2, Wp = V * 10, pw = 1.2 * 10;
    // móng: đài và cọc
    var capTop = -2.65, capBot = -3.45, pb = capBot - 8;
    var cap = S.polygon([[X0 + 0.3, Y(capTop)], [X1 - 0.3, Y(capTop)], [X1 - 0.3, Y(capBot)], [X0 + 0.3, Y(capBot)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.3, width: 2.5 });
    var piles = [];
    [X0 + 0.6, XM, X1 - 0.6].forEach(function (cx) {
      piles.push(S.polygon([[cx - 0.14, Y(capBot)], [cx + 0.14, Y(capBot)], [cx + 0.14, Y(pb)], [cx - 0.14, Y(pb)]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.55, width: 2 }));
    });
    var pileDim = S.segment([X1 + 0.3, Y(capBot)], [X1 + 0.3, Y(pb)], { color: K.yellow, width: 2 });
    var pileTx = S.text([X1 + 0.55, Y(capBot - 4)], '8 m', { color: K.yellow, size: 0.7, anchor: 'left' });
    // đường truyền tải
    var arrows = [];
    [X0 + 0.5, XM + 0.3, X1 - 0.5].forEach(function (cx) { arrows.push(S.arrow([cx + 0.22, Y(13.8)], [cx + 0.22, Y(-2.7)], { color: K.red, width: 3 })); });
    // bảng phải
    var RX = 1.4;
    var t1 = S.text([RX, 3.9], '1 hầm + 3 tầng + sân thượng', { color: K.yellow, size: 0.85, anchor: 'left' });
    var tH = S.tex([RX, 2.5], 'H = 14{,}8 \\text{ m so với } \\pm 0', { color: K.blue, size: 0.95, anchor: 'left' });
    var tH3 = S.tex([RX, 2.0], 'h_{T3\\to ST} = 9{,}88 - 5{,}68 = ' + S.fmt(9.88 - 5.68, 2) + '\\text{ m}', { color: K.teal, size: 0.9, anchor: 'left' });
    var tV = S.tex([RX, 2.9], 'V = 8 \\times 5{,}4 \\times 1{,}2 = ' + S.fmt(V, 2) + '\\ \\text{m}^3', { color: K.teal, size: 0.9, anchor: 'left' });
    var tW = S.tex([RX, 1.6], 'W \\approx 10\\,V = ' + S.fmt(Wp, 0) + '\\ \\text{kN}', { color: K.teal, size: 0.9, anchor: 'left' });
    var tp = S.tex([RX, 0.3], 'p = 10 \\times 1{,}2 = ' + S.fmt(pw, 0) + '\\ \\text{kN/m}^2', { color: K.yellow, size: 0.95, anchor: 'left' });
    var tSl = S.tex([RX, 3.0], '\\text{Sàn } 100: \\ 0{,}1 \\times 25 = ' + S.fmt(0.1 * 25, 1) + '\\ \\text{kN/m}^2', { color: K.blue, size: 0.9, anchor: 'left' });
    var pileW = 0.25 * 0.25 * 8 * 25;
    var tPile = S.tex([RX, 1.6], '\\text{Cọc } 250{\\times}250{\\times}8000: \\ 0{,}25^2 \\times 8 \\times 25 = ' + S.fmt(pileW, 1) + '\\ \\text{kN}', { color: K.yellow, size: 0.8, anchor: 'left' });
    var tChain = S.text([RX, -0.2], 'sàn → dầm → cột → đài → cọc → đất', { color: K.red, size: 0.85, anchor: 'left' });
    var tNeed = S.text([RX, -1.6], 'Tải nặng ở trên cao, đất ở dưới sâu — cọc dài 8 m làm cầu nối', { color: K.muted, size: 0.7, anchor: 'left' });
    var fin = S.text([RX, -3.4], 'Cao độ → tải → đường truyền', { color: K.yellow, size: 0.85, anchor: 'left' });
    var t2 = S.text([RX, 0.9], 'Mỗi tầng một cao độ sàn; chiều cao tầng = hiệu hai cao độ', { color: K.text, size: 0.72, anchor: 'left' });

    S.step('Bộ bản vẽ kiến trúc cho ta một <b>mặt cắt</b>. Mặt đất ở cao độ $-0{,}10$; dưới đất là tầng hầm, trên đất là nhà.',
      [S.fadeIn(soil), S.create(gl, { delay: 0.3 }), S.fadeIn(gtx, { delay: 0.6 }), S.write(t1, { delay: 0.5 })]);
    S.step('Đọc <b>cao độ các sàn</b> theo thứ tự từ hầm lên mái: $-2{,}50$; $-0{,}10$; $+2{,}78$; $+5{,}68$; $+9{,}88$; $+12{,}68$; $+14{,}80$.',
      [S.lag(S.create(slabs), 0.35), S.lag(S.create(ticks), 0.35), S.lag(S.fadeIn(labs), 0.35, 0.2)]);
    S.step('Hiệu hai cao độ liền nhau là <b>chiều cao tầng</b>. Lạ nhất là tầng 3 lên sân thượng: tới $4{,}20$ m.',
      [S.fadeOut(t1, { dur: 0.4 }), S.lag(S.create(hs), 0.25), S.lag(S.fadeIn(hl), 0.25, 0.3), S.write(tH3, { delay: 1.6 }), S.indicate(hl[3], { delay: 2.4 })]);
    S.step('Hệ chịu lực là <b>khung BTCT</b>: cột (tím), vách hầm dày $200$ chắn đất và nước, sàn dày $100$ mm.',
      [S.fadeOut([tH3], { dur: 0.4 }), S.create(cols, { delay: 0.3 }), S.fadeIn(wall, { delay: 0.6 }), S.write(tSl, { delay: 0.8 })]);
    S.step('Trên sân thượng có <b>hồ bơi</b> $8 \\times 5{,}4$ m, sâu $1{,}2$ m. Thể tích nước $V$, trọng lượng $W$ và áp lực đáy hồ là tải lớn nhất của nhà.',
      [S.fadeOut(tSl, { dur: 0.4 }), S.create(pool, { delay: 0.4 }), S.fadeIn(pls, { delay: 1 }), S.write(tV, { delay: 0.8 }), S.write(tW, { delay: 1.6 }), S.write(tp, { delay: 2.4 }), S.indicate(tp, { delay: 3 })]);
    S.step('Dưới cùng là <b>móng cọc</b>: đài cao $800$, cọc BTCT $250 \\times 250$ dài $8$ m. Cọc chịu nén, khi có nước đẩy nổi còn chịu cả nhổ.',
      [S.fadeOut([tV, tW, tp], { dur: 0.4 }), S.create(cap, { delay: 0.3 }), S.lag(S.create(piles), 0.3, 0.7), S.create(pileDim, { delay: 1.5 }), S.fadeIn(pileTx, { delay: 1.8 }), S.write(tPile, { delay: 2 })]);
    S.step('Tải đi theo một đường: từ sàn qua dầm, <b>cột</b>, xuống <b>đài</b>, rồi <b>cọc</b> truyền xuống đất.',
      [S.lag(S.create(arrows, { dur: 1.8 }), 0.3), S.write(tChain, { delay: 0.8 }), S.fadeIn(tNeed, { delay: 1.6 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> đọc đúng cao độ, vị trí hồ bơi, hầm và cọc thì mới biết tải nằm ở đâu và truyền xuống thế nào.',
      [S.fadeOut([tPile, tNeed], { dur: 0.4 }), S.write(tH, { delay: 0.5 }), S.fadeIn(fin, { delay: 1 }), S.indicate(fin, { delay: 1.6 }), S.indicate(arrows, { delay: 1.6 })], { wait: 1.5 });
  }
});
