/* Hoạt hình ch03 bài 10: chế tạo dầm khoét lỗ (castellated) từ thép I30 — cắt răng cưa, dịch nửa bước, hàn lại, chiều cao tăng 1,5 lần.
   Tỉ lệ: 1 đơn vị = 100 mm. h = 3 (300 mm), biên độ cắt d = 1,5, cạnh trên lỗ e = 1,2, bước s = 2(e + d/tan60°). */
GeoAnim.register('ch03_cat_dam_khoet_lo', {
  bbox: [-1.2, 7.6, 16.8, -2.4],
  build: function (S, K) {
    var h = 3, d = 1.5, e = 1.2, b = d / Math.tan(Math.PI / 3), s = 2 * (e + b), n = 3, Lb = n * s, ylo = h / 2 - d / 2, yhi = h / 2 + d / 2;
    function zig() {   // đường cắt răng cưa từ trái sang phải
      var p = [], k;
      for (k = 0; k < n; k++) { var x0 = k * s; p.push([x0, ylo], [x0 + e, ylo], [x0 + e + b, yhi], [x0 + 2 * e + b, yhi], [x0 + s, ylo]); }
      return p;
    }
    var z = zig();
    var whole = S.polygon([[0, 0], [Lb, 0], [Lb, h], [0, h]], { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 });
    var lh = S.tex([Lb / 2, -0.8], '\\text{thép I30: } h = 300\\text{ mm}', { color: K.blue, size: 0.8 });
    var cut = S.polyline(z, { color: K.red, width: 3, dash: 8 });
    var bot = S.polygon([[0, 0], [Lb, 0]].concat(z.slice().reverse()), { color: K.blue, fill: K.blue, fillOpacity: 0.3, width: 2.5 });
    var top = S.polygon([[0, h], [Lb, h]].concat(z.slice().reverse()), { color: K.teal, fill: K.teal, fillOpacity: 0.3, width: 2.5 });
    var welds = [], k;
    for (k = 0; k < n; k++) { welds.push(S.segment([k * s + e + b, yhi], [k * s + 2 * e + b, yhi], { color: K.yellow, width: 6 })); }
    var lres = S.tex([Lb / 2, 7.1], 'h_1 = h + d = 450\\text{ mm},\\quad W \\approx 1{,}5\\,W_{I30},\\quad \\text{cùng } 36{,}5\\text{ kg/m}', { color: K.yellow, size: 0.8 });
    var dim = S.arrow([Lb + s / 2 + 0.6, 0], [Lb + s / 2 + 0.6, h + d], { color: K.white, width: 2 });
    var ldim = S.tex([Lb + s / 2 + 1.2, (h + d) / 2], 'h_1', { color: K.white, size: 0.85 });
    var lT = S.tex([Lb / 2, -1.7], '\\text{tại lỗ: hai chữ T chịu } N = M/h_c \\text{ và mômen cục bộ}', { color: K.orange, size: 0.75 });

    S.step('Bắt đầu từ một thanh thép I30 cán nóng, cao 300 milimét. Ta muốn một dầm cao hơn, khỏe hơn mà không thêm một kilôgam thép nào.',
      [S.create(whole), S.write(lh, { delay: 0.6 })], { wait: 0.3 });
    S.step('Cắt bản bụng theo một đường răng cưa bằng máy cắt nhiệt. Các răng có đỉnh phẳng dài e, sườn nghiêng 60 độ, biên độ d bằng nửa chiều cao dầm.',
      [S.create(cut, { dur: 2.2 })], { wait: 0.3 });
    S.step('Thanh thép tách thành hai nửa giống nhau, mỗi nửa gồm một cánh và một dải bụng có răng.',
      [S.fadeOut(whole), S.fadeIn([bot, top]), S.fadeOut(cut), S.shift(top, [0, 1.2], { delay: 0.6 })], { wait: 0.3 });
    S.step('Dịch nửa trên sang ngang đúng nửa bước răng, để đỉnh răng của nửa trên nằm thẳng trên đỉnh răng của nửa dưới.',
      [S.shift(top, [s / 2, 0], { dur: 1.6 })], { wait: 0.3 });
    S.step('Hạ nửa trên xuống cho các đỉnh răng chạm nhau rồi hàn đối đầu chúng lại. Mỗi chỗ hàn trở thành một trụ bụng.',
      [S.shift(top, [0, d - 1.2], { dur: 1.2 }), S.create(welds, { delay: 1.2 })], { wait: 0.3 });
    S.step('Dầm mới cao 450 milimét, gấp rưỡi chiều cao ban đầu, với một hàng lỗ lục giác. Mômen kháng uốn tăng khoảng 1,5 lần, trọng lượng không đổi. Hai đầu dầm được cắt bằng hoặc hàn bịt lỗ.',
      [S.create(dim), S.write(ldim, { delay: 0.3 }), S.write(lres, { delay: 0.6 }), S.fadeOut(lh)], { wait: 0.4 });
    S.step('Đổi lại, tại mỗi lỗ tiết diện chỉ còn hai chữ T. Chúng phải chịu lực dọc do mômen và thêm mômen uốn cục bộ do lực cắt, nên vùng gần gối, nơi lực cắt lớn, cần kiểm tra kỹ.',
      [S.write(lT), S.indicate(welds)], { wait: 1.2 });
  }
});
