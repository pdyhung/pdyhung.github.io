/* Hoạt hình ch08 bài 3: nguyên lý Cavalieri — chồng đồng xu thẳng và nghiêng cùng thể tích; V = S·h, hình trụ V = πr²h */
GeoAnim.register('ch08_cavalieri_lang_tru', {
  bbox: [-9, 7.2, 8.6, -2.6],
  build: function (S, K) {
    var PI = Math.PI, n = 7, dh = 0.5, rx = 1.5, ry = 0.5;
    function ell(cx, cy) {
      var pts = [], i;
      for (i = 0; i < 48; i++) { var a = 2 * PI * i / 48; pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
      return pts;
    }
    var sv = S.value(0);
    function stack(cx, shear, col) {
      var arr = [];
      for (var i = 0; i < n; i++) (function (i) {
        arr.push(S.polygon(function () { return ell(cx + (shear ? sv.s.v * i : 0), i * dh); },
          { color: col, fill: col, fillOpacity: 0.32, width: 2.5 }));
      })(i);
      return arr;
    }
    var left = stack(-3.8, false, K.blue), right = stack(2.6, true, K.blue);
    var guideLo = S.segment([-7, 0], [8, 0], { color: K.grey, width: 1.5, dash: 8 });
    var guideHi = S.segment([-7, (n - 1) * dh], [8, (n - 1) * dh], { color: K.grey, width: 1.5, dash: 8 });
    var hArr = S.arrow([-6.6, 0], [-6.6, (n - 1) * dh], { color: K.orange, width: 3 });
    var hArr2 = S.arrow([-6.6, (n - 1) * dh], [-6.6, 0], { color: K.orange, width: 3 });
    var hLab = S.tex([-7.7, (n - 1) * dh / 2], 'h = 3', { color: K.orange, size: 0.95 });
    var cut = S.segment([-6.4, 1.5], [8, 1.5], { color: K.yellow, width: 2.5 });
    var cutLab = S.tex([6.6, 2.3], 'S', { color: K.yellow, size: 1.1 });
    var note1 = S.text([-3.8, -1.5], 'chồng thẳng', { color: K.muted, size: 0.9 });
    var note2 = S.text([3.6, -1.5], 'chồng nghiêng', { color: K.muted, size: 0.9 });
    var r = 1.5, h = (n - 1) * dh, Sd = PI * r * r, V = Sd * h;
    var f1 = S.tex([0, 6.4], 'V = S_{\\text{đáy}} \\cdot h', { color: K.yellow, size: 1.5 });
    var f2 = S.tex([0, 5.1], 'V = \\pi r^2 h = \\pi \\cdot ' + S.fmt(r * r, 2) + ' \\cdot ' + S.fmt(h, 0) + ' = ' + S.fmt(V / PI, 2) + '\\pi \\approx ' + S.fmt(V, 2),
      { color: K.white, size: 1.05 });

    S.step('Xếp $7$ đồng xu hình tròn giống hệt nhau thành một chồng thẳng đứng: ta được hình dạng của một <b>hình trụ</b>.',
      [S.lag(S.fadeIn(left, { shift: [0, 1], dur: 0.5 }), 0.3), S.write(note1, { delay: 2.4 })]);
    S.step('Hai đường nét đứt là hai mặt phẳng song song chứa đáy dưới và đáy trên. Khoảng cách giữa chúng là <b>chiều cao</b> $h$.',
      [S.create([guideLo, guideHi], { dur: 0.8 }), S.create([hArr, hArr2], { delay: 0.6 }), S.write(hLab, { delay: 1.2 })]);
    S.step('Xếp thêm một chồng nữa, cũng gồm $7$ đồng xu ấy, ngay cạnh chồng thứ nhất.',
      [S.lag(S.fadeIn(right, { shift: [0, 1], dur: 0.5 }), 0.3), S.write(note2, { delay: 2.4 })]);
    S.step('Bây giờ <b>đẩy nghiêng</b> chồng bên phải. Mỗi đồng xu vẫn y nguyên, chiều cao $h$ vẫn giữa hai đường nét đứt: lượng kim loại không hề đổi!',
      [S.set(sv, { v: 0.3 }, { dur: 3 })], { wait: 0.6 });
    S.step('Một mặt phẳng song song với đáy cắt cả hai chồng theo hai hình tròn có <b>cùng diện tích</b> $S$. Đây là <b>nguyên lý Cavalieri</b>.',
      [S.create(cut, { dur: 0.8 }), S.set([left[3], right[3]], { color: K.yellow, fill: K.yellow, fillOpacity: 0.6 }, { dur: 0.6, delay: 0.6 }), S.write(cutLab, { delay: 1.2 })]);
    S.step('Vậy lăng trụ xiên và lăng trụ đứng có cùng diện tích đáy, cùng chiều cao thì <b>cùng thể tích</b>: $V = S_{\\text{đáy}} \\cdot h$.',
      [S.write(f1), S.indicate(f1, { delay: 1, dur: 1 })]);
    S.step('Với hình trụ bán kính đáy $r$ thì $S_{\\text{đáy}} = \\pi r^2$. Ví dụ $r = 1{,}5$ và $h = 3$ cho thể tích như dòng trên.',
      [S.write(f2, { dur: 1.6 }), S.indicate(f2, { delay: 1.8, dur: 1 })]);
    S.step('<b>Tổng kết:</b> thể tích lăng trụ và hình trụ bằng diện tích đáy nhân chiều cao; chiều cao là khoảng cách giữa hai đáy, không phải độ dài cạnh bên.',
      [S.indicate(f1, { dur: 1.2 }), S.indicate([hArr, hArr2, hLab], { delay: 0.5, dur: 1.2 })], { wait: 1.5 });
  }
});
