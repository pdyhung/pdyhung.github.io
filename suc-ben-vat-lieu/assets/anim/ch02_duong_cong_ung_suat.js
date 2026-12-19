/* Hoạt hình ch02 bài 1: vẽ dần biểu đồ σ–ε của thép mềm (trục ngang không theo tỉ lệ) */
GeoAnim.register('ch02_duong_cong_ung_suat', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    var x0 = -6.5, y0 = -3.3, ky = 6.6 / 420;
    /* trục ngang phi tuyến: đàn hồi 0→1,2; chảy →4; củng cố, thắt →13 */
    function X(e) {
      if (e <= 0.00125) return x0 + e / 0.00125 * 1.2;
      if (e <= 0.02) return x0 + 1.2 + (e - 0.00125) / 0.01875 * 2.8;
      return x0 + 4 + (e - 0.02) / 0.28 * 9;
    }
    function sig(e) {
      if (e <= 0.00125) return 200000 * e;
      if (e <= 0.02) return 250;
      if (e <= 0.20) { var u = (0.20 - e) / 0.18; return 250 + 150 * (1 - u * u); }
      var w = (e - 0.20) / 0.10; return 400 - 80 * w * w;
    }
    function seg(a, b, n) { var p = []; for (var i = 0; i <= n; i++) { var e = a + (b - a) * i / n; p.push([X(e), y0 + sig(e) * ky]); } return p; }
    var ax = S.arrow([x0, y0], [x0 + 14, y0], { color: K.grey, width: 2 }), ay = S.arrow([x0, y0], [x0, y0 + 7.4], { color: K.grey, width: 2 });
    var lx = S.tex([x0 + 13.8, y0 - 0.5], '\\varepsilon', { color: K.grey }), ly = S.tex([x0 - 0.5, y0 + 7.3], '\\sigma', { color: K.grey });
    var note = S.text([x0 + 10, y0 + 7.2], 'trục ngang không theo tỉ lệ', { color: K.grey, size: 0.7 });
    var c1 = S.polyline(seg(0, 0.00125, 4), { color: K.blue, width: 4 });
    var c2 = S.polyline(seg(0.00125, 0.02, 10), { color: K.green, width: 4 });
    var c3 = S.polyline(seg(0.02, 0.20, 60), { color: K.yellow, width: 4 });
    var c4 = S.polyline(seg(0.20, 0.30, 30), { color: K.orange, width: 4 });
    var yl = S.segment([x0, y0 + 250 * ky], [X(0.00125), y0 + 250 * ky], { color: K.green, width: 1.5, dash: 6 });
    var ul = S.segment([x0, y0 + 400 * ky], [X(0.20), y0 + 400 * ky], { color: K.yellow, width: 1.5, dash: 6 });
    var tY = S.tex([x0 - 0.6, y0 + 250 * ky], '\\sigma_Y', { color: K.green, size: 0.85 }), tU = S.tex([x0 - 0.6, y0 + 400 * ky], '\\sigma_U', { color: K.yellow, size: 0.85 });
    var t1 = S.text([X(0.0006) + 1.3, y0 + 1.2], 'đàn hồi', { color: K.blue, size: 0.75 });
    var t2 = S.text([X(0.01), y0 + 250 * ky - 0.45], 'thềm chảy', { color: K.green, size: 0.75 });
    var t3 = S.text([X(0.11), y0 + 340 * ky - 0.6], 'củng cố', { color: K.yellow, size: 0.75 });
    var t4 = S.text([X(0.26) + 0.3, y0 + 370 * ky + 0.5], 'thắt', { color: K.orange, size: 0.75 });
    var br = S.point([X(0.30), y0 + sig(0.30) * ky], { color: K.red }), tb = S.text([X(0.30) + 0.5, y0 + sig(0.30) * ky - 0.5], 'đứt', { color: K.red, size: 0.75 });
    var hk = S.text([1.8, -1.2], '$\\sigma = E\\,\\varepsilon$ (định luật Hooke)', { color: K.blue, size: 0.85 });
    S.step('Trục ngang là biến dạng $\\varepsilon$, trục đứng là ứng suất $\\sigma = P/A_0$. Kéo mẫu thép mềm thật chậm và ghi lại từng điểm.',
      [S.create([ax, ay]), S.write([lx, ly, note], { delay: 0.6 })], { wait: 0.3 });
    S.step('Ban đầu ứng suất tăng <b>tỉ lệ</b> với biến dạng: một đoạn thẳng rất dốc. Bỏ lực, mẫu trở về chiều dài cũ: vùng <b>đàn hồi</b>.',
      [S.create(c1, { dur: 1.5 }), S.write(t1, { delay: 1 }), S.write(hk, { delay: 1.8 })]);
    S.step('Đến <b>giới hạn chảy</b> $\\sigma_Y$, thép dãn thêm rất nhiều mà ứng suất gần như không tăng: <b>thềm chảy</b>.',
      [S.fadeOut(hk), S.create(c2, { dur: 2 }), S.create(yl, { delay: 0.5 }), S.write([tY, t2], { delay: 1.2 })]);
    S.step('Sau thềm chảy, tinh thể thép sắp xếp lại và cứng lên: muốn dãn thêm phải tăng ứng suất. Đó là <b>củng cố</b>, tới đỉnh là <b>giới hạn bền</b> $\\sigma_U$.',
      [S.create(c3, { dur: 2.5 }), S.write(t3, { delay: 1.2 }), S.create(ul, { delay: 2.2 }), S.write(tU, { delay: 2.6 })]);
    S.step('Mẫu bắt đầu <b>thắt</b> lại ở một chỗ, diện tích ở đó giảm nhanh nên lực giảm, cho tới khi <b>đứt</b>.',
      [S.create(c4, { dur: 2 }), S.write(t4, { delay: 0.8 }), S.create(br, { delay: 2 }), S.write(tb, { delay: 2.2 })], { wait: 1 });
  }
});
