/* Kiểm tra chuyển vị: võng sàn f ≤ L/250 (ngắn hạn, dài hạn) và chuyển vị đỉnh Δ ≤ H/500 */
GeoAnim.register('ch04_chuyen_vi', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    var i;
    // --- số liệu ---
    var Lm = 4000, fu = Lm / 250, fS = 9.4, fL = 3 * 6.5 + 1.5 * 2.9, fD = Math.sqrt(5.5 * 5.5 + 4 * 4) * 1000 / 250;
    var H = 18.3 - 3.5, Hlim = H * 1000 / 500, dTop = 7.2;
    // --- dầm/sàn võng: 1 mm = 0,1 đơn vị ---
    var X0 = -6.4, X1 = -0.4, top = 1.9, thk = 0.35, k = 0.1;
    var f = S.value(0);
    function sag(x) { var s = (x - X0) / (X1 - X0); return f.s.v * k * 4 * s * (1 - s); }
    function curve(off) { var p = []; for (var j = 0; j <= 24; j++) { var x = X0 + (X1 - X0) * j / 24; p.push([x, top - off - sag(x)]); } return p; }
    var beam = S.polygon(function () { return curve(0).concat(curve(thk).reverse()); },
      { color: function () { return f.s.v > fu + 0.01 && f.s.v < fu + 0.02 ? K.red : K.blue; }, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var sup = [S.polygon([[X0, top - thk], [X0 - 0.3, top - thk - 0.5], [X0 + 0.3, top - thk - 0.5]], { color: K.muted, fill: K.muted, fillOpacity: 0.3, width: 2 }),
      S.polygon([[X1, top - thk], [X1 - 0.3, top - thk - 0.5], [X1 + 0.3, top - thk - 0.5]], { color: K.muted, fill: K.muted, fillOpacity: 0.3, width: 2 })];
    var yRef = top - thk;
    var ref = S.segment([X0, yRef], [X1, yRef], { color: K.muted, width: 1.5, dash: 6 });
    var spanD = S.arrow([X0, 3.2], [X1, 3.2], { color: K.white, width: 2 }), spanD2 = S.arrow([X1, 3.2], [X0, 3.2], { color: K.white, width: 2 });
    var spanL = S.tex([(X0 + X1) / 2, 3.75], 'L = 4\\ \\mathrm{m}\\ (\\text{cạnh ngắn})', { color: K.white, size: 0.8 });
    var lim = S.segment([X0 - 0.3, yRef - fu * k], [X1 + 0.3, yRef - fu * k], { color: K.green, width: 2.5, dash: 8 });
    var limL = S.tex([-7.7, yRef - fu * k - 0.3], 'f_u = ' + fu + '\\ \\mathrm{mm}', { color: K.green, size: 0.7, anchor: 'left' });
    var diag = S.segment([X0 - 0.3, yRef - fD * k], [X1 + 0.3, yRef - fD * k], { color: K.purple, width: 2, dash: 8 });
    var diagL = S.tex([-7.7, yRef - fD * k - 0.3], S.fmt(fD, 1) + '\\ (\\text{đường chéo})', { color: K.purple, size: 0.62, anchor: 'left' });
    var fT = S.tex(function () { return [(X0 + X1) / 2, yRef - sag((X0 + X1) / 2) - 0.8]; },
      function () { return 'f = ' + S.fmt(f.s.v, 1) + '\\ \\mathrm{mm}'; }, { color: K.yellow, size: 0.85 });
    var e1 = S.tex([3.2, 3.9], 'f \\le f_u', { color: K.yellow, size: 1.1 });
    var e2 = S.tex([3.2, 2.8], 'f_u = L/250 = ' + Lm + '/250 = ' + fu + '\\ \\mathrm{mm}', { color: K.green, size: 0.82 });
    var e3 = S.tex([3.2, 1.4], 'SLS1:\\ f = ' + S.fmt(fS, 1) + ' \\le ' + fu + '\\ \\checkmark', { color: K.green, size: 0.85 });
    var e4 = S.tex([3.2, 0.2], 'LONGTERM:\\ 3\\times6{,}5+1{,}5\\times2{,}9', { color: K.orange, size: 0.72 });
    var e5 = S.tex([3.2, -0.7], '= ' + S.fmt(fL, 1) + ' > ' + fu + '\\ (\\text{cạnh ngắn})', { color: K.red, size: 0.82 });
    var e6 = S.tex([3.2, -1.7], S.fmt(fL, 1) + ' \\le ' + S.fmt(fD, 1) + '\\ (\\text{đường chéo})\\ \\checkmark', { color: K.purple, size: 0.72 });
    // --- chuyển vị đỉnh ---
    var sc = 0.47, gy = -4.1, cxB = -3.9, hw = 0.9, kx = 0.1;
    var d = S.value(0);
    function off(z) { return d.s.v * kx * Math.pow(z / H, 2); }
    var lv = [0, 2.8, 5.7, 8.2, 9.9, 12.7, 14.8];
    var bld = S.polygon(function () { return [[cxB - hw + off(0), gy], [cxB + hw + off(0), gy], [cxB + hw + off(H), gy + H * sc], [cxB - hw + off(H), gy + H * sc]]; },
      { color: K.white, fill: K.white, fillOpacity: 0.08, width: 2.5 });
    var cols = [], fls = [];
    [-hw, hw].forEach(function (s) {
      cols.push(S.polyline(function () { var p = []; for (var j = 0; j <= 14; j++) { var z = H * j / 14; p.push([cxB + s + off(z), gy + z * sc]); } return p; }, { color: K.white, width: 3 }));
    });
    lv.forEach(function (z) { fls.push(S.polyline(function () { return [[cxB - hw + off(z), gy + z * sc], [cxB + hw + off(z), gy + z * sc]]; }, { color: K.muted, width: 1.5 })); });
    var gnd = S.segment([cxB - 2, gy], [cxB + 3.6, gy], { color: K.muted, width: 2 });
    var wnd = [S.arrow([cxB - 3.6, gy + 12 * sc], [cxB - hw - 0.1, gy + 12 * sc], { color: K.blue, width: 3 }), S.arrow([cxB - 3.1, gy + 8 * sc], [cxB - hw - 0.1, gy + 8 * sc], { color: K.blue, width: 3 }),
      S.arrow([cxB - 2.6, gy + 4 * sc], [cxB - hw - 0.1, gy + 4 * sc], { color: K.blue, width: 3 })];
    var limX = cxB + kx * Hlim * 1;
    var limLine = S.segment([cxB + 0.0 + Hlim * kx, gy + H * sc + 0.3], [cxB + Hlim * kx, gy], { color: K.green, width: 2, dash: 8 });
    var dTopMark = S.segment(function () { return [cxB + off(H), gy + H * sc + 0.3]; }, function () { return [cxB + off(H), gy + H * sc - 0.2]; }, { color: K.yellow, width: 2.5 });
    var hH = S.arrow([cxB + hw + 1.1, gy], [cxB + hw + 1.1, gy + H * sc], { color: K.white, width: 2 });
    var hHL = S.tex([cxB + hw + 1.35, gy + H * sc / 2], 'H', { color: K.white, size: 0.9, anchor: 'left' });
    var g1 = S.tex([3.0, 3.7], 'H = 18{,}3 - 3{,}5 = ' + S.fmt(H, 1) + '\\ \\mathrm{m}', { color: K.white, size: 0.85 });
    var g1b = S.text([3.0, 2.8], 'tính từ mặt đất, không tính tầng hầm', { color: K.text, size: 0.62 });
    var g2 = S.tex([3.0, 1.5], '\\Delta_{max} \\le H/500 = ' + S.fmt(Hlim, 1) + '\\ \\mathrm{mm}', { color: K.green, size: 0.85 });
    var g3 = S.tex([3.0, 0.2], '\\Delta_{max} = ' + S.fmt(dTop, 1) + ' < ' + S.fmt(Hlim, 1) + '\\ \\checkmark', { color: K.yellow, size: 0.95 });
    var g4 = S.text([3.0, -0.9], 'mức dùng ' + Math.round(dTop / Hlim * 100) + '%', { color: K.yellow, size: 0.75 });
    var gscale = S.text([3.0, -2.2], 'Hình vẽ phóng đại chuyển vị', { color: K.muted, size: 0.6 });

    S.step('Sàn chịu tải đứng sẽ <b>võng xuống</b> giữa nhịp. Đây là chuyển vị thẳng đứng $f$ mà ta phải kiểm tra.',
      [S.create(sup), S.create(ref), S.create(beam, { delay: 0.2 }), S.create(fT, { delay: 0.5 }), S.set(f, { v: 12 }, { dur: 2, delay: 0.7 }), S.write(e1, { delay: 1.5 })]);
    S.step('Giới hạn võng nhà dân dụng: $f_u = L/250$. Với cạnh ngắn $4$ m: $4000/250 = 16$ mm — đường xanh nét đứt.',
      [S.set(f, { v: 0 }, { dur: 1 }), S.create(spanD), S.create(spanD2), S.write(spanL, { delay: 0.3 }), S.create(lim, { delay: 0.6 }), S.write(limL, { delay: 0.9 }), S.write(e2, { delay: 0.8 })]);
    S.step('Kết quả tổ hợp <b>SLS1</b> (không gió): $f = 9{,}4$ mm. Đáy sàn dừng trên đường giới hạn nên &lt;b&gt;đạt&lt;/b&gt;.'.replace(/&lt;/g, '<').replace(/&gt;/g, '>'),
      [S.set(f, { v: fS }, { dur: 2 }), S.write(e3, { delay: 1.2 })]);
    S.step('Võng <b>dài hạn</b> (từ biến, nứt): nhân tĩnh tải $3$, hoạt tải $1{,}5$ được $f \\approx ' + S.fmt(fL, 1) + '$ mm. Vượt $16$ mm theo cạnh ngắn, nhưng còn nằm trong mức đường chéo $' + S.fmt(fD, 1) + '$ mm.',
      [S.set(f, { v: fL }, { dur: 2.2 }), S.create(diag, { delay: 1 }), S.write(diagL, { delay: 1.3 }), S.write(e4, { delay: 0.6 }), S.write(e5, { delay: 1.6 }), S.write(e6, { delay: 2.2 })], { wait: 1 });
    S.step('Loại thứ hai là <b>chuyển vị ngang</b> do gió: cả nhà nghiêng, đỉnh lệch một đoạn $\\Delta$.',
      [S.fadeOut([beam, fT, ref, lim, limL, diag, diagL, spanD, spanD2, spanL, e1, e2, e3, e4, e5, e6].concat(sup), { dur: 0.6 }), S.create(gnd, { delay: 0.7 }), S.create(bld, { delay: 0.8 }),
        S.create(cols, { delay: 0.8 }), S.create(fls, { delay: 1 }), S.lag(wnd.map(function (a) { return S.create(a); }), 0.15, 1.2), S.set(d, { v: 1 }, { dur: 2, delay: 1.8 })], { wait: 0.8 });
    S.step('Chiều cao $H$ đo từ mặt đất: $18{,}3-3{,}5 = ' + S.fmt(H, 1) + '$ m. Giới hạn $\\Delta_{max} \\le H/500 = ' + S.fmt(Hlim, 1) + '$ mm.',
      [S.create(hH), S.write(hHL, { delay: 0.3 }), S.write(g1, { delay: 0.4 }), S.write(g1b, { delay: 0.8 }), S.write(g2, { delay: 1.2 }), S.create(limLine, { delay: 1.4 }), S.write(gscale, { delay: 1.5 })]);
    S.step('Ví dụ đọc được $\\Delta_{max} = ' + S.fmt(dTop, 1) + '$ mm, rất nhỏ so với $' + S.fmt(Hlim, 1) + '$ mm: <b>đạt</b>, mức dùng khoảng ' + Math.round(dTop / Hlim * 100) + '%.',
      [S.create(dTopMark), S.write(g3), S.write(g4, { delay: 0.5 })]);
    S.step('Tóm lại: võng sàn <b>$f \\le L/250$</b> (kiểm SLS1, nhịp lớn kiểm thêm dài hạn), chuyển vị đỉnh <b>$\\Delta \\le H/500$</b> với $H$ từ mặt đất.',
      [S.indicate(g2, { dur: 1.2 }), S.indicate(g3, { dur: 1.2, delay: 0.3 })], { wait: 1.5 });
  }
});
