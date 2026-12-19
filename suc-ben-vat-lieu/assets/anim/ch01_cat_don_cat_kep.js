/* Hoạt hình ch01 bài 2: bu lông bị cắt đơn và cắt kép */
GeoAnim.register('ch01_cat_don_cat_kep', {
  bbox: [-8.5, 4.5, 8.5, -4.5],
  build: function (S, K) {
    function rect(x0, x1, y0, y1, o) { return S.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], o); }
    var pl = { color: K.blue, fill: K.blue, fillOpacity: 0.25, width: 2.5 };
    var bo = { color: K.white, fill: K.grey, fillOpacity: 0.5, width: 2.5 };
    /* ---- cắt đơn ---- */
    var p1 = rect(-6, 1.5, 0, 1.2, pl), p2 = rect(-1.5, 6, -1.2, 0, pl);
    var b1 = rect(-0.6, 0.6, 0, 1.8, bo), b2 = rect(-0.6, 0.6, -1.8, 0, bo);
    var F1 = S.arrow([-6, 0.6], [-8, 0.6], { color: K.red, width: 4 }), F2 = S.arrow([6, -0.6], [8, -0.6], { color: K.red, width: 4 });
    var lF1 = S.tex([-7, 1.3], 'P', { color: K.red }), lF2 = S.tex([7, -1.3], 'P', { color: K.red });
    var cp = S.segment([-1.3, 0], [1.3, 0], { color: K.yellow, width: 4 });
    var V1 = S.arrow([0.9, 0.2], [-1.6, 0.2], { color: K.orange, width: 3.5 }), lV1 = S.tex([-1, 0.75], 'V = P', { color: K.orange, size: 0.9 });
    var t1 = S.tex([0, -3.3], '\\tau = \\dfrac{V}{A} = \\dfrac{P}{\\pi d^2/4}', { color: K.yellow, size: 1.05 });
    var all1 = [p1, p2, b1, b2, F1, F2, lF1, lF2, cp, V1, lV1, t1];
    S.step('Hai bản thép chồng lên nhau, nối bằng một bu lông. Lực $P$ kéo hai bản theo hai hướng ngược nhau.',
      [S.create([p1, p2]), S.create([b1, b2], { delay: 0.6 }), S.create([F1, F2], { delay: 1.2 }), S.write([lF1, lF2], { delay: 1.6 })], { wait: 0.4 });
    S.step('Hai bản có xu hướng trượt lên nhau dọc mặt tiếp xúc. Bu lông bị <b>cắt</b> đúng tại mặt đó: chỉ có <b>một</b> mặt cắt.',
      [S.create(cp), S.shift([p1, b1], [-0.5, 0], { dur: 1.2, delay: 0.8 }), S.shift([p2, b2], [0.5, 0], { dur: 1.2, delay: 0.8 })]);
    S.step('Xét nửa trên của bu lông: muốn cân bằng thì trên mặt cắt phải có lực cắt $V = P$. Đây là <b>cắt đơn</b>.',
      [S.create(V1), S.write(lV1, { delay: 0.6 }), S.write(t1, { delay: 1.4 })], { wait: 0.8 });
    /* ---- cắt kép ---- */
    var q1 = rect(-6, 1.5, 0.7, 1.6, pl), q2 = rect(-1.5, 6, -0.7, 0.7, pl), q3 = rect(-6, 1.5, -1.6, -0.7, pl);
    var c1 = rect(-0.6, 0.6, 0.7, 2.2, bo), c2 = rect(-0.6, 0.6, -0.7, 0.7, bo), c3 = rect(-0.6, 0.6, -2.2, -0.7, bo);
    var G1 = S.arrow([-6, 1.15], [-7.5, 1.15], { color: K.red, width: 3.5 }), G3 = S.arrow([-6, -1.15], [-7.5, -1.15], { color: K.red, width: 3.5 });
    var G2 = S.arrow([6, 0], [8, 0], { color: K.red, width: 4 });
    var lG1 = S.tex([-6.9, 1.85], 'P/2', { color: K.red, size: 0.85 }), lG3 = S.tex([-6.9, -1.85], 'P/2', { color: K.red, size: 0.85 }), lG2 = S.tex([7, 0.7], 'P', { color: K.red });
    var e1 = S.segment([-1.3, 0.7], [1.3, 0.7], { color: K.yellow, width: 4 }), e2 = S.segment([-1.3, -0.7], [1.3, -0.7], { color: K.yellow, width: 4 });
    var W1 = S.arrow([-0.9, 0.85], [1.6, 0.85], { color: K.orange, width: 3 }), W2 = S.arrow([-0.9, -0.85], [1.6, -0.85], { color: K.orange, width: 3 });
    var lW = S.text([3.4, 0], '$V = P/2$ mỗi mặt', { color: K.orange, size: 0.9 });
    var t2 = S.text([0, -3.3], '$\\tau = \\dfrac{P/2}{\\pi d^2/4}$ (giảm một nửa)', { color: K.yellow, size: 1.0 });
    S.step('Bây giờ kẹp bản giữa giữa hai bản ốp. Bản giữa nhận $P$, mỗi bản ốp nhận $P/2$.',
      [S.fadeOut(all1, { dur: 0.8 }), S.create([q1, q2, q3], { delay: 0.8 }), S.create([c1, c2, c3], { delay: 1.4 }),
       S.create([G1, G2, G3], { delay: 2 }), S.write([lG1, lG2, lG3], { delay: 2.4 })], { wait: 0.4 });
    S.step('Bu lông bị cắt ở <b>hai</b> mặt. Đoạn giữa của bu lông cân bằng nhờ hai lực cắt, mỗi lực $V = P/2$. Đây là <b>cắt kép</b>.',
      [S.create([e1, e2]), S.shift(c2, [0.5, 0], { dur: 1.2, delay: 0.6 }), S.shift(q2, [0.5, 0], { dur: 1.2, delay: 0.6 }),
       S.create([W1, W2], { delay: 1.8 }), S.write(lW, { delay: 2.2 })]);
    S.step('Cùng bu lông, cùng lực $P$, ứng suất tiếp chỉ còn một nửa so với cắt đơn.',
      [S.write(t2), S.indicate([e1, e2], { delay: 1.2 })], { wait: 1 });
  }
});
