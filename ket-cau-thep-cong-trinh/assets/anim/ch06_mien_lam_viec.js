/* Hoạt hình ch06 bài 1: miền làm việc đàn hồi của thớ dưới dầm được mở rộng nhờ ứng suất trước.
   Trái: dầm đơn giản có dây căng dưới cánh dưới. Phải: thang ứng suất thớ dưới từ −f đến +f.
   σ = −0,9·tp + tw  (tp: mức căng dây 0 → 1; tw: mức tải). */
GeoAnim.register('ch06_mien_lam_viec', {
  bbox: [-8, 4.6, 8, -4.4],
  build: function (S, K) {
    var x0 = -7.4, Lb = 8.6, yb = 1.0, amp = 0.9;
    var tw = S.value(0), tp = S.value(0), td = S.value(0);   // td: hiện dây (0/1)
    function sig() { return -0.9 * tp.s.v + tw.s.v; }
    function defl(s) { return -sig() * amp * 4 * s * (1 - s); }   // võng xuống khi σ > 0
    function beamPts(dy) { var p = []; for (var i = 0; i <= 40; i++) { var s = i / 40; p.push([x0 + Lb * s, yb + dy + defl(s)]); } return p; }
    var top = S.path(function () { return beamPts(0.28); }, { color: K.white, width: 3 });
    var bot = S.path(function () { return beamPts(-0.28); }, { color: K.white, width: 3 });
    var e1 = S.segment(function () { return [x0, yb + 0.28]; }, function () { return [x0, yb - 0.28]; }, { color: K.white, width: 3 });
    var e2 = S.segment(function () { return [x0 + Lb, yb + 0.28]; }, function () { return [x0 + Lb, yb - 0.28]; }, { color: K.white, width: 3 });
    var sA = S.polygon([[x0, yb - 0.3], [x0 - 0.35, yb - 0.85], [x0 + 0.35, yb - 0.85]], { color: K.grey, width: 2 });
    var sB = S.polygon([[x0 + Lb, yb - 0.3], [x0 + Lb - 0.35, yb - 0.85], [x0 + Lb + 0.35, yb - 0.85]], { color: K.grey, width: 2 });
    var cable = S.path(function () {
      var p = []; for (var i = 0; i <= 40; i++) { var s = i / 40; p.push([x0 + Lb * s, yb - 0.62 + defl(s)]); }
      return p;
    }, { color: K.yellow, width: 2.5 });
    var anc1 = S.segment([x0 + 0.05, yb - 0.28], [x0 + 0.05, yb - 0.75], { color: K.yellow, width: 3 });
    var anc2 = S.segment([x0 + Lb - 0.05, yb - 0.28], [x0 + Lb - 0.05, yb - 0.75], { color: K.yellow, width: 3 });
    var lc = S.text([x0 + Lb / 2, yb - 1.25], 'dây căng X', { color: K.yellow, size: 0.75 });
    var wl = [];
    for (var i = 0; i <= 8; i++) (function (s) {
      wl.push(S.arrow(function () { return [x0 + Lb * s, yb + 1.35 + defl(s)]; }, function () { return [x0 + Lb * s, yb + 0.36 + defl(s)]; }, { color: K.red, width: 2 }));
    })(i / 8);
    var lq = S.tex([x0 + Lb / 2, yb + 1.85], 'q', { color: K.red, size: 0.9 });
    var mk = S.point(function () { return [x0 + Lb / 2, yb - 0.28 + defl(0.5)]; }, { color: K.orange, r: 6 });
    var lmk = S.text(function () { return [x0 + Lb / 2 + 1.3, yb - 0.05 + defl(0.5)]; }, 'thớ dưới', { color: K.orange, size: 0.65 });
    // thang ứng suất
    var ax = 4.2, y0 = 0.2, sc = 2.6;
    var axis = S.segment([ax, y0 - sc - 0.5], [ax, y0 + sc + 0.5], { color: K.grey, width: 2 });
    var lf1 = S.segment([ax - 1.4, y0 + sc], [ax + 1.4, y0 + sc], { color: K.red, width: 2, dash: 6 });
    var lf2 = S.segment([ax - 1.4, y0 - sc], [ax + 1.4, y0 - sc], { color: K.blue, width: 2, dash: 6 });
    var l0 = S.segment([ax - 0.9, y0], [ax + 0.9, y0], { color: K.grey, width: 1.5 });
    var tf1 = S.tex([ax + 2.2, y0 + sc], '+f', { color: K.red, size: 0.85 });
    var tf2 = S.tex([ax + 2.2, y0 - sc], '-f', { color: K.blue, size: 0.85 });
    var t0 = S.tex([ax + 1.6, y0], '0', { color: K.grey, size: 0.8 });
    var ttl = S.text([ax, y0 + sc + 1.05], 'Ứng suất thớ dưới', { color: K.text, size: 0.75 });
    var barT = S.polygon(function () { var s = Math.max(sig(), 0) * sc; return [[ax - 0.45, y0], [ax + 0.45, y0], [ax + 0.45, y0 + s], [ax - 0.45, y0 + s]]; }, { color: K.red, width: 2, fill: K.red, fillOpacity: 0.45 });
    var barC = S.polygon(function () { var s = Math.min(sig(), 0) * sc; return [[ax - 0.45, y0], [ax + 0.45, y0], [ax + 0.45, y0 + s], [ax - 0.45, y0 + s]]; }, { color: K.blue, width: 2, fill: K.blue, fillOpacity: 0.45 });
    var lv = S.tex(function () { return [ax - 2.1, y0 + sig() * sc]; }, function () { return '\\sigma = ' + S.fmt(sig(), 2) + 'f'; }, { color: K.orange, size: 0.8 });
    var br1 = S.segment([ax + 1.0, y0], [ax + 1.0, y0 + sc], { color: K.green, width: 4 });
    var lb1 = S.tex([ax + 2.6, y0 + sc / 2], '\\Delta\\sigma = f', { color: K.green, size: 0.8 });
    var br2 = S.segment([ax + 1.0, y0 - 0.9 * sc], [ax + 1.0, y0 + sc], { color: K.green, width: 4 });
    var lb2 = S.tex([ax + 2.7, y0 + 0.05 * sc], '\\Delta\\sigma = 1{,}9f', { color: K.green, size: 0.8 });
    var eq = S.tex([-3.2, -2.7], '|\\sigma_1| \\le f, \\quad \\sigma_2 = \\sigma_1 + \\Delta\\sigma \\le f', { color: K.white, size: 0.9 });
    var eq2 = S.tex([-3.2, -3.8], '\\Delta\\sigma_{max} = f + |\\sigma_1| \\le 2f', { color: K.green, size: 0.9 });
    S.step('Một dầm thép đơn giản chịu tải. Ta theo dõi ứng suất ở thớ dưới giữa nhịp, nơi chịu kéo lớn nhất, trên thang từ trừ f đến cộng f.',
      [S.create([top, bot, e1, e2]), S.create([sA, sB], { delay: 0.3 }), S.create(mk, { delay: 0.5 }), S.write(lmk, { delay: 0.6 }),
        S.create([axis, l0], { delay: 0.6 }), S.create([lf1, lf2], { delay: 0.9 }), S.write([tf1, tf2, t0, ttl], { delay: 1.1 })]);
    S.step('Tăng tải: thớ dưới căng dần từ 0 tới f thì đạt giới hạn. Toàn bộ phần nén của thang, từ trừ f đến 0, không được dùng đến.',
      [S.lag(S.create(wl, { dur: 0.4 }), 0.05, 0), S.write(lq, { delay: 0.5 }), S.show([barT, barC]), S.write(lv, { delay: 0.3 }), S.set(tw, { v: 1 }, { dur: 2.4, delay: 0.6 }), S.create(br1, { delay: 2.8 }), S.write(lb1, { delay: 3 })]);
    S.step('Bỏ tải và đặt một dây cường độ cao dưới cánh dưới. Kéo căng dây rồi neo vào hai đầu dầm: dầm vồng lên, thớ dưới bị nén trước gần tới trừ f.',
      [S.fadeOut(wl.concat([lq, br1, lb1]), { dur: 0.6 }), S.set(tw, { v: 0 }, { dur: 1.2 }), S.create([cable, anc1, anc2], { delay: 1 }), S.write(lc, { delay: 1.3 }), S.set(tp, { v: 1 }, { dur: 2.2, delay: 1.8 })]);
    S.step('Đặt lại tải. Ứng suất thớ dưới đi từ trừ 0,9 f lên đến cộng f: biên độ dùng được gần gấp đôi, nên dầm chịu được tải lớn hơn nhiều mà không tăng tiết diện.',
      [S.fadeIn(wl.concat([lq]), { dur: 0.6 }), S.set(tw, { v: 1.9 }, { dur: 3, delay: 0.6 }), S.create(br2, { delay: 3.4 }), S.write(lb2, { delay: 3.6 })]);
    S.step('Điều kiện là ở cả hai giai đoạn ứng suất không vượt f: khi căng, trị tuyệt đối không quá f; khi sử dụng, tổng không quá f. Miền dùng được lớn nhất là 2f.',
      [S.write(eq), S.write(eq2, { delay: 1.4 }), S.indicate(eq2, { delay: 2.6 })], { wait: 1.5 });
  }
});
