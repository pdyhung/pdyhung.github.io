/* Hoạt hình ch13 bài 2: móng băng cho nhà thấp tầng — chọn loại móng, bố trí một phương, R(b) theo TCVN 9362, chọn B, nền yếu, quy trình 5 bước */
GeoAnim.register('ch13_mong_bang_cho_nha_thap_tang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function Rtc(R0, k1, b, h) { var bb = Math.max(b, 1), t = R0 * (1 + k1 * (bb - 1)); return h <= 2 ? t * (h + 2) / 4 : t + 4 * (h - 2); }
    function solve(p, R0, k1) { var lo = 0.5, hi = 6, m, i; for (i = 0; i < 80; i++) { m = (lo + hi) / 2; if (p / m + 30 > Rtc(R0, k1, m, 1.5)) lo = m; else hi = m; } return lo; }
    var p = 300, h = 1.5, i, R1 = Rtc(250, 0.05, 1.8, h), R2 = Rtc(300, 0.125, 1.8, h), B1 = solve(p, 250, 0.05), B2 = solve(p, 300, 0.125);

    /* ---- 1. ba loại móng theo số tầng ---- */
    var gy = -1.5, cxs = [-5, 0, 5], nf = [2, 4, 9], bl = [], bl2 = [], fts = [];
    var gnd = S.segment([-7.5, gy], [7.5, gy], { color: K.muted, width: 2 });
    var soil = S.polygon([[-7.5, gy], [7.5, gy], [7.5, -4.3], [-7.5, -4.3]], { color: K.orange, fill: K.orange, fillOpacity: 0.08, width: 0 });
    cxs.forEach(function (cx, k) {
      var hh = nf[k] * 0.42, f;
      bl.push(S.polygon([[cx - 1.2, gy], [cx + 1.2, gy], [cx + 1.2, gy + hh], [cx - 1.2, gy + hh]], { color: K.white, fill: K.blue, fillOpacity: 0.15, width: 2.5 }));
      for (f = 1; f < nf[k]; f++) bl.push(S.segment([cx - 1.2, gy + f * 0.42], [cx + 1.2, gy + f * 0.42], { color: K.grey, width: 1.2 }));
    });
    var colr = [K.orange, K.teal, K.purple];
    fts.push(S.polygon([[-5.95, gy], [-5.05, gy], [-5.05, gy - 0.5], [-5.95, gy - 0.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.4, width: 2.5 }));
    fts.push(S.polygon([[-4.95, gy], [-4.05, gy], [-4.05, gy - 0.5], [-4.95, gy - 0.5]], { color: K.orange, fill: K.orange, fillOpacity: 0.4, width: 2.5 }));
    fts.push(S.polygon([[-1.5, gy], [1.5, gy], [1.5, gy - 0.6], [-1.5, gy - 0.6]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 2.5 }));
    fts.push(S.polygon([[2.7, gy], [7.3, gy], [7.3, gy - 0.8], [2.7, gy - 0.8]], { color: K.purple, fill: K.purple, fillOpacity: 0.4, width: 2.5 }));
    var t1a = S.text([-5, -2.8], 'dưới 3 tầng', { color: K.muted, size: 0.75 }), t1b = S.text([-5, -3.4], 'móng đơn', { color: K.orange, size: 0.9 });
    var t2a = S.text([0, -2.8], '3–5 tầng', { color: K.muted, size: 0.75 }), t2b = S.text([0, -3.4], 'móng băng', { color: K.teal, size: 0.9 });
    var t3a = S.text([5, -2.8], '8–10 tầng', { color: K.muted, size: 0.75 }), t3b = S.text([5, -3.4], 'móng bè', { color: K.purple, size: 0.9 });
    var all1 = [gnd, soil, bl, fts, t1a, t1b, t2a, t2b, t3a, t3b];

    /* ---- 2. mặt bằng một phương ---- */
    var hse = S.polygon([[-4.6, -2.7], [4.6, -2.7], [4.6, 2.7], [-4.6, 2.7]], { color: K.white, width: 2.5 });
    var pT = S.text([0, 3.9], 'Mặt bằng móng nhà phố', { color: K.muted, size: 0.8 });
    var strips = [S.polygon([[-5.2, 1.3], [5.2, 1.3], [5.2, 2.3], [-5.2, 2.3]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2.5 }),
                  S.polygon([[-5.2, -2.3], [5.2, -2.3], [5.2, -1.3], [-5.2, -1.3]], { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2.5 })];
    var pc = [];
    [-4, 0, 4].forEach(function (x) { [1.8, -1.8].forEach(function (y) { pc.push(S.polygon([[x - 0.22, y - 0.22], [x + 0.22, y - 0.22], [x + 0.22, y + 0.22], [x - 0.22, y + 0.22]], { color: K.white, fill: K.white, fillOpacity: 0.7, width: 1.5 })); }); });
    var dk = [-4, 0, 4].map(function (x) { return S.segment([x, -1.3], [x, 1.3], { color: K.orange, dash: 8, width: 3 }); });
    var sl1 = S.text([6.6, 2.1], 'móng băng', { color: K.teal, size: 0.75 }), sl2 = S.text([6.6, 1.55], 'một phương', { color: K.teal, size: 0.75 });
    var dkl = S.text([2, 0], 'đà kiềng đỡ tường', { color: K.orange, size: 0.75 });
    var all2 = [hse, pT, strips, pc, dk, sl1, sl2, dkl];

    /* ---- 3-5. đồ thị R(b) ---- */
    function u(b) { return -6.2 + (b - 1) * 4; }
    function v(Rv) { return -3.6 + Rv * 0.0175; }
    var axX = S.arrow([-6.4, -3.6], [2.4, -3.6], { color: K.muted, width: 2 }), axY = S.arrow([-6.2, -3.8], [-6.2, 3.7], { color: K.muted, width: 2 });
    var tk = [S.tex([2.4, -4.1], 'b\\ (\\text{m})', { color: K.muted, size: 0.7 }), S.tex([-6.2, 4.15], 'R\\ (\\text{kPa})', { color: K.muted, size: 0.7 })];
    [1, 2, 3].forEach(function (b) { tk.push(S.tex([u(b), -4.05], String(b), { color: K.muted, size: 0.7 })); });
    [100, 200, 300].forEach(function (r) { tk.push(S.tex([-6.75, v(r)], String(r), { color: K.muted, size: 0.7 })); });
    function curve(f) { var a = [], b; for (b = 1; b <= 3.0001; b += 0.05) a.push([u(b), v(f(b))]); return a; }
    var c1 = S.polyline(curve(function (b) { return Rtc(250, 0.05, b, h); }), { color: K.green, width: 3.5 });
    var c2 = S.polyline(curve(function (b) { return Rtc(300, 0.125, b, h); }), { color: K.teal, width: 3.5 });
    var d1 = S.point([u(1.8), v(R1)], { color: K.green, r: 5 }), d2 = S.point([u(1.8), v(R2)], { color: K.teal, r: 5 });
    var rf = S.tex([2.6, 3.4], 'R = R_0\\,[1 + k_1(b-1)]\\,\\dfrac{h+2}{4}', { color: K.white, size: 0.78, anchor: 'left' });
    var n1 = S.text([2.6, 2.2], 'Nền tốt, đất cát', { color: K.green, size: 0.8, anchor: 'left' });
    var r1t = S.tex([2.6, 1.6], 'R_0 = 250,\\ k_1 = 0{,}05:\\ R = ' + S.fmt(R1, 1), { color: K.green, size: 0.66, anchor: 'left' });
    var n2 = S.text([2.6, 0.6], 'Nền cọc tre, á sét', { color: K.teal, size: 0.8, anchor: 'left' });
    var r2t = S.tex([2.6, 0], 'R_0 = 300,\\ k_1 = 0{,}125:\\ R = ' + S.fmt(R2, 2), { color: K.teal, size: 0.66, anchor: 'left' });
    var sg = S.polyline(curve(function (b) { return p / b + 30; }), { color: K.red, width: 3.5 });
    var sgl = S.tex([-4.7, v(p / 1.15 + 30) + 0.5], '\\sigma(b) = \\dfrac{p}{b} + \\gamma_{tb}h', { color: K.red, size: 0.75 });
    var x1 = S.point([u(B1), v(p / B1 + 30)], { color: K.yellow, r: 6 }), x2 = S.point([u(B2), v(p / B2 + 30)], { color: K.yellow, r: 6 });
    var v1 = S.segment([u(B1), -3.6], [u(B1), v(p / B1 + 30)], { color: K.green, dash: 6, width: 2 }), v2 = S.segment([u(B2), -3.6], [u(B2), v(p / B2 + 30)], { color: K.teal, dash: 6, width: 2 });
    var pt = S.tex([2.6, -1.1], 'p = ' + p + '\\ \\text{kN/m},\\ \\gamma_{tb}h = 30\\ \\text{kPa}', { color: K.red, size: 0.66, anchor: 'left' });
    var bb1 = S.tex([2.6, -2], 'B_1 = ' + S.fmt(B1, 2) + '\\ \\text{m}', { color: K.green, size: 0.85, anchor: 'left' });
    var bb2 = S.tex([2.6, -2.9], 'B_2 = ' + S.fmt(B2, 2) + '\\ \\text{m}', { color: K.teal, size: 0.85, anchor: 'left' });
    var all3 = [axX, axY, tk, c1, c2, d1, d2, rf, n1, r1t, n2, r2t, sg, sgl, x1, x2, v1, v2, pt, bb1, bb2];

    /* ---- 6. nền yếu → lún nghiêng ---- */
    var gy2 = -1.5;
    var soil2 = S.polygon([[-7.5, gy2], [7.5, gy2], [7.5, -4.4], [-7.5, -4.4]], { color: K.orange, fill: K.orange, fillOpacity: 0.2, width: 0 });
    var gnd2 = S.segment([-7.5, gy2], [7.5, gy2], { color: K.muted, width: 2 });
    var sT = S.text([-5.2, -3.3], 'nền yếu, không gia cố', { color: K.orange, size: 0.85 });
    var hbox = S.polygon([[-1.8, -1.2], [1.8, -1.2], [1.8, 2.2], [-1.8, 2.2]], { color: K.white, fill: K.blue, fillOpacity: 0.18, width: 2.5 });
    var hfl = [1, 2, 3].map(function (f) { return S.segment([-1.8, -1.2 + f * 0.85], [1.8, -1.2 + f * 0.85], { color: K.grey, width: 1.2 }); });
    var hft = S.polygon([[-2.4, -1.2], [2.4, -1.2], [2.4, -1.9], [-2.4, -1.9]], { color: K.teal, fill: K.teal, fillOpacity: 0.4, width: 2.5 });
    var sink = S.arrow([4.4, -0.2], [4.4, -1.3], { color: K.red, width: 3 });
    var wrong = S.text([0, 3.9], 'chọn nhầm "nền tốt" cho đất yếu', { color: K.red, size: 0.85 });
    var all6 = [soil2, gnd2, sT, hbox, hfl, hft, sink, wrong];

    /* ---- 7. quy trình ---- */
    var st = [
      S.text([-7.2, 3.1], '1.  Tải lên móng: phản lực chân cột từ ETABS', { color: K.red, size: 0.85, anchor: 'left' }),
      S.text([-7.2, 2.0], '2.  Cường độ nền $R$ theo TCVN 9362:2012', { color: K.green, size: 0.85, anchor: 'left' }),
      S.text([-7.2, 0.9], '3.  Kích thước móng: $\\sigma_{tb} \\le R$, $\\sigma_{max} \\le 1{,}2R$', { color: K.yellow, size: 0.85, anchor: 'left' }),
      S.text([-7.2, -0.2], '4.  Tính lún (nhà phố: bỏ qua hoặc tính sơ bộ)', { color: K.orange, size: 0.85, anchor: 'left' }),
      S.text([-7.2, -1.3], '5.  Tính thép: SAFE, Excel hoặc Mathcad', { color: K.pink, size: 0.85, anchor: 'left' })];
    var fin = S.tex([0, -3.4], '\\dfrac{p}{B} + \\gamma_{tb}h \\le R(B)\\ \\Rightarrow\\ B', { color: K.yellow, size: 1.2 });

    S.step('Cùng là nhà ở, nhưng <b>số tầng</b> quyết định loại móng: dưới 3 tầng dùng móng đơn, 3–5 tầng dùng móng băng, 8–10 tầng dùng móng bè.',
      [S.fadeIn([soil], { dur: 0.4 }), S.create(gnd), S.lag(S.create(bl, { dur: 0.7 }), 0.08, 0.3), S.lag(S.create(fts, { dur: 0.6 }), 0.2, 1.2),
       S.fadeIn([t1a, t1b, t2a, t2b, t3a, t3b], { delay: 1.8 })]);
    S.step('Nhà phố 3–5 tầng chọn <b>móng băng</b>. Ta chỉ bàn loại này: nhìn từ trên xuống, hai hàng cột biên mỗi hàng nằm trên một băng.',
      [S.set([bl, fts, t1a, t1b, t3a, t3b], { opacity: 0.2 }), S.indicate([t2b], { dur: 1 }), S.fadeOut(all1, { delay: 1.8, dur: 0.5 }),
       S.create(hse, { delay: 2.3 }), S.fadeIn(pT, { delay: 2.5 }), S.fadeIn(pc, { delay: 2.7 }), S.create(strips, { delay: 3 }), S.fadeIn([sl1, sl2], { delay: 3.4 })], { wait: 0.5 });
    S.step('Băng chạy &lt;b&gt;một phương&lt;/b&gt; theo hai hàng cột; phương còn lại chỉ có <b>đà kiềng</b> đỡ tường xây, vì tường đặt thẳng lên đất sẽ lún.'.replace(/&lt;/g, '<').replace(/&gt;/g, '>'),
      [S.create(dk, { dur: 1 }), S.write(dkl, { delay: 0.8 })], { wait: 1 });
    S.step('Nhà phố ít khi có hồ sơ địa chất, nên lấy cường độ nền $R$ theo <b>TCVN 9362:2012</b>: $R$ tăng khi móng rộng ($b$) và chôn sâu ($h$). Với $b = 1{,}8$ m, $h = 1{,}5$ m: nền tốt cho $R = ' + S.fmt(R1, 1) + '$, nền cọc tre cho $R = ' + S.fmt(R2, 2) + '$ kPa.',
      [S.fadeOut(all2, { dur: 0.5 }), S.create([axX, axY], { delay: 0.5 }), S.fadeIn(tk, { delay: 0.8 }), S.create(c1, { delay: 1.2, dur: 1.4 }), S.create(c2, { delay: 1.8, dur: 1.4 }),
       S.write(rf, { delay: 2 }), S.write([n1, r1t], { delay: 2.8 }), S.create(d1, { delay: 3 }), S.write([n2, r2t], { delay: 3.4 }), S.create(d2, { delay: 3.6 })], { wait: 1 });
    S.step('Chọn $B$: áp lực đáy là $\\sigma(b) = p/b + \\gamma_{tb}h$ với $p = ' + p + '$ kN/m (tải tiêu chuẩn mỗi mét dài). Móng càng rộng $\\sigma$ càng giảm, $R$ càng tăng: hai đường gặp nhau tại $B_1 = ' + S.fmt(B1, 2) + '$ m.',
      [S.fadeOut([d1, d2], { dur: 0.3 }), S.create(sg, { delay: 0.3, dur: 1.6 }), S.write([sgl, pt], { delay: 1.2 }), S.create(x1, { delay: 2 }), S.create(v1, { delay: 2.2 }), S.write(bb1, { delay: 2.5 })], { wait: 1 });
    S.step('Nếu nền được <b>gia cố cọc tre, cừ tràm</b>, $R$ lớn hơn nên $B_2 = ' + S.fmt(B2, 2) + '$ m: móng gọn hơn. Xác định đúng loại nền là việc quan trọng nhất.',
      [S.create(x2, { dur: 0.6 }), S.create(v2, { delay: 0.4 }), S.write(bb2, { delay: 0.8 }), S.indicate(c2, { delay: 1.2 })], { wait: 1 });
    S.step('Ngược lại, <b>nền yếu mà không gia cố</b> rồi chọn "nền tốt" để làm móng băng thì móng lún lệch và nhà nghiêng.',
      [S.fadeOut(all3, { dur: 0.6 }), S.fadeIn([soil2, gnd2, sT], { delay: 0.6 }), S.create([hft, hbox], { delay: 0.9 }), S.create(hfl, { delay: 1.3 }), S.write(wrong, { delay: 1.6 }),
       S.create(sink, { delay: 2.2 }), S.rotate([hbox, hfl, hft], -7, [0, -1.5], { delay: 2.6, dur: 1.6 })], { wait: 1 });
    S.step('Quy trình năm bước giúp tránh sự cố: làm đủ cả năm bước thì nhà ổn định, ít lún nghiêng.',
      [S.fadeOut(all6, { dur: 0.6 }), S.lag(S.fadeIn(st, { shift: [0.4, 0], delay: 0.6 }), 0.7)], { wait: 1 });
    S.step('<b>Tóm lại:</b> chọn đúng loại móng theo số tầng, tính $R$ đúng theo loại nền, rồi chọn $B$ sao cho áp lực đáy không vượt $R$.',
      [S.write(fin, { delay: 0.2 }), S.indicate(st[2], { delay: 1.2 }), S.indicate(fin, { delay: 1.8 })], { wait: 1.5 });
  }
});
