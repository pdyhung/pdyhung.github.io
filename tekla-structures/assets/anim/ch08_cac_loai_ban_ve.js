/* Hoạt hình ch08 bài 1: từ một mô hình sinh ra các loại bản vẽ (GA, assembly, single part, multi-drawing) */
GeoAnim.register('ch08_cac_loai_ban_ve', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
    var GA = 5, ASM = 43;                       // 1 + 4 bản GA; 43 assembly
    var total = GA + ASM;

    // ----- mô hình 3D (hình chiếu xiên, mặt khuất nét đứt) -----
    var fx = -7, fy = -2, fw = 3.2, fh = 2.6, dx = 1.1, dy = 0.9;
    var front = S.polygon(rect(fx, fy, fw, fh), { color: K.white, width: 2.5, fill: K.white, fillOpacity: 0.06 });
    var back = S.polygon(rect(fx + dx, fy + dy, fw, fh), { color: K.grey, width: 1.5, dash: 6 });
    var edges = [[fx, fy], [fx + fw, fy], [fx + fw, fy + fh], [fx, fy + fh]].map(function (p) {
      return S.segment(p, [p[0] + dx, p[1] + dy], { color: K.grey, width: 1.5, dash: 6 });
    });
    var colL = S.polygon(rect(fx, fy, 0.35, fh), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1 });
    var colR = S.polygon(rect(fx + fw - 0.35, fy, 0.35, fh), { color: K.purple, fill: K.purple, fillOpacity: 0.7, width: 1 });
    var beam = S.polygon(rect(fx + 0.35, fy + fh - 0.45, fw - 0.7, 0.35), { color: K.green, fill: K.green, fillOpacity: 0.7, width: 1 });
    var model = [front, back].concat(edges, [colL, colR, beam]);
    var lModel = S.text([-5.1, 2.6], 'Mô hình 3D (BT-01)', { color: K.white });
    var lNum = S.text([-5.1, 2.1], 'cột SC-, dầm SB- đã đánh số', { color: K.muted });

    // ----- bốn loại bản vẽ -----
    var sw = 3.2, sh = 2.26;
    var pos = { ga: [-1, 1.9], asm: [3, 1.9], sp: [3, -1.4], mu: [-1, -1.4] };
    function sheet(p, c) { return S.polygon(rect(p[0], p[1], sw, sh), { color: c, width: 2.5, fill: c, fillOpacity: 0.08 }); }
    var shGA = sheet(pos.ga, K.blue), shAS = sheet(pos.asm, K.green), shSP = sheet(pos.sp, K.orange);
    var shMU = [sheet([pos.mu[0] + 0.5, pos.mu[1] + 0.3], K.purple), sheet([pos.mu[0] + 0.25, pos.mu[1] + 0.15], K.purple), sheet(pos.mu, K.purple)];
    // nội dung từng tờ
    var gaInner = [];
    [0.8, 2.3].forEach(function (u) { gaInner.push(S.segment([pos.ga[0] + u, pos.ga[1] + 0.2], [pos.ga[0] + u, pos.ga[1] + sh - 0.2], { color: K.grey, width: 1.2, dash: 5 })); });
    [0.7, 1.55].forEach(function (v) { gaInner.push(S.segment([pos.ga[0] + 0.2, pos.ga[1] + v], [pos.ga[0] + sw - 0.2, pos.ga[1] + v], { color: K.grey, width: 1.2, dash: 5 })); });
    [[0.8, 0.7], [2.3, 0.7], [0.8, 1.55], [2.3, 1.55]].forEach(function (q) { gaInner.push(S.polygon(rect(pos.ga[0] + q[0] - 0.12, pos.ga[1] + q[1] - 0.12, 0.24, 0.24), { color: K.yellow, fill: K.yellow, fillOpacity: 0.8, width: 1 })); });
    var asmInner = [S.polygon(rect(pos.asm[0] + 1.35, pos.asm[1] + 0.2, 0.5, 1.86), { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.15 }),
      S.polygon(rect(pos.asm[0] + 1.0, pos.asm[1] + 0.2, 1.2, 0.12), { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.3 })];
    [0.5, 0.9, 1.3, 1.7].forEach(function (v) { asmInner.push(S.circle([pos.asm[0] + 1.6, pos.asm[1] + v], 0.07, { color: K.red, width: 2 })); });
    var spInner = [S.polygon(rect(pos.sp[0] + 0.9, pos.sp[1] + 0.5, 1.4, 1.2), { color: K.yellow, width: 2, fill: K.yellow, fillOpacity: 0.15 })];
    [[1.2, 0.8], [2.0, 0.8], [1.2, 1.4], [2.0, 1.4]].forEach(function (q) { spInner.push(S.circle([pos.sp[0] + q[0], pos.sp[1] + q[1]], 0.1, { color: K.red, width: 2 })); });
    var muInner = [S.text([pos.mu[0] + 1.6, pos.mu[1] + 1.1], '×N', { color: K.purple, size: 1.4 })];

    var tGA = S.text([pos.ga[0] + 1.6, pos.ga[1] - 0.3], 'GA — tổng thể', { color: K.blue });
    var tAS = S.text([pos.asm[0] + 1.6, pos.asm[1] - 0.3], 'Assembly — cấu kiện', { color: K.green });
    var tSP = S.text([pos.sp[0] + 1.6, pos.sp[1] - 0.3], 'Single part — tấm rời', { color: K.orange });
    var tMU = S.text([pos.mu[0] + 1.85, pos.mu[1] - 0.3], 'Multi-drawing', { color: K.purple });
    var arrGA = S.arrow([-3.2, 0.3], [-1.3, 2.7], { color: K.blue, width: 3 });
    var arrMU = S.arrow([-3.2, -0.3], [-1.3, -0.6], { color: K.purple, width: 3 });
    var arrAS = S.arrow([2.3, 3.0], [2.9, 3.0], { color: K.green, width: 3 });   // cầu nối GA → xưởng
    var tGAfor = S.text([-1.9, 4.5], 'Lắp dựng · thiết kế', { color: K.blue });
    var tASfor = S.text([4.6, 4.5], 'Xưởng chế tạo', { color: K.green });

    // ----- đếm bản vẽ -----
    var cnt1 = S.tex([0, -3.5], '\\text{GA: }1 + 4 = ' + GA + '\\qquad \\text{Assembly: }' + ASM, { color: K.white, size: 1.05 });
    var cnt2 = S.tex([0, -4.4], GA + ' + ' + ASM + ' = ' + total + '\\ \\text{bản vẽ}', { color: K.yellow, size: 1.2 });
    // ----- thứ tự công việc -----
    var cA = S.text([-5.2, -3.8], 'Mô hình', { color: K.white, size: 1.2 });
    var cB = S.text([-0.5, -3.8], 'Đánh số', { color: K.teal, size: 1.2 });
    var cC = S.text([4.2, -3.8], 'Bản vẽ', { color: K.yellow, size: 1.2 });
    var aAB = S.arrow([-3.9, -3.8], [-1.7, -3.8], { color: K.muted, width: 2.5 });
    var aBC = S.arrow([0.8, -3.8], [3.0, -3.8], { color: K.muted, width: 2.5 });
    var cL = S.text([0, -4.6], 'Ctrl+L mở Drawing list: bấm đúp một dòng để mở bản vẽ', { color: K.muted });

    S.step('Mô hình đã dựng xong cột SC- và dầm SB-, đã đánh số. Giờ ta <b>xuất mô hình ra giấy</b> — bản vẽ luôn sinh ra từ cùng một mô hình.',
      [S.lag([S.create(front), S.create(back)], 0.2), S.lag(S.create(edges), 0.1, 0.5), S.create([colL, colR, beam], { delay: 1 }), S.write(lModel, { delay: 1.2 }), S.write(lNum, { delay: 1.6 })]);
    S.step('Đội <b>lắp dựng</b> cần biết cột nào đứng ở đâu: đó là bản vẽ <b>bố trí chung (GA)</b> — mặt bằng, mặt đứng, mặt cắt.',
      [S.fadeIn(arrGA), S.create(shGA, { delay: 0.4 }), S.lag(S.create(gaInner), 0.1, 1), S.write(tGA, { delay: 1.2 }), S.write(tGAfor, { delay: 1.4 })]);
    S.step('Xưởng <b>chế tạo</b> cần từng tờ chi tiết: bản vẽ <b>assembly</b> cho cả cấu kiện (cột SC-1…) và <b>single part</b> cho từng tấm cắt rời.',
      [S.fadeIn(arrAS), S.create(shAS, { delay: 0.3 }), S.create(asmInner, { delay: 0.8 }), S.write(tAS, { delay: 1 }), S.write(tASfor, { delay: 1.1 }),
       S.create(shSP, { delay: 1.4 }), S.create(spInner, { delay: 1.9 }), S.write(tSP, { delay: 2 })]);
    S.step('Muốn có nhiều bản vẽ một lúc thì dùng <b>multi-drawing</b>: chọn nhiều view, bấm một lần, Tekla sinh hàng loạt bản vẽ.',
      [S.fadeIn(arrMU), S.lag(S.create(shMU), 0.3, 0.3), S.fadeIn(muInner, { delay: 1.2 }), S.write(tMU, { delay: 1.3 })]);
    S.step('Đếm thử: một công trình có $' + ASM + '$ assembly nhưng chỉ cần vài bản GA tổng thể ($1 + 4 = ' + GA + '$). Cộng lại: $' + GA + ' + ' + ASM + ' = ' + total + '$ bản vẽ.',
      [S.write(cnt1), S.write(cnt2, { delay: 1.2 }), S.indicate(shGA, { delay: 1.2 })]);
    S.step('Thứ tự bắt buộc: <b>mô hình → đánh số → bản vẽ</b>. Bản vẽ lấy mark từ kết quả đánh số, nên mô hình phải hoàn chỉnh trước.',
      [S.fadeOut([cnt1, cnt2], { dur: 0.5 }), S.write(cA, { delay: 0.5 }), S.fadeIn(aAB, { delay: 0.8 }), S.write(cB, { delay: 1 }), S.fadeIn(aBC, { delay: 1.3 }), S.write(cC, { delay: 1.5 })]);
    S.step('Mở lại bản vẽ bằng <b>Drawing list</b>: nhấn Ctrl+L, bấm đúp vào dòng bản vẽ cần mở (cột Type cho biết GA hay Assembly).',
      [S.write(cL), S.indicate(shGA, { dur: 1 })]);
    S.step('<b>Tóm lại:</b> một mô hình ⇒ GA cho lắp dựng, assembly và single part cho xưởng, multi-drawing để làm hàng loạt — sau khi đã đánh số.',
      [S.indicate([cA, cB, cC], { dur: 1.3 }), S.indicate([tGA, tAS, tSP, tMU], { dur: 1.3, delay: 0.3 })], { wait: 1.5 });
  }
});
