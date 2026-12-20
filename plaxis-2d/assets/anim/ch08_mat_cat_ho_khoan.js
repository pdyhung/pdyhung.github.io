/* Ba hố khoan → mặt cắt tính toán: độ sâu đáy lớp trung bình (số liệu Đồ án 1; 1 đơn vị đồ thị = 4 m) */
GeoAnim.register('ch08_mat_cat_ho_khoan', {
  bbox: [-1.4, 1.5, 14.6, -10.9],
  build: function (S, K) {
    var vn = function (x, d) { return x.toFixed(d).replace(".", ","); };
    var bh = [[1.5, 6, 14, 32], [2, 6.5, 13, 33], [1, 5.5, 15, 31]], s = 0.25, zmax = 40, cols = [K.orange, K.red, K.yellow, K.green, K.purple];
    var avg = [0, 1, 2, 3].map(function (i) { return (bh[0][i] + bh[1][i] + bh[2][i]) / 3; });
    function column(x0, arr) {
      var b = [0].concat(arr).concat([zmax]), out = [];
      for (var i = 0; i < 5; i++) out.push(S.polygon([[x0, -b[i] * s], [x0 + 2.2, -b[i] * s], [x0 + 2.2, -b[i + 1] * s], [x0, -b[i + 1] * s]], { color: cols[i], fill: cols[i], fillOpacity: 0.3, width: 1.5 }));
      return out;
    }
    var xs = [0.6, 3.6, 6.6], H = bh.map(function (a, j) { return column(xs[j], a); }), M = column(10.4, avg);
    var names = xs.map(function (x, j) { return S.text([x + 1.1, 0.8], 'BK' + (j + 1), { color: K.white }); }), tm = S.text([11.5, 0.8], 'Tính toán', { color: K.yellow });
    var links = [0, 1, 2, 3].map(function (i) { return S.polyline([[xs[0] + 2.2, -bh[0][i] * s], [xs[1], -bh[1][i] * s], [xs[1] + 2.2, -bh[1][i] * s], [xs[2], -bh[2][i] * s]], { color: K.grey, dash: 6, width: 1.5 }); });
    var spread = Math.max.apply(null, bh.map(function (a) { return a[3]; })) - Math.min.apply(null, bh.map(function (a) { return a[3]; }));
    var br = S.segment([9.2, -33 * s], [9.2, -31 * s], { color: K.yellow, width: 4 }), tbr = S.text([9.4, -8.1], vn(spread, 1) + ' m', { color: K.yellow, anchor: 'left' });
    var mean = S.tex([8.6, -10.5], '\\bar z_i = \\dfrac{z_{i,1}+z_{i,2}+z_{i,3}}{3}', { color: K.yellow, size: 0.85 });
    var mk = avg.map(function (z, i) { return S.segment([12.7, -z * s], [13.2, -z * s], { color: K.white, width: 2 }); });
    var ml = avg.map(function (z, i) { return S.text([13.3, -z * s], vn(z, 1), { color: K.white, anchor: 'left' }); });
    var merge = S.text([3.1, -10.4], 'Lớp mỏng, gần giống nhau → gộp lại', { color: K.teal });
    S.step('Hồ sơ khảo sát có ba hố khoan BK1, BK2, BK3. Mỗi hố cho một <b>hình trụ</b>: bốn ranh giới chia đất thành năm lớp.', [S.create(H[0]), S.create(H[1], { delay: 0.5 }), S.create(H[2], { delay: 1 }), S.fadeIn(names, { delay: 1.2 })]);
    S.step('Các hố nằm ở những vị trí khác nhau nên độ sâu ranh giới không trùng nhau. Nối cùng một ranh giới giữa các hố ta thấy lớp lên xuống.', [S.create(links, { dur: 1.5 })]);
    S.step('Ranh giới sâu nhất (đáy lớp 4) lệch ' + vn(spread, 1) + ' m giữa các hố. Lớp càng dày thì độ lệch này càng ít quan trọng.', [S.create(br), S.fadeIn(tbr, { delay: 0.4 }), S.indicate(links[3])]);
    S.step('Mặt cắt tính toán của PLAXIS chỉ có <b>một</b> hình trụ. Ta lấy trung bình độ sâu từng ranh giới của ba hố.', [S.create(M, { dur: 1.5 }), S.fadeIn(tm, { delay: 0.6 }), S.write(mean, { delay: 0.6 })]);
    S.step('Kết quả: các đáy lớp trung bình là ' + avg.map(function (z) { return vn(z, 1); }).join('; ') + ' m, đúng với địa tầng Đồ án 1.', [S.fadeIn(mk), S.fadeIn(ml, { delay: 0.3 })]);
    S.step('Lớp nào mỏng, tính chất gần giống lớp bên cạnh thì gộp lại, lấy thông số theo bề dày. Lớp có tính chất khác hẳn (cát xen sét mềm) thì giữ riêng.', [S.fadeIn(merge)]);
    S.step('Mặt cắt tính toán phải đơn giản nhưng không được che mất lớp yếu: lớp yếu mỏng cũng có thể quyết định chuyển vị.', [S.indicate(M, { color: K.yellow })], { wait: 1 });
  }
});
