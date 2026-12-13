/* Hoạt hình ch04 bài 1: View Range — Top, Cut plane, Bottom, View Depth quyết định cắt / thấy / mờ / ẩn */
GeoAnim.register('ch04_view_range', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function lagC(list, gap, delay) { return S.lag(list.map(function (o) { return S.create(o); }), gap, delay); }
    var LV2 = 3.6;
    var ITEMS = [
      ['mong', -1.0, -0.4, -4.0, -2.4], ['c1', -0.4, 3.6, -3.45, -2.95], ['d1', 3.2, 3.6, -5.4, -1.0],
      ['s2', 3.48, 3.6, -5.9, -0.5], ['c2', 3.6, 6.9, -3.45, -2.95], ['d2', 6.5, 6.9, -5.4, -1.0], ['s3', 6.78, 6.9, -5.9, -0.5]
    ];
    function Y(z) { return (z - 2.9) * 1.1; }
    function rect(it) { var a = Y(it[1]), b = Y(it[2]); return [[it[3], a], [it[4], a], [it[4], b], [it[3], b]]; }
    function classify(z0, z1, T, C, B, D) {
      if (z0 > T + 1e-9) return 'hid';
      if (z0 <= C + 1e-9 && z1 >= C - 1e-9) return 'cut';
      if (z0 > C) return 'vis';
      if (z1 >= B - 1e-9) return 'vis';
      if (z1 >= D - 1e-9) return 'far';
      return 'hid';
    }
    var stg = S.value(0);
    var vT = S.value(LV2 + 2.3), vC = S.value(LV2 + 1.2), vB = S.value(LV2), vD = S.value(LV2);
    function state(it) {
      var v = stg.s.v;
      if (v < 0.5) return 'neutral';
      var T = v > 1.5 ? vT.s.v : 99, B = v > 2.5 ? vB.s.v : -99, D = v > 2.5 ? vD.s.v : -99;
      return classify(it[1], it[2], T, vC.s.v, B, D);
    }
    var COL = { neutral: K.white, cut: K.red, vis: K.blue, far: K.grey, hid: K.muted };
    var solids = [], ghosts = [];
    ITEMS.forEach(function (it) {
      solids.push(S.polygon(rect(it), { color: function () { return COL[state(it)]; }, width: 2.5, fill: K.white, fillOpacity: 0.2, visible: function () { return state(it) !== 'hid'; } }));
      ghosts.push(S.polygon(rect(it), { color: K.muted, width: 1.5, dash: 6, visible: function () { return state(it) === 'hid'; } }));
    });
    S.always(function () {
      ITEMS.forEach(function (it, i) {
        var c = state(it), m = solids[i];
        m.s.fill = COL[c]; m.s.fillOpacity = c === 'cut' ? 0.55 : (c === 'far' ? 0.1 : 0.22); m.s.width = c === 'cut' ? 4.5 : 2.5;
      });
    });
    function count(c) { return ITEMS.filter(function (it) { return state(it) === c; }).length; }
    var lvl = S.line([-6.3, Y(LV2)], [0.9, Y(LV2)], { color: K.muted, width: 1.5, dash: 3 });
    var lvlT = S.text([1.15, Y(LV2) - 0.5], 'Level 2', { color: K.muted, size: 0.75, anchor: 'left' });
    function plane(v, col, name, dy, extra) {
      var l = S.segment(function () { return [-6.3, Y(v.s.v)]; }, function () { return [0.9, Y(v.s.v)]; }, { color: col, width: 3, dash: extra ? 0 : 10 });
      var t = S.text(function () { return [-7.2, Y(v.s.v) + dy]; }, name, { color: col, size: 0.8 });
      return [l, t];
    }
    var pT = plane(vT, K.purple, 'Top', 0), pC = plane(vC, K.red, 'Cut', 0), pB = plane(vB, K.green, 'Bottom', 0.32), pD = plane(vD, K.orange, 'Depth', -0.32);
    var rows = [['cut', 'Cắt', K.red], ['vis', 'Thấy', K.blue], ['far', 'Thấy mờ', K.grey], ['hid', 'Ẩn', K.muted]], legend = [], counts = [];
    rows.forEach(function (r, i) {
      var y = 3.9 - i * 0.8;
      legend.push(S.polygon([[2.5, y - 0.2], [2.9, y - 0.2], [2.9, y + 0.2], [2.5, y + 0.2]], { color: r[2], fill: r[2], fillOpacity: 0.3, dash: r[0] === 'hid' ? 5 : 0, width: 2.5 }));
      legend.push(S.text([3.15, y], r[1], { color: r[2] === K.muted ? K.text : r[2], size: 0.85, anchor: 'left' }));
      counts.push(S.text([7.3, y], function () { return '' + count(r[0]); }, { color: K.white, size: 0.95 }));
    });
    var val = [
      S.tex([2.5, -0.7], 'T = 3{,}6 + 2{,}3 = 5{,}9\\ \\text{m}', { color: K.purple, size: 0.85, anchor: 'left' }),
      S.tex([2.5, -1.5], 'C = 3{,}6 + 1{,}2 = 4{,}8\\ \\text{m}', { color: K.red, size: 0.85, anchor: 'left' }),
      S.tex([2.5, -2.3], 'B = 3{,}6 + 0 = 3{,}6\\ \\text{m}', { color: K.green, size: 0.85, anchor: 'left' }),
      S.tex([2.5, -3.1], 'D = 3{,}6 + 0 = 3{,}6\\ \\text{m}', { color: K.orange, size: 0.85, anchor: 'left' })
    ];
    var Sx = 5.4, Sy = -2.6, k = 4.6 / 420;
    function box(w, h) { return [[Sx - w * k / 2, Sy - h * k / 2], [Sx + w * k / 2, Sy - h * k / 2], [Sx + w * k / 2, Sy + h * k / 2], [Sx - w * k / 2, Sy + h * k / 2]]; }
    var L1 = 11400, L2 = 7500;
    var sheet = S.polygon(box(420, 297), { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.05 });
    var sheetT = S.text([Sx, -0.55], 'Khổ A3: 420 × 297 mm', { color: K.muted, size: 0.8 });
    var plan = S.polygon(box(L1 / 100, L2 / 100), { color: K.yellow, width: 2.5, dash: 6, fill: K.yellow, fillOpacity: 0.15 });
    var scT = S.tex([Sx, -4.6], '1:100:\\ \\ ' + S.fmt(L1 / 100, 0) + ' \\times ' + S.fmt(L2 / 100, 0) + '\\ \\text{mm}', { color: K.yellow, size: 0.9 });

    S.step('Cắt dọc một khung nhà: móng, cột, dầm và sàn của hai tầng. Mặt bằng <b>Tầng 2</b> nhìn xuống từ Level 2 (+3,600). Hỏi: cấu kiện nào được vẽ, cái nào bị giấu?',
      [lagC(solids.concat(ghosts), 0.12), S.create(lvl, { delay: 0.8 }), S.fadeIn(lvlT, { delay: 1 })]);
    S.step('Mặt phẳng <b>Cut plane</b> đặt cao hơn Level 2 một khoảng +1200: cao độ $3{,}6 + 1{,}2 = 4{,}8$ m. Cái nào giao mặt này thì <b>bị cắt</b>: cột tầng 2 hiện đỏ, vẽ nét đậm.',
      [S.create(pC), S.set(stg, { v: 1, dur: 0.6, delay: 0.8 }), S.fadeIn(legend, { delay: 1.2 }), S.fadeIn(counts, { delay: 1.2 }), S.fadeIn(val[1], { delay: 1 })]);
    S.step('<b>Top</b> (+2300 ⇒ 5,9 m) là trần vùng nhìn. Đáy dầm và sàn tầng 3 nằm hẳn phía trên Top nên bị <b>ẩn</b>.',
      [S.create(pT), S.set(stg, { v: 2, dur: 0.6, delay: 0.8 }), S.fadeIn(val[0], { delay: 0.8 })]);
    S.step('<b>Bottom</b> và <b>View Depth</b> đang đặt 0 (3,6 m). Cột, dầm, sàn tầng 2 có đỉnh +3,6 vẫn <b>thấy</b>; móng đỉnh −0,4 nằm dưới Depth nên bị ẩn.',
      [S.create([pB, pD]), S.set(stg, { v: 3, dur: 0.6, delay: 0.8 }), S.fadeIn([val[2], val[3]], { delay: 0.8 })]);
    S.step('Hạ <b>View Depth</b> xuống −4500 (⇒ −0,9 m): móng đỉnh −0,4 nằm giữa Depth và Bottom nên <b>thấy mờ</b>.',
      [S.set(vD, { v: LV2 - 4.5, dur: 1.6 }), S.retex(val[3], 'D = 3{,}6 - 4{,}5 = -0{,}9\\ \\text{m}', { delay: 0.8 }), S.indicate(pD[1], { delay: 1.6 })]);
    S.step('Quy tắc: $z_0 > T$ ẩn · $z_0 \\le C \\le z_1$ cắt · còn lại thấy nếu $z_1 \\ge B$, mờ nếu $D \\le z_1 < B$, ẩn nếu $z_1 < D$. Kết quả: 1 cắt, 3 thấy, 1 mờ, 2 ẩn.',
      [S.indicate(counts, { dur: 1.2 })]);
    S.step('Cuối cùng là tỉ lệ: mặt bằng dài 11,4 m × 7,5 m in <b>1:100</b> chỉ còn $114 \\times 75$ mm trên giấy A3…',
      [S.fadeOut(val, { dur: 0.5 }), S.create(sheet, { delay: 0.5 }), S.fadeIn(sheetT, { delay: 0.8 }), S.create(plan, { delay: 1.2 }), S.write(scT, { delay: 1.4 })]);
    S.step('…đổi sang <b>1:50</b> thì $11400 / 50 = 228$ mm và $7500/50 = 150$ mm: vẫn nhỏ hơn 420 × 297 nhưng sát khung tên. Crop Region giúp cắt vừa khung.',
      [S.transform(plan, box(L1 / 50, L2 / 50), { dur: 1.4 }), S.retex(scT, '1:50:\\ \\ ' + S.fmt(L1 / 50, 0) + ' \\times ' + S.fmt(L2 / 50, 0) + '\\ \\text{mm}', { delay: 0.7 })]);
    S.step('<b>Tóm lại:</b> Cut plane cho nét cắt; giữa Top và Bottom là thấy; giữa Bottom và View Depth là mờ; ngoài vùng là ẩn. Chỉnh View Range, đừng ẩn tay từng cấu kiện.',
      [S.indicate([pC[0], pT[0], pB[0], pD[0]], { dur: 1.2 })], { wait: 1.5 });
  }
});
