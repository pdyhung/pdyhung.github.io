/* Hoạt hình ch01 bài 5: khử dạng vô định 0/0 bằng phân tích nhân tử */
GeoAnim.register('ch01_khu_dang', {
  bbox: [-1.0, 6.4, 9.4, -0.8], axes: 'numbers',
  build: function (S, K) {
    var BG = K.bg || '#0f1117';
    var e1 = S.tex([6.9, 5.5], '\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}', { size: 1.05 });
    var e2 = S.tex([6.9, 4.1], '\\dfrac{2^2 - 4}{2 - 2} = \\dfrac{0}{0}', { color: K.red, size: 0.95 });
    var e3 = S.tex([6.9, 4.1], '\\dfrac{(x - 2)(x + 2)}{x - 2}', { color: K.orange, size: 0.95 });
    var e4 = S.tex([6.9, 2.8], '= x + 2\\quad (x \\ne 2)', { color: K.blue, size: 0.95 });
    var e5 = S.tex([6.9, 1.6], '\\lim_{x \\to 2} (x + 2) = 4', { color: K.yellow, size: 1.05 });
    var graph = S.graph(function (x) { return x + 2; }, -0.6, 3.6, { color: K.blue, width: 3 });
    var hole = S.circle([2, 4], 0.1, { color: K.blue, fill: BG, fillOpacity: 1, width: 2.5 });
    var guide = S.polyline([[2, 0], [2, 4], [0, 4]], { color: K.yellow, dash: 6, width: 1.5 });
    var cross = S.segment([6.35, 3.6], [7.45, 3.85], { color: K.red, width: 3 });

    S.step('Cần tính $\\lim\\limits_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$. Thử thế trực tiếp $x = 2$…',
      [S.write(e1)]);
    S.step('…ta được $\\dfrac{0}{0}$: đây là <b>dạng vô định</b>. Chưa kết luận được gì, giới hạn có thể là bất kỳ số nào.',
      [S.write(e2)]);
    S.step('Quan sát đồ thị: nó trông như một đường thẳng, chỉ khuyết một điểm tại $x = 2$.',
      [S.create(graph, { dur: 1.5 }), S.create(hole, { delay: 1.3, dur: 0.5 })]);
    S.step('Phân tích tử thức thành nhân tử: $x^2 - 4 = (x - 2)(x + 2)$.',
      [S.fadeOut(e2, { dur: 0.4 }), S.fadeIn(e3, { delay: 0.4 })]);
    S.step('Vì $x \\to 2$ nhưng $x \\ne 2$, nên $x - 2 \\ne 0$ và ta được phép <b>rút gọn</b> nhân tử chung $x - 2$.',
      [S.create(cross), S.write(e4, { delay: 0.8 }), S.indicate(graph, { delay: 1 })]);
    S.step('Hàm mới $x + 2$ trùng với hàm cũ tại mọi $x \\ne 2$, nên có cùng giới hạn. Giờ thế trực tiếp được: $2 + 2 = 4$.',
      [S.create(guide), S.write(e5, { delay: 0.6 }), S.indicate(hole, { delay: 1.2 })]);
    S.step('<b>Quy trình:</b> thế thử → gặp $\\dfrac{0}{0}$ → biến đổi đại số (nhân tử, liên hợp, quy đồng) → rút gọn → thế lại.',
      [S.indicate(e5, { dur: 1.2 })], { wait: 1.5 });
  }
});
