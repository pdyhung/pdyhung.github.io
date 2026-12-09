/* Hoạt hình ch09 bài 1: tích lũy sự thay đổi — chia nhỏ thời gian, diện tích dưới đồ thị vận tốc */
GeoAnim.register('ch09_tich_luy', {
  bbox: [-1, 6, 10, -2.2], axes: 'numbers',
  build: function (S, K) {
    var v = function (t) { return 0.5 + 2 * t - 0.25 * t * t; };
    var rects = function (f, a, b, n, mode) {
      var d = (b - a) / n, out = [], i, x0, x1, h;
      for (i = 0; i < n; i++) {
        x0 = a + i * d; x1 = x0 + d; h = f(mode === 'L' ? x0 : mode === 'R' ? x1 : x0 + d / 2);
        out.push(S.polygon([[x0, 0], [x0, h], [x1, h], [x1, 0]], { color: h >= 0 ? K.green : K.red, width: 1.2, fill: h >= 0 ? K.green : K.red, fillOpacity: 0.4 }));
      }
      return out;
    };
    var rsum = function (f, a, b, n, mode) { var d = (b - a) / n, s = 0, i, x0; for (i = 0; i < n; i++) { x0 = a + i * d; s += f(mode === 'L' ? x0 : mode === 'R' ? x0 + d : x0 + d / 2); } return s * d; };

    var ex = 21;   // ∫0^6 v dt = 0,5·6 + 36 − 18
    var sums = {}; [3, 6, 12].forEach(function (n) { sums[n] = rsum(v, 0, 6, n, 'L'); });
    var tl = S.tex([9.4, -0.6], 't\\ (\\mathrm{s})', { color: K.muted, size: 0.75 });
    var vl = S.tex([0.25, 5.7], 'v\\ (\\mathrm{m/s})', { color: K.muted, size: 0.75, anchor: 'left' });
    var c0 = S.polygon([[0, 0], [0, 3], [4, 3], [4, 0]], { color: K.green, width: 2, fill: K.green, fillOpacity: 0.4 });
    var c0t = S.tex([2, 1.5], '3 \\times 4 = 12', { color: K.white, size: 0.9 });
    var gr = S.graph(v, 0, 6, { color: K.blue, width: 3 });
    var gl = S.tex([6.4, 5.2], 'v(t) = 0{,}5 + 2t - 0{,}25t^2', { color: K.blue, size: 0.75, anchor: 'left' });
    var r3 = rects(v, 0, 6, 3, 'L'), r6 = rects(v, 0, 6, 6, 'L'), r12 = rects(v, 0, 6, 12, 'L');
    var t3 = S.tex([6.4, 4.3], 'n = 3:\\ S \\approx ' + S.fmt(sums[3], 2), { color: K.green, size: 0.8, anchor: 'left' });
    var t6 = S.tex([6.4, 3.5], 'n = 6:\\ S \\approx ' + S.fmt(sums[6], 2), { color: K.green, size: 0.8, anchor: 'left' });
    var t12 = S.tex([6.4, 2.7], 'n = 12:\\ S \\approx ' + S.fmt(sums[12], 2), { color: K.green, size: 0.8, anchor: 'left' });
    var area = S.polygon(function () { var p = [[0, 0]], i; for (i = 0; i <= 60; i++) p.push([6 * i / 60, v(6 * i / 60)]); p.push([6, 0]); return p; }, { color: K.yellow, width: 0, fill: K.yellow, fillOpacity: 0.35 });
    var tx = S.tex([6.4, 1.6], 'S = ' + S.fmt(ex, 0) + '\\ \\mathrm{m}', { color: K.yellow, size: 1, anchor: 'left' });
    var fin = S.tex([4.3, -1.4], '\\text{lượng tích lũy} \\approx \\sum v(t_i)\\,\\Delta t', { color: K.yellow, size: 0.85 });
    S.step('Xe chạy đều $3$ m/s trong $4$ giây: quãng đường $= 3 \\times 4 = 12$ m, đúng bằng diện tích hình chữ nhật dưới đồ thị vận tốc.',
      [S.fadeIn([tl, vl]), S.create(c0), S.write(c0t, { delay: 0.8 })]);
    S.step('Nhưng xe tăng tốc: vận tốc $v(t)$ thay đổi liên tục, không còn là hình chữ nhật.',
      [S.fadeOut([c0, c0t]), S.create(gr, { delay: 0.5, dur: 1.4 }), S.fadeIn(gl, { delay: 1.2 })]);
    S.step('Mẹo: chia $6$ giây thành $3$ khoảng, trong mỗi khoảng coi vận tốc như không đổi (lấy giá trị đầu khoảng). Cộng ba hình chữ nhật.',
      [S.fadeIn(r3, { dur: 0.8 }), S.write(t3, { delay: 1 })]);
    S.step('Chia mịn hơn: $6$ khoảng. Các bậc thang bám sát đồ thị hơn.',
      [S.fadeOut(r3, { dur: 0.5 }), S.fadeIn(r6, { delay: 0.4, dur: 0.8 }), S.write(t6, { delay: 1.2 })]);
    S.step('Chia $12$ khoảng: kết quả lại tiến gần hơn tới một số cố định.',
      [S.fadeOut(r6, { dur: 0.5 }), S.fadeIn(r12, { delay: 0.4, dur: 0.8 }), S.write(t12, { delay: 1.2 })]);
    S.step('Khi số khoảng càng lớn, tổng tiến tới diện tích dưới đồ thị: ở đây là $21$ m.',
      [S.fadeOut(r12, { dur: 0.5 }), S.fadeIn(area, { delay: 0.4 }), S.write(tx, { delay: 1 })]);
    S.step('<b>Ý chính:</b> lượng tích lũy (quãng đường) bằng diện tích dưới đồ thị tốc độ, tính xấp xỉ bằng cách cộng các phần nhỏ.',
      [S.write(fin), S.indicate(area, { delay: 1 })], { wait: 1.5 });
  }
});
