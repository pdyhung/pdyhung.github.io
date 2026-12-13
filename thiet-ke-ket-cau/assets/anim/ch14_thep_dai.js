/* Hoạt hình ch14 bài 3: thép lớp dưới đài (As ≥ As,min) và ba kiểm tra: cột đâm thủng, cọc đâm thủng, cắt nghiêng */
GeoAnim.register('ch14_thep_dai', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    // ---- số liệu (mm, kN, MPa) ----
    var M = 100, b = 1250, h = 800, a = 120, h0 = h - a, Rb = 11.5, Rs = 260, Rbt = 0.9;
    var am = M * 1e6 / (Rb * b * h0 * h0), xi = 1 - Math.sqrt(1 - 2 * am), As = Rb * b * h0 * xi / Rs;
    var Asmin = 0.001 * b * h, A14 = 6 * Math.PI * 14 * 14 / 4, A16 = 6 * Math.PI * 16 * 16 / 4;
    var c = 0.15, hh = h0 / 1000, al = 1.5 * Math.sqrt(1 + hh / c);
    var Pc = al * (0.2 + c) * 2 * hh * Rbt * 1000;
    var Pcc = 0.5 * al * (0.375 + 0.5 * c) * 2 * hh * Rbt * 1000;
    var Qc = 1.56 * 1.25 * hh * Rbt * 1000, Qout = 215.1 + 211.3;
    // ---- mặt cắt đài (1 m = 4 đơn vị) ----
    var capP = S.polygon(rect(-6.7, -2.0, -1.7, 1.2), { color: K.grey, fill: K.grey, fillOpacity: 0.18, width: 2.5 });
    var colP = S.polygon(rect(-4.6, 1.2, -3.8, 3.7), { color: K.white, fill: K.white, fillOpacity: 0.25, width: 2.5 });
    var pl = S.polygon(rect(-6.2, -3.6, -5.2, -2.0), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var pr = S.polygon(rect(-3.2, -3.6, -2.2, -2.0), { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var ld = S.arrow([-4.2, 4.85], [-4.2, 3.8], { color: K.red, width: 4 });
    var ldT = S.tex([-3.6, 4.35], 'P=700\\ \\text{kN}', { color: K.red, size: 0.9, anchor: 'left' });
    var ra = [S.arrow([-5.7, -4.8], [-5.7, -3.7], { color: K.green, width: 4 }), S.arrow([-2.7, -4.8], [-2.7, -3.7], { color: K.green, width: 4 })];
    var raT = [S.tex([-6.45, -4.35], '215{,}1', { color: K.green, size: 0.75, anchor: 'right' }), S.tex([-2.35, -4.35], '211{,}3', { color: K.green, size: 0.75, anchor: 'left' })];
    var yb = -2.0 + a / 1000 * 4;
    var rebar = S.segment([-6.55, yb], [-1.85, yb], { color: K.orange, width: 5 });
    var h0d = [S.segment([-7.2, 1.2], [-7.2, yb], { color: K.white, width: 2 }), S.segment([-7.35, 1.2], [-7.05, 1.2], { color: K.white, width: 2 }), S.segment([-7.35, yb], [-7.05, yb], { color: K.white, width: 2 })];
    var h0T = S.tex([-7.55, (1.2 + yb) / 2], 'h_0', { size: 0.9, anchor: 'right' });
    var mD = S.polygon([[-5.2, -2.0], [-4.6, -3.1], [-3.8, -3.1], [-3.2, -2.0]], { color: K.purple, fill: K.purple, fillOpacity: 0.3, width: 2.5 });
    var mT = S.tex([-4.2, -3.85], 'M\\approx100\\ \\text{kN}\\cdot\\text{m}', { color: K.purple, size: 0.7 });
    // ---- chữ bên phải ----
    var X = -0.4;
    var g3 = [S.tex([X, 3.9], '\\alpha_m=\\dfrac{M}{R_bbh_0^2}=' + S.fmt(am, 4), { color: K.white, size: 0.95, anchor: 'left' }),
      S.tex([X, 2.4], '\\xi=1-\\sqrt{1-2\\alpha_m}=' + S.fmt(xi, 4), { color: K.white, size: 0.95, anchor: 'left' }),
      S.tex([X, 0.9], 'A_s=\\dfrac{R_bbh_0\\,\\xi}{R_s}\\approx' + S.fmt(As, 0) + '\\ \\text{mm}^2', { color: K.orange, size: 1.05, anchor: 'left' }),
      S.text([X, -0.3], 'B20: Rb = 11,5 MPa; CB300-T: Rs = 260 MPa; b = 1250, h0 = 680 mm', { color: K.muted, size: 0.62, anchor: 'left' })];
    var rows = [['A_s\\ \\text{tính}', As, K.blue], ['A_{s,min}=0{,}1\\%\\,bh', Asmin, K.yellow], ['\\Phi14a200\\ (6\\ \\text{thanh})', A14, K.red], ['\\Phi16a200\\ (6\\ \\text{thanh})', A16, K.green]];
    var sc = 0.0045, rx = 0.5, g4 = [];
    rows.forEach(function (r, i) {
      var y = 3.2 - i * 1.5;
      g4.push(S.tex([rx, y + 0.5], r[0] + '=' + S.fmt(r[1], 0), { color: r[2], size: 0.8, anchor: 'left' }));
      g4.push(S.polygon(rect(rx, y - 0.2, rx + r[1] * sc, y + 0.2), { color: r[2], fill: r[2], fillOpacity: 0.45, width: 2 }));
    });
    var minL = S.segment([rx + Asmin * sc, -2.5], [rx + Asmin * sc, 3.9], { color: K.yellow, width: 2, dash: 7 });
    var verd = [S.text([6.3, 0.2], 'chưa đạt', { color: K.red, size: 0.8, anchor: 'left' }), S.text([6.3, -1.3], 'đạt', { color: K.green, size: 0.8, anchor: 'left' })];
    var g4b = S.text([X, -3.4], 'Cả hai lớp, cả hai phương đều phải có As ≥ As,min', { color: K.muted, size: 0.7, anchor: 'left' });
    // tháp chọc thủng cột
    var cone = [S.segment([-4.6, 1.2], [-5.2, yb], { color: K.yellow, width: 3, dash: 7 }), S.segment([-3.8, 1.2], [-3.2, yb], { color: K.yellow, width: 3, dash: 7 })];
    var g5 = [S.tex([X, 3.9], '\\alpha=1{,}5\\sqrt{1+h_0/c}=' + S.fmt(al, 3), { color: K.white, size: 0.95, anchor: 'left' }),
      S.text([X, 2.9], 'c = 150 mm (mép cột đến mép cọc)', { color: K.muted, size: 0.65, anchor: 'left' }),
      S.tex([X, 1.6], 'P_c=\\alpha(b_c+c_2+l_c+c_1)\\,h_0R_{bt}', { color: K.white, size: 0.85, anchor: 'left' }),
      S.tex([X, 0.0], 'P_c=' + S.fmt(Pc, 1) + '\\ \\text{kN}>P=700', { color: K.green, size: 1.05, anchor: 'left' }),
      S.text([X, -1.0], 'Lực dùng: lực cột. Cột không đâm thủng đài.', { color: K.green, size: 0.7, anchor: 'left' })];
    var cone2 = [S.segment([-6.2, yb], [-6.7, 1.2], { color: K.pink, width: 3, dash: 7 })];
    var g6 = [S.text([X, 3.9], 'Cọc góc là nguy hiểm nhất:', { color: K.pink, size: 0.8, anchor: 'left' }),
      S.tex([X, 2.6], 'P_{c,coc}=0{,}5\\left[\\alpha_1(b_2+0{,}5c_2)+\\alpha_2(b_1+0{,}5c_1)\\right]h_0R_{bt}', { color: K.white, size: 0.75, anchor: 'left' }),
      S.tex([X, 1.2], 'P_{c,coc}=' + S.fmt(Pcc, 1) + '\\ \\text{kN}>215{,}1', { color: K.green, size: 1.05, anchor: 'left' }),
      S.text([X, 0.2], 'Lực dùng: phản lực của chính cọc đó.', { color: K.green, size: 0.7, anchor: 'left' })];
    var secL = S.segment([-3.8, 1.35], [-3.8, -2.4], { color: K.teal, width: 3, dash: 7 });
    var shearA = S.polygon(rect(-3.8, -2.0, -1.7, 1.2), { color: K.teal, fill: K.teal, fillOpacity: 0.12, width: 0 });
    var g7 = [S.text([X, 3.9], 'Mặt cắt thẳng đứng qua mép cột:', { color: K.teal, size: 0.8, anchor: 'left' }),
      S.tex([X, 2.7], 'c=0{,}15<0{,}5h_0=0{,}34\\ \\Rightarrow\\ \\beta=1{,}56', { color: K.white, size: 0.9, anchor: 'left' }),
      S.tex([X, 1.3], 'Q_c=\\beta\\,b\\,h_0R_{bt}=' + S.fmt(Qc, 1) + '\\ \\text{kN}', { color: K.white, size: 0.95, anchor: 'left' }),
      S.tex([X, 0.0], 'Q=215{,}1+211{,}3=' + S.fmt(Qout, 1) + '<Q_c', { color: K.green, size: 1.0, anchor: 'left' }),
      S.text([X, -1.1], 'Không đạt thì tăng chiều dày đài h, đừng bố trí lại cọc.', { color: K.muted, size: 0.65, anchor: 'left' })];
    var g8 = [S.text([X, 3.7], '✓ Thép dưới: max(As; As,min) → Φ16a200', { color: K.orange, size: 0.75, anchor: 'left' }),
      S.text([X, 2.3], '✓ Cột đâm thủng: 700 < ' + Math.round(Pc * 10) / 10 + ' kN', { color: K.yellow, size: 0.75, anchor: 'left' }),
      S.text([X, 0.9], '✓ Cọc đâm thủng: 215,1 < ' + Math.round(Pcc * 10) / 10 + ' kN', { color: K.pink, size: 0.75, anchor: 'left' }),
      S.text([X, -0.5], '✓ Cắt nghiêng: ' + Math.round(Qout * 10) / 10 + ' < ' + Math.round(Qc * 10) / 10 + ' kN', { color: K.teal, size: 0.75, anchor: 'left' }),
      S.text([X, -2.0], 'Demand ≤ Capacity ở cả ba điều kiện', { color: K.white, size: 0.8, anchor: 'left' })];

    S.step('Đài đỡ cột: cột đè xuống $P=700$ kN, hai cọc đẩy lên. Phần đài giữa hai cọc bị <b>uốn</b>, thớ dưới căng; đồng thời đài có thể bị <b>chọc thủng</b>, <b>cắt</b>.',
      [S.create(capP), S.create([pl, pr], { delay: 0.4 }), S.create(colP, { delay: 0.8 }), S.create(ld, { delay: 1.2 }), S.write(ldT, { delay: 1.5 }), S.create(ra, { delay: 1.8 }), S.write(raT, { delay: 2 })], { wait: 1 });
    S.step('Tiết diện nguy hiểm là <b>mép cột</b>, lấy $M\\approx100$ kN·m. Thép chịu kéo đặt sát đáy đài; chiều cao làm việc $h_0=h-a=800-120=680$ mm.',
      [S.create(mD), S.write(mT, { delay: 0.8 }), S.create(rebar, { delay: 1.2 }), S.create(h0d, { delay: 1.5 }), S.write(h0T, { delay: 1.8 })], { wait: 1 });
    S.step('Tính thép như dầm chữ nhật: $\\alpha_m\\to\\xi\\to A_s$. Kết quả $A_s\\approx' + S.fmt(As, 0) + '$ mm².',
      [S.write(g3[0]), S.write(g3[1], { delay: 1 }), S.write(g3[2], { delay: 2 }), S.create(g3[3], { delay: 2.5 })], { wait: 1 });
    S.step('Nhưng phải so với thép tối thiểu $A_{s,min}=0{,}1\\%\\,bh=1000$ mm². $\\Phi14a200$ chỉ có ' + Math.round(A14) + ' mm², chưa đạt; $\\Phi16a200$ có ' + Math.round(A16) + ' mm², đạt.',
      [S.fadeOut(g3), S.fadeIn(g4, { delay: 0.6 }), S.create(minL, { delay: 1 }), S.fadeIn([verd], { delay: 1.6 }), S.fadeIn(g4b, { delay: 1.8 })], { wait: 1.5 });
    S.step('<b>Cột đâm thủng đài:</b> tháp phá hoại đi từ mép cột xuống mép trong cọc. Lực kiểm tra là lực cột $P=700$ kN, khả năng chống $P_c=' + S.fmt(Pc, 1) + '$ kN.',
      [S.fadeOut([g4, minL, verd, g4b]), S.create(cone, { delay: 0.5 }), S.fadeIn(g5, { delay: 0.8 })], { wait: 1.5 });
    S.step('<b>Cọc đâm thủng đài:</b> chỉ kiểm tra cọc góc, tháp đi từ mép cọc ra mép đài. Lực dùng là phản lực của cọc đó, nhỏ hơn khả năng chống nhiều.',
      [S.fadeOut([g5, cone]), S.create(cone2, { delay: 0.5 }), S.fadeIn(g6, { delay: 0.8 })], { wait: 1.5 });
    S.step('<b>Cắt trên tiết diện nghiêng:</b> cắt đứng qua mép cột, cộng phản lực các cọc nằm ngoài mặt cắt. $c<0{,}5h_0$ nên $\\beta=1{,}56$; đạt.',
      [S.fadeOut([g6, cone2]), S.create(secL, { delay: 0.5 }), S.fadeIn(shearA, { delay: 0.6 }), S.fadeIn(g7, { delay: 0.8 })], { wait: 1.5 });
    S.step('<b>Tổng kết:</b> thép dưới lấy theo $\\max(A_s,A_{s,min})$; đài phải đạt cả ba điều kiện, lực tác dụng nhỏ hơn khả năng chống. Không đạt thì tăng $h$.',
      [S.fadeOut([g7, secL, shearA]), S.fadeIn(g8, { delay: 0.6 }), S.indicate(rebar, { delay: 1.5 })], { wait: 2 });
  }
});
