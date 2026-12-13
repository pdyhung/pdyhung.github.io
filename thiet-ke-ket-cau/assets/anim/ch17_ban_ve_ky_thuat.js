/* Hoạt hình ch17 bài 5: đọc bản vẽ — bộ 151 tờ, ký hiệu thép T10-250, chiều dài nối chồng, thép trên gối dầm */
GeoAnim.register('ch17_ban_ve_ky_thuat', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var i;
    // ---- 1. bộ 151 tờ chia nhóm
    var grp = [['Chung', 1, 16, K.blue], ['Móng', 17, 33, K.orange], ['Sàn mặt bằng', 34, 60, K.teal], ['Cột-vách', 61, 90, K.green], ['Dầm', 91, 98, K.purple], ['Sàn', 99, 128, K.pink], ['Phụ', 129, 151, K.yellow]];
    var tx0 = -7, tsc = 14 / 151, ty = 1.6, tl = [], tt = [];
    grp.forEach(function (g, j) {
      var a = tx0 + (g[1] - 1) * tsc, b = tx0 + g[2] * tsc;
      tl.push(rect(a, ty - 0.45, b, ty + 0.45, { color: g[3], fill: g[3], fillOpacity: 0.4, width: 2 }));
      tt.push(S.text([(a + b) / 2, ty + (j % 2 ? -1.05 : 1.05)], g[0], { color: g[3], size: 0.8 }));
    });
    var sheet = rect(-2.2, 4.6, 2.2, 3.0, { color: K.white, fill: K.white, fillOpacity: 0.08, width: 2.5 });
    var sheetT = S.text([0, 3.8], 'A1: 2384 × 1684 mm', { color: K.white, size: 0.85 });
    var tot = S.tex([0, -1.4], '151\\ \\text{tờ} = \\text{ghi chú chung} + \\text{chi tiết điển hình} + \\text{mặt bằng}', { color: K.muted, size: 0.85 });
    var tq = S.tex([0, -2.4], '\\text{đặt gì? ở đâu? nối bao nhiêu?}', { color: K.yellow, size: 1.1 });
    // ---- 2. ký hiệu T10-250 -> φ25a100
    var sp = S.value(250), bx0 = -5, bsc = 0.0095, by = 0.4;
    var slab = rect(bx0 - 0.3, by - 0.9, bx0 + 1000 * bsc + 0.3, by + 0.9, { color: K.white, fill: K.white, fillOpacity: 0.1, width: 2.5 });
    var bars = [];
    for (i = 0; i <= 10; i++) {
      (function (k) {
        bars.push(S.circle(function () { return [bx0 + k * sp.s.v * bsc, by - 0.35]; }, function () { return 0.5 * Math.sqrt(sp.s.v < 200 ? 25 : 10) * 0.0 + (sp.s.v < 175 ? 0.16 : 0.1); },
          { color: K.orange, fill: K.orange, fillOpacity: 0.9, width: 2, visible: function () { return k * sp.s.v <= 1000.5; } }));
      })(i);
    }
    var dim = S.segment(function () { return [bx0, by + 1.3]; }, function () { return [bx0 + sp.s.v * bsc, by + 1.3]; }, { color: K.yellow, width: 2.5 });
    var dimT = S.tex(function () { return [bx0 + sp.s.v * bsc / 2, by + 1.75]; }, function () { return 'a = ' + S.fmt(sp.s.v, 0); }, { color: K.yellow, size: 0.9 });
    var sym = S.tex([0, -1.2], function () { return sp.s.v > 200 ? '\\textbf{T10-250}:\\ \\ \\varnothing 10\\ \\text{vằn, cách } 250\\ \\text{mm}' : '\\varphi 25\\text{a}100:\\ \\ \\varnothing 25,\\ a = 100\\ \\text{mm}'; }, { color: K.white, size: 0.95 });
    var asT = S.tex([0, -2.4], function () { var d = sp.s.v > 200 ? 10 : 25; return 'A_s = \\dfrac{\\pi d^2}{4} \\cdot \\dfrac{1000}{a} = ' + S.fmt(Math.PI * d * d / 4 * 1000 / sp.s.v, 0) + '\\ \\text{mm}^2/\\text{m}'; }, { color: K.orange, size: 0.95 });
    // ---- 3. nối chồng: l = 50 Ø = 1000 mm (B30, kéo, thép vằn, nối 50 %)
    var d = 20, lap0 = 50 * d, lv = S.value(lap0), lsc = 0.0045, lx = -6.8, ly1 = 0.7, ly2 = -0.2;
    var b1 = S.polygon(function () { var a = lx, b = lx + 1.5 + lv.s.v * lsc; return [[a, ly1 - 0.1], [b, ly1 - 0.1], [b, ly1 + 0.1], [a, ly1 + 0.1]]; }, { color: K.blue, fill: K.blue, fillOpacity: 0.7, width: 2 });
    var b2 = S.polygon(function () { var a = lx + 1.5, b = lx + 1.5 + lv.s.v * lsc + 2.5; return [[a, ly2 - 0.1], [b, ly2 - 0.1], [b, ly2 + 0.1], [a, ly2 + 0.1]]; }, { color: K.green, fill: K.green, fillOpacity: 0.7, width: 2 });
    var ov = S.polygon(function () { var a = lx + 1.5, b = lx + 1.5 + lv.s.v * lsc; return [[a, ly2 - 0.1], [b, ly2 - 0.1], [b, ly1 + 0.1], [a, ly1 + 0.1]]; }, { color: K.yellow, fill: K.yellow, fillOpacity: 0.12, width: 0 });
    var lapD = S.segment(function () { return [lx + 1.5, -0.95]; }, function () { return [lx + 1.5 + lv.s.v * lsc, -0.95]; }, { color: K.yellow, width: 3 });
    var lapT = S.tex(function () { return [lx + 1.5 + lv.s.v * lsc / 2, -1.5]; }, function () { return 'l = ' + S.fmt(lv.s.v, 0) + '\\ \\text{mm}'; }, { color: K.yellow, size: 0.95 });
    var rule = S.tex([0, 2.5], '\\varnothing 20,\\ \\text{B30, kéo, thép vằn:}\\ \\ l = 50\\varnothing = 1000\\ \\text{mm}', { color: K.white, size: 0.95 });
    var mul = S.tex([0, -2.7], function () { return '\\times' + S.fmt(lv.s.v / lap0, 2) + '\\ \\ \\Rightarrow\\ \\ ' + S.fmt(lv.s.v, 0) + '\\ \\text{mm}'; }, { color: K.orange, size: 1 });
    var mulN = S.text([0, -3.6], 'nối 100 % thép: ×1,67  ·  thép trên (hở < 75 mm): ×1,4', { color: K.muted, size: 0.85 });
    // ---- 4. chiều dài neo giảm khi bê tông mạnh hơn (S1, thép vằn kéo, Ø20)
    var gr = ['B20', 'B25', 'B30', 'B35', '≥B40'], mult = [56, 48, 42, 38, 36], gv = S.value(0), gbs = [], gtx = [], gvt = [];
    mult.forEach(function (m, j) {
      var x = -5.4 + j * 2.7;
      gbs.push(S.polygon(function () { var h = m * d * 0.0033 * gv.s.v; return [[x - 0.7, -3.4], [x + 0.7, -3.4], [x + 0.7, -3.4 + h], [x - 0.7, -3.4 + h]]; },
        { color: j === 2 ? K.yellow : K.blue, fill: j === 2 ? K.yellow : K.blue, fillOpacity: 0.45, width: 2.5 }));
      gtx.push(S.tex([x, -3.9], '\\text{' + gr[j] + '}', { color: K.white, size: 0.85 }));
      gvt.push(S.tex(function () { return [x, -3.4 + m * d * 0.0033 * gv.s.v + 0.4]; }, m + '\\varnothing = ' + (m * d), { color: j === 2 ? K.yellow : K.blue, size: 0.8 }));
    });
    var gttl = S.tex([0, 4.0], '\\text{S1: neo kéo, thép vằn } \\varnothing 20\\ (\\text{mm})', { color: K.muted, size: 0.9 });
    // ---- 5. dầm hai nhịp: thép trên cắt ở 0,25L*
    var Ls = [6, 8], Lmax = Math.max(Ls[0], Ls[1]), bs = 0.7, dx0 = -5.2, dy = 0.4, dhh = 1.0;
    var xs1 = dx0 + Ls[0] * bs, xs2 = xs1 + Ls[1] * bs;
    var beam = rect(dx0, dy - dhh / 2, xs2, dy + dhh / 2, { color: K.white, fill: K.white, fillOpacity: 0.08, width: 3 });
    var sup = [dx0, xs1, xs2].map(function (x) { return S.polygon([[x, dy - dhh / 2 - 0.1], [x - 0.35, dy - dhh / 2 - 0.75], [x + 0.35, dy - dhh / 2 - 0.75]], { color: K.grey, fill: K.grey, fillOpacity: 0.4, width: 2 }); });
    var cut = 0.25 * Lmax * bs;
    var topBar = S.polyline([[xs1 - cut, dy + 0.3], [xs1 + cut, dy + 0.3]], { color: K.orange, width: 5 });
    var botBar = S.polyline([[dx0 + 0.15, dy - 0.3], [xs2 - 0.15, dy - 0.3]], { color: K.blue, width: 5 });
    var cutD = S.segment([xs1, dy + 0.75], [xs1 + cut, dy + 0.75], { color: K.yellow, width: 2.5 });
    var cutT = S.tex([xs1 + cut / 2 + 0.3, dy + 1.35], '0{,}25L^* = ' + S.fmt(0.25 * Lmax, 1) + '\\ \\text{m}', { color: K.yellow, size: 0.85 });
    var Lt = [S.tex([(dx0 + xs1) / 2, dy - 1.4], 'L_1 = 6\\ \\text{m}', { color: K.muted, size: 0.85 }), S.tex([(xs1 + xs2) / 2, dy - 1.4], 'L_2 = L^* = 8\\ \\text{m}', { color: K.muted, size: 0.85 })];
    var bt = S.text([xs1 - cut - 1.2, dy + 0.85], 'thép trên', { color: K.orange, size: 0.85 });
    var bb = S.text([3.3, dy + 1.35], 'thép dưới kéo vào gối', { color: K.blue, size: 0.85 });
    // ---- tổng kết
    var sm = [S.tex([0, 2.6], '\\text{T10-250: } \\varnothing 10\\text{ @ }250', { color: K.orange, size: 1.1 }), S.tex([0, 1.4], '\\text{nối chồng } l = 50\\varnothing\\ (\\text{B30, kéo, 50 \\%})', { color: K.yellow, size: 1.1 }),
      S.tex([0, 0.2], '\\text{thép trên gối cắt ở } 0{,}25L^*', { color: K.blue, size: 1.1 })];

    S.step('Bộ hồ sơ có <b>151 tờ</b> bản vẽ khổ A1, chia nhóm: chung, móng, sàn mặt bằng, cột-vách, dầm, sàn, phần phụ.',
      [S.create(sheet), S.fadeIn(sheetT, { delay: 0.5 }), S.lag(S.create(tl), 0.2, 0.6), S.lag(S.fadeIn(tt), 0.2, 1.2), S.fadeIn(tot, { delay: 2.4 })]);
    S.step('Trên mỗi tờ, người thợ chỉ cần biết ba điều. Đầu bộ có <b>General Note</b> và <b>chi tiết điển hình</b> để khỏi lặp lại ở mọi tờ.',
      [S.write(tq), S.indicate(tl[0], { delay: 0.8 })], { wait: 1 });
    S.step('Đọc ký hiệu thép: <b>T10-250</b> là thép vằn $\\varnothing 10$ cách $250$ mm. Cứ $250$ mm một thanh, $A_s \\approx 314$ mm²/m.',
      [S.fadeOut([sheet, sheetT, tot, tq].concat(tl, tt), { dur: 0.5 }), S.create(slab, { delay: 0.5 }), S.lag(S.fadeIn(bars, { scale: 0.3 }), 0.1, 0.8), S.create(dim, { delay: 1.2 }), S.write(dimT, { delay: 1.4 }), S.write([sym, asT], { delay: 2 })]);
    S.step('Cùng cách đọc cho <b>φ25a100</b> trên bản vẽ đài cọc: thanh to hơn, cách $100$ mm, $A_s \\approx 4909$ mm²/m.',
      [S.set(sp, { v: 100, dur: 2.5, ease: 'inOut' })], { wait: 1 });
    S.step('Nối chồng: bảng S2 cho thép vằn $\\varnothing 20$, B30, chịu kéo, nối $50\\%$ là $50\\varnothing = 1000$ mm.',
      [S.fadeOut([slab, dim, dimT, sym, asT].concat(bars), { dur: 0.4 }), S.fadeIn([b1, b2, ov], { delay: 0.5 }), S.create(lapD, { delay: 0.9 }), S.write([rule, lapT], { delay: 1 })]);
    S.step('Nối toàn bộ thanh tại một mặt cắt thì nhân $1{,}67$: $1670$ mm. Thép trên có lớp hở nhỏ, nhân thêm $1{,}4$.',
      [S.fadeIn(mulN, { delay: 0.3 }), S.write(mul, { delay: 0.4 }), S.set(lv, { v: lap0 * 1.67, dur: 2, delay: 0.6, ease: 'inOut' })], { wait: 1 });
    S.step('Bê tông mạnh hơn thì thép neo <b>ngắn hơn</b>: bảng S1 cho neo kéo từ $56\\varnothing$ (B20) giảm còn $36\\varnothing$ (≥B40).',
      [S.fadeOut([b1, b2, ov, lapD, lapT, rule, mul, mulN], { dur: 0.4 }), S.write(gttl, { delay: 0.4 }), S.fadeIn(gbs.concat(gtx, gvt), { delay: 0.5 }), S.set(gv, { v: 1, dur: 2.2, delay: 0.6, ease: 'inOut' })], { wait: 1 });
    S.step('Chi tiết điển hình dầm: thép trên gối chỉ kéo dài ra mỗi bên $0{,}25L^*$ ($L^*$ là nhịp lớn hơn), thép dưới kéo vào gối.',
      [S.fadeOut(gbs.concat(gtx, gvt, gttl), { dur: 0.4 }), S.create(beam, { delay: 0.4 }), S.fadeIn(sup, { delay: 0.8 }), S.create(botBar, { delay: 1 }), S.create(topBar, { delay: 1.6 }),
        S.fadeIn([bt, bb], { delay: 1.8 }), S.create(cutD, { delay: 2.4 }), S.write(cutT, { delay: 2.6 }), S.fadeIn(Lt, { delay: 2.8 })], { wait: 1 });
    S.step('Tóm lại: đọc ký hiệu thép, tra bảng neo và nối chồng, rồi đặt thép theo chi tiết điển hình.',
      [S.fadeOut([beam, topBar, botBar, cutD, cutT, bt, bb].concat(sup, Lt), { dur: 0.4 }), S.lag(S.write(sm), 0.4, 0.5), S.indicate(sm[1], { delay: 2 })], { wait: 1.5 });
  }
});
