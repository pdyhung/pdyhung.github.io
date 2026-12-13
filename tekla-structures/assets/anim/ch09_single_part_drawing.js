/* Hoạt hình ch09 b4: single part drawing, phôi, khối lượng tấm, một mark một bản vẽ, multi-drawing */
GeoAnim.register('ch09_single_part_drawing', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var rect = function (x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
    function tick(x, y, c) { return S.segment([x - 0.1, y - 0.1], [x + 0.1, y + 0.1], { color: c, width: 2 }); }
    var plKg = function (w, l, t, n, d) { return (w * l - n * Math.PI * d * d / 4) * t * 7850e-9; };
    var i;

    /* mini cột + bản đế */
    var cx = -5;
    var co = { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 };
    var po = { color: K.orange, fill: K.orange, fillOpacity: 0.28, width: 3 };
    var shaft = S.polygon(rect(cx - 0.2, -3.0, cx + 0.2, 3.2), co);
    var base = S.polygon(rect(cx - 0.75, -3.25, cx + 0.75, -3.0), po);
    var pa = S.polygon(rect(cx + 0.2, -0.4, cx + 0.7, 0.1), po);
    var pb = S.polygon(rect(cx + 0.2, 1.9, cx + 0.7, 2.4), po);
    var ell = []; for (i = 0; i < 40; i++) ell.push([cx + 1.15 * Math.cos(i / 40 * 2 * Math.PI), -3.1 + 0.55 * Math.sin(i / 40 * 2 * Math.PI)]);
    var ring = S.polygon(ell, { color: K.yellow, width: 2.5 });
    var tag = S.tex([cx, 4.0], '\\mathrm{SC\\text{-}1}\\ \\ 1{:}25', { color: K.white, size: 0.95 });
    var colObjs = [shaft, base, pa, pb, ring, tag];

    /* bản đế 360 x 180, 4 lỗ Ø26 */
    var W = 360, H = 180, sc = 0.014, px = 1.4, py = -1.0;
    var X = function (m) { return px + m * sc; }, Y = function (m) { return py + m * sc; };
    var plate = S.polygon(rect(X(0), Y(0), X(W), Y(H)), { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 3 });
    var hp = [[100, 40], [260, 40], [100, 140], [260, 140]];
    var holes = hp.map(function (p) { return S.circle([X(p[0]), Y(p[1])], 0.2, { color: K.green, width: 2.5 }); });
    var arrow1 = S.arrow([cx + 1.3, -3.1], [X(0) - 0.1, Y(60)], { color: K.yellow, width: 2.5 });
    var lbPL = S.tex([X(70), Y(H) + 0.6], '\\text{PL16}', { color: K.orange, size: 0.95 });
    var lbBM = S.tex([X(290), Y(H) + 0.6], '4\\text{D}26', { color: K.green, size: 0.95 });
    /* dim ngang 100-160-100 (xanh dương), tổng 360 (vàng); dim dọc 40-100-40 */
    var yh = Y(0) - 0.55, hx = [0, 100, 260, 360], hseg = [], hlab = [];
    for (i = 0; i < 3; i++) {
      hseg.push([S.segment([X(hx[i]), yh], [X(hx[i + 1]), yh], { color: K.blue, width: 2.5 }), tick(X(hx[i + 1]), yh, K.blue)]);
      hlab.push(S.tex([X((hx[i] + hx[i + 1]) / 2), yh - 0.4], String(hx[i + 1] - hx[i]), { color: K.blue, size: 0.75 }));
    }
    var h0 = tick(X(0), yh, K.blue);
    var yt = yh - 1.0;
    var totH = [S.segment([X(0), yt], [X(W), yt], { color: K.yellow, width: 2.5 }), tick(X(0), yt, K.yellow), tick(X(W), yt, K.yellow)];
    var totHl = S.tex([X(180), yt - 0.4], '360', { color: K.yellow, size: 0.8 });
    var xv = X(W) + 0.55, vx = [0, 40, 140, 180], vseg = [], vlab = [];
    for (i = 0; i < 3; i++) {
      vseg.push([S.segment([xv, Y(vx[i])], [xv, Y(vx[i + 1])], { color: K.blue, width: 2.5 }), tick(xv, Y(vx[i + 1]), K.blue)]);
      vlab.push(S.tex([xv + 0.5, Y((vx[i] + vx[i + 1]) / 2)], String(vx[i + 1] - vx[i]), { color: K.blue, size: 0.75 }));
    }
    var v0 = tick(xv, Y(0), K.blue);
    var dimObjs = [h0, v0].concat(hseg, hlab, vseg, vlab, totH, [totHl]);

    /* phôi có dư cắt */
    var cut = 10, bw = W + 2 * cut, bh = H + 2 * cut;
    var blank = S.polygon(rect(X(-cut), Y(-cut), X(W + cut), Y(H + cut)), { color: K.yellow, width: 2, dash: 6 });
    var blankT = S.tex([X(180), -4.45], '\\text{phôi} = (360+20)\\times(180+20) = ' + bw + '\\times' + bh, { color: K.yellow, size: 0.85 });

    /* khối lượng */
    var area = W * H - 4 * Math.PI * 26 * 26 / 4;
    var mass = plKg(180, 360, 16, 4, 26);
    var mA = S.tex([3.7, 4.4], 'A = 180\\cdot360 - 4\\cdot\\pi\\cdot26^2/4 \\approx ' + Math.round(area) + '\\ \\text{mm}^2', { color: K.white, size: 0.85 });
    var mM = S.tex([3.7, 3.55], 'm = A\\cdot16\\cdot7850\\cdot10^{-9} \\approx ' + S.fmt(mass, 2) + '\\ \\text{kg}', { color: K.yellow, size: 0.95 });
    var spObjs = [plate, lbPL, lbBM, blank, blankT, mA, mM, arrow1].concat(holes, dimObjs);

    /* 18 bản mã giống nhau → một bản vẽ */
    var cells = [], gx = -6.2, gy = 2.6;
    for (i = 0; i < 18; i++) {
      cells.push(S.polygon(rect(gx + (i % 6) * 1.25, gy - Math.floor(i / 6) * 0.95, gx + (i % 6) * 1.25 + 0.9, gy - Math.floor(i / 6) * 0.95 - 0.6), { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 2.5 }));
    }
    var cap = S.tex([-2.7, 3.7], '\\text{PL-140X260X10, 6 lỗ Ø22} \\;\\to\\; \\text{P10-1}', { color: K.orange, size: 0.9 });
    var sheet = S.polygon(rect(2.6, -2.2, 6.6, 1.4), { color: K.white, fill: K.white, fillOpacity: 0.06, width: 3 });
    var sheetT = S.tex([4.6, 2.0], '\\text{1 bản vẽ P10-1}', { color: K.white, size: 0.95 });
    var target = rect(3.5, -0.6, 5.7, 0.5);
    var m18 = 18 * plKg(140, 260, 10, 6, 22);
    var cnt = S.tex([4.6, -1.3], '\\times 18 \\;\\approx\\; ' + S.fmt(m18, 1) + '\\ \\text{kg}', { color: K.yellow, size: 1 });
    var bomT = S.text([4.6, -3.0], 'số lượng nằm ở bảng khối lượng', { color: K.muted, size: 0.9 });
    var cvObjs = [cap, sheet, sheetT, cnt, bomT].concat(cells);

    /* multi-drawing */
    var mbox = S.polygon(rect(0.2, 3.3, 4.2, 4.5), { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.1 });
    var mboxT = S.text([2.2, 3.9], 'Create multi-drawing', { color: K.yellow, size: 1 });
    var cxs = [-5.2, -2.2, 0.8, 3.8].map(function (v) { return v + 2.2; });
    cxs = [-3.6, -0.9, 1.8, 4.5];
    var names = ['trục 1', 'trục 2', 'trục 3', 'trục B'];
    var bus = S.polyline([[2.2, 3.3], [2.2, 2.6]], { color: K.yellow, width: 2.5 });
    var bus2 = S.segment([cxs[0], 2.6], [cxs[3], 2.6], { color: K.yellow, width: 2.5 });
    var drops = cxs.map(function (x) { return S.arrow([x, 2.6], [x, 1.7], { color: K.yellow, width: 2.5 }); });
    var sheets = cxs.map(function (x) { return S.polygon(rect(x - 1.05, -1.6, x + 1.05, 1.5), { color: K.green, fill: K.green, fillOpacity: 0.1, width: 3 }); });
    var inner = cxs.map(function (x) { return S.polygon(rect(x - 0.7, -0.8, x + 0.7, 1.0), { color: K.white, width: 1.5 }); });
    var nm = cxs.map(function (x, j) { return S.text([x, -2.1], 'GA ' + names[j], { color: K.green, size: 0.95 }); });
    var msg = S.text([0.45, -3.2], 'đã áp @GA 1-75, @DIM, @PM...', { color: K.muted, size: 0.9 });
    var mdObjs = [mbox, mboxT, bus, bus2, msg].concat(drops, sheets, inner, nm);
    var f1 = S.text([0.45, -3.6], 'mỗi mark: một bản vẽ single part', { color: K.yellow, size: 1.05 });
    var f2 = S.text([0.45, -4.4], 'nhiều bản cùng loại: multi-drawing', { color: K.yellow, size: 1.05 });

    S.step('Ở bản vẽ assembly tỉ lệ 1:25, bản đế chân cột chỉ là một nét nhỏ. Thợ cắt tấm cần một tờ riêng cho từng bản mã.',
      [S.lag(S.create([shaft, base, pa, pb]), 0.2), S.write(tag, { delay: 0.8 }), S.create(ring, { delay: 1.4 })]);
    S.step('Đó là bản vẽ <b>single part</b> (@SG 1-10): chọn bản đế, chuột phải, Create single part drawing.',
      [S.create(arrow1, { delay: 0.2 }), S.create(plate, { delay: 0.8, dur: 1.2 }), S.write(lbPL, { delay: 1.6 })]);
    S.step('Bản vẽ ghi <b>vị trí lỗ</b>: 4 lỗ Ø26, bolt mark <b>4D26</b>; dim ngang $100 + 160 + 100 = 360$ và dim dọc $40 + 100 + 40 = 180$.',
      [S.lag(S.create(holes), 0.2), S.write(lbBM, { delay: 0.8 }), S.fadeIn([h0, v0], { delay: 1 }),
       S.lag(hseg.concat(vseg).map(function (a) { return S.create(a, { dur: 0.5 }); }), 0.25, 1.2), S.lag(hlab.concat(vlab).map(function (e) { return S.write(e, { dur: 0.4 }); }), 0.25, 1.4),
       S.create(totH, { delay: 2.4 }), S.write(totHl, { delay: 2.8 })], { wait: 1 });
    S.step('<b>Phôi</b> để cắt phải cộng dư cắt (ví dụ 10 mm mỗi cạnh, do xưởng quy định): $(360 + 20) \\times (180 + 20) = ' + bw + ' \\times ' + bh + '$ mm.',
      [S.create(blank, { dur: 1.2 }), S.write(blankT, { delay: 0.8 })], { wait: 1 });
    S.step('<b>Khối lượng</b>: lấy diện tích tấm trừ bốn lỗ rồi nhân bề dày 16 mm và $7850\\ \\text{kg/m}^3$, được khoảng $' + S.fmt(mass, 2) + '$ kg.',
      [S.fadeOut(colObjs.concat([arrow1]), { dur: 0.5 }), S.write(mA, { delay: 0.4 }), S.write(mM, { delay: 1.6 }), S.indicate(mM, { delay: 3 })], { wait: 1 });
    S.step('Giờ xét BT-01: có <b>18 bản mã</b> PL-140X260X10 giống hệt nhau, sau đánh số chúng cùng một mark P10-1.',
      [S.fadeOut(spObjs.filter(function (o) { return colObjs.indexOf(o) < 0 && o !== arrow1; }), { dur: 0.6 }), S.write(cap, { delay: 0.7 }), S.lag(S.create(cells, { dur: 0.5 }), 0.07, 0.8)], { wait: 1 });
    S.step('Cùng mark thì chỉ cần <b>một bản vẽ</b>; số lượng 18 nằm ở bảng khối lượng, tổng khoảng $' + S.fmt(m18, 1) + '$ kg.',
      [S.create(sheet, { dur: 0.8 }), S.write(sheetT, { delay: 0.5 }), S.lag(cells.map(function (c) { return S.transform(c, target, { dur: 1.4 }); }), 0.05, 0.8), S.write(cnt, { delay: 2.8 }), S.write(bomT, { delay: 3.2 })], { wait: 1 });
    S.step('Cần nhiều bản vẽ cùng loại? <b>Create multi-drawing</b> sinh một lượt, ví dụ 4 bản GA mặt đứng trục 1, 2, 3 và B.',
      [S.fadeOut(cvObjs, { dur: 0.6 }), S.create(mbox, { delay: 0.7 }), S.write(mboxT, { delay: 0.9 }), S.create([bus, bus2], { delay: 1.4 }),
       S.lag(drops.map(function (a) { return S.create(a, { dur: 0.4 }); }), 0.15, 1.8), S.lag(sheets.map(function (a) { return S.create(a, { dur: 0.7 }); }), 0.25, 2.2),
       S.lag(inner.map(function (a) { return S.create(a, { dur: 0.5 }); }), 0.25, 2.6), S.lag(nm.map(function (a) { return S.write(a, { dur: 0.4 }); }), 0.25, 3), S.write(msg, { delay: 3.8 })], { wait: 1 });
    S.step('<b>Tóm lại:</b> mỗi mark một bản vẽ single part (phôi, lỗ, khối lượng); nhiều bản cùng loại thì dùng multi-drawing.',
      [S.fadeOut(msg, { dur: 0.4 }), S.write([f1, f2], { delay: 0.2 }), S.indicate([f1, f2], { delay: 1.2 })], { wait: 1.5 });
  }
});
