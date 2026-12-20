/* Tam giác 3, 6, 15 nút: nút, bậc của hàm dạng, điểm ứng suất; đếm nút trên cùng một lưới */
GeoAnim.register('ch03_tam_giac', {
  bbox: [-8, 4.8, 8, -4.6],
  build: function (S, K) {
    var fmt = S.fmt, nx = 8, V = (nx + 1) * (nx + 1), E = nx * (nx + 1) * 2 + nx * nx, N = 2 * nx * nx, n6 = V + E, n15 = V + 3 * E + 3 * N;
    var BA = [[0.063089014491502, 0.063089014491502], [0.873821971016996, 0.063089014491502], [0.063089014491502, 0.873821971016996], [0.249286745170910, 0.249286745170910], [0.501426509658179, 0.249286745170910], [0.249286745170910, 0.501426509658179],
      [0.053145049844817, 0.310352451033784], [0.310352451033784, 0.053145049844817], [0.053145049844817, 0.636502499121399], [0.636502499121399, 0.053145049844817], [0.310352451033784, 0.636502499121399], [0.636502499121399, 0.310352451033784]];
    function mk(cx) {
      var s = 4.4, A = [cx - s / 2, -1.6], B = [cx + s / 2, -1.6], T = [cx, -1.6 + s * 0.866];
      function at(a, b) { var c = 1 - a - b; return [a * B[0] + b * T[0] + c * A[0], a * B[1] + b * T[1] + c * A[1]]; }
      return { poly: S.polygon([A, B, T], { color: K.blue, fill: K.blue, fillOpacity: 0.12, width: 3 }), at: at };
    }
    function pts(t, deg, onlyNew, col) { var a = [], i, j; for (i = 0; i <= deg; i++) for (j = 0; j <= deg - i; j++) { var corner = (i === deg || j === deg || i + j === 0), edge = (i === 0 || j === 0 || i + j === deg); if (onlyNew === 'corner' ? corner : onlyNew === 'edge' ? (edge && !corner) : (!edge)) a.push(S.point(t.at(i / deg, j / deg), { color: col || K.red, r: 6 })); } return a; }
    var t3 = mk(-5.4), t6 = mk(0), t15 = mk(5.4);
    var c3 = pts(t3, 1, 'corner'), c6 = pts(t6, 2, 'corner'), m6 = pts(t6, 2, 'edge'), c15 = pts(t15, 4, 'corner'), m15 = pts(t15, 4, 'edge'), i15 = pts(t15, 4, 'inner');
    var s3 = [S.point(t3.at(1 / 3, 1 / 3), { color: K.green, r: 5 })], s6 = [[1 / 6, 1 / 6], [2 / 3, 1 / 6], [1 / 6, 2 / 3]].map(function (p) { return S.point(t6.at(p[0], p[1]), { color: K.green, r: 5 }); }), s15 = BA.map(function (p) { return S.point(t15.at(p[0], p[1]), { color: K.green, r: 5 }); });
    var h3 = S.text([-5.4, 3.7], 'T3: 3 nút', { size: 1.1 }), h6 = S.text([0, 3.7], 'T6: 6 nút', { size: 1.1 }), h15 = S.text([5.4, 3.7], 'T15: 15 nút', { size: 1.1 });
    var d3 = S.text([-5.4, -2.5], 'hàm dạng bậc 1', { color: K.orange }), d6 = S.text([0, -2.5], 'hàm dạng bậc 2', { color: K.orange }), d15 = S.text([5.4, -2.5], 'hàm dạng bậc 4', { color: K.orange });
    var p3 = S.text([-5.4, -3.3], '1 điểm ứng suất', { color: K.green }), p6 = S.text([0, -3.3], '3 điểm ứng suất', { color: K.green }), p15 = S.text([5.4, -3.3], '12 điểm ứng suất', { color: K.green });
    var cnt = S.tex([0, -4.1], 'N=' + N + '\\ \\Rightarrow\\ \\text{T6: } ' + n6 + '\\text{ nút},\\ \\text{T15: } ' + n15 + '\\text{ nút}', { color: K.yellow, size: 1.05 });
    var all = [t3.poly, t6.poly, t15.poly];
    S.step('Phần tử đơn giản nhất là tam giác <b>3 nút</b>: ba đỉnh. Chuyển vị bên trong nội suy bậc nhất nên biến dạng không đổi trong cả tam giác.', [S.create(t3.poly), S.write(h3, { delay: 0.3 }), S.lag(c3.map(function (p) { return S.create(p); }), 0.2, 0.5), S.write(d3, { delay: 1.2 })]);
    S.step('Tam giác <b>6 nút</b> thêm một nút giữa mỗi cạnh. Hàm dạng bậc hai: cạnh có thể cong, biến dạng đổi dần.', [S.create(t6.poly), S.write(h6, { delay: 0.3 }), S.lag(c6.concat(m6).map(function (p) { return S.create(p); }), 0.15, 0.5), S.write(d6, { delay: 1.4 })]);
    S.step('Tam giác <b>15 nút</b> có thêm hai nút trên mỗi cạnh và ba nút bên trong. Hàm dạng bậc bốn: bắt được trường chuyển vị phức tạp hơn nhiều.', [S.create(t15.poly), S.write(h15, { delay: 0.3 }), S.lag(c15.concat(m15, i15).map(function (p) { return S.create(p); }), 0.1, 0.5), S.write(d15, { delay: 1.6 })]);
    S.step('Ứng suất được tính tại các <b>điểm ứng suất</b> (chấm xanh lá), không phải tại nút: T3 có 1, T6 có 3.', [S.lag(s3.concat(s6).map(function (p) { return S.create(p); }), 0.25), S.write([p3, p6], { delay: 0.4 })]);
    S.step('Tam giác 15 nút có 12 điểm ứng suất. Nhiều điểm hơn nghĩa là mô tả ứng suất chính xác hơn, cũng là nhiều việc tính hơn.', [S.lag(s15.map(function (p) { return S.create(p); }), 0.12), S.write(p15, { delay: 0.3 })]);
    S.step('Cùng một lưới $' + nx + '\\times' + nx + '$ ô (' + N + ' tam giác), số nút của T15 gấp khoảng $' + fmt(n15 / n6, 1) + '$ lần T6, và mỗi nút có hai ẩn.', [S.write(cnt)]);
    S.step('PLAXIS chỉ cung cấp <b>T6 và T15</b>. T3 chỉ có trong sách này để bạn thấy tác hại của hàm dạng nghèo.', [S.indicate([t6.poly, t15.poly], { color: K.yellow }), S.indicate(cnt, { delay: 0.6 })], { wait: 1 });
  }
});
