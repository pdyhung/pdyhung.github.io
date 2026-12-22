/* ch09_bac.js — Đếm 17 bậc của thang hai vế trên mặt đứng trải phẳng. */
GeoAnim.register('ch09_bac', {
  bbox: [-10, 6, 10, -6],
  build: function (S, K) {
    var x0 = -8.6, y0 = -4.6, bx = 1, hy = 0.52;
    var boxes = [], labs = [];
    for (var i = 1; i <= 17; i++) {
      var col = i <= 7 ? K.blue : i <= 9 ? K.orange : i <= 16 ? K.green : K.red;
      boxes.push(S.polygon([[x0 + (i - 1) * bx, y0], [x0 + i * bx, y0], [x0 + i * bx, y0 + i * hy], [x0 + (i - 1) * bx, y0 + i * hy]], { color: col, fill: col, fillOpacity: 0.3, width: 2 }));
      labs.push(S.tex([x0 + (i - 0.5) * bx, y0 + i * hy + 0.35], String(i), { color: col, size: 0.75 }));
    }
    var floor = S.segment([-9.4, y0], [9.4, y0], { color: K.muted, width: 2 });
    var top = S.segment([-9.4, y0 + 17 * hy], [9.4, y0 + 17 * hy], { color: K.red, width: 2, dash: 8 });
    var cnt = S.tex([-8.8, 4.8], '7 + 2 + 7 + 1 = 17', { color: K.white, size: 1.2, anchor: 'left' });
    var h = S.tex([-8.8, 3], 'h = 3100 : 17 \\approx 182{,}4', { color: K.yellow, size: 1.1, anchor: 'left' });
    function grp(a, b) { var r = []; for (var j = a; j <= b; j++) r.push(S.create(boxes[j], { delay: (j - a) * 0.18, dur: 0.5 }), S.fadeIn(labs[j], { delay: (j - a) * 0.18 })); return r; }
    S.step('Sàn dưới đếm là $0$. Đỉnh tầng cao $3100$ mm.', [S.create(floor), S.create(top, { delay: 0.5 })]);
    S.step('Vế một: <b>7 bậc</b>.', grp(0, 6));
    S.step('Chiếu nghỉ chia làm <b>2 bậc</b>.', grp(7, 8));
    S.step('Vế hai: thêm <b>7 bậc</b>.', grp(9, 15));
    S.step('Bước cuối đặt lên sàn tầng trên: <b>chiếu tới</b>, bậc số $17$.', grp(16, 16).concat([S.write(cnt, { delay: 0.6 })]));
    S.step('Cao mỗi bậc lấy tổng chia cho $17$, không phải $16$.', [S.write(h)]);
  }
});
