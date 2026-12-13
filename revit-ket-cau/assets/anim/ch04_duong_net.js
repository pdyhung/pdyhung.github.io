/* Hoạt hình ch04 bài 5: độ dày nét, mẫu nét (Dash/Space/Dot), Object Styles > VV > Filter */
GeoAnim.register('ch04_duong_net', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function lagC(list, gap, delay) { return S.lag(list.map(function (o) { return S.create(o); }), gap, delay); }
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var cx = [-6, -1], cy = [2, -1.5];
    var cols = [], neutral = [], cutC = [], proj = [], hid = [], axes = [];
    cx.forEach(function (x) { cy.forEach(function (y) {
      cols.push(rect(x - 0.3, y - 0.3, x + 0.3, y + 0.3));
    }); });
    var bandTop = rect(cx[0] + 0.3, cy[0] - 0.2, cx[1] - 0.3, cy[0] + 0.2);
    var bandBot = rect(cx[0] + 0.3, cy[1] - 0.2, cx[1] - 0.3, cy[1] + 0.2);
    var bandL = rect(cx[0] - 0.2, cy[1] + 0.3, cx[0] + 0.2, cy[0] - 0.3);
    var bandR = rect(cx[1] - 0.2, cy[1] + 0.3, cx[1] + 0.2, cy[0] - 0.3);
    var bands = [bandTop, bandBot, bandL, bandR];
    cols.forEach(function (c) { neutral.push(S.polygon(c, { color: K.white, width: 1.5, fill: K.white, fillOpacity: 0.1 })); });
    bands.forEach(function (b) { neutral.push(S.polygon(b, { color: K.white, width: 1.5 })); });
    cols.forEach(function (c) { cutC.push(S.polygon(c, { color: K.red, width: 5, fill: K.red, fillOpacity: 0.45 })); });
    [bandTop, bandL].forEach(function (b) { proj.push(S.polygon(b, { color: K.blue, width: 1.5 })); });
    [bandBot, bandR].forEach(function (b) { hid.push(S.polygon(b, { color: K.orange, width: 1.5, dash: 6 })); });
    // nét chấm gạch vẽ theo mẫu Dash 10, Space 2, Dot 0, Space 2 (mm); 1 mm giấy = 0,12 đơn vị
    var mm = 0.12, DASH = 10, SP = 2, DOT = 0, T = DASH + SP + DOT + SP;
    function dashdot(a, b) {
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, out = [], p = 0, step = mm * 1.6;
      while (p < L) {
        var q = Math.min(p + DASH * mm * 0.9, L);
        out.push(S.segment([a[0] + ux * p, a[1] + uy * p], [a[0] + ux * q, a[1] + uy * q], { color: K.purple, width: 2 }));
        var d = q + SP * mm * 1.0;
        if (d < L) out.push(S.segment([a[0] + ux * d, a[1] + uy * d], [a[0] + ux * (d + 0.05), a[1] + uy * (d + 0.05)], { color: K.purple, width: 3 }));
        p = d + SP * mm * 1.0 + 0.2;
      }
      return out;
    }
    cx.forEach(function (x) { axes = axes.concat(dashdot([x, -2.6], [x, 3.0])); });
    cy.forEach(function (y) { axes = axes.concat(dashdot([-7.3, y], [0.3, y])); });
    var lab = [
      S.text([-3.5, -3.2], 'cột bị cắt: nét đậm', { color: K.red, size: 0.7 }),
      S.text([-3.5, 3.8], 'dầm thấy: nét mảnh liền', { color: K.blue, size: 0.7 }),
      S.text([-3.5, -3.9], 'dầm khuất: nét đứt', { color: K.orange, size: 0.7 }),
      S.text([-3.5, -4.6], 'trục: chấm gạch', { color: K.purple, size: 0.7 })
    ];
    // bảng mẫu nét bên phải
    var panel = [];
    var dashT = 3, spaceT = 1.5, Td = dashT + spaceT;
    var sx = 2.6, sy1 = 3.2;
    var strip = [], nCyc = 3;
    for (var c = 0; c < nCyc; c++) strip.push(S.segment([sx + c * Td * 0.5, sy1], [sx + (c * Td + dashT) * 0.5, sy1], { color: K.orange, width: 4 }));
    var stripT = S.tex([5.6, sy1 - 0.7], 'T=' + S.fmt(dashT, 0) + '+' + S.fmt(spaceT, 1) + '=' + S.fmt(Td, 1) + '\\ \\text{mm}', { color: K.orange, size: 0.75 });
    var stripN = S.text([sx, sy1 + 0.6], 'Nét đứt: Dash 3, Space 1,5', { color: K.orange, size: 0.65, anchor: 'left' });
    var sy2 = 1.4;
    var strip2 = [];
    for (var c2 = 0; c2 < 2; c2++) {
      var o = sx + c2 * T * 0.2;
      strip2.push(S.segment([o, sy2], [o + DASH * 0.2, sy2], { color: K.purple, width: 3 }));
      strip2.push(S.segment([o + (DASH + SP) * 0.2, sy2], [o + (DASH + SP) * 0.2 + 0.04, sy2], { color: K.purple, width: 5 }));
    }
    var strip2T = S.tex([5.6, sy2 - 0.7], 'T=' + DASH + '+' + SP + '+' + DOT + '+' + SP + '=' + T + '\\ \\text{mm}', { color: K.purple, size: 0.75 });
    var strip2N = S.text([sx, sy2 + 0.6], 'Nét trục: Dash, Space, Dot', { color: K.purple, size: 0.65, anchor: 'left' });
    var L = 4200, n1 = 100, n2 = 50;
    var l1 = L / n1, l2 = L / n2, c1 = Math.floor(l1 / Td), c2n = Math.floor(l2 / Td);
    var cnt1 = S.tex([5.0, -0.4], '\\ell=\\dfrac{4200}{100}=' + l1 + '\\ \\text{mm}\\Rightarrow \\lfloor' + S.fmt(l1 / Td, 2) + '\\rfloor=' + c1 + '', { color: K.orange, size: 0.72 });
    var cnt2 = S.tex([5.0, -1.6], '\\ell=\\dfrac{4200}{50}=' + l2 + '\\ \\text{mm}\\Rightarrow \\lfloor' + S.fmt(l2 / Td, 2) + '\\rfloor=' + c2n + '', { color: K.orange, size: 0.72 });
    var pri = [], pt = ['Object Styles', 'VV từng khung nhìn', 'Filter theo quy tắc'], pc = [K.blue, K.green, K.yellow], pd = ['cả dự án', 'ghi đè trong khung nhìn đó', 'ghi đè cho đối tượng khớp'];
    pt.forEach(function (t, i) {
      var yy = 3.2 - i * 2.0;
      pri.push(S.polygon(rect(2.5, yy - 0.55, 7.7, yy + 0.55), { color: pc[i], width: 2.5, fill: pc[i], fillOpacity: 0.12 }));
      pri.push(S.text([5.1, yy + 0.2], t, { color: pc[i], size: 0.8 }));
      pri.push(S.text([5.1, yy - 0.25], pd[i], { color: K.text, size: 0.6 }));
      if (i < 2) pri.push(S.arrow([5.1, yy - 0.6], [5.1, yy - 1.4], { color: K.white, width: 2.5 }));
    });

    S.step('Một góc mặt bằng kết cấu: bốn cột, bốn dầm và hai trục. Nếu mọi nét đều giống nhau, bản vẽ khó đọc. Mỗi loại nét cần một độ dày và mẫu riêng.',
      [lagC(neutral, 0.1)]);
    S.step('<b>Độ dày nét:</b> cột bị cắt vẽ nét đậm (Cut), dầm nhìn thấy vẽ nét mảnh liền (Projection). Hai đường này khác nhau ở Line Weight.',
      [S.fadeOut(neutral, { dur: 0.6 }), S.create(cutC, { delay: 0.5 }), S.create(proj, { delay: 0.8 }), S.fadeIn([lab[0], lab[1]], { delay: 1.2 })]);
    S.step('<b>Mẫu nét:</b> dầm bị sàn che dùng nét đứt cho Hidden Line của Structural Framing trong Object Styles.',
      [S.create(hid, { delay: 0.2 }), S.fadeIn(lab[2], { delay: 0.6 })]);
    S.step('Trục dùng nét chấm gạch: Dash, Space, Dot, Space lặp đi lặp lại. Mẫu nét tính bằng mm trên giấy.',
      [lagC(axes, 0.03), S.fadeIn(lab[3], { delay: 1.2 })]);
    S.step('Chu kỳ nét đứt $T = 3 + 1{,}5 = 4{,}5$ mm; chu kỳ nét trục $T = ' + DASH + ' + ' + SP + ' + ' + DOT + ' + ' + SP + ' = ' + T + '$ mm.',
      [S.create(strip), S.fadeIn(stripN), S.write(stripT, { delay: 0.8 }), S.create(strip2, { delay: 1.2 }), S.fadeIn(strip2N, { delay: 1.2 }), S.write(strip2T, { delay: 2 })]);
    S.step('Dầm dài 4200 mm ở 1:100 chỉ là $42$ mm trên giấy: có $\\lfloor 42 / 4{,}5 \\rfloor = ' + c1 + '$ chu kỳ nét đứt đầy đủ. Ở 1:50 là 84 mm và ' + c2n + ' chu kỳ.',
      [S.fadeOut(strip.concat(strip2, [stripN, stripT, strip2N, strip2T]), { dur: 0.5 }), S.write(cnt1, { delay: 0.6 }), S.write(cnt2, { delay: 1.8 })], { wait: 1 });
    S.step('Khi nhiều thiết lập chồng nhau, Revit lấy theo thứ tự: <b>Object Styles</b> (cả dự án), rồi VV của từng khung nhìn ghi đè, cuối cùng <b>Filter</b> ghi đè tiếp.',
      [S.fadeOut([cnt1, cnt2], { dur: 0.5 }), lagC(pri, 0.2, 0.5)]);
    S.step('<b>Tóm lại:</b> độ dày, mẫu nét lưu trong Object Styles; đổi cho cả dự án thì sửa Object Styles, đổi riêng một mặt bằng thì dùng VV hoặc Filter.',
      [S.indicate([pri[0], pri[4], pri[8]], { dur: 1.2 })], { wait: 1.5 });
  }
});
