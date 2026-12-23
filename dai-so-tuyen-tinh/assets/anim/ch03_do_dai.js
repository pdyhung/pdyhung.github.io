/* Hoạt hình ch03 bài 1: độ dài từ Pythagoras, tích vô hướng từng cặp thành phần, ‖v‖² = v·v. */
GeoAnim.register('ch03_do_dai', {
  bbox: [-2, 6.6, 13, -2.6], axes: true, grid: true,
  build: function (S, K) {
    var O = [0, 0], v = [4, 3], w = [2, 4];
    var va = S.arrow(O, v, { color: K.blue, width: 5 }), lv = S.tex([1.6, 2.0], '\\vec v', { color: K.blue });
    var h = S.segment(O, [4, 0], { color: K.teal, width: 5 }), d = S.segment([4, 0], v, { color: K.teal, width: 5, dash: 6 });
    var lh = S.tex([2, -0.6], '4', { color: K.teal }), ld = S.tex([4.45, 1.5], '3', { color: K.teal });
    var p1 = S.tex([9, 5], '\\|\\vec v\\|^2 = 4^2 + 3^2 = 25', { color: K.teal });
    var p2 = S.tex([9, 3.8], '\\|\\vec v\\| = \\sqrt{25} = 5', { color: K.yellow });
    var wa = S.arrow(O, w, { color: K.orange, width: 5 }), lw = S.tex([0.5, 2.7], '\\vec w', { color: K.orange });
    var p3 = S.tex([9, 2.2], '{\\color{#6aa8ff}\\vec v}\\cdot{\\color{#ff9b4a}\\vec w} = 4\\cdot 2 + 3\\cdot 4', {});
    var p4 = S.tex([9, 1.0], '= 8 + 12 = 20', { color: K.yellow });
    var p5 = S.tex([9, -0.4], '\\vec v\\cdot\\vec v = 4\\cdot 4 + 3\\cdot 3 = 25', {});
    var p6 = S.tex([9, -1.7], '\\|\\vec v\\| = \\sqrt{\\vec v\\cdot\\vec v}', { color: K.yellow, size: 1.2 });
    S.step('Mũi tên $\\vec v$ đi $4$ đơn vị sang phải và $3$ đơn vị lên trên. Nó dài bao nhiêu?', [S.create(va), S.write(lv, { delay: 0.6 })]);
    S.step('Hai thành phần là hai cạnh góc vuông của một tam giác vuông.', [S.create(h), S.write(lh, { delay: 0.5 }), S.create(d, { delay: 1 }), S.write(ld, { delay: 1.5 })]);
    S.step('Định lý Pythagore cho ngay bình phương độ dài.', [S.write(p1), S.indicate([h, d], { delay: 0.8 })]);
    S.step('Lấy căn bậc hai: $\\vec v$ dài đúng $5$.', [S.write(p2), S.indicate(va, { delay: 0.6 })]);
    S.step('Thêm vectơ $\\vec w$. <b>Tích vô hướng</b>: nhân từng cặp thành phần cùng vị trí rồi cộng lại.', [S.create(wa), S.write(lw, { delay: 0.5 }), S.write(p3, { delay: 1 })]);
    S.step('Kết quả là <b>một số</b>, không phải một vectơ.', [S.write(p4), S.indicate(p4, { delay: 0.8 })]);
    S.step('Nếu nhân $\\vec v$ với chính nó, ta được lại $4^2 + 3^2$.', [S.fadeOut([wa, lw], { dur: 0.5 }), S.write(p5, { delay: 0.4 })]);
    S.step('Vì thế độ dài là căn bậc hai của $\\vec v\\cdot\\vec v$, đúng cả trong $\\mathbb{R}^n$.', [S.write(p6), S.indicate(p6, { delay: 1 })], { wait: 1 });
  }
});
