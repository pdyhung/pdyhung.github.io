/* ch04_lop_an.js — Layer (Tag) như tấm trong suốt: ẩn lớp cây để mô hình nhẹ. */
GeoAnim.register('ch04_lop_an', {
  bbox: [-8, 5, 8, -4.8],
  build: function (S, K) {
    function tree(x) { return [S.segment([x, -2.4], [x, -1.2], { color: K.orange, width: 5 }), S.circle([x, -0.4], 0.9, { color: K.green, fill: K.green, fillOpacity: 0.6 })]; }
    var house = [S.polygon([[-2, -2.4], [2, -2.4], [2, 0.6], [-2, 0.6]], { color: K.white, fill: K.blue, fillOpacity: 0.35 }), S.polygon([[-2.4, 0.6], [2.4, 0.6], [0, 2.4]], { color: K.white, fill: K.blue, fillOpacity: 0.6 })];
    var trees = tree(-5.6).concat(tree(-3.8), tree(4), tree(5.8));
    var ground = S.line([-8, -2.4], [8, -2.4], { color: K.muted });
    var l0 = S.text([-7.4, 4.3], 'Layer0 (hiện hành)', { color: K.muted, anchor: 'left' }), ln = S.text([-1, 4.3], 'nha ☑', { color: K.blue, anchor: 'left' }), lt = S.text([3, 4.3], 'cay ☑', { color: K.green, anchor: 'left' }), lto = S.text([3, 4.3], 'cay ☐', { color: K.red, anchor: 'left' });
    var cap = S.text([0, -3.4], 'Gán cây vào layer “cay” đang tắt: cây biến mất ngay', { color: K.yellow, size: 0.9 });
    var cap2 = S.text([0, -4.3], 'Shift+H cũng không lôi chúng ra được', { color: K.red, size: 0.9 });
    var cap3 = S.text([0, -4.3], 'Bật lại ô Visible: cây trở về nguyên chỗ', { color: K.green, size: 0.9 });
    S.step('Mô hình nhà và cây, tất cả đang ở Layer0.', [S.create(ground), S.create(house), S.create(trees, { delay: 0.6 }), S.fadeIn(l0)]);
    S.step('Tạo layer “nha” và “cay” bằng nút + trong khay Layers (Tags).', [S.fadeIn([ln, lt], { scale: 0.3 })]);
    S.step('Bỏ tích Visible của layer “cay” TRƯỚC, khi nó chưa có gì.', [S.fadeOut(lt), S.fadeIn(lto), S.indicate(lto)]);
    S.step('Chọn từng cây rồi gán vào layer “cay” trên thanh Layers: cây biến mất, mô hình nhẹ dần.', [S.write(cap), S.fadeOut(trees.slice(0, 2), { delay: 0.5 }), S.fadeOut(trees.slice(2, 4), { delay: 1.2 }), S.fadeOut(trees.slice(4, 6), { delay: 1.9 }), S.fadeOut(trees.slice(6), { delay: 2.6 })]);
    S.step('Đây không phải Hide: Shift+H hay Unhide All đều không làm cây hiện lại.', [S.write(cap2)]);
    S.step('Muốn thấy cây thì bật Visible của layer. Hình học không hề mất.', [S.fadeOut(cap2), S.fadeOut(cap), S.fadeOut(lto), S.fadeIn(lt), S.fadeIn(trees, { delay: 0.4 }), S.write(cap3, { delay: 0.6 })]);
  }
});
