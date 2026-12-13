/* Hoạt hình ch23 bài 4: cộng vectơ (nối đuôi, hình bình hành) và hiệu vectơ */
GeoAnim.register('ch23_cong_tru_vecto', {
  bbox: [-2, 6.5, 10, -2.5], grid: true, axes: true,
  build: function (S, K) {
    var u = [3, 1], v = [1, 3], O = [0, 0];
    var s = [u[0] + v[0], u[1] + v[1]], d = [u[0] - v[0], u[1] - v[1]];
    var au = S.arrow(O, u, { color: K.blue, width: 4 });
    var av = S.arrow(O, v, { color: K.green, width: 4 });
    var lu = S.tex([3.2, 0.35], '\\vec{u}', { color: K.blue, size: 1.1 });
    var lv = S.tex([-0.5, 2.2], '\\vec{v}', { color: K.green, size: 1.1 });
    var av2 = S.arrow(u, s, { color: K.green, width: 4, dash: 8 });
    var as = S.arrow(O, s, { color: K.yellow, width: 5 });
    var ls = S.tex([2.0, 2.9], '\\vec{u} + \\vec{v}', { color: K.yellow, size: 1.0 });
    var cs = S.tex([5.6, 5.6], '\\vec{u} + \\vec{v} = (' + u[0] + ' + ' + v[0] + ';\\; ' + u[1] + ' + ' + v[1] + ') = (' + s[0] + ';\\; ' + s[1] + ')', { color: K.yellow, size: 0.95, anchor: 'left' });
    var au2 = S.arrow(v, s, { color: K.blue, width: 4, dash: 8 });
    var par = S.polygon([O, u, s, v], { color: K.white, width: 0, fill: K.yellow, fillOpacity: 0.12 });
    var ad = S.arrow(v, u, { color: K.orange, width: 5 });
    var ld = S.tex([2.9, 2.5], '\\vec{u} - \\vec{v}', { color: K.orange, size: 1.0 });
    var cd = S.tex([5.6, 4.5], '\\vec{u} - \\vec{v} = (' + u[0] + ' - ' + v[0] + ';\\; ' + u[1] + ' - ' + v[1] + ') = (' + d[0] + ';\\; ' + d[1] + ')', { color: K.orange, size: 0.95, anchor: 'left' });
    var ab = S.tex([5.6, 3.3], '\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}', { color: K.white, size: 1.0, anchor: 'left' });

    S.step('Hai vectơ $\\vec{u} = (3; 1)$ và $\\vec{v} = (1; 3)$ cùng xuất phát từ gốc $O$.',
      [S.create(au), S.create(av, { delay: 0.6 }), S.write([lu, lv], { delay: 1.2 })]);
    S.step('Muốn cộng: <b>nối đuôi</b>. Dời $\\vec{v}$ sao cho điểm đầu của nó trùng điểm cuối của $\\vec{u}$.',
      [S.create(av2, { dur: 1.6 })]);
    S.step('Tổng $\\vec{u} + \\vec{v}$ nối điểm đầu của $\\vec{u}$ đến điểm cuối của $\\vec{v}$: quy tắc tam giác.',
      [S.create(as, { dur: 1.4 }), S.write(ls, { delay: 1 })]);
    S.step('Cộng theo tọa độ cho cùng kết quả: cộng từng thành phần tương ứng.',
      [S.write(cs)]);
    S.step('Đổi thứ tự cũng được: $\\vec{u}$ nối sau $\\vec{v}$. Hai đường nối đuôi tạo thành <b>hình bình hành</b>, tổng là đường chéo.',
      [S.create(au2, { dur: 1.4 }), S.fadeIn(par, { delay: 1 })]);
    S.step('Để trừ: $\\vec{u} - \\vec{v}$ là vectơ đi từ điểm cuối của $\\vec{v}$ đến điểm cuối của $\\vec{u}$. Theo tọa độ: trừ từng thành phần.',
      [S.fadeOut([av2, au2, par, as, ls], { dur: 0.6 }), S.create(ad, { delay: 0.8, dur: 1.4 }), S.write(ld, { delay: 1.6 }), S.write(cd, { delay: 2 })]);
    S.step('Tổng kết: cộng/trừ theo tọa độ, hoặc theo hình: nối đuôi cho tổng, nối hai đầu mút cho hiệu.',
      [S.write(ab), S.indicate([cs, cd], { delay: 1, dur: 1.2 })], { wait: 1.5 });
  }
});
