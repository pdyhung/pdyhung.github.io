/* Hoạt hình bài 7 chương 1: ứng suất dưới bản đế khi mômen tăng dần → hình thang → tam giác (e = L/6)
   → xuất hiện vùng kéo, bê tông không chịu kéo → bulông neo nhận lực Z. */
GeoAnim.register('ch01b_chan_cot', {
  bbox: [-8.5, 5.2, 8.5, -5.2],
  build: function (S, K) {
    var Lh = 4, y0 = -1.8, kk = 0.7, m = S.value(0);      // m = 6e/L
    function smax() { return 1 + m.s.v; } function smin() { return 1 - m.s.v; }
    function cLen() { return smin() >= 0 ? 2 * Lh : 2 * Lh * smax() / (smax() - smin()); }
    var conc = S.polygon([[-6, -0.15], [6, -0.15], [6, -0.8], [-6, -0.8]], { color: K.grey, fill: K.grey, fillOpacity: 0.25, width: 1.5 });
    var plate = S.polygon([[-Lh, 0], [Lh, 0], [Lh, 0.25], [-Lh, 0.25]], { color: K.blue, fill: K.blue, fillOpacity: 0.5, width: 2 });
    var col = S.polygon([[-1.3, 0.25], [1.3, 0.25], [1.3, 3.6], [-1.3, 3.6]], { color: K.blue, fill: K.blue, fillOpacity: 0.18, width: 2 });
    var aN = S.arrow([0, 5], [0, 3.7], { color: K.red, width: 3.5 }), lN = S.tex([0.6, 4.6], 'N', { color: K.red });
    var Marc = S.path(function () { var p = []; for (var i = 0; i <= 30; i++) { var t = Math.PI * (0.85 - 0.7 * i / 30); p.push([1.6 * Math.cos(t), 2.2 + 0.7 * Math.sin(t)]); } return p; }, { color: K.red, width: 3, arrow: true });
    var lM = S.tex([-2.4, 3.2], 'M', { color: K.red });
    // biểu đồ nén (xanh) và phần "kéo" (cam, đứt)
    var comp = S.polygon(function () {
      var c = cLen(), xs = Lh - c;
      if (smin() >= 0) return [[-Lh, y0], [Lh, y0], [Lh, y0 - smax() * kk], [-Lh, y0 - smin() * kk]];
      return [[xs, y0], [Lh, y0], [Lh, y0 - smax() * kk], [xs, y0]];
    }, { color: K.blue, fill: K.blue, fillOpacity: 0.35, width: 2.5 });
    var tens = S.polygon(function () {
      if (smin() >= 0) return [[-Lh, y0], [-Lh, y0], [-Lh, y0]];
      var xs = Lh - cLen(); return [[-Lh, y0], [xs, y0], [-Lh, y0 - smin() * kk]];
    }, { color: K.orange, fill: K.orange, fillOpacity: 0.25, width: 1.5 });
    var base = S.segment([-Lh - 0.4, y0], [Lh + 0.4, y0], { color: K.grey, width: 1.5 });
    var fS = S.tex([0, -4.6], '\\sigma_{max,min} = \\dfrac{N}{BL} \\pm \\dfrac{6M}{BL^2}', { color: K.white, size: 0.85 });
    var fE = S.tex([0, -4.6], 'e = \\dfrac{M}{N} = \\dfrac{L}{6}:\\ \\ \\sigma_{min} = 0', { color: K.yellow, size: 0.85 });
    var tT = S.text([-2.4, y0 - 0.5], 'bê tông không chịu kéo', { color: K.orange, size: 0.65 });
    var bolt = S.segment([-3.3, -0.9], [-3.3, 0.9], { color: K.purple, width: 5 });
    var aZ = S.arrow([-3.3, 2.6], [-3.3, 1.0], { color: K.purple, width: 3.5 }), lZ = S.tex([-4.1, 2.2], 'Z', { color: K.purple });
    var aC = S.arrow(function () { var x = Lh - cLen() / 3; return [x, y0 - 2.1]; }, function () { var x = Lh - cLen() / 3; return [x, y0 - 0.1]; }, { color: K.blue, width: 3 });
    var lC = S.text(function () { return [Lh - cLen() / 3 + 1.6, y0 - 2.0]; }, 'hợp lực nén', { color: K.blue, size: 0.6 });
    var fZ = S.tex([0, -4.6], 'Z\\,y = M - N\\,a,\\qquad a = \\dfrac{L}{2} - \\dfrac{c}{3}', { color: K.white, size: 0.85 });
    S.step('Chân cột ngàm vào móng qua bản đế. Khi chỉ có lực nén $N$ đúng tâm, bê tông dưới bản đế chịu ứng suất đều $N/(BL)$.',
      [S.create([conc, base]), S.create([plate, col], { delay: 0.3 }), S.create(aN, { delay: 0.7 }), S.write(lN, { delay: 0.9 }), S.create(comp, { delay: 1.1 })]);
    S.step('Thêm mômen $M$: một mép bị ép thêm, mép kia được giảm tải. Biểu đồ thành hình thang, tính như nén lệch tâm của tiết diện chữ nhật $B \\times L$.',
      [S.create(Marc), S.write(lM, { delay: 0.3 }), S.set(m, { v: 0.6 }, { dur: 1.6 }), S.write(fS, { delay: 0.5 })], { wait: 0.4 });
    S.step('Tăng mômen đến khi độ lệch tâm $e = M/N$ bằng $L/6$: ứng suất ở mép trái bằng không, biểu đồ là tam giác.',
      [S.set(m, { v: 1 }, { dur: 1.4 }), S.fadeOut(fS), S.write(fE, { delay: 0.6 })], { wait: 0.4 });
    S.step('Mômen lớn hơn nữa thì công thức cho ứng suất kéo ở mép trái. Bê tông và bản đế không dính nhau nên không có kéo thật: bản đế có xu hướng nhấc lên.',
      [S.set(m, { v: 2.1 }, { dur: 1.6 }), S.fadeOut(fE), S.create(tens, { delay: 0.6 }), S.write(tT, { delay: 1 })], { wait: 0.4 });
    S.step('Bulông neo phía trái giữ bản đế lại bằng lực kéo $Z$. Vùng nén thu lại còn chiều dài $c$, hợp lực nén đặt cách mép nén $c/3$.',
      [S.fadeOut([tens, tT]), S.create(bolt), S.create(aZ, { delay: 0.4 }), S.write(lZ, { delay: 0.6 }), S.create(aC, { delay: 0.9 }), S.write(lC, { delay: 1.1 })]);
    S.step('Lấy mômen đối với điểm đặt hợp lực nén: $Z\\,y = M - N\\,a$. Từ $Z$ chọn số lượng và đường kính bulông neo.',
      [S.write(fZ), S.indicate([aZ, bolt], { delay: 0.8 })], { wait: 1 });
  }
});
