/* Hoạt hình ch03 bài 1: đường truyền tải trong hệ dầm phổ thông — sàn thép → dầm phụ → dầm chính → cột.
   Số liệu của sàn mẫu chương 3: p_c = 15 kN/m², sàn dày 8 mm, dầm phụ I30 nhịp 6 m cách 1 m, dầm chính nhịp 12 m. */
GeoAnim.register('ch03_truyen_tai_san', {
  bbox: [-1.6, 5.2, 13.6, -4.2],
  build: function (S, K) {
    var yb = 0, hb = 0.9, yt = yb + hb, ys = yt + 0.45, i;
    var cols = [0, 12].map(function (x) { return S.polygon([[x - 0.3, -3.6], [x + 0.3, -3.6], [x + 0.3, yb], [x - 0.3, yb]], { color: K.white, fill: K.grey, fillOpacity: 0.35, width: 2 }); });
    var beam = S.polygon([[-0.3, yb], [12.3, yb], [12.3, yt], [-0.3, yt]], { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 });
    var sec = [], X = [];
    for (i = 1; i <= 11; i++) {
      X.push(i);
      sec.push(S.polyline([[i - 0.2, ys], [i + 0.2, ys], [i, ys], [i, yt], [i - 0.2, yt], [i + 0.2, yt]], { color: K.orange, width: 3 }));
    }
    var slab = S.segment([-0.3, ys], [12.3, ys], { color: K.white, width: 3 });
    var lab1 = S.tex([6, -1.3], '\\text{dầm chính nhịp } 12\\text{ m}', { color: K.blue, size: 0.8 });
    var lab2 = S.tex([3.2, ys + 0.45], '\\text{dầm phụ I30, cách nhau } 1\\text{ m}', { color: K.orange, size: 0.65 });
    var rain = [];
    for (i = 0; i <= 24; i++) { var x = i * 0.5; rain.push(S.arrow([x, ys + 1.5], [x, ys + 0.12], { color: K.red, width: 2 })); }
    var lq = S.tex([6, ys + 2.0], 'p_c = 15\\ \\text{kN/m}^2\\ +\\ \\text{sàn } 8\\text{ mm}', { color: K.red, size: 0.75 });
    var sag = [];
    for (i = 0; i < 12; i++) {
      var pts = [], k;
      for (k = 0; k <= 10; k++) { var u = k / 10; pts.push([i + u, ys - 0.22 * Math.sin(Math.PI * u)]); }
      sag.push(S.polyline(pts, { color: K.yellow, width: 2.5 }));
    }
    var lslab = S.tex([6, ys + 2.0], '\\text{bản sàn nhịp } 1\\text{ m: uốn và căng như màng}', { color: K.yellow, size: 0.7 });
    var drops = X.map(function (x) { return S.arrow([x, ys + 1.0], [x, ys + 0.05], { color: K.orange, width: 4 }); });
    var lR = S.tex([6, -1.3], '\\text{mỗi điểm: } 2\\times 57{,}1 = 114\\text{ kN}', { color: K.orange, size: 0.8 });
    var dp = [];
    for (i = 0; i <= 40; i++) { var xx = -0.3 + 12.6 * i / 40, xr = (xx + 0.3) / 12.6; dp.push([xx, yb - 0.55 * Math.sin(Math.PI * Math.min(1, Math.max(0, xr)))]); }
    var defl = S.polyline(dp, { color: K.yellow, width: 3, dash: 6 });
    var lq2 = S.tex([6, -2.2], '11 \\text{ lực cách đều} \\approx q = 120\\ \\text{kN/m}', { color: K.yellow, size: 0.8 });
    var reac = [0, 12].map(function (x) { return S.arrow([x, -3.9], [x, -2.6], { color: K.green, width: 5 }); });
    var lV = S.tex([6, -3.2], 'V = qL/2 = 720\\ \\text{kN} \\text{ mỗi đầu dầm chính}', { color: K.green, size: 0.8 });
    var path = S.tex([6, 4.8], '\\text{sàn} \\to \\text{dầm phụ} \\to \\text{dầm chính} \\to \\text{cột} \\to \\text{móng}', { color: K.yellow, size: 0.85 });

    S.step('Mặt cắt dọc một ô sàn thao tác: dầm chính nhịp 12 mét tựa lên hai cột, trên đó là các dầm phụ chữ I đặt cách nhau 1 mét, trên cùng là tấm sàn thép.',
      [S.create(cols), S.create(beam, { delay: 0.4 }), S.create(sec, { delay: 0.9 }), S.create(slab, { delay: 1.4 }), S.write(lab1, { delay: 1.6 }), S.write(lab2, { delay: 1.8 })], { wait: 0.4 });
    S.step('Tải trên sàn gồm hoạt tải tiêu chuẩn 15 kilô Niutơn trên mét vuông và trọng lượng tấm sàn dày 8 milimét.',
      [S.fadeOut(lab2), S.create(rain), S.write(lq, { delay: 0.6 })]);
    S.step('Tấm sàn nhịp 1 mét võng xuống giữa hai dầm phụ. Vì tấm rất mỏng, nó làm việc vừa như bản chịu uốn vừa như màng chịu kéo, đẩy lực kéo vào các đường hàn ở đầu tấm.',
      [S.fadeOut(lq), S.create(sag), S.write(lslab, { delay: 0.5 })], { wait: 0.4 });
    S.step('Mỗi dầm phụ nhịp 6 mét gánh một dải sàn rộng 1 mét, tức khoảng 19 kilô Niutơn trên mét tải tính toán. Phản lực hai đầu dầm phụ ở hai bên cộng lại thành lực khoảng 114 kilô Niutơn đặt lên dầm chính.',
      [S.fadeOut([lslab]), S.fadeOut(rain), S.fadeOut(sag), S.set(sec, { color: K.yellow }), S.create(drops, { delay: 0.5 }), S.write(lR, { delay: 0.9 })], { wait: 0.4 });
    S.step('Mười một lực tập trung cách đều nhau 1 mét có thể thay bằng tải phân bố đều. Kể thêm trọng lượng dầm chính và làm tròn lên, ta lấy q bằng 120 kilô Niutơn trên mét. Dầm chính võng xuống.',
      [S.fadeOut(lR), S.create(defl), S.write(lq2, { delay: 0.6 }), S.set(beam, { fill: K.yellow, fillOpacity: 0.18 }, { delay: 0.6 })], { wait: 0.4 });
    S.step('Hai đầu dầm chính truyền phản lực 720 kilô Niutơn xuống cột. Cột ở giữa nhà nhận phản lực của hai dầm chính hai bên, khoảng 1440 kilô Niutơn, rồi truyền xuống móng.',
      [S.create(reac), S.set(cols, { fill: K.green, fillOpacity: 0.4 }, { delay: 0.4 }), S.write(lV, { delay: 0.6 })], { wait: 0.4 });
    S.step('Đó là đường truyền tải của hệ dầm phổ thông: sàn, dầm phụ, dầm chính, cột và móng. Mỗi cấp dầm được thiết kế với tải lấy từ cấp ngay phía trên nó.',
      [S.write(path), S.indicate([beam])], { wait: 1.2 });
  }
});
