/* Hoạt hình ch04 bài 2: khử một ma trận mở rộng 3 × 4 đến dạng bậc thang rút gọn, lần theo từng trụ. */
GeoAnim.register('ch04_bac_thang', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var M0 = [[1, 2, 1, 8], [2, 5, 3, 21], [1, 3, 4, 19]];
    var res = LA.rref(M0, { cols: 3 }), steps = res.steps;
    var X = [-3.6, -1.4, 0.8, 3.4], Y = [2.2, 0.4, -1.4];
    var cell = M0.map(function (row, i) { return row.map(function (v, j) { return S.tex([X[j], Y[i]], String(v), { size: 1.5, color: j === 3 ? K.teal : K.white }); }); });
    var all = [].concat.apply([], cell);
    var frame = [S.polyline([[-4.5, 3.2], [-4.9, 3.2], [-4.9, -2.4], [-4.5, -2.4]], { color: K.grey, width: 3 }),
      S.polyline([[4.4, 3.2], [4.8, 3.2], [4.8, -2.4], [4.4, -2.4]], { color: K.grey, width: 3 }),
      S.segment([2.1, 3.1], [2.1, -2.3], { color: K.grey, width: 2, dash: 8 })];
    var names = [0, 1, 2].map(function (i) { return S.tex([-6, Y[i]], 'd_' + (i + 1), { color: K.muted, size: 1.2 }); });
    function box(i, j) { return S.polygon([[X[j] - 0.75, Y[i] + 0.65], [X[j] + 0.75, Y[i] + 0.65], [X[j] + 0.75, Y[i] - 0.65], [X[j] - 0.75, Y[i] - 0.65]], { color: K.yellow, width: 3, fill: K.yellow, fillOpacity: 0.15 }); }
    var piv = [box(0, 0), box(1, 1), box(2, 2)];
    var stair = S.polyline([[-4.6, 3], [-4.6, 1.3], [-2.5, 1.3], [-2.5, -0.5], [-0.3, -0.5], [-0.3, -2.3], [2, -2.3]], { color: K.orange, width: 5 });
    var op = S.tex([0, 4.2], '\\text{ }', { color: K.yellow, size: 1.3 });
    var sol = S.tex([0, -3.8], '', { color: K.green, size: 1.3 });
    /* các bước khử, mỗi phần tử của steps là một phép biến đổi dòng */
    var k = 0;
    function doStep(delay) {
      var s = steps[k++], out = [S.retex(op, s.op, { delay: delay })];
      s.rows.forEach(function (i) { s.M[i].forEach(function (v, j) {
        out.push(S.retex(cell[i][j], LA.texN(v), { delay: delay + 0.5 }));
        out.push(S.indicate(cell[i][j], { delay: delay + 0.6 }));
      }); });
      return out;
    }
    function many(cnt) { var out = []; for (var q = 0; q < cnt; q++) out = out.concat(doStep(q * 2.2)); return out; }

    S.step('Ma trận mở rộng của một hệ ba phương trình: ba cột hệ số, sau vạch đứt là vế phải.',
      [S.create(frame), S.write(all), S.write(names, { delay: 0.5 })]);
    S.step('Chọn <b>trụ</b> đầu tiên ở góc trên trái, rồi dùng dòng 1 khử các số bên dưới nó về $0$.',
      [S.show(op), S.create(piv[0])].concat(doStep(1).concat(doStep(3.2))), { wait: 0.6 });
    S.step('Trụ thứ hai nằm ở dòng 2. Dùng nó khử cả số <b>bên trên</b> lẫn bên dưới.',
      [S.create(piv[1])].concat(doStep(1).concat(doStep(3.2))), { wait: 0.6 });
    S.step('Xử lí cột 3: nhân dòng 3 để trụ bằng $1$, rồi khử các số còn lại trong cột.',
      [S.create(piv[2])].concat(many(steps.length - k)), { wait: 0.6 });
    S.step('Mỗi trụ lùi sang phải so với trụ phía trên, tạo thành hình <b>bậc thang</b>. Cột trụ chỉ còn đúng một số $1$.',
      [S.create(stair, { dur: 1.6 }), S.retex(op, '\\operatorname{rref}')]);
    var x = res.R.map(function (r) { return LA.texN(r[3]); });
    S.step('Đọc nghiệm thẳng từ cột cuối.', [S.retex(sol, 'x = ' + x[0] + ',\\quad y = ' + x[1] + ',\\quad z = ' + x[2]), S.write(sol)], { wait: 1.2 });
  }
});
