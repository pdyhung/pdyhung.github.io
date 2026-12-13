/* Hoạt hình ch03 b2: thẻ Position — cao độ Bottom/Top và Rotation của cột H */
GeoAnim.register('ch03_vi_tri_cau_kien', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var gy = -4, hv = S.value(5), th = S.value(0);
    var cx = -5.3, px = 4, py = 0;
    var ground = S.segment([-7.4, gy], [-2.6, gy], { color: K.muted, width: 3 });
    var col = S.polygon(function () { return [[cx - 0.3, gy], [cx + 0.3, gy], [cx + 0.3, gy + hv.s.v], [cx - 0.3, gy + hv.s.v]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.35 });
    var topLine = S.segment(function () { return [-7.4, gy + hv.s.v]; }, function () { return [-2.6, gy + hv.s.v]; }, { color: K.yellow, dash: 8, width: 2 });
    var lBot = S.tex([cx, gy - 0.55], '\\text{Bottom} = 0', { color: K.green, size: 0.8 });
    var lTop = S.tex(function () { return [cx - 0.1, gy + hv.s.v + 0.5]; }, function () { return '\\text{Top} = ' + Math.round(hv.s.v * 1000); }, { color: K.yellow, size: 0.8 });
    var lH = S.tex(function () { return [cx + 0.6, gy + hv.s.v / 2]; }, function () { return 'H = ' + Math.round(hv.s.v * 1000) + '\\ \\text{mm}'; }, { color: K.white, size: 0.8, anchor: 'left' });
    // mặt bằng
    var gh = S.line([px - 4, py], [px + 4, py], { color: K.muted, dash: 6, width: 1.5 });
    var gv = S.line([px, py - 4], [px, py + 4], { color: K.muted, dash: 6, width: 1.5 });
    function loc(u, w) { var a = th.s.v * Math.PI / 180; return [px + u * Math.cos(a) - w * Math.sin(a), py + u * Math.sin(a) + w * Math.cos(a)]; }
    function rc(u0, u1, w0, w1) { return function () { return [loc(u0, w0), loc(u1, w0), loc(u1, w1), loc(u0, w1)]; }; }
    var hh = 1.0, bb = 0.62, tF = 0.22, tW = 0.17;
    var o1 = { color: K.red, fill: K.red, fillOpacity: 0.45, width: 2 };
    var f1 = S.polygon(rc(-bb, bb, hh - tF, hh), o1), f2 = S.polygon(rc(-bb, bb, -hh, -hh + tF), o1);
    var wb = S.polygon(rc(-tW / 2, tW / 2, -hh + tF, hh - tF), { color: K.orange, fill: K.orange, fillOpacity: 0.45, width: 2 });
    var pc = S.point([px, py], { color: K.yellow, r: 5 });
    var lc = S.text([px + 0.15, py - 1.5], 'tim cột = giao điểm lưới', { color: K.yellow, size: 0.7, show: false });
    var bX = S.polygon([[px + 1.2, -0.22], [px + 3.7, -0.22], [px + 3.7, 0.22], [px + 1.2, 0.22]], { color: K.green, fill: K.green, fillOpacity: 0.35 });
    var bY = S.polygon([[px - 0.22, py + 1.4], [px + 0.22, py + 1.4], [px + 0.22, py + 3.9], [px - 0.22, py + 3.9]], { color: K.teal, fill: K.teal, fillOpacity: 0.35 });
    function flX() { var s = Math.sin(th.s.v * Math.PI / 180); return s * s > 0.5; }
    var lX = S.text([px + 2.45, -0.8], function () { return flX() ? 'dầm X vào cánh (144)' : 'dầm X vào bụng (187)'; }, { color: K.green, size: 0.7 });
    var lY = S.text([px + 1.95, py + 2.65], function () { return flX() ? 'dầm Y vào bụng (187)' : 'dầm Y vào cánh (144)'; }, { color: K.teal, size: 0.7 });
    function rn() { var a = ((Math.round(th.s.v) % 360) + 360) % 360; return { 0: 'Front', 90: 'Top', 180: 'Back', 270: 'Below' }[a] || ''; }
    var lr = S.tex([px, -4.1], function () { return '\\text{Rotation} = ' + rn() + ' = ' + (((Math.round(th.s.v) % 360) + 360) % 360) + '^\\circ'; }, { color: K.yellow, size: 0.85 });
    var s1 = S.text([px, 4.5], 'Mặt bằng', { color: K.muted, size: 0.7 });
    var s2 = S.text([cx, 4.5], 'Mặt đứng', { color: K.muted, size: 0.7 });
    var eq = S.tex([px, 4.5], 'H = \\text{Top} - \\text{Bottom}', { color: K.yellow, size: 1 });

    S.step('Nhìn cột từ bên: <b>Levels</b> cho biết cao độ chân cột (Bottom) và đỉnh cột (Top) theo trục Z, đơn vị mm.',
      [S.create(ground), S.create(col, { dur: 1.4 }), S.fadeIn([s2, lBot, lTop, lH], { delay: 0.8 }), S.create(topLine, { delay: 1 })]);
    S.step('Đổi Top từ 5000 lên 6000: cột cao hơn, chiều cao $H = \\text{Top} - \\text{Bottom} = 6000$ mm.',
      [S.set(hv, { v: 6, dur: 1.6 }), S.indicate(lTop, { delay: 1.6 })]);
    S.step('Nhìn từ trên xuống: tim tiết diện đặt đúng giao điểm lưới (On plane = Middle, At depth = Middle, dịch 0). Đây là <b>Rotation = Front</b>: bụng nằm theo trục Y.',
      [S.create([gh, gv]), S.fadeIn([s1, lc], { delay: 0.5 }), S.create([f1, f2, wb], { delay: 0.7, dur: 1.2 }), S.create(pc, { delay: 1.5 }), S.write(lr, { delay: 1.2 })]);
    S.step('Thêm hai dầm: dầm chạy theo X và dầm chạy theo Y gặp cột. Ở Front, dầm Y đi vào cánh còn dầm X đi vào bụng.',
      [S.create([bX, bY], { dur: 1 }), S.fadeIn([lX, lY], { delay: 0.8 })]);
    S.step('Đổi sang <b>Top</b> (90°): tiết diện quay quanh trục cột, bụng nằm theo X. Hai loại liên kết hoán đổi: dầm X nay vào cánh (mã 144), dầm Y vào bụng (mã 187).',
      [S.set(th, { v: 90, dur: 2 }), S.indicate([lX, lY], { delay: 2 })]);
    S.step('Tiếp tục: Back (180°) giống Front, Below (270°) giống Top. Tiết diện H đối xứng nên hai chế độ này chỉ khác nhau khi dùng chữ C, chữ Z.',
      [S.set(th, { v: 270, dur: 2.4 })]);
    S.step('Nhớ: Levels cho chiều cao $H = \\text{Top} - \\text{Bottom}$, Rotation cho hướng bụng — chọn sai Rotation là dầm vào cánh thành dầm vào bụng.',
      [S.fadeOut([s1, s2], { dur: 0.4 }), S.fadeOut(lc), S.write(eq, { delay: 0.5 }), S.indicate(eq, { delay: 1.6 })], { wait: 1.2 });
  }
});
