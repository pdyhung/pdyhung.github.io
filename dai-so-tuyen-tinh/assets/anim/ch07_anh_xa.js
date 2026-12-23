/* Hoạt hình ch07 bài 5: đơn ánh, toàn ánh, song ánh và đảo mũi tên. */
GeoAnim.register('ch07_anh_xa', {
  bbox: [-8, 5, 8, -5],
  build: function (S, K) {
    var YX = [2.4, 0.8, -0.8, -2.4];
    var ex = -3.5, ey = 3.5;
    var ovX = S.circle([ex, 0], 3.1, { color: K.blue, width: 2 }), ovY = S.circle([ey, 0], 3.1, { color: K.orange, width: 2 });
    var nX = S.tex([ex, 4], 'X', { color: K.blue, size: 1.3 }), nY = S.tex([ey, 4], 'Y', { color: K.orange, size: 1.3 });
    var px = YX.map(function (y) { return S.point([ex + 1, y], { color: K.blue, r: 8 }); });
    var py = YX.map(function (y) { return S.point([ey - 1, y], { color: K.orange, r: 8 }); });
    function arrows(map, color) { return map.map(function (j, i) { return S.arrow([ex + 1.2, YX[i]], [ey - 1.25, YX[j]], { color: color, width: 3 }); }); }
    var inj = arrows([0, 1, 3], K.green), sur = arrows([0, 1, 1, 2], K.green), bij = arrows([1, 3, 0, 2], K.green);
    var inv = [1, 3, 0, 2].map(function (j, i) { return S.arrow([ey - 1.25, YX[j]], [ex + 1.2, YX[i]], { color: K.yellow, width: 4 }); });
    var cap = S.value(0);
    function tx(s, c) { return S.text([0, -4.1], s, { color: c, size: 1.1 }); }
    var c1 = tx('Đơn ánh: không đích nào nhận hai mũi tên', K.green), c2 = tx('Toàn ánh: đích nào cũng có mũi tên', K.green), c3 = tx('Song ánh: ghép đôi một - một', K.green), c4 = tx('Hàm ngược: đảo mọi mũi tên', K.yellow);
    var miss = S.circle([ey - 1, YX[2]], 0.45, { color: K.red, width: 3 });
    var dbl = S.circle([ey - 1, YX[1]], 0.45, { color: K.red, width: 3 });

    S.step('Một hàm $f:X\\to Y$ gửi <b>mỗi</b> phần tử của $X$ tới đúng một phần tử của $Y$.', [S.create([ovX, ovY]), S.write([nX, nY], { delay: 0.6 }), S.fadeIn([px[0], px[1], px[2]], { delay: 0.8 }), S.fadeIn(py, { delay: 1.1 }), S.create(inj, { delay: 1.8 })]);
    S.step('Ở đây không điểm đích nào bị dùng hai lần: $f$ là <b>đơn ánh</b>. Nhưng có một điểm của $Y$ bị bỏ trống, nên chưa toàn ánh.', [S.write(c1), S.create(miss, { delay: 1 })], { wait: 1 });
    S.step('Thêm phần tử cho $X$ và bỏ bớt một đích: đích nào cũng được dùng, $f$ là <b>toàn ánh</b>.', [S.fadeOut(inj.concat([c1, miss])), S.fadeIn(px[3], { delay: 0.5 }), S.fadeOut(py[3], { delay: 0.5 }), S.create(sur, { delay: 1 }), S.write(c2, { delay: 2 })], { wait: 0.6 });
    S.step('Nhưng hai phần tử cùng đến một đích, nên không đơn ánh: từ đích ấy không biết quay về đâu.', [S.create(dbl), S.indicate([px[1], px[2]], { delay: 0.8 })], { wait: 1 });
    S.step('Sửa mũi tên để vừa đơn ánh vừa toàn ánh: ta có một <b>song ánh</b>.', [S.fadeOut(sur.concat([c2, dbl])), S.fadeIn(py[3], { delay: 0.5 }), S.create(bij, { delay: 1 }), S.write(c3, { delay: 2 })], { wait: 0.6 });
    S.step('Chỉ khi là song ánh, đảo mọi mũi tên mới cho một hàm: đó là $f^{-1}:Y\\to X$.', [S.fadeOut(bij.concat([c3])), S.create(inv, { delay: 0.6 }), S.write(c4, { delay: 1.4 })], { wait: 1.2 });
  }
});
