/* Hoạt hình ch05_cac_kieu_family: sơ đồ minh họa (Revit kết cấu) */
GeoAnim.register('ch05_cac_kieu_family', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var P = function (x, y, z) { return [x + 0.5 * y, z + 0.3 * y]; };
    function A() { var o = []; for (var i = 0; i < arguments.length; i++) o = o.concat(arguments[i]); return o; }
    /* khối lăng trụ cụt: g() -> {b:[x0,y0,x1,y1] đáy, t:[...] đỉnh, z0, z1}; mặt khuất nét đứt */
    function solid(g, col, fo) {
      fo = fo || 0.16;
      var F = function (f) { return function () { return f(g()); }; };
      var o = { color: col, fill: col, fillOpacity: fo, width: 2.5 };
      var front = S.polygon(F(function (s) { return [P(s.b[0], s.b[1], s.z0), P(s.b[2], s.b[1], s.z0), P(s.t[2], s.t[1], s.z1), P(s.t[0], s.t[1], s.z1)]; }), o);
      var right = S.polygon(F(function (s) { return [P(s.b[2], s.b[1], s.z0), P(s.b[2], s.b[3], s.z0), P(s.t[2], s.t[3], s.z1), P(s.t[2], s.t[1], s.z1)]; }), o);
      var top = S.polygon(F(function (s) { return [P(s.t[0], s.t[1], s.z1), P(s.t[2], s.t[1], s.z1), P(s.t[2], s.t[3], s.z1), P(s.t[0], s.t[3], s.z1)]; }),
        { color: col, fill: col, fillOpacity: fo + 0.12, width: 2.5 });
      var h = { color: col, width: 1.5, dash: 6 };
      var h1 = S.segment(function () { var s = g(); return P(s.b[0], s.b[3], s.z0); }, function () { var s = g(); return P(s.b[2], s.b[3], s.z0); }, h);
      var h2 = S.segment(function () { var s = g(); return P(s.b[0], s.b[1], s.z0); }, function () { var s = g(); return P(s.b[0], s.b[3], s.z0); }, h);
      var h3 = S.segment(function () { var s = g(); return P(s.b[0], s.b[3], s.z0); }, function () { var s = g(); return P(s.t[0], s.t[3], s.z1); }, h);
      return { all: [front, right, top, h1, h2, h3], solidParts: [front, right, top], hid: [h1, h2, h3] };
    }
    function box(x0, y0, z0, dx, dy, dz, col, fo) {
      var s = { b: [x0, y0, x0 + dx, y0 + dy], t: [x0, y0, x0 + dx, y0 + dy], z0: z0, z1: z0 + dz };
      return solid(function () { return s; }, col, fo);
    }
    function dim(a, b, tx, col, off, sz) {
      var l = S.segment(a, b, { color: col, width: 2 });
      var t = S.tex([(a[0] + b[0]) / 2 + off[0], (a[1] + b[1]) / 2 + off[1]], tx, { color: col, size: sz || 0.8 });
      return [l, t];
    }
    function lerp(a, b, f) { return a + (b - a) * f; }

    var cxs = [-5.2, 0, 5.2], cc = [K.blue, K.green, K.orange];
    var nm = ['System Family', 'Loadable Family', 'In-Place Family'];
    var cap1 = ['sàn, tường, mái, trục', 'cột, dầm, móng (.rfa)', 'khối đơn lẻ trong dự án'];
    var cap2 = ['có sẵn trong Revit', 'nạp từ tệp ngoài', 'tạo ngay trong dự án'];
    var cards = [], titles = [], caps = [];
    cxs.forEach(function (x, i) {
      cards.push(S.polygon([[x - 2.3, 4.4], [x + 2.3, 4.4], [x + 2.3, -0.4], [x - 2.3, -0.4]], { color: cc[i], width: 2.5, fill: cc[i], fillOpacity: 0.06 }));
      titles.push(S.text([x, 3.75], nm[i], { color: cc[i], size: 0.95 }));
      caps.push(S.text([x, 0.55], cap1[i], { color: K.text, size: 0.85 }));
      caps.push(S.text([x, 0.1], cap2[i], { color: K.muted, size: 0.8 }));
    });
    var ic = A(box(cxs[0] - 1.1, 0, 1.0, 2.2, 1.2, 0.3, K.blue).all, box(cxs[0] - 1.1, 0, 1.3, 2.2, 0.3, 1.2, K.blue).all,
      box(cxs[1] - 0.5, 0, 1.0, 0.9, 0.7, 1.8, K.green).all,
      [S.polygon([[cxs[2] - 1.1, 1.1], [cxs[2] + 1.2, 1.0], [cxs[2] + 0.7, 2.0], [cxs[2] - 0.1, 2.7], [cxs[2] - 1.0, 2.0]], { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 2.5 })]);
    var icSys = ic.slice(0, 12), icLoad = ic.slice(12, 18), icIn = ic.slice(18);

    var pbx = [-5.2, 0, 5.2], pcol = [K.orange, K.green, K.blue], ptx = ['.rft', '.rfa', 'Dự án'], psub = ['tệp mẫu', 'family có tham số', 'nhiều Instance'];
    var pb = [], pt = [];
    pbx.forEach(function (x, i) {
      pb.push(S.polygon([[x - 1.8, 3.9], [x + 1.8, 3.9], [x + 1.8, 1.3], [x - 1.8, 1.3]], { color: pcol[i], width: 2.5, fill: pcol[i], fillOpacity: 0.1 }));
      pt.push(S.text([x, 3.1], ptx[i], { color: pcol[i], size: 1.3 }));
      pt.push(S.text([x, 2.0], psub[i], { color: K.text, size: 0.85 }));
    });
    var parr = [S.arrow([-3.2, 2.6], [-2.0, 2.6], { color: K.white, width: 3 }), S.arrow([2.0, 2.6], [3.2, 2.6], { color: K.white, width: 3 })];
    var pnote = [S.text([-5.2, 0.4], 'quyết định Category', { color: K.orange, size: 0.85 }),
      S.text([0, 0.4], 'khối + tham số + Label', { color: K.green, size: 0.85 }),
      S.text([5.2, 0.4], 'Load into Project', { color: K.blue, size: 0.85 }),
      S.text([0, -1.4], 'Ví dụ: Metric Structural Column.rft  →  Structural Columns', { color: K.muted, size: 0.85 })];

    var tb = S.value(160), scx = -4.2, scy = -0.2;
    function bw() { return tb.s.v * 0.01; }
    function hh() { return 1.5 * tb.s.v * 0.01; }
    var sec = S.polygon(function () { var w = bw(), h = hh(); return [[scx - w / 2, scy - h / 2], [scx + w / 2, scy - h / 2], [scx + w / 2, scy + h / 2], [scx - w / 2, scy + h / 2]]; }, { color: K.white, fill: K.blue, fillOpacity: 0.25, width: 3 });
    var lb = S.tex(function () { return [scx, scy - hh() / 2 - 0.5]; }, function () { return 'b = ' + Math.round(tb.s.v); }, { color: K.blue, size: 0.9 });
    var lh = S.tex(function () { return [scx - bw() / 2 - 1.1, scy]; }, function () { return 'h = ' + Math.round(1.5 * tb.s.v); }, { color: K.green, size: 0.9 });
    var fml = S.tex([3.6, 3.4], 'h = 1{,}5\\,b', { color: K.yellow, size: 1.5 });
    var fcalc = S.tex([3.6, 1.8], function () { return 'b = ' + Math.round(tb.s.v) + '\\ \\text{mm}'; }, { color: K.blue, size: 1.1 });
    var fcalc2 = S.tex([3.6, 0.6], function () { return 'h = 1{,}5\\cdot ' + Math.round(tb.s.v) + ' = ' + Math.round(1.5 * tb.s.v) + '\\ \\text{mm}'; }, { color: K.green, size: 1.1 });
    var fnote = S.text([3.6, -1.0], 'sửa một ô b, h tự tính theo công thức', { color: K.muted, size: 0.85 });

    var Aa = 0.22 * 0.3, Ls = [2.4, 3.6, 4.8], colx = [-4.5, -0.5, 3.5], z0 = -3.3;
    var cols = [], cl = [], cv = [];
    Ls.forEach(function (L, i) {
      cols.push(box(colx[i], 0, z0, 0.8, 1.0, L * 0.6, K.teal, 0.2).all);
      cl.push(S.tex(P(colx[i] + 0.4, 0.5, z0 + L * 0.6 + 0.05).map(function (v, k) { return k ? v + 0.55 : v; }), 'L = ' + S.fmt(L, 1) + '\\ \\text{m}', { color: K.orange, size: 0.85 }));
      cv.push(S.tex([colx[i] + 0.9, -4.4], 'V = ' + S.fmt(Aa, 3) + '\\cdot ' + S.fmt(L, 1) + ' = ' + S.fmt(Aa * L, 3), { color: K.yellow, size: 0.7 }));
    });
    var tyA = S.tex([0, 3.9], 'A = b\\cdot h = 0{,}22\\cdot 0{,}30 = ' + S.fmt(Aa, 3) + '\\ \\text{m}^2', { color: K.blue, size: 1.1 });
    var tyN = S.text([0, 3.0], 'Type 220x300: một lần, dùng chung', { color: K.blue, size: 0.9 });
    var tyV = S.tex([0, 2.0], 'V = A\\cdot L', { color: K.yellow, size: 1.3 });
    var instN = S.text([0, -3.95], 'Instance: mỗi cột một chiều dài L', { color: K.orange, size: 0.85 });

    S.step('Mọi thứ trong mô hình Revit đều thuộc một <b>family</b>. Có ba loại: hệ thống, tải được và tại chỗ.',
      [S.lag(S.create(cards, { dur: 1 }), 0.25), S.lag(S.write(titles), 0.3, 0.8)]);
    S.step('<b>System Family</b> có sẵn trong Revit (sàn, tường, trục). <b>Loadable Family</b> là tệp <b>.rfa</b> nạp từ ngoài; <b>In-Place</b> làm ngay trong dự án, khó dùng lại.',
      [S.lag(S.fadeIn(icSys), 0.04), S.lag(S.fadeIn(icLoad), 0.04, 0.8), S.lag(S.fadeIn(icIn), 0.04, 1.6), S.fadeIn(caps, { delay: 0.6 })], { wait: 1.5 });
    S.step('Family ta tự tạo trong chương này là loại <b>tải được</b>: vẽ một lần, nạp và dùng lại nhiều lần.',
      [S.indicate(cards[1], { color: K.yellow, dur: 1.4 }), S.indicate(titles[1], { dur: 1.4 })]);
    S.step('Family mới bắt đầu từ <b>tệp mẫu .rft</b>: tệp mẫu quyết định Category (cột, dầm, móng…). Ta thêm khối và tham số, lưu thành .rfa, rồi nạp vào dự án.',
      [S.fadeOut(A(cards, titles, caps, icSys, icLoad, icIn), { dur: 0.6 }), S.lag(S.create(pb, { dur: 0.8 }), 0.3, 0.7), S.fadeIn(pt, { delay: 1.2 }),
        S.create(parr, { delay: 1.8 }), S.fadeIn(pnote, { delay: 2.3 })], { wait: 1.5 });
    S.step('Tham số <b>Type</b> điều khiển kích thước tiết diện. Ví dụ cột chữ nhật $b \\times h$ có công thức $h = 1{,}5\\,b$.',
      [S.fadeOut(A(pb, pt, parr, pnote), { dur: 0.6 }), S.create(sec, { delay: 0.7 }), S.fadeIn([lb, lh], { delay: 1.2 }), S.write(fml, { delay: 1.4 })]);
    S.step('Chỉ nhập $b$: khi $b$ tăng từ 160 đến 240 mm, $h$ tự tính theo công thức, hình co giãn theo.',
      [S.fadeIn([fcalc, fcalc2, fnote], { delay: 0.2 }), S.set(tb, { v: 240 }, { dur: 3, delay: 0.4 })], { wait: 1.5 });
    S.step('Type <b>220x300</b> có diện tích tiết diện $A = 0{,}066\\ \\text{m}^2$. Mỗi <b>Instance</b> đặt vào dự án có chiều dài $L$ riêng, nên thể tích mỗi cột khác nhau.',
      [S.fadeOut(A(sec, lb, lh, fml, fcalc, fcalc2, fnote), { dur: 0.6 }), S.fadeIn(A(cols), { delay: 0.7 }), S.write(tyA, { delay: 0.8 }), S.fadeIn(tyN, { delay: 1.2 }),
        S.fadeIn(cl, { delay: 1.8 }), S.fadeIn(instN, { delay: 2.0 }), S.write(cv, { delay: 2.3 })], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> System / Loadable / In-Place; tệp mẫu .rft chọn Category; Type dùng chung, Instance riêng từng đối tượng, và $V = A \\cdot L$.',
      [S.write(tyV, { delay: 0.2 }), S.indicate(cols[1], { dur: 1.2 }), S.indicate(tyV, { delay: 0.8 })], { wait: 1.5 });

  }
});
